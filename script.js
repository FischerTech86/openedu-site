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
let temaFiltradoAtual = "";
let tipoItemAtual = "padrao";
let modoAtual = "Provas";
let dificuldadeAtual = "pequena";
let respostasMarcadas = {};
let modoSalvarIA = "bloco_completo";
let imagemEnviadaDataUrl = "";
let rascunhoIAGerado = null;
let questoesGeradasSessao = [];
let loteGeracaoIA = 1;
let playerTimer = null;
let cenaAtualPlayer = 0;
let cenasPlayerAtuais = [];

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
  pararPlayerInterno();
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

/* MOTOR DE IA INTELIGENTE (GEMINI API OPCIONAL + MOTOR LOCAL SOB MEDIDA SEM REPETIÇÃO) */
function obterChaveGemini() {
  return (localStorage.getItem("gabaritei_gemini_api_key") || "").trim();
}

function salvarChaveIA() {
  const el = document.getElementById("cfg-gemini-key");
  const chave = el ? el.value.trim() : "";
  localStorage.setItem("gabaritei_gemini_api_key", chave);
  atualizarBadgeIA();
  mostrarAviso("msg-config", chave ? "Conexão Gemini API salva! A IA usará respostas online." : "Conexão redefinida para o Motor IA Gabaritei local.");
}

function atualizarBadgeIA() {
  const badge = document.getElementById("badge-ia-status");
  if (!badge) return;
  const temChave = Boolean(obterChaveGemini());
  badge.textContent = temChave ? "✦ IA Gabaritei • Gemini Online" : "✦ IA Gabaritei • Tutor Inteligente";
}

async function consultarGeminiOuLocal(promptTexto, fallbackTexto) {
  const chave = obterChaveGemini();
  if (!chave) return fallbackTexto;

  try {
    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(chave)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: promptTexto }] }]
        })
      }
    );
    if (!resp.ok) return fallbackTexto;
    const data = await resp.json();
    const texto = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return texto && texto.trim() ? texto.trim() : fallbackTexto;
  } catch (_) {
    return fallbackTexto;
  }
}

function getAssuntoFocoAtual() {
  const filtro = (temaFiltradoAtual || "").trim();
  return filtro ? `${materiaAtual} — foco em "${filtro}"` : materiaAtual;
}

function aplicarFiltroTemaConteudo() {
  const input = document.getElementById("filtro-tema-conteudo");
  temaFiltradoAtual = input ? input.value.trim() : "";
  loteGeracaoIA++;

  const ehModoQuestoes = modoAtual === "Provas" || modoAtual === "Perguntas";
  if (ehModoQuestoes) {
    questoesGeradasSessao = construirQuestoesSobMedida(getAssuntoFocoAtual(), dificuldadeAtual, loteGeracaoIA);
    renderizarQuestoes();
  } else if (modoAtual === "Explicações") {
    renderizarExplicacoes();
  } else {
    renderizarVideos();
  }
}

function montarResumoSobMedida(assunto, nivelRotulo, variante = 1) {
  const limpo = assunto.toLowerCase();

  if (limpo.includes("regra de 3") || limpo.includes("regra 3")) {
    return variante % 2 === 1
      ? `<strong>Regra de Três (${nivelRotulo}):</strong> Serve para achar um valor desconhecido quando duas ou mais grandezas se relacionam. Monte a proporção alinhando grandeza com grandeza e unidade com unidade. Se forem <strong>diretamente proporcionais</strong> (aumenta uma, aumenta a outra), multiplique cruzado. Se forem <strong>inversamente proporcionais</strong> (aumenta uma, diminui a outra), inverta a fração antes de multiplicar.`
      : `<strong>Passo a Passo de Regra de Três:</strong> 1) Identifique as grandezas (ex.: velocidade e tempo, ou impressoras e páginas). 2) Verifique a seta: direta mantém o sentido; inversa inverte. 3) Isole o <em>x</em> com conta limpa e confira se o resultado faz sentido no problema.`;
  }

  return variante % 2 === 1
    ? `<strong>Análise de "${assunto}" (${nivelRotulo}):</strong> O núcleo desse assunto envolve entender a relação entre causa, regra/conceito e aplicação prática. Em vez de decorar frases soltas, identifique qual é a condição principal do problema, qual dado muda primeiro e qual consequência aparece em seguida.`
    : `<strong>Aprofundamento em "${assunto}":</strong> Para não errar questões sobre esse tema, observe sempre as palavras de restrição (como "exceto", "somente", "inversamente" ou condições iniciais) e teste o conceito em um exemplo numérico ou situacional concreto.`;
}

