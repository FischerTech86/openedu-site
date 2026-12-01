const SIMBOLOS_ESTUDO = [
  "A", "B", "C", "D", "E", "F", "G", "H", "M", "N", "P", "Q", "S", "X", "Y", "Z",
  "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
  "+", "−", "×", "÷", "=", "π", "∑", "√", "Δ", "∞", "α", "β", "H₂O", "E=mc²"
];

const NIVEIS_DADOS = {
  fund1: {
    rotulo: "Ensino Fundamental I",
    materias: [
      { nome: "Alfabetização e Letramento", icone: "🧠" },
      { nome: "Tabuada e Matemática Ilustrada", icone: "🧮" },
      { nome: "Descoberta das Ciências", icone: "🌍" },
      { nome: "Leitura de Contos e Interpretação", icone: "📖" },
      { nome: "Jogos de Raciocínio Lógico", icone: "🧩" },
      { nome: "Introdução à História e Linhas do Tempo", icone: "⏳" },
      { nome: "Mapas, Climas e Regiões", icone: "🗺️" },
      { nome: "Educação Financeira e Poupança", icone: "🪙" }
    ]
  },
  fund2: {
    rotulo: "Ensino Fundamental II",
    materias: [
      { nome: "Língua Portuguesa", icone: "📘" },
      { nome: "Matemática", icone: "📐" },
      { nome: "Ciências da Natureza", icone: "🧪" },
      { nome: "História", icone: "🏛️" },
      { nome: "Geografia", icone: "🌐" },
      { nome: "Língua Inglesa", icone: "🗣️" },
      { nome: "Artes", icone: "🎨" },
      { nome: "Ensino Religioso", icone: "🕊️" }
    ]
  },
  medio: {
    rotulo: "Ensino Médio",
    materias: [
      { nome: "Língua Portuguesa e Literatura", icone: "📚" },
      { nome: "Matemática e Suas Tecnologias", icone: "📊" },
      { nome: "Física", icone: "⚡" },
      { nome: "Química", icone: "⚗️" },
      { nome: "Biologia", icone: "🧬" },
      { nome: "História Geral e do Brasil", icone: "🏺" },
      { nome: "Geografia e Atualidades", icone: "🧭" },
      { nome: "Filosofia e Sociologia", icone: "🦉" }
    ]
  },
  superior: {
    rotulo: "Ensino Superior - Graduação",
    materias: [
      { nome: "Cálculo Diferencial e Integral", icone: "∫" },
      { nome: "Algoritmos e Estrutura de Dados", icone: "💻" },
      { nome: "Metodologia Científica", icone: "🔬" },
      { nome: "Direito Constitucional", icone: "⚖️" },
      { nome: "Administração e Gestão", icone: "📈" },
      { nome: "Anatomia e Fisiologia", icone: "🩺" }
    ]
  }
};

let nivelAtual = "fund1";
let materiaAtual = "";
let tipoItemAtual = "padrao";
let modoAtual = "Provas";
let dificuldadeAtual = "facil";
let respostasMarcadas = {};
let modoSalvarIA = "bloco_completo";
let imagemEnviadaDataUrl = "";
let rascunhoIAGerado = null;

document.addEventListener("DOMContentLoaded", () => {
  criarChuvaEstudo();
  verificarSessaoInicial();
});

function verificarSessaoInicial() {
  const ativo = localStorage.getItem("gabaritei_user_ativo");
  atualizarSeloVisitante();
  if (ativo) {
    mostrarPainelInterno();
  } else {
    mostrarTelaAuth();
  }
}

function atualizarSeloVisitante() {
  const el = document.getElementById("status-visitante-texto");
  if (!el) return;
  const ativo = localStorage.getItem("gabaritei_user_ativo");
  el.textContent = ativo ? ativo : "Visitante";
}

function mostrarTelaAuth() {
  const auth = document.getElementById("tela-auth");
  const painel = document.getElementById("painel-interno");
  if (auth) auth.style.display = "flex";
  if (painel) painel.style.display = "none";
}

function mostrarPainelInterno() {
  const auth = document.getElementById("tela-auth");
  const painel = document.getElementById("painel-interno");
  if (auth) auth.style.display = "none";
  if (painel) painel.style.display = "block";
  renderizarDisciplinas(nivelAtual);
}

function sairDoSistema() {
  localStorage.removeItem("gabaritei_user_ativo");
  atualizarSeloVisitante();
  alternarAuth("box-login");
  mostrarTelaAuth();
}

function criarChuvaEstudo() {
  const container = document.getElementById("fundo-estudo");
  if (!container) return;
  container.innerHTML = "";

  const total = 26;
  for (let i = 0; i < total; i++) {
    const item = document.createElement("span");
    item.className = "item-caindo";
    item.textContent = SIMBOLOS_ESTUDO[i % SIMBOLOS_ESTUDO.length];
    item.style.left = `${Math.round((i / total) * 100)}%`;
    item.style.animationDuration = `${8 + (i % 6) * 1.5}s`;
    item.style.animationDelay = `${-((i % 8) * 1.3)}s`;
    item.style.fontSize = `${15 + (i % 4) * 5}px`;
    container.appendChild(item);
  }
}

function mostrarAviso(idElemento, texto) {
  const el = document.getElementById(idElemento);
  if (!el) return;
  el.style.display = "block";
  el.innerHTML = texto;
}

