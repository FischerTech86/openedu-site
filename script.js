function esconderTodasTelasApp() {
  ["tela-materias", "tela-materia-detalhe", "tela-criador-ia", "tela-agenda", "tela-gabaritei-box", "tela-configuracoes"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = "none";
  });
}

function abrirTelaSecundaria(idTela) {
  esconderTodasTelasApp();
  const tela = document.getElementById(idTela);
  if (tela) tela.style.display = "block";

  if (idTela === "tela-agenda") renderizarAgenda();
  if (idTela === "tela-gabaritei-box") selecionarCanalBox(canalBoxAtual);
  if (idTela === "tela-configuracoes") carregarConfiguracoesConta();
  if (window.lucide) lucide.createIcons();
}

function carregarConfiguracoesConta() {
  const usuario = localStorage.getItem("gabaritei_user_ativo") || "";
  const contas = JSON.parse(localStorage.getItem("gabaritei_contas") || "{}");
  const conta = contas[usuario] || {};

  const nomeEl = document.getElementById("config-usuario-nome");
  const emailInput = document.getElementById("config-novo-email");
  const senhaInput = document.getElementById("config-nova-senha");
  const statusEl = document.getElementById("status-configuracao");

  if (nomeEl) nomeEl.textContent = usuario || "Não identificado";
  if (emailInput) emailInput.value = conta.email || "";
  if (senhaInput) senhaInput.value = conta.senha || "";
  if (statusEl) statusEl.textContent = "";
}

function salvarConfiguracoesConta() {
  const usuario = localStorage.getItem("gabaritei_user_ativo");
  const statusEl = document.getElementById("status-configuracao");
  if (!usuario) return;

  const novoEmail = document.getElementById("config-novo-email").value.trim().toLowerCase();
  const novaSenha = document.getElementById("config-nova-senha").value.trim();
  const contas = JSON.parse(localStorage.getItem("gabaritei_contas") || "{}");

  if (!contas[usuario] || !novoEmail || !novaSenha) {
    if (statusEl) statusEl.textContent = "Preencha e-mail e senha válidos.";
    return;
  }

  contas[usuario].email = novoEmail;
  contas[usuario].senha = novaSenha;
  localStorage.setItem("gabaritei_contas", JSON.stringify(contas));
  if (statusEl) statusEl.textContent = "Configurações salvas com sucesso.";
}

function limparDadosLocaisApp() {
  const usuario = localStorage.getItem("gabaritei_user_ativo") || "convidado";
  localStorage.removeItem(`gabaritei_materias_ia_${usuario}`);
  localStorage.removeItem(`gabaritei_agenda_${usuario}`);
  voltarParaMaterias();
}

function irParaGuiaApp() {
  voltarParaMaterias();
  const guia = document.getElementById("secao-guia-app");
  if (guia) guia.scrollIntoView({ behavior: "smooth" });
}

function abrirDocumentoGuia(titulo, texto) {
  abrirTelaSecundaria("tela-materia-detalhe");
  document.getElementById("titulo-materia-atual").textContent = titulo;
  document.querySelector(".abas-estudo").style.display = "none";
  document.getElementById("conteudo-aba-estudo").innerHTML = `<p>${texto}</p>`;
}
