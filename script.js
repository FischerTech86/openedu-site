// DADOS DAS SÉRIES (1º ANO FUND I ATÉ 3º ANO ENSINO MÉDIO)
const ciclos = {
  fund1: ["1º Ano", "2º Ano", "3º Ano", "4º Ano", "5º Ano"],
  fund2: ["6º Ano", "7º Ano", "8º Ano", "9º Ano"],
  medio: ["1º Ano EM", "2º Ano EM", "3º Ano EM"]
};

const materiasPorCiclo = {
  fund1: [
    { nome: "Língua Portuguesa", icone: "📖", progresso: 60 },
    { nome: "Matemática", icone: "🔢", progresso: 45 },
    { nome: "Ciências", icone: "🌱", progresso: 30 },
    { nome: "História", icone: "🏛️", progresso: 20 },
    { nome: "Geografia", icone: "🌎", progresso: 50 },
    { nome: "Artes & Inglês", icone: "🎨", progresso: 10 }
  ],
  fund2: [
    { nome: "Português & Redação", icone: "✍️", progresso: 70 },
    { nome: "Matemática", icone: "📐", progresso: 55 },
    { nome: "Ciências Naturais", icone: "🔬", progresso: 40 },
    { nome: "História", icone: "📜", progresso: 65 },
    { nome: "Geografia", icone: "🗺️", progresso: 35 },
    { nome: "Inglês", icone: "🇬🇧", progresso: 50 }
  ],
  medio: [
    { nome: "Matemática", icone: "📊", progresso: 40 },
    { nome: "Física", icone: "⚛️", progresso: 25 },
    { nome: "Química", icone: "🧪", progresso: 30 },
    { nome: "Biologia", icone: "🧬", progresso: 50 },
    { nome: "Português & Literatura", icone: "📚", progresso: 60 },
    { nome: "Redação Nota 1000", icone: "✍️", progresso: 75 },
    { nome: "História", icone: "🏺", progresso: 45 },
    { nome: "Geografia", icone: "🌐", progresso: 35 },
    { nome: "Filosofia & Sociologia", icone: "🧠", progresso: 20 }
  ]
};

// Armazena cursos extras criados pelo usuário via IA
let materiasExtras = [];
let cicloAtual = "fund1";
let serieAtual = "1º Ano";
let materiaSelecionada = null;

// INICIALIZAÇÃO
document.addEventListener("DOMContentLoaded", () => {
  renderizarSeries();
  renderizarMaterias();

  // Botões de Ciclo
  document.querySelectorAll(".cycle-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cycle-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      cicloAtual = btn.dataset.cycle;
      serieAtual = ciclos[cicloAtual][0];
      renderizarSeries();
      renderizarMaterias();
    });
  });

  // Alternar Modo Escuro
  document.getElementById("theme-toggle").addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    document.getElementById("theme-toggle").textContent = isDark ? "☀️ Modo Claro" : "🌙 Modo Escuro";
  });

  // Abas internas da Matéria (Explicações, Vídeos, Lições, Provas)
  document.querySelectorAll(".ctab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".ctab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderizarConteudoAba(btn.dataset.tab);
    });
  });
});

function renderizarSeries() {
  const container = document.getElementById("grade-tabs");
  container.innerHTML = "";
  ciclos[cicloAtual].forEach(serie => {
    const btn = document.createElement("button");
    btn.className = `grade-btn ${serie === serieAtual ? "active" : ""}`;
    btn.textContent = serie;
    btn.onclick = () => {
      serieAtual = serie;
      renderizarSeries();
      renderizarMaterias();
    };
    container.appendChild(btn);
  });
}

function renderizarMaterias() {
  const grid = document.getElementById("subjects-grid");
  grid.innerHTML = "";

  const lista = [...materiasPorCiclo[cicloAtual], ...materiasExtras];

  lista.forEach(mat => {
    const card = document.createElement("div");
    card.className = "subject-card";
    card.innerHTML = `
      <div>
        <div class="subject-icon">${mat.icone}</div>
        <h3>${mat.nome}</h3>
        <p>${mat.extra ? "Curso Personalizado via IA" : serieAtual}</p>
      </div>
      <div>
        <div class="progress-bar"><div class="progress-fill" style="width:${mat.progresso}%"></div></div>
        <button class="btn-study">Abrir Matéria</button>
      </div>
    `;
    card.onclick = () => abrirMateria(mat);
    grid.appendChild(card);
  });

  // ÚLTIMO BLOCO FIXO: + ADICIONAR MATÉRIA / CURSO COM IA
  const addCard = document.createElement("div");
  addCard.className = "subject-card add-card";
  addCard.innerHTML = `
    <div class="add-plus">+</div>
    <h3>Adicionar Matéria ou Curso</h3>
    <p>Não encontrou o que procura? Crie com IA conectada à internet.</p>
  `;
  addCard.onclick = () => abrirModalIA();
  grid.appendChild(addCard);
}