function alternarAuth(idBox) {
  ["box-login", "box-cadastro", "box-recuperar"].forEach(id => {
    const box = document.getElementById(id);
    if (box) box.style.display = id === idBox ? "flex" : "none";
  });

  ["msg-login", "msg-cadastro", "resultado-recuperacao"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.style.display = "none";
      el.textContent = "";
    }
  });
}

function getContas() {
  return JSON.parse(localStorage.getItem("gabaritei_contas") || "{}");
}

function salvarContas(contas) {
  localStorage.setItem("gabaritei_contas", JSON.stringify(contas));
}

function getUsuarioAlvo() {
  const ativo = localStorage.getItem("gabaritei_user_ativo");
  if (ativo) return ativo;
  const contas = getContas();
  const chaves = Object.keys(contas);
  return chaves.length ? chaves[0] : null;
}

function garantirEstruturaConta(conta, usuario) {
  if (!conta.perfil) {
    conta.perfil = {
      nomeExibicao: usuario,
      arroba: `@${usuario}`,
      avatar: "",
      foco: "ENEM"
    };
  }
  if (!conta.oauth) {
    conta.oauth = { google: false, apple: false };
  }
  if (!conta.doisFatores) {
    conta.doisFatores = "desativado";
  }
  if (!conta.notificacoes) {
    conta.notificacoes = { login: true, estudo: true };
  }
  if (!Array.isArray(conta.sessoes) || !conta.sessoes.length) {
    conta.sessoes = [
      { id: "atual", dispositivo: "Navegador Atual - Sessão Ativa", atual: true },
      { id: "disp2", dispositivo: "Chrome no Windows - São Paulo", atual: false },
      { id: "disp3", dispositivo: "Safari no Mobile - Biblioteca", atual: false }
    ];
  }
  return conta;
}

function criarConta() {
  const usuario = document.getElementById("cad-usuario").value.trim().toLowerCase();
  const email = document.getElementById("cad-email").value.trim().toLowerCase();
  const senha = document.getElementById("cad-senha").value.trim();

  if (!usuario || !email || !senha) {
    mostrarAviso("msg-cadastro", "Preencha nome de usuário, e-mail e senha.");
    return;
  }

  const contas = getContas();
  if (contas[usuario]) {
    mostrarAviso("msg-cadastro", "Este nome de usuário já está cadastrado.");
    return;
  }

  contas[usuario] = garantirEstruturaConta({ email, senha }, usuario);
  salvarContas(contas);
  localStorage.setItem("gabaritei_user_ativo", usuario);
  atualizarSeloVisitante();
  mostrarPainelInterno();
}

function fazerLogin() {
  const usuario = document.getElementById("login-usuario").value.trim().toLowerCase();
  const senha = document.getElementById("login-senha").value.trim();
  const contas = getContas();

  if (!usuario || !senha) {
    mostrarAviso("msg-login", "Digite seu usuário e senha.");
    return;
  }

  if (contas[usuario] && contas[usuario].senha === senha) {
    contas[usuario] = garantirEstruturaConta(contas[usuario], usuario);
    salvarContas(contas);
    localStorage.setItem("gabaritei_user_ativo", usuario);
    atualizarSeloVisitante();
    mostrarPainelInterno();
  } else {
    mostrarAviso("msg-login", "Usuário ou senha incorretos.");
  }
}

function recuperarSenha() {
  const usuario = document.getElementById("rec-usuario").value.trim().toLowerCase();
  const email = document.getElementById("rec-email").value.trim().toLowerCase();
  const contas = getContas();

  if (!usuario || !email) {
    mostrarAviso("resultado-recuperacao", "Informe o nome de usuário e o e-mail cadastrado.");
    return;
  }

  const conta = contas[usuario];
  if (!conta || conta.email !== email) {
    mostrarAviso("resultado-recuperacao", "Usuário ou e-mail não encontrados.");
    return;
  }

  mostrarAviso("resultado-recuperacao", `Sua senha para <strong>${usuario}</strong> é: <strong>${conta.senha}</strong>`);
}

/* ITENS CRIADOS PELA IA POR NÍVEL */
function chaveItensCriados(nivel) {
  return `gabaritei_itens_ia_${nivel}`;
}

function getItensCriados(nivel) {
  return JSON.parse(localStorage.getItem(chaveItensCriados(nivel)) || "[]");
}

function salvarItensCriados(nivel, lista) {
  localStorage.setItem(chaveItensCriados(nivel), JSON.stringify(lista));
}

function selecionarNivel(nivel, botaoEl) {
  nivelAtual = nivel;
  document.querySelectorAll(".btn-nivel").forEach(btn => btn.classList.remove("ativo"));
  if (botaoEl) botaoEl.classList.add("ativo");
  renderizarDisciplinas(nivel);
}

