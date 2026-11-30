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

function criarConta() {
  const usuario = document.getElementById("cad-usuario").value.trim().toLowerCase();
  const email = document.getElementById("cad-email").value.trim().toLowerCase();
  const senha = document.getElementById("cad-senha").value.trim();

  if (!usuario || !email || !senha) {
    alert("Preencha nome de usuário, e-mail e senha.");
    return;
  }

  const contas = JSON.parse(localStorage.getItem("gabaritei_contas") || "{}");
  if (contas[usuario]) {
    alert("Este nome de usuário já existe.");
    return;
  }

  contas[usuario] = { email, senha };
  localStorage.setItem("gabaritei_contas", JSON.stringify(contas));
  localStorage.setItem("gabaritei_user_ativo", usuario);
  alert(`Conta criada para "${usuario}"!`);
}

function fazerLogin() {
  const usuario = document.getElementById("login-usuario").value.trim().toLowerCase();
  const senha = document.getElementById("login-senha").value.trim();
  const contas = JSON.parse(localStorage.getItem("gabaritei_contas") || "{}");

  if (!usuario || !senha) {
    alert("Digite seu usuário e senha.");
    return;
  }

  if (contas[usuario] && contas[usuario].senha === senha) {
    localStorage.setItem("gabaritei_user_ativo", usuario);
    alert(`Login realizado com sucesso como "${usuario}"!`);
  } else {
    alert("Usuário ou senha incorretos.");
  }
}

function recuperarSenha() {
  const usuario = document.getElementById("rec-usuario").value.trim().toLowerCase();
  const email = document.getElementById("rec-email").value.trim().toLowerCase();
  const res = document.getElementById("resultado-recuperacao");
  const contas = JSON.parse(localStorage.getItem("gabaritei_contas") || "{}");

  if (!usuario || !email) {
    alert("Informe o nome de usuário e o e-mail cadastrado.");
    return;
  }

  const conta = contas[usuario];
  if (!conta || conta.email !== email) {
    alert("Usuário ou e-mail não encontrados.");
    return;
  }

  if (res) {
    res.style.display = "block";
    res.innerHTML = `Sua senha para <strong>${usuario}</strong> é: <strong>${conta.senha}</strong>`;
  }
}