function abrirMateria(mat) {
  materiaSelecionada = mat;
  document.getElementById("view-grade").classList.remove("active");
  document.getElementById("view-subject-detail").classList.add("active");

  document.getElementById("detail-title").textContent = mat.nome;
  document.getElementById("detail-subtitle").textContent = mat.extra ? "Trilha gerada sob demanda via Web" : `Grade Curricular • ${serieAtual}`;

  // Reseta para a primeira aba (Explicações)
  document.querySelectorAll(".ctab-btn").forEach(b => b.classList.remove("active"));
  document.querySelector('.ctab-btn[data-tab="explicacoes"]').classList.add("active");
  renderizarConteudoAba("explicacoes");
}

function voltarParaGrade() {
  document.getElementById("view-subject-detail").classList.remove("active");
  document.getElementById("view-grade").classList.add("active");
}

function renderizarConteudoAba(aba) {
  const body = document.getElementById("tab-body");
  const nome = materiaSelecionada.nome;

  if (aba === "explicacoes") {
    body.innerHTML = `
      <h3>📘 Explicação Detalhada: ${nome}</h3>
      <p style="margin-top:10px;">Este conteúdo foi estruturado a partir de fontes educacionais verificadas na internet para <strong>${serieAtual}</strong>. Aqui o aluno encontra resumos objetivos, conceitos-chave e exemplos práticos atualizados.</p>
      <div class="source-box">
        <strong>🌐 Fontes consultadas em tempo real:</strong> Portal MEC / BNCC, Brasil Escola e artigos acadêmicos indexados.
      </div>
    `;
  } else if (aba === "videos") {
    body.innerHTML = `
      <h3>🎥 Videoaulas Recomendadas: ${nome}</h3>
      <p style="margin-top:10px;">A IA selecionou os melhores vídeos didáticos disponíveis na web sobre este tema:</p>
      <ul style="margin: 15px 0 0 20px;">
        <li>▶️ <strong>Aula 01:</strong> Introdução e conceitos fundamentais de ${nome} (12 min)</li>
        <li>▶️ <strong>Aula 02:</strong> Resolução de exercícios passo a passo (18 min)</li>
        <li>▶️ <strong>Aula 03:</strong> Revisão rápida para provas (08 min)</li>
      </ul>
    `;
  } else if (aba === "licoes") {
    body.innerHTML = `
      <h3>✍️ Lições Práticas e Fixação: ${nome}</h3>
      <p style="margin-top:10px;">Complete as etapas abaixo para consolidar seu aprendizado:</p>
      <div style="margin-top:15px; padding:15px; border:1px solid var(--border); border-radius:8px;">
        <p><strong>Lição 1:</strong> Leitura guiada e flashcards de memorização.</p>
        <p style="margin-top:8px;"><strong>Lição 2:</strong> 5 exercícios interativos com dica imediata.</p>
      </div>
    `;
  } else if (aba === "provas") {
    body.innerHTML = `
      <h3>📋 Simulado e Prova Oficial: ${nome}</h3>
      <p style="margin-top:10px;">Avaliação gerada dinamicamente com questões reais de provas e vestibulares sobre <strong>${nome}</strong>.</p>
      <button class="btn-confirm" style="margin-top:15px;" onclick="alert('Iniciando prova cronometrada de ${nome}...')">Iniciar Prova (10 Questões)</button>
    `;
  }
}

// FUNÇÕES DO MODAL DE IA
function abrirModalIA() {
  document.getElementById("ia-modal").classList.add("open");
  document.getElementById("new-subject-input").focus();
}

function fecharModalIA() {
  document.getElementById("ia-modal").classList.remove("open");
  document.getElementById("new-subject-input").value = "";
}

function criarMateriaComIA() {
  const input = document.getElementById("new-subject-input").value.trim();
  if (!input) {
    alert("Digite o nome da matéria ou curso que deseja criar!");
    return;
  }

  materiasExtras.push({
    nome: input,
    icone: "🤖",
    progresso: 0,
    extra: true
  });

  fecharModalIA();
  renderizarMaterias();
}