function renderizarDisciplinas(nivel) {
  const grid = document.getElementById("grid-disciplinas");
  if (!grid) return;

  const dados = NIVEIS_DADOS[nivel] || NIVEIS_DADOS.fund1;
  const criados = getItensCriados(nivel);

  const todas = [
    ...dados.materias.map(m => ({ ...m, tipoItem: "padrao" })),
    ...criados.map(item => ({
      nome: item.nome,
      icone: item.icone || (item.tipoItem === "tema_unico" ? "💡" : "📘"),
      tipoItem: item.tipoItem || "bloco_completo"
    }))
  ];

  const cardsHtml = todas
    .map(m => {
      let badge = "";
      if (m.tipoItem === "tema_unico") badge = `<span class="badge-tipo-item">Tema Único</span>`;
      else if (m.tipoItem === "bloco_completo") badge = `<span class="badge-tipo-item">Bloco IA</span>`;

      const nomeEscapado = m.nome.replace(/'/g, "\\'");
      return `
        <button type="button" class="card-materia" onclick="aoClicarDisciplina('${nomeEscapado}', '${m.tipoItem}')">
          <span class="card-materia-icone">${m.icone || "📘"}</span>
          <span>${m.nome}</span>
          ${badge}
        </button>
      `;
    })
    .join("");

  const blocoAdicionar = `
    <button type="button" id="btn-adicionar-materia-curso" class="card-materia card-adicionar-bloco">
      <span class="card-materia-icone">➕</span>
      <span>Adicionar Matéria ou Curso</span>
    </button>
  `;

  grid.innerHTML = cardsHtml + blocoAdicionar;

  const btnAdd = document.getElementById("btn-adicionar-materia-curso");
  if (btnAdd) {
    btnAdd.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      abrirConstrutorIA("bloco_completo");
    });
  }
}

function abrirConstrutorIA(modoPadrao) {
  const telaIA = document.getElementById("tela-cheia-ia");
  if (!telaIA) return;

  const dadosNivel = NIVEIS_DADOS[nivelAtual] || NIVEIS_DADOS.fund1;
  const tituloTopo = document.getElementById("ia-titulo-topo");
  const subTopo = document.getElementById("ia-sub-topo");
  const temaInput = document.getElementById("ia-tema-input");

  if (tituloTopo) tituloTopo.textContent = "✨ Estúdio IA • Novo Bloco ou Tema";
  if (subTopo) subTopo.textContent = `Nível selecionado: ${dadosNivel.rotulo}`;
  if (temaInput) temaInput.value = "";

  selecionarModoSalvarIA(modoPadrao || "bloco_completo");
  rascunhoIAGerado = null;
  removerImagemIA();
  resetarPreviaVaziaIA();

  telaIA.style.display = "block";
}

function fecharTelaCheiaIA() {
  const telaIA = document.getElementById("tela-cheia-ia");
  if (telaIA) telaIA.style.display = "none";
}

function selecionarModoSalvarIA(modo) {
  modoSalvarIA = modo;
  const bBloco = document.getElementById("opt-bloco-completo");
  const bTema = document.getElementById("opt-tema-unico");
  if (bBloco) bBloco.classList.toggle("selecionada", modo === "bloco_completo");
  if (bTema) bTema.classList.toggle("selecionada", modo === "tema_unico");
}

function resetarPreviaVaziaIA() {
  const resEl = document.getElementById("ia-resultado-conteudo");
  if (!resEl) return;
  resEl.className = "estudio-previa-vazia";
  resEl.innerHTML = `
    <div class="previa-ilustracao" aria-hidden="true">
      <div class="ilustra-doc">
        <span></span><span></span><span></span>
      </div>
      <div class="ilustra-varinha">🪄✦</div>
      <div class="ilustra-ideia">💭</div>
    </div>

    <p class="previa-texto-vazio">
      O resumo e as questões geradas pela IA aparecerão aqui após clicar em "Gerar com IA".
    </p>

    <div class="previa-grade-rascunho" aria-hidden="true">
      <div class="rascunho-bloco">
        <div class="rascunho-linhas">
          <span class="r-ponto"></span><span class="r-barra"></span>
        </div>
        <div class="rascunho-linhas">
          <span class="r-ponto"></span><span class="r-barra"></span>
        </div>
        <div class="rascunho-linhas">
          <span class="r-ponto"></span><span class="r-barra"></span>
        </div>
      </div>
      <div class="rascunho-bloco">
        <div class="rascunho-linhas">
          <span class="r-quad"></span><span class="r-barra longa"></span>
        </div>
        <div class="rascunho-linhas">
          <span class="r-barra"></span>
        </div>
        <div class="rascunho-linhas">
          <span class="r-quad"></span><span class="r-barra longa"></span>
        </div>
      </div>
    </div>
  `;
}

function aoArrastarSobreDropzone(event) {
  event.preventDefault();
  const dz = document.getElementById("ia-dropzone");
  if (dz) dz.classList.add("arrastando");
}

function aoSairDropzone() {
  const dz = document.getElementById("ia-dropzone");
  if (dz) dz.classList.remove("arrastando");
}

function aoSoltarNaDropzone(event) {
  event.preventDefault();
  aoSairDropzone();
  const arquivo = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
  if (arquivo) carregarArquivoImagemIA(arquivo);
}

function preVisualizarImagemIA(event) {
  const arquivo = event.target.files && event.target.files[0];
  if (arquivo) carregarArquivoImagemIA(arquivo);
}

function carregarArquivoImagemIA(arquivo) {
  const leitor = new FileReader();
  leitor.onload = () => {
    imagemEnviadaDataUrl = String(leitor.result || "");
    const wrap = document.getElementById("ia-preview-wrap");
    const img = document.getElementById("ia-preview-img");
    const btnRem = document.getElementById("btn-remover-img-estudio");
    if (img) img.src = imagemEnviadaDataUrl;
    if (wrap) wrap.style.display = "flex";
    if (btnRem) btnRem.style.display = "inline-block";
  };
  leitor.readAsDataURL(arquivo);
}