function construirQuestoesSobMedida(assunto, tamanho, lote = 1) {
  const qtd = tamanho === "pequena" ? 5 : tamanho === "media" ? 9 : 14;
  const rotuloTamanho = tamanho === "pequena" ? "Pequena" : tamanho === "media" ? "Média" : "Grande";
  const limpo = assunto.toLowerCase();
  const lista = [];

  for (let i = 1; i <= qtd; i++) {
    const idx = i + (lote - 1) * 100;
    let enunciado = "";
    let alts = [];
    let correta = 0;
    let explicacao = "";

    if (limpo.includes("regra de 3") || limpo.includes("regra 3")) {
      const a = 4 + ((idx * 3) % 8);
      const b = 12 + ((idx * 5) % 18);
      const c = 2 + ((idx * 2) % 6);
      const direta = i % 2 === 1;

      if (direta) {
        const res = ((b * c) / a);
        const resFmt = Number.isInteger(res) ? res : res.toFixed(1).replace(".", ",");
        enunciado = `${i}. [${rotuloTamanho}] Em uma atividade sobre ${assunto}, ${a} unidades produzem ${b} itens no mesmo ritmo. Mantendo a proporcionalidade direta, quantos itens ${c} unidades produzem?`;
        alts = [
          `${resFmt} itens, pois as grandezas crescem no mesmo sentido.`,
          `${((b * a) / c).toFixed(1).replace(".", ",")} itens, invertendo a multiplicação direta.`,
          `${b + c} itens, somando diretamente os valores sem regra.`,
          `${Math.max(1, b - c)} itens, subtraindo a diferença inicial.`
        ];
        correta = 0;
        explicacao = `Como é proporcionalidade direta, monta-se ${a}/${b} = ${c}/x -> x = (${b} × ${c}) / ${a} = ${resFmt}.`;
      } else {
        const vel1 = 40 + ((idx * 10) % 40);
        const tempo1 = 3 + (idx % 4);
        const vel2 = vel1 + 20;
        const tempo2 = ((vel1 * tempo1) / vel2).toFixed(1).replace(".", ",");
        enunciado = `${i}. [${rotuloTamanho}] Aplicando ${assunto} com grandezas inversas: um trajeto leva ${tempo1}h a ${vel1} km/h. Se a velocidade passar para ${vel2} km/h, qual será o tempo aproximado?`;
        alts = [
          `${((vel2 * tempo1) / vel1).toFixed(1).replace(".", ",")}h, aumentando o tempo junto com a velocidade.`,
          `${tempo2}h, pois maior velocidade reduz o tempo no mesmo percurso.`,
          `${tempo1 + 2}h, somando horas extras ao percurso.`,
          `${Math.max(0.5, tempo1 - 1)}h sem considerar a razão entre ${vel1} e ${vel2}.`
        ];
        correta = 1;
        explicacao = `Velocidade e tempo em um mesmo percurso são inversamente proporcionais: ${vel1} × ${tempo1} = ${vel2} × t -> t = ${tempo2}h.`;
      }
    } else {
      const eixos = [
        "definição conceitual e condição de validade",
        "aplicação prática em situação-problema",
        "identificação de erro comum em prova",
        "relação entre variáveis ou elementos do tema",
        "interpretação de caso aplicado"
      ];
      const eixo = eixos[(idx - 1) % eixos.length];
      enunciado = `${i}. [${rotuloTamanho}] Sobre ${assunto}, considerando o foco em "${eixo}" (bloco #${lote}), qual opção apresenta o raciocínio correto?`;
      alts = [
        `Analisar ${eixo} de forma criteriosa antes de concluir, verificando como os elementos de ${assunto} se conectam.`,
        `Ignorar ${eixo} e escolher a primeira alternativa que repita palavras de ${assunto}.`,
        `Assumir que ${assunto} funciona sempre da mesma forma sem checar condições ou exceções.`,
        `Descartar a verificação final mesmo quando o enunciado altera dados ou contextos.`
      ];
      correta = 0;
      explicacao = `Em ${assunto}, o foco em "${eixo}" exige checar as condições do caso em vez de ir por impulso ou decorar frases isoladas.`;
    }

    // Embaralha posições de forma determinística por questão para não ficar sempre na letra A
    const deslocamento = idx % 4;
    const altsRotacionadas = alts.map((_, pos) => alts[(pos + 4 - deslocamento) % 4]);
    const novaCorreta = (correta + deslocamento) % 4;

    lista.push({
      numero: i,
      enunciado,
      alternativas: altsRotacionadas,
      correta: novaCorreta,
      explicacao
    });
  }

  return lista;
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
    ? `${montarResumoSobMedida(nomeFinal, dadosNivel.rotulo, 1)} Além disso, analise os dados visuais da imagem enviada para conectar teoria e exemplo.`
    : montarResumoSobMedida(nomeFinal, dadosNivel.rotulo, 1);

  const qBase = construirQuestoesSobMedida(nomeFinal, "pequena", 1)[0];

  rascunhoIAGerado = {
    nome: nomeFinal,
    tipoItem: modoSalvarIA,
    icone: modoSalvarIA === "tema_unico" ? "💡" : (temImagem ? "🖼️" : "📘"),
    explicacao: resumoIA,
    questaoExemplo: `${qBase.enunciado} -> Resposta correta: ${qBase.alternativas[qBase.correta]} (${qBase.explicacao})`,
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
  temaFiltradoAtual = "";
  loteGeracaoIA = 1;
  pararPlayerInterno();
  fecharOverlayModo();
  atualizarBadgeIA();

  const inputFiltro = document.getElementById("filtro-tema-conteudo");
  if (inputFiltro) inputFiltro.value = "";

  const dadosNivel = NIVEIS_DADOS[nivelAtual] || NIVEIS_DADOS.fund1;
  document.getElementById("estudo-cabecalho-titulo").textContent = `${modo} de ${materiaAtual}`;
  document.getElementById("estudo-cabecalho-sub").textContent = `Modo: ${modo} • ${dadosNivel.rotulo}`;

  const hist = document.getElementById("historico-tutor-ia");
  if (hist) {
    hist.innerHTML = `<div class="msg-tutor-ia">IA Gabaritei pronta para <strong>${materiaAtual}</strong> (${modo}). Faça sua pergunta ou clique em <strong>Gerar Mais com IA</strong>.</div>`;
  }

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
    questoesGeradasSessao = construirQuestoesSobMedida(getAssuntoFocoAtual(), dificuldadeAtual, loteGeracaoIA);
    renderizarQuestoes();
  } else if (modo === "Explicações") {
    renderizarExplicacoes();
  } else {
    renderizarVideos();
  }

  document.getElementById("overlay-estudo").style.display = "flex";
}

