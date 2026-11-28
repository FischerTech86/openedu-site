const CONTEUDOS_POR_NIVEL = {
  fund1: [
    { icone: "book-open", cor: "#3b82f6", titulo: "Língua Portuguesa", topicos: ["Alfabetização e Leitura", "Escrita e Ortografia", "Interpretação de Textos"] },
    { icone: "plus", cor: "#60a5fa", titulo: "Matemática", topicos: ["Números e Operações", "Geometria Simples", "Medidas e Dinheiro"] },
    { icone: "sprout", cor: "#22c55e", titulo: "Ciências da Natureza", topicos: ["Corpo Humano e Saúde", "Meio Ambiente", "Fenômenos da Natureza"] },
    { icone: "hourglass", cor: "#f59e0b", titulo: "História e Geografia", topicos: ["Família, Tempo e Espaço", "Bairros, Cidades e Mapas", "Cidadania e Convivência"] }
  ],
  fund2: [
    { icone: "book-open", cor: "#3b82f6", titulo: "Língua Portuguesa", topicos: ["Gramática e Sintaxe", "Produção Textual", "Leitura e Gêneros"] },
    { icone: "calculator", cor: "#8b5cf6", titulo: "Matemática", topicos: ["Álgebra e Equações", "Geometria Plana e Espacial", "Estatística e Probabilidade"] },
    { icone: "flask-conical", cor: "#10b981", titulo: "Ciências", topicos: ["Biologia e Ecologia", "Física e Química Básicas", "Terra e Universo"] },
    { icone: "globe", cor: "#14b8a6", titulo: "História e Geografia", topicos: ["Brasil e História Geral", "Cartografia e Clima", "Geopolítica e Cidadania"] }
  ],
  medio: [
    { icone: "book-open", cor: "#3b82f6", titulo: "Linguagens e Literatura", topicos: ["Português e Escolas Literárias", "Redação e Interpretação", "Inglês, Arte e Ed. Física"] },
    { icone: "calculator", cor: "#8b5cf6", titulo: "Matemática", topicos: ["Funções e Álgebra", "Geometria e Trigonometria", "Estatística e Matemática Financeira"] },
    { icone: "flask-conical", cor: "#06b6d4", titulo: "Ciências da Natureza", topicos: ["Física (Mecânica, Calor e Eletricidade)", "Química (Átomos, Reações e Estequiometria)", "Biologia (Citologia, Genética e Ecologia)"] },
    { icone: "landmark", cor: "#f59e0b", titulo: "Ciências Humanas", topicos: ["História e Geografia", "Filosofia e Sociologia", "Atualidades e Cidadania"] }
  ],
  superior: [
    {
      tituloSecao: "Bacharelado",
      subtituloSecao: "Formação generalista e científica",
      cursos: [
        { icone: "cpu", cor: "#3b82f6", titulo: "Engenharias e Computação", topicos: ["Algoritmos e Estruturas", "Cálculo, Física e Circuitos", "Projetos e Engenharia"] },
        { icone: "heart-pulse", cor: "#ef4444", titulo: "Saúde e Biológicas", topicos: ["Anatomia e Fisiologia", "Bioquímica e Farmacologia", "Prática Clínica e Pesquisa"] }
      ]
    },
    {
      tituloSecao: "Licenciatura e Tecnólogo",
      subtituloSecao: "Docência e formação prática",
      cursos: [
        { icone: "graduation-cap", cor: "#8b5cf6", titulo: "Licenciaturas", topicos: ["Didática e Metodologias", "Fundamentos da Educação", "Prática de Ensino"] },
        { icone: "code-2", cor: "#06b6d4", titulo: "Tecnólogos (ADS, Gestão e Indústria)", topicos: ["Sistemas, Dados e Redes", "Gestão e Processos", "Aplicação Prática"] }
      ]
    }
  ]
};

const SIMBOLOS_ESTUDO = [
  "A", "B", "C", "D", "E", "F", "G", "H", "M", "N", "P", "Q", "S", "X", "Y", "Z",
  "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
  "+", "−", "×", "÷", "=", "π", "∑", "√", "Δ", "∞", "α", "β"
];

let nivelAtual = "fund1";
let materiaAtual = null;
let canalBoxAtual = "geral";

document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.add("dark");
  criarChuvaEstudo();
  verificarSessao();
  selecionarNivel("fund1", document.querySelector('.btn-nivel[data-nivel="fund1"]'));
  if (window.lucide) lucide.createIcons();
});