function removerImagemIA() {
  imagemEnviadaDataUrl = "";
  const input = document.getElementById("ia-imagem-input");
  const wrap = document.getElementById("ia-preview-wrap");
  const img = document.getElementById("ia-preview-img");
  const btnRem = document.getElementById("btn-remover-img-estudio");
  if (input) input.value = "";
  if (img) img.src = "";
  if (wrap) wrap.style.display = "none";
  if (btnRem) btnRem.style.display = "none";
}

function gerarComInteligenciaArtificial() {
  const nomeDigitado = document.getElementById("ia-tema-input").value.trim();
  const nomeFinal = nomeDigitado || (imagemEnviadaDataUrl ? "Conteúdo da Imagem Enviada" : "");

  if (!nomeFinal) {
    alert("Escreva um tema do estudo ou selecione uma imagem.");
    return;
  }

  const dadosNivel = NIVEIS_DADOS[nivelAtual] || NIVEIS_DADOS.fund1;
  const temImagem = Boolean(imagemEnviadaDataUrl);

  const resumoIA = temImagem
    ? `Resumo gerado pela IA para "${nomeFinal}" (${dadosNivel.rotulo}) com base na imagem selecionada: identifique os pontos principais da foto e relacione com o conteúdo.`
    : `Resumo gerado pela IA para "${nomeFinal}" (${dadosNivel.rotulo}): revise o conceito central, os exemplos práticos e faça questões de fixação para consolidar o aprendizado.`;

  const questaoIA = `1. Em estudos sobre "${nomeFinal}" (${dadosNivel.rotulo}), qual é a melhor forma de consolidar o conteúdo? Resposta correta: associar a teoria a exemplos práticos e revisar com perguntas.`;

  rascunhoIAGerado = {
    nome: nomeFinal,
    tipoItem: modoSalvarIA,
    icone: modoSalvarIA === "tema_unico" ? "💡" : (temImagem ? "🖼️" : "📘"),
    explicacao: resumoIA,
    questaoExemplo: questaoIA,
    imagem: imagemEnviadaDataUrl || ""
  };

  const resEl = document.getElementById("ia-resultado-conteudo");
  resEl.className = "estudio-previa-ativa";
  resEl.innerHTML = `
    <h4>${rascunhoIAGerado.icone} ${rascunhoIAGerado.nome}</h4>
    <p>${rascunhoIAGerado.explicacao}</p>
    ${temImagem ? `<img src="${imagemEnviadaDataUrl}" alt="Imagem selecionada" style="max-width:100%;max-height:140px;border-radius:8px;object-fit:contain;">` : ""}
    <div class="estudio-previa-questao">${rascunhoIAGerado.questaoExemplo}</div>
  `;
}

function salvarCriacaoIA() {
  const nomeDigitado = document.getElementById("ia-tema-input").value.trim();
  const nomeFinal = (rascunhoIAGerado && rascunhoIAGerado.nome) || nomeDigitado || (imagemEnviadaDataUrl ? "Conteúdo da Imagem" : "");

  if (!nomeFinal) {
    alert("Escreva um tema do estudo ou selecione uma imagem antes de aplicar.");
    return;
  }

  if (!rascunhoIAGerado) {
    gerarComInteligenciaArtificial();
  }

  const itemObj = {
    nome: nomeFinal,
    tipoItem: modoSalvarIA,
    icone: rascunhoIAGerado.icone,
    explicacao: rascunhoIAGerado.explicacao,
    questaoExemplo: rascunhoIAGerado.questaoExemplo,
    imagem: imagemEnviadaDataUrl || ""
  };

  localStorage.setItem(`gabaritei_ia_detalhe_${nivelAtual}_${nomeFinal}`, JSON.stringify(itemObj));

  const lista = getItensCriados(nivelAtual);
  lista.push({
    nome: itemObj.nome,
    tipoItem: itemObj.tipoItem,
    icone: itemObj.icone
  });
  salvarItensCriados(nivelAtual, lista);

  fecharTelaCheiaIA();
  renderizarDisciplinas(nivelAtual);
}

function aoClicarDisciplina(nomeMateria, tipoItem) {
  materiaAtual = nomeMateria;
  tipoItemAtual = tipoItem;

  if (tipoItem === "tema_unico") {
    abrirConteudoModo("Explicações");
    const atual = getItensCriados(nivelAtual).filter(item => !(item.nome === nomeMateria && item.tipoItem === "tema_unico"));
    salvarItensCriados(nivelAtual, atual);
    renderizarDisciplinas(nivelAtual);
    return;
  }

  abrirSeletorModo(nomeMateria);
}

function abrirSeletorModo(nomeMateria) {
  materiaAtual = nomeMateria;
  document.getElementById("modo-titulo-materia").textContent = nomeMateria;
  document.getElementById("overlay-modo").style.display = "flex";
}

function fecharOverlayModo() {
  document.getElementById("overlay-modo").style.display = "none";
}

