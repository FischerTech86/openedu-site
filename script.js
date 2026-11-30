* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: "Segoe UI", Inter, Arial, sans-serif;
}

.auth-wrapper {
  position: relative;
  overflow: hidden;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #eef2f6;
  background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
  background-size: 16px 16px;
  padding: 1rem;
}

.fundo-estudo {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.item-caindo {
  position: absolute;
  top: -40px;
  color: rgba(37, 99, 235, 0.2);
  font-weight: 700;
  user-select: none;
  will-change: transform;
  animation: cairEstudo linear infinite;
}

@keyframes cairEstudo {
  0% {
    transform: translateY(-40px) rotate(0deg);
    opacity: 0;
  }
  12% {
    opacity: 1;
  }
  88% {
    opacity: 1;
  }
  100% {
    transform: translateY(105vh) rotate(20deg);
    opacity: 0;
  }
}

.auth-card {
  position: relative;
  z-index: 1;
  background: #ffffff;
  width: 100%;
  max-width: 360px;
  padding: 2.2rem 1.8rem;
  border-radius: 16px;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.08);
  display: flex;
  flex-direction: column;
}

.logo-azul {
  color: #1d4ed8;
  text-align: center;
  font-size: 1.6rem;
  font-weight: 800;
  letter-spacing: 0.4px;
  margin-bottom: 0.9rem;
}

.badge-boas-vindas {
  background: #e2e8f0;
  color: #334155;
  text-align: center;
  font-size: 0.8rem;
  font-weight: 500;
  padding: 7px;
  border-radius: 6px;
  margin-bottom: 1.2rem;
}

.subtitulo-auth {
  text-align: center;
  color: #1e293b;
  font-size: 0.95rem;
  margin-bottom: 1.2rem;
}

.auth-card label {
  display: block;
  font-size: 0.78rem;
  font-weight: 600;
  color: #475569;
  margin-bottom: 4px;
}

.auth-card input {
  width: 100%;
  background: #e2e8f0;
  border: none;
  border-radius: 8px;
  padding: 11px 12px;
  margin-bottom: 14px;
  color: #0f172a;
  font-size: 0.9rem;
  outline: none;
}

.auth-card input:focus {
  box-shadow: 0 0 0 2px #2563eb;
}

.btn-azul {
  background: #1d4ed8;
  color: #ffffff;
  border: none;
  border-radius: 20px;
  padding: 12px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 4px;
}

.btn-azul:hover {
  background: #1e40af;
}

.link-auth {
  text-align: center;
  font-size: 0.78rem;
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
  font-size: 0.82rem;
  margin-bottom: 12px;
  word-break: break-word;
}