function criarChuvaEstudo() {
  const container = document.getElementById("fundo-estudo");
  if (!container) return;
  container.innerHTML = "";

  const total = 26;
  for (let i = 0; i < total; i++) {
    const el = document.createElement("span");
    el.className = "item-caindo";
    el.textContent = SIMBOLOS_ESTUDO[i % SIMBOLOS_ESTUDO.length];
    el.style.left = `${Math.round((i / total) * 100)}%`;
    el.style.animationDuration = `${8 + (i % 6) * 1.6}s`;
    el.style.animationDelay = `${-((i % 8) * 1.4)}s`;
    el.style.fontSize = `${16 + (i % 4) * 5}px`;
    container.appendChild(el);
  }
}

function alternarAuth(idBox) {
  ["box-login", "box-cadastro", "box-recuperar"].forEach(id => {
    const box = document.getElementById(id);
    if (box) box.style.display = id === idBox ? "flex" : "none";
  });
  const res = document.getElementById("resultado-recuperacao");
  if (res) {
    res.style.display = "none";
    res.textContent = "";
  }
}

function verificarSessao() {
  const usuarioAtivo = localStorage.getItem("gabaritei_user_ativo");
  const telaAuth = document.getElementById("tela-auth");
  const appPrincipal = document.getElementById("app-principal");

  if (!usuarioAtivo) {
    if (telaAuth) telaAuth.style.display = "flex";
    if (appPrincipal) appPrincipal.style.display = "none";
  } else {
    if (telaAuth) telaAuth.style.display = "none";
    if (appPrincipal) appPrincipal.style.display = "block";
    voltarParaMaterias();
    if (window.lucide) lucide.createIcons();
  }
}

function criarConta() {
  const usuario = document.getElementById("cad-usuario").value.trim().toLowerCase();
  const email = document.getElementById("cad-email").value.trim().toLowerCase();
  const senha = document.getElementById("cad-senha").value.trim();

  if (!usuario || !email || !senha) {
    alert("Preencha usuário, e-mail e senha.");
    return;
  }

  const contas = JSON.parse(localStorage.getItem("gabaritei_contas") || "{}");
  if (contas[usuario]) {
    alert("Esse usuário já existe.");
    return;
  }

  contas[usuario] = { email, senha };
  localStorage.setItem("gabaritei_contas", JSON.stringify(contas));
  localStorage.setItem("gabaritei_user_ativo", usuario);
  verificarSessao();
}

function fazerLogin() {
  const usuario = document.getElementById("login-usuario").value.trim().toLowerCase();
  const senha = document.getElementById("login-senha").value.trim();
  const contas = JSON.parse(localStorage.getItem("gabaritei_contas") || "{}");

  if (contas[usuario] && contas[usuario].senha === senha) {
    localStorage.setItem("gabaritei_user_ativo", usuario);
    verificarSessao();
  } else {
    alert("Usuário ou senha incorretos.");
  }
}

