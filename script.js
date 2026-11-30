 /* ============================================================================
   REGRA ESTRITA: NÃO ADICIONE FUNÇÕES OU TELAS EXTRAS SEM SOLICITAÇÃO.
   ESCOPO: CHUVA DE ESTUDO NO FUNDO + LOGIN, CADASTRO E RECUPERAÇÃO NA TELA
   + LINKS DO GUIA INFERIOR.
   ============================================================================ */

const SIMBOLOS_ESTUDO = [
  "A", "B", "C", "D", "E", "F", "G", "H", "M", "N", "P", "Q", "S", "X", "Y", "Z",
  "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
  "+", "−", "×", "÷", "=", "π", "∑", "√", "Δ", "∞", "α", "β", "H₂O", "E=mc²"
];

document.addEventListener("DOMContentLoaded", () => {
  criarChuvaEstudo();
});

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

function criarConta() {
  const usuario = document.getElementById("cad-usuario").value.trim().toLowerCase();
  const email = document.getElementById("cad-email").value.trim().toLowerCase();
  const senha = document.getElementById("cad-senha").value.trim();

  if (!usuario || !email || !senha) {
    mostrarAviso("msg-cadastro", "Preencha nome de usuário, e-mail e senha.");
    return;
  }

  const contas = JSON.parse(localStorage.getItem("gabaritei_contas") || "{}");
  if (contas[usuario]) {
    mostrarAviso("msg-cadastro", "Este nome de usuário já está cadastrado.");
    return;
  }

  contas[usuario] = { email, senha };
  localStorage.setItem("gabaritei_contas", JSON.stringify(contas));
  localStorage.setItem("gabaritei_user_ativo", usuario);
  mostrarAviso("msg-cadastro", `Conta <strong>${usuario}</strong> criada com sucesso!`);
}

function fazerLogin() {
  const usuario = document.getElementById("login-usuario").value.trim().toLowerCase();
  const senha = document.getElementById("login-senha").value.trim();
  const contas = JSON.parse(localStorage.getItem("gabaritei_contas") || "{}");

  if (!usuario || !senha) {
    mostrarAviso("msg-login", "Digite seu usuário e senha.");
    return;
  }

  if (contas[usuario] && contas[usuario].senha === senha) {
    localStorage.setItem("gabaritei_user_ativo", usuario);
    mostrarAviso("msg-login", `Bem-vindo, <strong>${usuario}</strong>! Login confirmado.`);
  } else {
    mostrarAviso("msg-login", "Usuário ou senha incorretos.");
  }
}

function recuperarSenha() {
  const usuario = document.getElementById("rec-usuario").value.trim().toLowerCase();
  const email = document.getElementById("rec-email").value.trim().toLowerCase();
  const contas = JSON.parse(localStorage.getItem("gabaritei_contas") || "{}");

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