function fecharOverlayEstudo() {
  pararPlayerInterno();
  document.getElementById("overlay-estudo").style.display = "none";
}

function selecionarDificuldade(dif, btnEl) {
  dificuldadeAtual = dif;
  document.querySelectorAll(".btn-dif").forEach(b => b.classList.remove("ativo"));
  if (btnEl) btnEl.classList.add("ativo");
  carregarProgressoSalvo();
  questoesGeradasSessao = construirQuestoesSobMedida(getAssuntoFocoAtual(), dificuldadeAtual, loteGeracaoIA);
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
  loteGeracaoIA = 1;
  localStorage.removeItem(chaveProgresso());
  const msg = document.getElementById("msg-progresso-salvo");
  if (msg) msg.style.display = "none";
  questoesGeradasSessao = construirQuestoesSobMedida(getAssuntoFocoAtual(), dificuldadeAtual, loteGeracaoIA);
  renderizarQuestoes();
}

function renderizarQuestoes() {
  const corpo = document.getElementById("corpo-conteudo-estudo");
  const questoes = questoesGeradasSessao.length
    ? questoesGeradasSessao
    : construirQuestoesSobMedida(getAssuntoFocoAtual(), dificuldadeAtual, loteGeracaoIA);

  const bancoEl = document.getElementById("contador-banco");
  if (bancoEl) {
    const rotuloTam = dificuldadeAtual === "pequena" ? "Pequena" : dificuldadeAtual === "media" ? "Média" : "Grande";
    bancoEl.textContent = `Tamanho: ${rotuloTam} • ${questoes.length} Questões`;
  }

  atualizarContadorRespondidas(questoes.length);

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
  atualizarContadorRespondidas(questoesGeradasSessao.length || 5);

  const bloco = document.getElementById(`questao-bloco-${numeroQuestao}`);
  if (!bloco) return;

  const botoes = bloco.querySelectorAll(".btn-alternativa");
  botoes.forEach((btn, idx) => {
    btn.classList.remove("correta", "errada");
    if (idx === indiceCorreto) btn.classList.add("correta");
    else if (idx === indiceEscolhido) btn.classList.add("errada");
  });

  const questaoObj = questoesGeradasSessao.find(item => item.numero === numeroQuestao);
  const explicacaoTexto = questaoObj ? questaoObj.explicacao : "Revise a relação principal do tema antes de marcar.";
  const acertou = indiceEscolhido === indiceCorreto;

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
    <span class="feedback-explicacao"><strong>Explicação:</strong> ${explicacaoTexto}</span>
  `;
}

function atualizarContadorRespondidas(total = 5) {
  const totalResp = Object.keys(respostasMarcadas).length;
  const el = document.getElementById("contador-respondidas");
  if (el) el.textContent = `Respondidas: ${totalResp}/${total}`;
}

function renderizarExplicacoes() {
  const corpo = document.getElementById("corpo-conteudo-estudo");
  const dadosNivel = NIVEIS_DADOS[nivelAtual] || NIVEIS_DADOS.fund1;
  const extraIA = JSON.parse(localStorage.getItem(`gabaritei_ia_detalhe_${nivelAtual}_${materiaAtual}`) || "null");
  const assunto = getAssuntoFocoAtual();

  const imgHtml = extraIA && extraIA.imagem
    ? `<img src="${extraIA.imagem}" alt="Imagem do tema" class="imagem-referencia-estudo">`
    : "";

  const textoPrincipal = loteGeracaoIA === 1 && extraIA && extraIA.explicacao && !temaFiltradoAtual
    ? extraIA.explicacao
    : montarResumoSobMedida(assunto, dadosNivel.rotulo, loteGeracaoIA);

  const dicaExtra = tipoItemAtual === "tema_unico"
    ? `<div class="card-explicacao-tema">
        <h4>💡 Explicação do Tema</h4>
        <p>Este item foi gerado como <strong>Tema</strong> para focar diretamente na explicação de <strong>${assunto}</strong>.</p>
      </div>`
    : `<div class="card-explicacao-tema">
        <h4>🧠 Roteiro Prático sem Enrolação</h4>
        <p>• Identifique o que o enunciado pede em <strong>${assunto}</strong>.<br>• Separe os dados explícitos das armadilhas de prova.<br>• Use o campo de perguntas da IA logo abaixo para tirar qualquer dúvida específica.</p>
      </div>`;

  corpo.innerHTML = `
    <div class="card-explicacao-tema">
      <h4>📘 Explicação — ${assunto} (${dadosNivel.rotulo})</h4>
      <p>${textoPrincipal}</p>
      ${imgHtml}
    </div>
    ${dicaExtra}
  `;
}

/* PLAYER INTERNO DE VIDEOAULA (100% DENTRO DO SITE, SEM REDIRECIONAR PARA O YOUTUBE) */
function montarCenasVideoInterno(assunto, nivelRotulo) {
  return [
    {
      titulo: `Cena 1/3 • O que é ${assunto}`,
      fala: `Bem-vindo à videoaula interna sobre ${assunto} (${nivelRotulo}). Aqui o foco é entender como o conceito funciona na prática sem perder tempo com rodeios.`
    },
    {
      titulo: `Cena 2/3 • Passo a Passo na Prática`,
      fala: `Para resolver qualquer questão de ${assunto}, comece lendo a condição principal, organize os valores ou conceitos-chave e aplique a regra correspondente.`
    },
    {
      titulo: `Cena 3/3 • Como Não Cair em Pegadinhas`,
      fala: `Antes de fechar a resposta em ${assunto}, releia o comando final da questão e confira se não houve inversão de grandeza, unidade ou contexto.`
    }
  ];
}

function renderizarVideos() {
  const corpo = document.getElementById("corpo-conteudo-estudo");
  const dadosNivel = NIVEIS_DADOS[nivelAtual] || NIVEIS_DADOS.fund1;
  const assunto = getAssuntoFocoAtual();
  cenasPlayerAtuais = montarCenasVideoInterno(assunto, dadosNivel.rotulo);
  cenaAtualPlayer = 0;

  corpo.innerHTML = `
    <div class="card-video-tema">
      <h4>🎬 Videoaula Interna — ${assunto}</h4>
      <p>Assista diretamente aqui dentro do site, filtrado para o tema <strong>${assunto}</strong> (sem abrir o YouTube).</p>

      <div class="player-interno-box">
        <div class="player-interno-tela">
          <span class="player-selo-interno">PLAYER INTERNO GABARITEI</span>
          <div id="player-cena-titulo" class="player-cena-titulo">${cenasPlayerAtuais[0].titulo}</div>
          <div id="player-cena-fala" class="player-cena-fala">${cenasPlayerAtuais[0].fala}</div>
          <div class="player-barra-progresso">
            <div id="player-barra-preenchida" class="player-barra-preenchida" style="width: 33%;"></div>
          </div>
        </div>
        <div class="player-controles-linha">
          <button type="button" id="btn-player-play" class="btn-player-acao" onclick="alternarReproducaoInterna()">▶ Reproduzir</button>
          <button type="button" class="btn-player-sec" onclick="avancarCenaInterna()">⏭ Próxima Cena</button>
          <button type="button" class="btn-player-sec" onclick="reiniciarCenaInterna()">↺ Reiniciar</button>
          <span id="player-tempo-texto" class="player-tempo-texto">Cena 1 de ${cenasPlayerAtuais.length}</span>
        </div>
      </div>
    </div>
  `;
}

function atualizarTelaPlayerInterno() {
  if (!cenasPlayerAtuais.length) return;
  const cena = cenasPlayerAtuais[cenaAtualPlayer];
  const tit = document.getElementById("player-cena-titulo");
  const fala = document.getElementById("player-cena-fala");
  const barra = document.getElementById("player-barra-preenchida");
  const tempo = document.getElementById("player-tempo-texto");

  if (tit) tit.textContent = cena.titulo;
  if (fala) fala.textContent = cena.fala;
  if (barra) barra.style.width = `${Math.round(((cenaAtualPlayer + 1) / cenasPlayerAtuais.length) * 100)}%`;
  if (tempo) tempo.textContent = `Cena ${cenaAtualPlayer + 1} de ${cenasPlayerAtuais.length}`;

  if ("speechSynthesis" in window && playerTimer) {
    window.speechSynthesis.cancel();
    const falaAudio = new SpeechSynthesisUtterance(cena.fala);
    falaAudio.lang = "pt-BR";
    window.speechSynthesis.speak(falaAudio);
  }
}

function alternarReproducaoInterna() {
  const btn = document.getElementById("btn-player-play");
  if (playerTimer) {
    pararPlayerInterno();
    if (btn) btn.textContent = "▶ Reproduzir";
    return;
  }

  if (btn) btn.textContent = "⏸ Pausar";
  atualizarTelaPlayerInterno();

  playerTimer = setInterval(() => {
    if (cenaAtualPlayer < cenasPlayerAtuais.length - 1) {
      cenaAtualPlayer++;
      atualizarTelaPlayerInterno();
    } else {
      pararPlayerInterno();
      if (btn) btn.textContent = "▶ Reproduzir";
    }
  }, 6500);
}

function avancarCenaInterna() {
  if (!cenasPlayerAtuais.length) return;
  cenaAtualPlayer = (cenaAtualPlayer + 1) % cenasPlayerAtuais.length;
  atualizarTelaPlayerInterno();
}

function reiniciarCenaInterna() {
  pararPlayerInterno();
  cenaAtualPlayer = 0;
  atualizarTelaPlayerInterno();
  const btn = document.getElementById("btn-player-play");
  if (btn) btn.textContent = "▶ Reproduzir";
}

function pararPlayerInterno() {
  if (playerTimer) {
    clearInterval(playerTimer);
    playerTimer = null;
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

/* TUTOR IA EM TODOS OS MODOS (PROVAS, PERGUNTAS, EXPLICAÇÕES E VÍDEOS) */
async function gerarMaisConteudoComIA() {
  loteGeracaoIA++;
  const ehModoQuestoes = modoAtual === "Provas" || modoAtual === "Perguntas";
  const hist = document.getElementById("historico-tutor-ia");

  if (ehModoQuestoes) {
    questoesGeradasSessao = construirQuestoesSobMedida(getAssuntoFocoAtual(), dificuldadeAtual, loteGeracaoIA);
    respostasMarcadas = {};
    renderizarQuestoes();
    if (hist) {
      hist.innerHTML += `<div class="msg-tutor-ia">Gerei um novo bloco inédito (#${loteGeracaoIA}) de questões sobre <strong>${getAssuntoFocoAtual()}</strong>.</div>`;
      hist.scrollTop = hist.scrollHeight;
    }
  } else if (modoAtual === "Explicações") {
    renderizarExplicacoes();
    if (hist) {
      hist.innerHTML += `<div class="msg-tutor-ia">Atualizei a explicação com um novo ângulo (#${loteGeracaoIA}) sobre <strong>${getAssuntoFocoAtual()}</strong>.</div>`;
      hist.scrollTop = hist.scrollHeight;
    }
  } else {
    renderizarVideos();
    if (hist) {
      hist.innerHTML += `<div class="msg-tutor-ia">Videoaula interna recarregada e filtrada para <strong>${getAssuntoFocoAtual()}</strong>.</div>`;
      hist.scrollTop = hist.scrollHeight;
    }
  }
}

