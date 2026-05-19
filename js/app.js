/* ═══════════════════════════════════════════
   CONFIG — Supabase
═══════════════════════════════════════════ */
const SUPABASE_URL = 'https://mvmwasfgukzzdzdrxbko.supabase.co';
const SUPABASE_KEY = 'sb_publishable_jzrsZ9Co54iV_pfOQGGvgA_lxrxw9w9';
const TABLE        = 'exam_results';
const LS_KEY       = 'sociology_exam_draft';


/* ═══════════════════════════════════════════
   BANCO DE QUESTÕES — 20 questões
═══════════════════════════════════════════ */
const QUESTION_BANK = [
  { id:1,  text:'Para Auguste Comte, criador do positivismo, a Sociologia deveria ser estudada com base no método:', options:['Teológico e metafísico','Científico e empírico','Filosófico e dedutivo','Religioso e normativo'], correct:1 },
  { id:2,  text:'Émile Durkheim definiu o conceito de "fato social" como aquilo que é:', options:['Individual e subjetivo','Externo ao indivíduo, coercitivo e geral','Determinado pela economia','Produto da vontade individual'], correct:1 },
  { id:3,  text:'Para Karl Marx, o motor da história é:', options:['A vontade dos grandes líderes','A luta de classes','A evolução das ideias','O progresso científico'], correct:1 },
  { id:4,  text:'Max Weber introduziu o conceito de "ação social". Segundo ele, qual tipo de ação é guiado por crenças em valores éticos, religiosos ou estéticos?', options:['Ação racional com relação a fins','Ação tradicional','Ação afetiva','Ação racional com relação a valores'], correct:3 },
  { id:5,  text:'O conceito de "anomia" em Durkheim se refere a:', options:['Solidariedade excessiva entre os indivíduos','Estado de ausência ou enfraquecimento das normas sociais','Conflito de classes na sociedade capitalista','Dominação burocrática do Estado'], correct:1 },
  { id:6,  text:'Na teoria marxista, o conjunto de relações econômicas que determinam a organização política, jurídica e cultural é chamado de:', options:['Superestrutura','Infraestrutura (base econômica)','Alienação','Mais-valia'], correct:1 },
  { id:7,  text:'A "solidariedade mecânica", descrita por Durkheim, caracteriza sociedades:', options:['Industriais e complexas','Simples e com pouca divisão do trabalho','Capitalistas avançadas','Globalizadas e urbanas'], correct:1 },
  { id:8,  text:'O conceito de "mais-valia" em Marx representa:', options:['O salário pago ao trabalhador acima do mínimo','O lucro gerado pelo trabalhador além do que recebe como salário','O valor total das mercadorias produzidas','O imposto cobrado pelo Estado sobre a produção'], correct:1 },
  { id:9,  text:'Segundo Max Weber, a burocracia moderna é caracterizada por:', options:['Hierarquia, regras formais, especialização e impessoalidade','Carisma do líder e relações pessoais','Tradição e costumes herdados','Ausência de regras fixas e flexibilidade máxima'], correct:0 },
  { id:10, text:'O processo pelo qual os indivíduos internalizam normas, valores e comportamentos de sua cultura é denominado:', options:['Alienação','Socialização','Estratificação','Mobilidade social'], correct:1 },
  { id:11, text:'Pierre Bourdieu utilizou o conceito de "habitus" para descrever:', options:['Regras jurídicas impostas pelo Estado','Disposições duradouras incorporadas pelos indivíduos por meio de sua posição social','A divisão do trabalho nas fábricas','O capital financeiro acumulado pelas classes dominantes'], correct:1 },
  { id:12, text:'A estratificação social baseada exclusivamente no nascimento e sem possibilidade legal de mobilidade social é denominada sistema de:', options:['Classes','Estamentos','Castas','Meritocracia'], correct:2 },
  { id:13, text:'A teoria funcionalista em Sociologia, associada a Talcott Parsons, entende a sociedade como:', options:['Um campo de luta entre classes opostas','Um sistema integrado em que cada parte cumpre uma função para o equilíbrio do todo','Uma construção arbitrária de dominantes','Um conjunto de interações simbólicas individuais'], correct:1 },
  { id:14, text:'O termo "globalização" no contexto sociológico refere-se principalmente a:', options:['A expansão militar de potências ocidentais','A intensificação das conexões econômicas, culturais e políticas entre países e regiões do mundo','A uniformização das línguas em nível mundial','O fim dos estados nacionais'], correct:1 },
  { id:15, text:'Segundo Weber, o "desencantamento do mundo" descreve o processo pelo qual:', options:['A magia e os mitos perdem espaço para a racionalidade científica e burocrática','A religião se torna mais importante nas sociedades modernas','A classe operária perde consciência de si','A solidariedade social aumenta com a industrialização'], correct:0 },
  { id:16, text:'O Movimento Feminista, em sua chamada "segunda onda" (anos 1960-70), lutava principalmente por:', options:['Direito ao voto feminino','Direitos civis, igualdade no mercado de trabalho e autonomia sobre o corpo','Representação parlamentar paritária','Direito à propriedade privada'], correct:1 },
  { id:17, text:'O conceito de "interseccionalidade", cunhado por Kimberlé Crenshaw, refere-se a:', options:['A relação entre infraestrutura e superestrutura em Marx','A articulação de diferentes eixos de opressão, como raça, gênero e classe, que se sobrepõem','O cruzamento de dados em pesquisas quantitativas','A interação entre culturas em contexto de globalização'], correct:1 },
  { id:18, text:'O racismo estrutural, conforme o sociólogo Silvio Almeida, é definido como:', options:['Atos individuais de preconceito racial','Uma patologia da personalidade dos indivíduos racistas','Modo pelo qual o racismo se manifesta nas instituições e estruturas sociais, independentemente de intenções individuais','Política pública de discriminação positiva'], correct:2 },
  { id:19, text:'Jürgen Habermas desenvolveu o conceito de "esfera pública" para se referir a:', options:['O espaço físico das praças e ruas','O âmbito em que os cidadãos debatem racionalmente assuntos de interesse coletivo','O conjunto de órgãos do Estado','A mídia controlada pelo governo'], correct:1 },
  { id:20, text:'O conceito de "ideologia", na tradição marxista, é utilizado para descrever:', options:['Conjunto neutro de ideias filosóficas','Conjunto de ideias que legitimam e naturalizam as relações de dominação de uma classe sobre outra','A doutrina oficial do partido comunista','O programa de governo de um partido político'], correct:1 }
];