function exibirSenhaNaTela() {
  const usuario = document.getElementById("rec-usuario").value.trim().toLowerCase();
  const email = document.getElementById("rec-email").value.trim().toLowerCase();
  const res = document.getElementById("resultado-recuperacao");
  const contas = JSON.parse(localStorage.getItem("gabaritei_contas") || "{}");

  if (!usuario || !email) {
    alert("Digite seu nome de usuário e seu e-mail.");
    return;
  }
function criarCardCriadorIAHTML() {
  return `
    <div class="card-ia-criador" onclick="abrirTelaSecundaria('tela-criador-ia')">
      <span class="badge-ia">IA GABARITEI</span>
      <h3><i data-lucide="sparkles" style="color: #60a5fa;"></i>Criar Matéria ou Curso</h3>
      <ul>
        <li>Qualquer tema, disciplina ou curso livre</li>
        <li>Gera Explicações, Perguntas e Provas</li>
        <li>Salva no seu painel por usuário</li>
      </ul>
    </div>
  `;
}

function criarCardDisciplinaHTML(item) {
  const topicosHTML = item.topicos.map(t => `<li>${t}</li>`).join("");
  const payload = encodeURIComponent(JSON.stringify(item));
  return `
    <div class="card-disciplina" onclick="abrirMateriaTelaCheia('${payload}')">
      <h3><i data-lucide="${item.icone}" style="color: ${item.cor};"></i>${item.titulo}</h3>
      <ul>${topicosHTML}</ul>
    </div>
  `;
}

function selecionarNivel(nivel, botaoClicado) {
  nivelAtual = nivel;
  document.querySelectorAll(".btn-nivel").forEach(btn => btn.classList.remove("ativo"));
  if (botaoClicado) botaoClicado.classList.add("ativo");

  const grade = document.getElementById("grade-conteudos");
  const dados = CONTEUDOS_POR_NIVEL[nivel];
  if (!grade || !dados) return;

  if (nivel === "superior") {
    grade.innerHTML = dados.map(grupo => `
      <h2 class="titulo-categoria-superior">${grupo.tituloSecao} — <span>${grupo.subtituloSecao}</span></h2>
      <div class="grid-cards">
        ${grupo.cursos.map(criarCardDisciplinaHTML).join("")}
        ${criarCardCriadorIAHTML()}
      </div>
    `).join("");
  } else {
    grade.innerHTML = `
      <div class="grid-cards">
        ${dados.map(criarCardDisciplinaHTML).join("")}
        ${criarCardCriadorIAHTML()}
      </div>
    `;
  }

  renderizarMateriasIA();
  if (window.lucide) lucide.createIcons();
}

function chaveUsuario(prefixo) {
  const user = localStorage.getItem("gabaritei_user_ativo") || "convidado";
  return `gabaritei_${prefixo}_${user}`;
}

function salvarMateriaCriadaIA() {
  const titulo = document.getElementById("ia-nome-tema").value.trim();
  const topicosBrutos = document.getElementById("ia-topicos").value.trim();
  if (!titulo) {
    alert("Digite o nome da matéria ou curso.");
    return;
  }

  const topicos = topicosBrutos
    ? topicosBrutos.split(",").map(t => t.trim()).filter(Boolean)
    : ["Conceitos Essenciais", "Aplicação Prática", "Revisão e Exercícios"];

  const lista = JSON.parse(localStorage.getItem(chaveUsuario("materias_ia")) || "[]");
  lista.push({
    icone: "sparkles",
    cor: "#60a5fa",
    titulo,
    topicos,
    criadaPorIA: true
  });

  localStorage.setItem(chaveUsuario("materias_ia"), JSON.stringify(lista));
  document.getElementById("ia-nome-tema").value = "";
  document.getElementById("ia-topicos").value = "";
  voltarParaMaterias();
}

function renderizarMateriasIA() {
  const alvo = document.getElementById("lista-materias-ia");
  if (!alvo) return;
  const lista = JSON.parse(localStorage.getItem(chaveUsuario("materias_ia")) || "[]");

  if (!lista.length) {
    alvo.innerHTML = "";
    return;
  }

  alvo.innerHTML = `
    <h2 class="titulo-categoria-superior">Minhas Matérias e Cursos Criados com IA</h2>
    <div class="grid-cards">${lista.map(criarCardDisciplinaHTML).join("")}</div>
  `;
}

function esconderTodasTelasApp() {
  ["tela-materias", "tela-materia-detalhe", "tela-criador-ia", "tela-agenda", "tela-gabaritei-box"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = "none";
  });
}

function voltarParaMaterias() {
  esconderTodasTelasApp();
  const telaMaterias = document.getElementById("tela-materias");
  if (telaMaterias) telaMaterias.style.display = "block";
  renderizarMateriasIA();
  if (window.lucide) lucide.createIcons();
}

function abrirTelaSecundaria(idTela) {
  esconderTodasTelasApp();
  const tela = document.getElementById(idTela);
  if (tela) tela.style.display = "block";

  if (idTela === "tela-agenda") renderizarAgenda();
  if (idTela === "tela-gabaritei-box") selecionarCanalBox(canalBoxAtual);
  if (window.lucide) lucide.createIcons();
}

function abrirMateriaTelaCheia(payloadCodificado) {
  materiaAtual = JSON.parse(decodeURIComponent(payloadCodificado));
  esconderTodasTelasApp();
  document.getElementById("tela-materia-detalhe").style.display = "block";
  document.getElementById("titulo-materia-atual").textContent = materiaAtual.titulo;
  trocarAbaEstudo("explicacoes");
}

function trocarAbaEstudo(aba) {
  const box = document.getElementById("conteudo-aba-estudo");
  if (!box || !materiaAtual) return;
  const topicosTexto = materiaAtual.topicos.join(", ");

  if (aba === "explicacoes") {
    box.innerHTML = `
      <h3>Explicações — ${materiaAtual.titulo}</h3>
      <p><strong>Tópicos-chave:</strong> ${topicosTexto}</p>
      <p>Para aprofundar <strong>${materiaAtual.titulo}</strong>, conecte aqui sua integração de IA real (ou API de LLM) enviando o tema, o nível e o foco desejado com analogias, exemplos práticos e passo a passo.</p>
    `;
  } else if (aba === "perguntas") {
    box.innerHTML = `
      <h3>Perguntas e Tira-Dúvidas — ${materiaAtual.titulo}</h3>
      <textarea id="campo-duvida-ia" rows="4" placeholder="Escreva qualquer dúvida sobre ${materiaAtual.titulo}..."></textarea>
      <button type="button" class="btn-azul" onclick="enviarDuvidaEstudo()">Enviar Pergunta</button>
      <div id="resposta-duvida-ia"></div>
    `;
  } else {
    box.innerHTML = `
      <h3>Provas e Simulados — ${materiaAtual.titulo}</h3>
      <p>Base de estudo: ${topicosTexto}.</p>
      <button type="button" class="btn-azul" onclick="gerarSimuladoBase()">Gerar Questão de Prática</button>
      <div id="area-simulado-ia"></div>
    `;
  }
}