async function enviarPerguntaTutorIA() {
  const input = document.getElementById("input-pergunta-tutor");
  const hist = document.getElementById("historico-tutor-ia");
  if (!input || !hist) return;

  const pergunta = input.value.trim();
  if (!pergunta) return;

  input.value = "";
  hist.innerHTML += `<div class="msg-aluno-tutor">${pergunta}</div>`;

  const assunto = getAssuntoFocoAtual();
  const respostaLocal = responderPerguntaLocalInteligente(pergunta, assunto);
  const promptCompleto = `Você é a IA Gabaritei, semelhante ao Gemini, didática e direta em português. O aluno estuda "${assunto}" no modo "${modoAtual}". Responda sem enrolação: ${pergunta}`;

  const respostaFinal = await consultarGeminiOuLocal(promptCompleto, respostaLocal);
  hist.innerHTML += `<div class="msg-tutor-ia">${respostaFinal}</div>`;
  hist.scrollTop = hist.scrollHeight;
}

function responderPerguntaLocalInteligente(pergunta, assunto) {
  const p = pergunta.toLowerCase();
  if (p.includes("como") || p.includes("passo") || p.includes("resolver") || p.includes("fazer")) {
    return `Para resolver sobre <strong>${assunto}</strong>: 1) Leia o que a pergunta pede primeiro; 2) Anote apenas os dados ligados ao tema; 3) Aplique a regra correspondente (${p.includes("3") || p.includes("regra") ? "proporção direta ou inversa" : "relação principal do conceito"}) e confira o resultado.`;
  }
  if (p.includes("exemplo")) {
    return `Exemplo prático em <strong>${assunto}</strong>: imagine um cenário real em que você precisa tomar uma decisão com base nos dados do enunciado — testar um valor simples ajuda a confirmar a lógica antes de calcular.`;
  }
  return `Sobre <strong>${assunto}</strong>: a resposta para "<em>${pergunta}</em>" está em observar como os elementos se relacionam no contexto pedido, evitando respostas decoradas. Quer que eu crie uma questão prática sobre isso agora?`;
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
  const keyInput = document.getElementById("cfg-gemini-key");
  if (keyInput) keyInput.value = obterChaveGemini();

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