function abrirConteudoModo(modo) {
  modoAtual = modo;
  fecharOverlayModo();

  const dadosNivel = NIVEIS_DADOS[nivelAtual] || NIVEIS_DADOS.fund1;
  document.getElementById("estudo-cabecalho-titulo").textContent = `${modo} de ${materiaAtual}`;
  document.getElementById("estudo-cabecalho-sub").textContent = `Modo: ${modo} - ${dadosNivel.rotulo}`;

  const barraDif = document.getElementById("barra-dificuldades");
  const barraBanco = document.getElementById("barra-banco-questoes");
  const rodapeAcoes = document.getElementById("rodape-acoes-estudo");
  const msgSalvo = document.getElementById("msg-progresso-salvo");
  if (msgSalvo) msgSalvo.style.display = "none";

  const ehModoQuestoes = modo === "Provas" || modo === "Perguntas";
  barraDif.style.display = ehModoQuestoes ? "flex" : "none";
  barraBanco.style.display = ehModoQuestoes ? "flex" : "none";
  rodapeAcoes.style.display = ehModoQuestoes ? "flex" : "none";

  if (ehModoQuestoes) {
    carregarProgressoSalvo();
    renderizarQuestoes();
  } else if (modo === "Explicações") {
    renderizarExplicacoes();
  } else {
    renderizarVideos();
  }

  document.getElementById("overlay-estudo").style.display = "flex";
}

function fecharOverlayEstudo() {
  document.getElementById("overlay-estudo").style.display = "none";
}

function selecionarDificuldade(dif, btnEl) {
  dificuldadeAtual = dif;
  document.querySelectorAll(".btn-dif").forEach(b => b.classList.remove("ativo"));
  if (btnEl) btnEl.classList.add("ativo");
  carregarProgressoSalvo();
  renderizarQuestoes();
}

function chaveProgresso() {
  const user = localStorage.getItem("gabaritei_user_ativo") || "visitante";
  return `gabaritei_prog_${user}_${nivelAtual}_${materiaAtual}_${modoAtual}_${dificuldadeAtual}`;
}

function carregarProgressoSalvo() {
  respostasMarcadas = JSON.parse(localStorage.getItem(chaveProgresso()) || "{}");
}

function salvarProgressoAtual() {
  localStorage.setItem(chaveProgresso(), JSON.stringify(respostasMarcadas));
  const msg = document.getElementById("msg-progresso-salvo");
  if (msg) {
    msg.style.display = "block";
    msg.textContent = "Progresso salvo neste dispositivo.";
  }
}

function reiniciarProgressoAtual() {
  respostasMarcadas = {};
  localStorage.removeItem(chaveProgresso());
  const msg = document.getElementById("msg-progresso-salvo");
  if (msg) msg.style.display = "none";
  renderizarQuestoes();
}

function gerarBanco150Questoes(materia, nivelRotulo, dif) {
  const rotuloDif = dif === "facil" ? "Nível Fácil" : dif === "dificil" ? "Nível Difícil" : "Nível Muito Difícil";
  const questoes = [];

  for (let i = 1; i <= 150; i++) {
    const correta = (i - 1) % 4;
    questoes.push({
      numero: i,
      enunciado: `${i}. (${rotuloDif} — ${nivelRotulo}) Sobre os fundamentos e aplicações de ${materia}, assinale a alternativa correta:`,
      alternativas: [
        `A análise estruturada dos conceitos de ${materia} fortalece a interpretação e a resolução de problemas no cotidiano escolar.`,
        `Os conteúdos de ${materia} não possuem relação com a prática nem com o desenvolvimento do raciocínio crítico.`,
        `A memorização isolada sem compreensão substitui completamente a leitura e a revisão ativa em ${materia}.`,
        `O estudo de ${materia} deve descartar exemplos práticos e exercícios progressivos de fixação.`
      ],
      correta: 0,
      explicacao: `Dominar os conceitos essenciais de ${materia} com leitura atenta e prática contínua garante segurança nas avaliações e consolidada compreensão do tema.`
    });

    if (correta !== 0) {
      const temp = questoes[i - 1].alternativas[0];
      questoes[i - 1].alternativas[0] = questoes[i - 1].alternativas[correta];
      questoes[i - 1].alternativas[correta] = temp;
      questoes[i - 1].correta = correta;
    }
  }

  return questoes;
}

function renderizarQuestoes() {
  const corpo = document.getElementById("corpo-conteudo-estudo");
  const dadosNivel = NIVEIS_DADOS[nivelAtual] || NIVEIS_DADOS.fund1;
  const questoes = gerarBanco150Questoes(materiaAtual, dadosNivel.rotulo, dificuldadeAtual);

  atualizarContadorRespondidas();

  corpo.innerHTML = questoes
    .map(q => {
      const escolhida = respostasMarcadas[q.numero];
      const jaRespondeu = escolhida !== undefined;
      const acertou = jaRespondeu && escolhida === q.correta;

      const botoesHtml = q.alternativas
        .map((alt, idx) => {
          let classeExtra = "";
          if (jaRespondeu) {
            if (idx === q.correta) classeExtra = "correta";
            else if (idx === escolhida) classeExtra = "errada";
          }
          return `<button type="button" class="btn-alternativa ${classeExtra}" onclick="responderQuestao(${q.numero}, ${idx}, ${q.correta})">${alt}</button>`;
        })
        .join("");

      const feedbackHtml = jaRespondeu
        ? `<div class="feedback-questao ${acertou ? "acerto" : "erro"}">
            <span class="${acertou ? "feedback-titulo-acerto" : "feedback-titulo-erro"}">
              ${acertou ? "✔ Você acertou!" : "✖ Você errou!"}
            </span>
            <span class="feedback-explicacao"><strong>Explicação:</strong> ${q.explicacao}</span>
          </div>`
        : "";

      return `
        <div class="bloco-questao" id="questao-bloco-${q.numero}">
          <p class="enunciado-questao">${q.enunciado}</p>
          <div class="lista-alternativas">${botoesHtml}</div>
          ${feedbackHtml}
        </div>
      `;
    })
    .join("");
}