function enviarDuvidaEstudo() {
  const texto = document.getElementById("campo-duvida-ia").value.trim();
  const saida = document.getElementById("resposta-duvida-ia");
  if (!texto || !saida) return;
  saida.innerHTML = `<p><strong>Sua dúvida:</strong> ${texto}</p><p>Ligue sua rota de IA/LLM nesta função para retornar a resposta técnica completa em tempo real.</p>`;
}

function gerarSimuladoBase() {
  const area = document.getElementById("area-simulado-ia");
  if (!area || !materiaAtual) return;
  area.innerHTML = `<p><strong>Simulado de ${materiaAtual.titulo}:</strong> Conecte sua integração de IA para gerar questões inéditas com distratores realistas e correção comentada.</p>`;
}

function adicionarTarefaAgenda() {
  const tarefa = document.getElementById("agenda-tarefa").value.trim();
  const data = document.getElementById("agenda-data").value;
  if (!tarefa) return;

  const itens = JSON.parse(localStorage.getItem(chaveUsuario("agenda")) || "[]");
  itens.push({ tarefa, data, feita: false });
  localStorage.setItem(chaveUsuario("agenda"), JSON.stringify(itens));
  document.getElementById("agenda-tarefa").value = "";
  renderizarAgenda();
}

function alternarTarefaAgenda(index) {
  const itens = JSON.parse(localStorage.getItem(chaveUsuario("agenda")) || "[]");
  if (!itens[index]) return;
  itens[index].feita = !itens[index].feita;
  localStorage.setItem(chaveUsuario("agenda"), JSON.stringify(itens));
  renderizarAgenda();
}

function renderizarAgenda() {
  const lista = document.getElementById("lista-agenda");
  if (!lista) return;
  const itens = JSON.parse(localStorage.getItem(chaveUsuario("agenda")) || "[]");

  if (!itens.length) {
    lista.innerHTML = "<li>Nenhuma atividade agendada ainda. Adicione uma meta acima.</li>";
    return;
  }

  lista.innerHTML = itens.map((item, idx) => `
    <li>
      <label style="cursor:pointer;">
        <input type="checkbox" ${item.feita ? "checked" : ""} onchange="alternarTarefaAgenda(${idx})">
        <span style="${item.feita ? "text-decoration:line-through;opacity:0.65;" : ""}">
          ${item.tarefa} ${item.data ? `(${item.data.replace("T", " ")})` : ""}
        </span>
      </label>
    </li>
  `).join("");
}

function selecionarCanalBox(canal) {
  canalBoxAtual = canal;
  renderizarMensagensBox();
}

function enviarComEnterBox(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    enviarMensagemBox();
  }
}

function enviarMensagemBox() {
  const input = document.getElementById("input-mensagem-box");
  const texto = input ? input.value.trim() : "";
  if (!texto) return;

  const autor = localStorage.getItem("gabaritei_user_ativo") || "aluno";
  const chave = `gabaritei_box_${canalBoxAtual}`;
  const msgs = JSON.parse(localStorage.getItem(chave) || "[]");
  msgs.push({ autor, texto, hora: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) });
  localStorage.setItem(chave, JSON.stringify(msgs));
  input.value = "";
  renderizarMensagensBox();
}

function renderizarMensagensBox() {
  const box = document.getElementById("mensagens-box");
  if (!box) return;
  const msgs = JSON.parse(localStorage.getItem(`gabaritei_box_${canalBoxAtual}`) || "[]");

  if (!msgs.length) {
    box.innerHTML = `<p>Canal <strong>#${canalBoxAtual}</strong> pronto. Nenhuma mensagem ainda — envie a primeira acima.</p>`;
    return;
  }

  box.innerHTML = msgs.map(m => `
    <div><strong>@${m.autor}</strong> <small>(${m.hora})</small>: ${m.texto}</div>
  `).join("");
  box.scrollTop = box.scrollHeight;
}

  const conta = contas[usuario];
  if (!conta || conta.email !== email) {
    alert("Usuário ou e-mail não conferem com a base salva.");
    return;
  }

  if (res) {
    res.style.display = "block";
    res.innerHTML = `Sua senha cadastrada para <strong>${usuario}</strong> é: <strong>${conta.senha}</strong>`;
  }
}

function sair() {
  localStorage.removeItem("gabaritei_user_ativo");
  verificarSessao();
}
