const SIMBOLOS_ESTUDO = [
  "A", "B", "C", "D", "E", "F", "G", "H", "M", "N", "P", "Q", "S", "X", "Y", "Z",
  "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
  "+", "−", "×", "÷", "=", "π", "∑", "√", "Δ", "∞", "α", "β", "H₂O", "E=mc²"
];

document.addEventListener("DOMContentLoaded", () => {
  criarChuvaEstudo();
  atualizarSeloVisitante();
});

function atualizarSeloVisitante() {
  const el = document.getElementById("status-visitante-texto");
  if (!el) return;
  const ativo = localStorage.getItem("gabaritei_user_ativo");
  el.textContent = ativo ? `Visitante • ${ativo}` : "Visitante";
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
  const config = document.getElementById("box-configuracoes");
  if (config) config.style.display = "none";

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
  mostrarAviso("msg-cadastro", `Conta <strong>${usuario}</strong> criada com sucesso!`);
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
    mostrarAviso("msg-login", `Bem-vindo, <strong>${usuario}</strong>! Login confirmado.`);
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

function abrirConfiguracoes() {
  ["box-login", "box-cadastro", "box-recuperar"].forEach(id => {
    const box = document.getElementById(id);
    if (box) box.style.display = "none";
  });

  const painel = document.getElementById("box-configuracoes");
  if (painel) painel.style.display = "block";
  carregarDadosConfiguracoes();
}

function fecharConfiguracoes() {
  const painel = document.getElementById("box-configuracoes");
  if (painel) painel.style.display = "none";
  alternarAuth("box-login");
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