function responderQuestao(numeroQuestao, indiceEscolhido, indiceCorreto) {
  respostasMarcadas[numeroQuestao] = indiceEscolhido;
  atualizarContadorRespondidas();

  const bloco = document.getElementById(`questao-bloco-${numeroQuestao}`);
  if (!bloco) return;

  const botoes = bloco.querySelectorAll(".btn-alternativa");
  botoes.forEach((btn, idx) => {
    btn.classList.remove("correta", "errada");
    if (idx === indiceCorreto) btn.classList.add("correta");
    else if (idx === indiceEscolhido) btn.classList.add("errada");
  });

  const acertou = indiceEscolhido === indiceCorreto;
  const dadosNivel = NIVEIS_DADOS[nivelAtual] || NIVEIS_DADOS.fund1;
  const questaoObj = gerarBanco150Questoes(materiaAtual, dadosNivel.rotulo, dificuldadeAtual)[numeroQuestao - 1];

  let fb = bloco.querySelector(".feedback-questao");
  if (!fb) {
    fb = document.createElement("div");
    bloco.appendChild(fb);
  }
  fb.className = `feedback-questao ${acertou ? "acerto" : "erro"}`;
  fb.innerHTML = `
    <span class="${acertou ? "feedback-titulo-acerto" : "feedback-titulo-erro"}">
      ${acertou ? "✔ Você acertou!" : "✖ Você errou!"}
    </span>
    <span class="feedback-explicacao"><strong>Explicação:</strong> ${questaoObj.explicacao}</span>
  `;
}

function atualizarContadorRespondidas() {
  const totalResp = Object.keys(respostasMarcadas).length;
  const el = document.getElementById("contador-respondidas");
  if (el) el.textContent = `Respondidas: ${totalResp}/150`;
}

function renderizarExplicacoes() {
  const corpo = document.getElementById("corpo-conteudo-estudo");
  const dadosNivel = NIVEIS_DADOS[nivelAtual] || NIVEIS_DADOS.fund1;
  const extraIA = JSON.parse(localStorage.getItem(`gabaritei_ia_detalhe_${nivelAtual}_${materiaAtual}`) || "null");

  const imgHtml = extraIA && extraIA.imagem
    ? `<img src="${extraIA.imagem}" alt="Imagem do tema" class="imagem-referencia-estudo">`
    : "";

  const textoPrincipal = extraIA && extraIA.explicacao
    ? extraIA.explicacao
    : `1. <strong>Conceito Central:</strong> Compreenda a estrutura básica de ${materiaAtual} identificando regras principais, definições e exemplos aplicados.`;

  const dicaExtra = tipoItemAtual === "tema_unico"
    ? `<div class="card-explicacao-tema">
        <h4>💡 Explicação do Tema</h4>
        <p>Este item foi gerado como <strong>Tema</strong> para focar diretamente na explicação de <strong>${materiaAtual}</strong>.</p>
      </div>`
    : `<div class="card-explicacao-tema">
        <h4>🧠 Como Estudar com Eficiência</h4>
        <p>• Leia a teoria em blocos curtos de 25 minutos (Pomodoro).<br>• Faça anotações com suas próprias palavras.<br>• Resolva ao menos 10 questões no modo <strong>Provas</strong> ou <strong>Perguntas</strong> logo após a leitura.</p>
      </div>`;

  corpo.innerHTML = `
    <div class="card-explicacao-tema">
      <h4>📘 Explicação — ${materiaAtual} (${dadosNivel.rotulo})</h4>
      <p>${textoPrincipal}</p>
      ${imgHtml}
    </div>
    ${dicaExtra}
  `;
}

function renderizarVideos() {
  const corpo = document.getElementById("corpo-conteudo-estudo");
  const dadosNivel = NIVEIS_DADOS[nivelAtual] || NIVEIS_DADOS.fund1;
  const termoBusca = encodeURIComponent(`aula ${materiaAtual} ${dadosNivel.rotulo}`);

  corpo.innerHTML = `
    <div class="card-video-tema">
      <h4>🎬 Videoaulas Recomendadas — ${materiaAtual}</h4>
      <p>Acesse aulas selecionadas para o nível <strong>${dadosNivel.rotulo}</strong> e acompanhe com seu caderno de resumo.</p>
      <a class="link-video-estudo" href="https://www.youtube.com/results?search_query=${termoBusca}" target="_blank" rel="noopener noreferrer">
        Abrir Videoaulas de ${materiaAtual}
      </a>
    </div>
  `;
}

/* CONFIGURAÇÕES */
function abrirConfiguracoes() {
  document.getElementById("overlay-configuracoes").style.display = "flex";
  carregarDadosConfiguracoes();
}

function fecharConfiguracoes() {
  document.getElementById("overlay-configuracoes").style.display = "none";
}

