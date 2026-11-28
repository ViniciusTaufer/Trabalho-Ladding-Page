import { useState } from "react";
import "./Header.css";

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  function fecharMenu() {
    setMenuAberto(false);
  }

  return (
    <header className="site-header">
      <div className="header-container">

       
        <a href="#hero" className="logo" onClick={fecharMenu}>
          <span>LEVEL UP</span>
          <small>GAME HUB</small>
        </a>

        
        <nav className={menuAberto ? "nav ativo" : "nav"}>
          <a href="#hero" onClick={fecharMenu}>Início</a>
          <a href="#solution" onClick={fecharMenu}>Explore</a>
          <a href="#testimonials" onClick={fecharMenu}>Comunidade</a>
          <a href="#pricing" onClick={fecharMenu}>Planos</a>
          <a href="#contact" onClick={fecharMenu}>Contato</a>

         
          <div className="mobile-actions">
            <a href="/login" className="login" onClick={fecharMenu}>
              Login
            </a>

            <a href="/cadastro" className="cadastro" onClick={fecharMenu}>
              Criar conta
            </a>
          </div>
        </nav>

        
        <div className="header-actions">
          <a href="/login" className="login">
            Login
          </a>

          <a href="/cadastro" className="cadastro">
            Criar conta
          </a>
        </div>

        
        <button
          type="button"
          className="menu-hamburger"
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuAberto}
        >
          {menuAberto ? "✕" : "☰"}
        </button>

      </div>
    </header>
  );
}

export default Header;
