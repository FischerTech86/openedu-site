* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: "Segoe UI", Inter, Arial, sans-serif;
}

.auth-wrapper {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #e8eef5;
  background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
  background-size: 16px 16px;
  /* Para usar imagem de fundo inteira, descomente as 3 linhas abaixo e coloque fundo-login.jpg no GitHub:
  background-image: url("./fundo-login.jpg");
  background-size: cover;
  background-position: center;
  */
  padding: 1.25rem;
}

.auth-card {
  background: #ffffff;
  width: 100%;
  max-width: 360px;
  padding: 2.2rem 1.8rem;
  border-radius: 16px;
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.08);
  display: flex;
  flex-direction: column;
}

.logo-imagem {
  max-width: 150px;
  max-height: 54px;
  object-fit: contain;
  margin: 0 auto 0.6rem;
}

.logo-azul {
  color: #1d4ed8;
  text-align: center;
  font-size: 1.55rem;
  font-weight: 800;
  letter-spacing: 0.4px;
  margin-bottom: 0.9rem;
}

.badge-boas-vindas {
  background: #e6ecf5;
  color: #334155;
  text-align: center;
  font-size: 0.78rem;
  font-weight: 500;
  padding: 7px 10px;
  border-radius: 6px;
  margin-bottom: 1.25rem;
}

.subtitulo-auth {
  text-align: center;
  color: #1e293b;
  font-size: 0.92rem;
  font-weight: 700;
  margin-bottom: 1.25rem;
}

.auth-card label {
  display: block;
  font-size: 0.76rem;
  font-weight: 600;
  color: #475569;
  margin-bottom: 5px;
}

.auth-card input {
  width: 100%;
  background: #e6ecf5;
  border: none;
  border-radius: 8px;
  padding: 11px 12px;
  margin-bottom: 14px;
  color: #0f172a;
  font-size: 0.88rem;
  outline: none;
}

.auth-card input::placeholder {
  color: #64748b;
}

.auth-card input:focus {
  box-shadow: 0 0 0 2px #2563eb;
}

.btn-azul {
  background: #1d4ed8;
  color: #ffffff;
  border: none;
  border-radius: 999px;
  padding: 11px 14px;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 2px;
}

.btn-azul:hover {
  background: #1e40af;
}

.link-auth {
  text-align: center;
  font-size: 0.76rem;
  color: #2563eb;
  text-decoration: none;
  margin-top: 12px;
}

.link-auth:hover {
  text-decoration: underline;
}

.resultado-senha {
  background: #eff6ff;
  border: 1px solid #93c5fd;
  color: #1e3a8a;
  border-radius: 8px;
  padding: 10px;
  font-size: 0.8rem;
  margin-bottom: 12px;
  word-break: break-word;
}