function carregarDadosConfiguracoes() {
  const usuario = getUsuarioAlvo();
  const contas = getContas();
  const emailAtualEl = document.getElementById("config-email-atual");

  if (!usuario || !contas[usuario]) {
    if (emailAtualEl) emailAtualEl.textContent = "Nenhuma conta ativa";
    renderizarSessoes([]);
    return;
  }

  const conta = garantirEstruturaConta(contas[usuario], usuario);
  contas[usuario] = conta;
  salvarContas(contas);

  if (emailAtualEl) emailAtualEl.textContent = `${conta.email} (@${usuario})`;
  atualizarBotoesOAuth(conta.oauth);

  const select2FA = document.getElementById("cfg-2fa-metodo");
  if (select2FA) select2FA.value = conta.doisFatores;

  renderizarSessoes(conta.sessoes);

  document.getElementById("cfg-nome-exibicao").value = conta.perfil.nomeExibicao || "";
  document.getElementById("cfg-arroba").value = conta.perfil.arroba || `@${usuario}`;
  document.getElementById("cfg-avatar-url").value = conta.perfil.avatar || "";
  document.getElementById("cfg-foco-estudo").value = conta.perfil.foco || "ENEM";

  document.getElementById("cfg-notif-login").checked = Boolean(conta.notificacoes.login);
  document.getElementById("cfg-notif-estudo").checked = Boolean(conta.notificacoes.estudo);
}

function alterarEmailPrincipal() {
  const usuario = getUsuarioAlvo();
  const contas = getContas();
  if (!usuario || !contas[usuario]) {
    mostrarAviso("msg-config", "Crie ou acesse uma conta primeiro.");
    return;
  }

  const novoEmail = document.getElementById("cfg-novo-email").value.trim().toLowerCase();
  const confirmarEmail = document.getElementById("cfg-confirmar-email").value.trim().toLowerCase();
  const senhaAtual = document.getElementById("cfg-senha-atual-email").value.trim();

  if (!novoEmail || !confirmarEmail || !senhaAtual) {
    mostrarAviso("msg-config", "Preencha novo e-mail, confirmação e senha atual.");
    return;
  }
  if (novoEmail !== confirmarEmail) {
    mostrarAviso("msg-config", "A confirmação do e-mail não confere.");
    return;
  }
  if (contas[usuario].senha !== senhaAtual) {
    mostrarAviso("msg-config", "Senha atual incorreta.");
    return;
  }

  contas[usuario].email = novoEmail;
  salvarContas(contas);
  document.getElementById("cfg-novo-email").value = "";
  document.getElementById("cfg-confirmar-email").value = "";
  document.getElementById("cfg-senha-atual-email").value = "";
  carregarDadosConfiguracoes();
  mostrarAviso("msg-config", "E-mail principal atualizado.");
}

function atualizarForcaSenha() {
  const senha = document.getElementById("cfg-nova-senha").value;
  const barra = document.getElementById("barra-forca-senha");
  const texto = document.getElementById("texto-forca-senha");
  if (!barra || !texto) return;

  let pontos = 0;
  if (senha.length >= 6) pontos++;
  if (senha.length >= 10) pontos++;
  if (/[A-Z]/.test(senha) && /[a-z]/.test(senha)) pontos++;
  if (/[0-9]/.test(senha) || /[^A-Za-z0-9]/.test(senha)) pontos++;

  const niveis = [
    { largura: "15%", cor: "#ef4444", rotulo: "Muito fraca" },
    { largura: "35%", cor: "#f97316", rotulo: "Fraca" },
    { largura: "65%", cor: "#eab308", rotulo: "Média" },
    { largura: "85%", cor: "#22c55e", rotulo: "Forte" },
    { largura: "100%", cor: "#16a34a", rotulo: "Muito forte" }
  ];

  const atual = senha.length ? niveis[pontos] : { largura: "0%", cor: "#ef4444", rotulo: "--" };
  barra.style.width = atual.largura;
  barra.style.backgroundColor = atual.cor;
  texto.textContent = `Força da senha: ${atual.rotulo}`;
}

function alterarSenhaConta() {
  const usuario = getUsuarioAlvo();
  const contas = getContas();
  if (!usuario || !contas[usuario]) {
    mostrarAviso("msg-config", "Crie ou acesse uma conta primeiro.");
    return;
  }

  const atual = document.getElementById("cfg-senha-atual").value.trim();
  const nova = document.getElementById("cfg-nova-senha").value.trim();
  const confirmar = document.getElementById("cfg-confirmar-senha").value.trim();

  if (!atual || !nova || !confirmar) {
    mostrarAviso("msg-config", "Preencha senha atual, nova senha e confirmação.");
    return;
  }
  if (contas[usuario].senha !== atual) {
    mostrarAviso("msg-config", "Senha atual incorreta.");
    return;
  }
  if (nova.length < 4) {
    mostrarAviso("msg-config", "A nova senha deve ter pelo menos 4 caracteres.");
    return;
  }
  if (nova !== confirmar) {
    mostrarAviso("msg-config", "A confirmação da nova senha não confere.");
    return;
  }

  contas[usuario].senha = nova;
  salvarContas(contas);
  document.getElementById("cfg-senha-atual").value = "";
  document.getElementById("cfg-nova-senha").value = "";
  document.getElementById("cfg-confirmar-senha").value = "";
  atualizarForcaSenha();
  mostrarAviso("msg-config", "Senha alterada com sucesso.");
}

function atualizarBotoesOAuth(oauth) {
  const g = document.getElementById("btn-oauth-google");
  const a = document.getElementById("btn-oauth-apple");
  if (g) g.textContent = oauth.google ? "Google: Vinculado" : "Google: Desvinculado";
  if (a) a.textContent = oauth.apple ? "Apple: Vinculado" : "Apple: Desvinculado";
}