/* ═══════════════════════════════════════════
   UTILS
═══════════════════════════════════════════ */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function showError(id, msg) {
  const el = document.getElementById(id);
  el.textContent = msg;
  el.classList.remove('hidden');
}
function hideError(id) {
  document.getElementById(id).classList.add('hidden');
}

/* ═══════════════════════════════════════════
   STATE
═══════════════════════════════════════════ */
const State = {
  student: { name: '', course: '', registration: '' },
  shuffledQuestions: [],
  answers: {},
  submitted: false
};

/* ═══════════════════════════════════════════
   DB LAYER
═══════════════════════════════════════════ */
const DB = {
  headers() {
    return {
      'Content-Type': 'application/json',
      'apikey': SUPABASE_KEY,
      'Authorization': 'Bearer ' + SUPABASE_KEY,
      'Prefer': 'return=representation'
    };
  },
  async checkRegistration(reg) {
    const url = `${SUPABASE_URL}/rest/v1/${TABLE}?registration=eq.${encodeURIComponent(reg)}&select=id&limit=1`;
    const res = await fetch(url, { method: 'GET', headers: this.headers() });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    return data.length > 0;
  },
  async saveResult(payload) {
    const url = `${SUPABASE_URL}/rest/v1/${TABLE}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: this.headers(),
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || 'Erro ao salvar.');
    }
    return res.json();
  }
};

/* ═══════════════════════════════════════════
   SEGURANÇA — Detecção de saída + Tela cheia
═══════════════════════════════════════════ */
const Security = {
  alertCount: 0,          // quantas vezes saiu (máx relevante: 2)
  _overlay: null,
  _listeners: [],         // para remover depois do envio

  /* ── Inicia monitoramento ── */
  start() {
    this.alertCount = 0;
    this._requestFullscreen();
    this._attachListeners();
  },

  /* ── Remove monitoramento (após envio ou encerramento) ── */
  stop() {
    this._listeners.forEach(({ target, type, fn }) => target.removeEventListener(type, fn));
    this._listeners = [];
    this._removeOverlay();
  },

  /* ── Registra listener e guarda referência para remoção ── */
  _on(target, type, fn) {
    target.addEventListener(type, fn);
    this._listeners.push({ target, type, fn });
  },

  /* ══════════════════════════════════════
     TELA CHEIA
  ══════════════════════════════════════ */
  _requestFullscreen() {
    const el = document.documentElement;
    const fn = el.requestFullscreen || el.webkitRequestFullscreen || el.mozRequestFullScreen || el.msRequestFullscreen;
    if (fn) {
      fn.call(el).catch(() => {
        // Negado ou não suportado — apenas ignora, não bloqueia a prova
      });
    }
    // Detecta saída da tela cheia
    const fsChange = () => {
      if (State.submitted) return;
      const inFs = !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement);
      if (!inFs && this._isExamActive()) {
        this._handleAlert('fullscreen');
      }
    };
    this._on(document, 'fullscreenchange',       fsChange);
    this._on(document, 'webkitfullscreenchange', fsChange);
    this._on(document, 'mozfullscreenchange',    fsChange);
    this._on(document, 'MSFullscreenChange',     fsChange);
  },

  /* ══════════════════════════════════════
     DETECÇÃO DE TROCA DE ABA / APP
  ══════════════════════════════════════ */
  _attachListeners() {
    // ── Método 1: visibilitychange (mais confiável — cobre Ctrl+Tab, Alt+Tab,
    //    troca de app no celular, minimizar janela)
    const onVis = () => {
      if (State.submitted) return;
      if (document.visibilityState === 'hidden' && this._isExamActive()) {
        this._handleAlert('tab');
      }
    };

    // ── Método 2: window blur como fallback para casos onde visibilitychange
    //    não dispara (ex: abrir DevTools destacado, trocar de monitor).
    //    Guard duplo: só conta se o documento realmente não tem foco
    //    E o visibilitychange não já contou (debounce cuida disso).
    const onBlur = () => {
      if (State.submitted) return;
      if (!this._isExamActive()) return;
      // Aguarda 1 tick para o navegador atualizar document.hasFocus()
      setTimeout(() => {
        if (!document.hasFocus() && !State.submitted) {
          this._handleAlert('blur');
        }
      }, 100);
    };

    this._on(document, 'visibilitychange', onVis);
    this._on(window,   'blur',             onBlur);
  },

  /* ── Verifica se a tela da prova está ativa ── */
  _isExamActive() {
    return document.getElementById('screen-exam').classList.contains('active');
  },

  /* ══════════════════════════════════════
     LÓGICA DE ALERTAS
  ══════════════════════════════════════ */
  _handleAlert(type) {
    // Debounce simples: ignora eventos duplicados em 1 segundo
    const now = Date.now();
    if (this._lastAlert && now - this._lastAlert < 1500) return;
    this._lastAlert = now;

    this.alertCount = Math.min(this.alertCount + 1, 2);

    if (this.alertCount === 1) {
      this._showOverlay({
        title: '⚠️ Atenção!',
        msg: 'Você saiu da prova. Isso foi registrado.\n\n<strong>Penalidade: −5 pontos na nota final.</strong>\n\nSe sair novamente, sua prova será encerrada automaticamente.',
        btn: 'Entendi — Voltar para a Prova',
        onClose: () => {
          // Tenta recuperar tela cheia ao voltar
          this._requestFullscreen();
        }
      });
    } else {
      // 2º alerta — encerra prova automaticamente
      this._showOverlay({
        title: '🚫 Prova Encerrada',
        msg: 'Você saiu da prova pela segunda vez.\n\nSua prova foi <strong>encerrada automaticamente</strong> e enviada com as respostas registradas até o momento.',
        btn: null   // sem botão — submete e vai para done
      });
      this.stop();
      App._forceSubmit();
    }
  },

  /* ══════════════════════════════════════
     OVERLAY DE AVISO
  ══════════════════════════════════════ */
  _showOverlay({ title, msg, btn, onClose }) {
    this._removeOverlay();

    const overlay = document.createElement('div');
    overlay.id = 'security-overlay';
    overlay.innerHTML = `
      <div class="sec-modal">
        <div class="sec-title">${title}</div>
        <div class="sec-msg">${msg.replace(/\n/g, '<br>')}</div>
        ${btn ? `<button class="sec-btn" id="sec-close-btn">${btn}</button>` : ''}
      </div>
    `;
    document.body.appendChild(overlay);
    this._overlay = overlay;

    if (btn) {
      document.getElementById('sec-close-btn').addEventListener('click', () => {
        this._removeOverlay();
        if (onClose) onClose();
      });
    }
  },

  _removeOverlay() {
    if (this._overlay) {
      this._overlay.remove();
      this._overlay = null;
    }
  }
};

/* ═══════════════════════════════════════════
   APP
═══════════════════════════════════════════ */
const App = {
  goTo(screenId) {
    // Impede navegação de volta para a prova após envio
    if (State.submitted && screenId !== 'done') return;
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('screen-' + screenId).classList.add('active');
  },

  /* ── INICIAR PROVA ── */
  async startExam() {
    hideError('id-error');

    const name   = document.getElementById('std-name').value.trim();
    const course = document.getElementById('std-course').value.trim();
    const reg    = document.getElementById('std-reg').value.trim();

    if (!name || !course || !reg) {
      showError('id-error', 'Preencha todos os campos.');
      return;
    }
    if (!/^\d{11}$/.test(reg)) {
      showError('id-error', 'A matrícula deve conter exatamente 11 dígitos numéricos.');
      return;
    }

    const loader = document.getElementById('start-loader');
    const btnStart = document.getElementById('btn-start');
    loader.classList.remove('hidden');
    btnStart.disabled = true;

    try {
      // Verifica duplicidade no banco
      const alreadyDone = await DB.checkRegistration(reg);
      if (alreadyDone) {
        App._showDone('');
        return;
      }

      State.student = { name, course, registration: reg };

      // Restaura draft se for a mesma matrícula
      const draft = App._loadDraft();
      if (draft && draft.registration === reg) {
        State.answers            = draft.answers || {};
        State.shuffledQuestions  = draft.shuffledQuestions && draft.shuffledQuestions.length === 20
          ? draft.shuffledQuestions
          : shuffle(QUESTION_BANK);
      } else {
        State.answers           = {};
        State.shuffledQuestions = shuffle(QUESTION_BANK);
      }

      App._renderExam();
      App.goTo('exam');

      // ── Inicia monitoramento de segurança ao entrar na prova ──
      Security.start();

    } catch (e) {
      showError('id-error', 'Erro de conexão. Verifique sua internet e tente novamente.');
    } finally {
      loader.classList.add('hidden');
      btnStart.disabled = false;
    }
  },

  /* ── RENDERIZAR QUESTÕES ── */
  _renderExam() {
    document.getElementById('exam-student-name').textContent = State.student.name;
    document.getElementById('exam-student-reg').textContent  = State.student.registration;

    const body = document.getElementById('exam-body');
    body.innerHTML = '';

    State.shuffledQuestions.forEach((q, idx) => {
      const saved = State.answers[q.id] !== undefined ? State.answers[q.id] : null;
      const card  = document.createElement('div');
      card.className = 'question-card';
      card.id = 'q-card-' + q.id;

      const optionsHTML = q.options.map((opt, oi) => `
        <label class="q-option${saved === oi ? ' selected' : ''}" id="opt-${q.id}-${oi}">
          <input type="radio" name="q-${q.id}" value="${oi}" ${saved === oi ? 'checked' : ''}
            onchange="App._selectAnswer(${q.id}, ${oi})" />
          <span class="q-option-label">${String.fromCharCode(65+oi)}) ${opt}</span>
        </label>
      `).join('');

      card.innerHTML = `
        <div class="q-number">Questão ${idx+1} de 20</div>
        <div class="q-text">${q.text}</div>
        <div class="q-options">${optionsHTML}</div>
      `;
      body.appendChild(card);
    });

    App._updateProgress();
  },

  /* ── SELECIONAR RESPOSTA ── */
  _selectAnswer(qId, optIdx) {
    if (State.submitted) return; // Bloqueia alterações após envio
    State.answers[qId] = optIdx;

    const card = document.getElementById('q-card-' + qId);
    card.querySelectorAll('.q-option').forEach((el, i) => {
      el.classList.toggle('selected', i === optIdx);
    });

    App._updateProgress();
    App._saveDraft();
  },

  /* ── PROGRESSO ── */
  _updateProgress() {
    const total    = State.shuffledQuestions.length;
    const answered = Object.keys(State.answers).length;
    const pct      = total > 0 ? (answered / total) * 100 : 0;
    document.getElementById('exam-progress-bar').style.width = pct + '%';
    document.getElementById('exam-answered').textContent = `${answered} / ${total} respondidas`;
  },

  /* ── LOCALSTORAGE ── */
  _saveDraft() {
    if (State.submitted) return;
    localStorage.setItem(LS_KEY, JSON.stringify({
      registration:      State.student.registration,
      name:              State.student.name,
      course:            State.student.course,
      answers:           State.answers,
      shuffledQuestions: State.shuffledQuestions
    }));
  },
  _loadDraft() {
    try { return JSON.parse(localStorage.getItem(LS_KEY)); } catch { return null; }
  },
  _clearDraft() {
    localStorage.removeItem(LS_KEY);
  },

  /* ── ENVIO FORÇADO (encerramento por 2º alerta) ── */
  async _forceSubmit() {
    // Envia com as respostas que tiver, sem exigir todas respondidas
    await App._doSubmit(true);
  },

  /* ── ENVIAR PROVA (botão) ── */
  async submitExam() {
    if (State.submitted) return;
    hideError('submit-error');

    const total    = State.shuffledQuestions.length;
    const answered = Object.keys(State.answers).length;

    if (answered < total) {
      showError('submit-error', `Você ainda tem ${total - answered} questão(ões) sem resposta.`);
      return;
    }

    await App._doSubmit(false);
  },

  /* ── LÓGICA CENTRAL DE ENVIO ── */
  async _doSubmit(forced) {
    if (State.submitted) return;

    const total   = State.shuffledQuestions.length;
    let correct   = 0;
    State.shuffledQuestions.forEach(q => {
      if (State.answers[q.id] === q.correct) correct++;
    });

    // Aplica penalidade de −5 pontos por 1º aviso
    // (2º aviso encerrou a prova, a nota conta com o que tinha + dedução cumulativa)
    const penalty     = Security.alertCount >= 1 ? 5 : 0;
    const rawScore    = correct;
    const finalScore  = Math.max(0, rawScore - penalty);

    // Monta objeto de respostas para o banco
    const answersForDB = {};
    State.shuffledQuestions.forEach((q, idx) => {
      answersForDB[`q${idx+1}_id${q.id}`] = {
        question: q.text.substring(0, 80) + (q.text.length > 80 ? '…' : ''),
        chosen:   State.answers[q.id] !== undefined ? q.options[State.answers[q.id]] : null,
        isCorrect: State.answers[q.id] === q.correct
      };
    });

    const loader  = document.getElementById('submit-loader');
    const btnSend = document.getElementById('btn-submit');
    if (!forced) {
      loader.classList.remove('hidden');
      btnSend.disabled = true;
    }

    try {
      // Dupla verificação no banco antes de salvar
      const alreadyDone = await DB.checkRegistration(State.student.registration);
      if (alreadyDone) {
        State.submitted = true;
        Security.stop();
        App._clearDraft();
        App._showDone('');
        return;
      }

      await DB.saveResult({
        name:            State.student.name,
        course:          State.student.course,
        registration:    State.student.registration,
        score:           finalScore,
        total_questions: total,
        correct_answers: correct,
        answers:         answersForDB,
        alerts:          Security.alertCount   // 0, 1 ou 2 — smallint, 2 bytes no banco
      });

      State.submitted = true;
      Security.stop();
      App._clearDraft();
      App._lockExam();
      App._showDone(finalScore, rawScore, penalty);
    } catch (e) {
      if (!forced) {
        showError('submit-error', 'Erro ao enviar: ' + (e.message || 'Tente novamente.'));
        loader.classList.add('hidden');
        btnSend.disabled = false;
      }
    }
  },

  /* ── BLOQUEAR PROVA após envio ── */
  _lockExam() {
    document.querySelectorAll('#exam-body input[type="radio"]').forEach(r => {
      r.disabled = true;
    });
    const btnSend = document.getElementById('btn-submit');
    if (btnSend) btnSend.style.display = 'none';
  },

  /* ── TELA DONE ── */
  _showDone(finalScore, rawScore, penalty) {
    let scoreText = '';
    if (finalScore !== '') {
      scoreText = `Nota: ${finalScore} / 20`;
      if (penalty > 0) {
        scoreText += `<br><small style="color:#c94f2c;font-size:.85em">Acertos: ${rawScore} — Penalidade: −${penalty} (saída detectada)</small>`;
      }
    }
    document.getElementById('done-score').innerHTML = scoreText;

    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('screen-done').classList.add('active');
    history.pushState(null, '', location.href);
    window.addEventListener('popstate', () => {
      history.pushState(null, '', location.href);
    });
  }
};

/* ═══════════════════════════════════════════
   ANTI-COLA — apenas na tela da prova
═══════════════════════════════════════════ */
document.addEventListener('contextmenu', e => {
  if (document.getElementById('screen-exam').classList.contains('active')) e.preventDefault();
});
document.addEventListener('copy', e => {
  if (document.getElementById('screen-exam').classList.contains('active')) e.preventDefault();
});
document.addEventListener('keydown', e => {
  if (document.getElementById('screen-exam').classList.contains('active')) {
    if ((e.ctrlKey && ['c','a','u','s','p'].includes(e.key.toLowerCase())) || e.key === 'F12') {
      e.preventDefault();
    }
  }
});

/* ═══════════════════════════════════════════
   INPUT: matrícula — só números
═══════════════════════════════════════════ */
document.getElementById('std-reg').addEventListener('input', function () {
  this.value = this.value.replace(/\D/g, '').slice(0, 11);
  document.getElementById('reg-counter').textContent = this.value.length + '/11';
});

/* ═══════════════════════════════════════════
   INIT — garante home como ponto de partida
═══════════════════════════════════════════ */
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-home').classList.add('active');

  const draft = App._loadDraft();
  if (draft) {
    if (draft.name)         document.getElementById('std-name').value   = draft.name;
    if (draft.course)       document.getElementById('std-course').value = draft.course;
    if (draft.registration) {
      document.getElementById('std-reg').value = draft.registration;
      document.getElementById('reg-counter').textContent = draft.registration.length + '/11';
    }
  }
});
