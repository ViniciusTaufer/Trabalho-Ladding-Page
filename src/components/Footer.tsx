import "../styles/footer.css";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">

                <div className="footer-content">

                   
                    <div className="footer-brand">
                        <h3>LEVEL UP</h3>

                        <a
                            href="https://www.instagram.com/"
                            target="_blank"
                            rel="noreferrer"
                            className="instagram-link"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <rect
                                    x="3"
                                    y="3"
                                    width="18"
                                    height="18"
                                    rx="5"
                                />
                                <circle cx="12" cy="12" r="4" />
                                <circle
                                    cx="18"
                                    cy="6"
                                    r="1"
                                    fill="currentColor"
                                />
                            </svg>

                            <span>Instagram</span>
                        </a>

                    </div>

                    
                    <div className="footer-column">
                        <h3>A plataforma</h3>

                        <a href="#solution">Sobre o projeto</a>
                        <a href="#contact">Comunidade</a>
                        <a href="#testimonials">Novidades</a>
                    </div>

                    
                    <div className="footer-column">
                        <h3>Explore</h3>

                        <a href="#bolos">Jogos em destaque</a>
                        <a href="#pricing">Lançamentos</a>
                        <a href="#testimonials">Comunidade gamer</a>
                    </div>

                  
                    <div className="footer-column">
                        <h3>Atalhos</h3>

                        <a href="#solution">Plataforma</a>
                        <a href="#pricing">Planos</a>
                        <a href="#testimonials">Depoimentos</a>
                        <a href="#contact">Contato</a>
                    </div>

                </div>

                
                <div className="footer-bottom">
                    <p>
                        Feito para quem vive o universo dos games ♥
                        <span>@24024 AKTITECH</span>
                        - Todos os direitos reservados.
                    </p>
                </div>

            </div>
        </footer>
    );
}