function alternarOAuth(provedor) {
  const usuario = getUsuarioAlvo();
  const contas = getContas();
  if (!usuario || !contas[usuario]) {
    mostrarAviso("msg-config", "Crie ou acesse uma conta primeiro.");
    return;
  }

  const conta = garantirEstruturaConta(contas[usuario], usuario);
  conta.oauth[provedor] = !conta.oauth[provedor];
  contas[usuario] = conta;
  salvarContas(contas);
  atualizarBotoesOAuth(conta.oauth);
  mostrarAviso("msg-config", `${provedor.toUpperCase()} ${conta.oauth[provedor] ? "vinculado" : "desvinculado"}.`);
}

function salvarSeguranca2FA() {
  const usuario = getUsuarioAlvo();
  const contas = getContas();
  if (!usuario || !contas[usuario]) return;

  const metodo = document.getElementById("cfg-2fa-metodo").value;
  contas[usuario].doisFatores = metodo;
  salvarContas(contas);
  mostrarAviso("msg-config", `2FA salvo: ${metodo}.`);
}

function renderizarSessoes(sessoes) {
  const ul = document.getElementById("lista-sessoes-ativas");
  if (!ul) return;

  if (!sessoes.length) {
    ul.innerHTML = "<li>Nenhuma sessão registrada.</li>";
    return;
  }

  ul.innerHTML = sessoes
    .map(s => `<li>${s.dispositivo}${s.atual ? " <strong>(Este dispositivo)</strong>" : ""}</li>`)
    .join("");
}

function sairOutrosDispositivos() {
  const usuario = getUsuarioAlvo();
  const contas = getContas();
  if (!usuario || !contas[usuario]) return;

  contas[usuario].sessoes = [
    { id: "atual", dispositivo: "Navegador Atual - Sessão Ativa", atual: true }
  ];
  salvarContas(contas);
  renderizarSessoes(contas[usuario].sessoes);
  mostrarAviso("msg-config", "Outros dispositivos desconectados.");
}

function salvarPerfilEstudo() {
  const usuario = getUsuarioAlvo();
  const contas = getContas();
  if (!usuario || !contas[usuario]) {
    mostrarAviso("msg-config", "Crie ou acesse uma conta primeiro.");
    return;
  }

  const conta = garantirEstruturaConta(contas[usuario], usuario);
  conta.perfil = {
    nomeExibicao: document.getElementById("cfg-nome-exibicao").value.trim() || usuario,
    arroba: document.getElementById("cfg-arroba").value.trim() || `@${usuario}`,
    avatar: document.getElementById("cfg-avatar-url").value.trim(),
    foco: document.getElementById("cfg-foco-estudo").value
  };
  contas[usuario] = conta;
  salvarContas(contas);
  mostrarAviso("msg-config", "Perfil de estudo salvo.");
}

function salvarNotificacoes() {
  const usuario = getUsuarioAlvo();
  const contas = getContas();
  if (!usuario || !contas[usuario]) return;

  const conta = garantirEstruturaConta(contas[usuario], usuario);
  conta.notificacoes = {
    login: document.getElementById("cfg-notif-login").checked,
    estudo: document.getElementById("cfg-notif-estudo").checked
  };
  contas[usuario] = conta;
  salvarContas(contas);
  mostrarAviso("msg-config", "Preferências salvas.");
}

function exportarDadosLGPD() {
  const usuario = getUsuarioAlvo();
  const contas = getContas();
  const dados = {
    usuarioAtivo: usuario,
    conta: usuario && contas[usuario] ? contas[usuario] : null,
    exportadoEm: new Date().toISOString()
  };

  const blob = new Blob([JSON.stringify(dados, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `gabaritei-dados-${usuario || "conta"}.json`;
  link.click();
  URL.revokeObjectURL(url);
  mostrarAviso("msg-config", "Dados exportados em JSON.");
}

function excluirContaDefinitivamente() {
  const usuario = getUsuarioAlvo();
  const contas = getContas();
  if (!usuario || !contas[usuario]) {
    mostrarAviso("msg-config", "Nenhuma conta ativa para excluir.");
    return;
  }

  const confirmacao = document.getElementById("cfg-confirmar-exclusao").value.trim();
  if (confirmacao !== "EXCLUIR") {
    mostrarAviso("msg-config", "Digite EXCLUIR exatamente para confirmar.");
    return;
  }

  delete contas[usuario];
  salvarContas(contas);
  if (localStorage.getItem("gabaritei_user_ativo") === usuario) {
    localStorage.removeItem("gabaritei_user_ativo");
  }
  atualizarSeloVisitante();
  document.getElementById("cfg-confirmar-exclusao").value = "";
  fecharConfiguracoes();
  mostrarTelaAuth();
}

function abrirInfoGuia(titulo, texto) {
  const caixa = document.getElementById("caixa-info-guia");
  const tituloEl = document.getElementById("titulo-info-guia");
  const textoEl = document.getElementById("texto-info-guia");
  if (!caixa || !tituloEl || !textoEl) return;

  tituloEl.textContent = titulo;
  textoEl.textContent = texto;
  caixa.style.display = "block";
  caixa.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function fecharInfoGuia() {
  const caixa = document.getElementById("caixa-info-guia");
  if (caixa) caixa.style.display = "none";
}
