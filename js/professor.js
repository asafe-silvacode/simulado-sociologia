/* ═══════════════════════════════════════════
   CONFIG — Supabase
═══════════════════════════════════════════ */
const SUPABASE_URL  = 'https://mvmwasfgukzzdzdrxbko.supabase.co';
const SUPABASE_KEY  = 'sb_publishable_jzrsZ9Co54iV_pfOQGGvgA_lxrxw9w9';
const TABLE         = 'exam_results';
const TEACHER_PASS  = 'Sociologia1830';
const SESSION_KEY   = 'prof_auth';

/* ═══════════════════════════════════════════
   UTILS
═══════════════════════════════════════════ */
function fmtDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString('pt-BR') + ' ' + d.toLocaleTimeString('pt-BR', { hour:'2-digit', minute:'2-digit' });
}
function showError(id, msg) {
  const el = document.getElementById(id);
  el.textContent = msg;
  el.classList.remove('hidden');
}
function hideError(id) {
  document.getElementById(id).classList.add('hidden');
}

/* ── Badge de alerta ── */
function alertBadge(alerts) {
  const n = parseInt(alerts) || 0;
  if (n === 0) return '<span class="badge-ok">✓ Sem alertas</span>';
  if (n === 1) return '<span class="badge-warn">⚠ 1 aviso</span>';
  return '<span class="badge-danger">✖ Encerrado</span>';
}

/* ═══════════════════════════════════════════
   DB LAYER
═══════════════════════════════════════════ */
const DB = {
  headers() {
    return {
      'Content-Type': 'application/json',
      'apikey': SUPABASE_KEY,
      'Authorization': 'Bearer ' + SUPABASE_KEY
    };
  },
  async fetchAllResults() {
    const url = `${SUPABASE_URL}/rest/v1/${TABLE}?select=*&order=created_at.desc`;
    const res = await fetch(url, { method: 'GET', headers: this.headers() });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  }
};

/* ═══════════════════════════════════════════
   PROFESSOR
═══════════════════════════════════════════ */
let dashboardData = [];

const Prof = {
  /* ── LOGIN ── */
  login() {
    hideError('login-error');
    const pass = document.getElementById('t-pass').value;
    if (pass !== TEACHER_PASS) {
      showError('login-error', 'Senha incorreta.');
      document.getElementById('t-pass').value = '';
      document.getElementById('t-pass').focus();
      return;
    }
    sessionStorage.setItem(SESSION_KEY, '1');
    Prof._goToDashboard();
  },

  /* ── LOGOUT ── */
  logout() {
    sessionStorage.removeItem(SESSION_KEY);
    document.getElementById('t-pass').value = '';
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('screen-teacher-login').classList.add('active');
    hideError('login-error');
    document.getElementById('results-body').innerHTML =
      '<tr><td colspan="7" class="loading-cell">—</td></tr>';
  },

  /* ── MOSTRAR DASHBOARD ── */
  _goToDashboard() {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('screen-dashboard').classList.add('active');
    Prof._loadData();
  },

  /* ── CARREGAR DADOS ── */
  async _loadData() {
    document.getElementById('dash-sub').textContent = 'Carregando resultados…';
    const tbody = document.getElementById('results-body');
    tbody.innerHTML = '<tr><td colspan="7" class="loading-cell">Buscando dados…</td></tr>';

    try {
      const rows  = await DB.fetchAllResults();
      dashboardData = rows;
      document.getElementById('dash-sub').textContent = `${rows.length} aluno(s) responderam a prova.`;

      if (rows.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="loading-cell">Nenhum resultado encontrado.</td></tr>';
        return;
      }

      tbody.innerHTML = rows.map((r, i) => {
        const n   = parseFloat(r.score);
        const cls = n >= 14 ? 'score-high' : n >= 10 ? 'score-mid' : 'score-low';
        return `<tr>
          <td>${i+1}</td>
          <td>${r.name}</td>
          <td>${r.course}</td>
          <td><span style="font-family:monospace">${r.registration}</span></td>
          <td><span class="score-chip ${cls}">${n} / 20</span></td>
          <td>${alertBadge(r.alerts)}</td>
          <td style="font-size:.8rem;color:#888">${fmtDate(r.created_at)}</td>
        </tr>`;
      }).join('');
    } catch (e) {
      tbody.innerHTML = `<tr><td colspan="7" class="loading-cell">Erro: ${e.message}</td></tr>`;
    }
  },

  /* ── PDF ── */
  downloadPDF() {
    if (!dashboardData || dashboardData.length === 0) {
      alert('Nenhum dado para exportar.');
      return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'landscape' });

    doc.setFontSize(16);
    doc.text('Relatório de Provas — Sociologia', 14, 18);
    doc.setFontSize(10);
    doc.setTextColor(130);
    doc.text('Gerado em: ' + new Date().toLocaleString('pt-BR'), 14, 26);
    doc.setTextColor(0);

    const alertLabel = (n) => {
      n = parseInt(n) || 0;
      if (n === 0) return 'Nenhum';
      if (n === 1) return '1 aviso (−5pts)';
      return 'Encerrado auto.';
    };

    doc.autoTable({
      startY: 32,
      head: [['#','Nome','Curso','Matrícula','Nota','Alertas','Data/Hora']],
      body: dashboardData.map((r, i) => [
        i+1, r.name, r.course, r.registration,
        r.score + ' / 20',
        alertLabel(r.alerts),
        fmtDate(r.created_at)
      ]),
      styles: { fontSize: 9 },
      headStyles: { fillColor: [15,14,13], textColor: [212,168,75] },
      alternateRowStyles: { fillColor: [245,242,236] },
      columnStyles: { 5: { halign: 'center' } }
    });

    // Páginas de detalhe por aluno
    dashboardData.forEach(r => {
      if (!r.answers) return;
      doc.addPage();
      doc.setFontSize(13);
      doc.text('Aluno: ' + r.name, 14, 18);
      doc.setFontSize(10);
      doc.text(`Matrícula: ${r.registration}  |  Curso: ${r.course}  |  Nota: ${r.score} / 20  |  Alertas: ${alertLabel(r.alerts)}`, 14, 26);

      doc.autoTable({
        startY: 32,
        head: [['Q','Questão','Resposta Marcada','Correta?']],
        body: Object.values(r.answers).map((a, i) => [
          i+1,
          a.question || '—',
          a.chosen   || '—',
          a.isCorrect ? 'Sim' : 'Não'
        ]),
        styles: { fontSize: 8 },
        columnStyles: { 3: { halign: 'center' } },
        headStyles: { fillColor: [201,79,44] }
      });
    });

    doc.save('relatorio_sociologia_' + Date.now() + '.pdf');
  }
};

/* ═══════════════════════════════════════════
   INIT — verifica sessão ao carregar
═══════════════════════════════════════════ */
window.addEventListener('DOMContentLoaded', () => {
  if (sessionStorage.getItem(SESSION_KEY) === '1') {
    Prof._goToDashboard();
  }
  document.getElementById('t-pass').addEventListener('keydown', e => {
    if (e.key === 'Enter') Prof.login();
  });
});
