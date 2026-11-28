import { useEffect, useState } from "react";

import Button from "../components/Button";
import TestimonialCard from "../components/TestimonialCard";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import PricingCard from "../components/PricingCard";

import Menu from "../assets/icons/hamburguer.svg";
import Close from "../assets/icons/close.svg";

import "../styles/utility.css";
import "../styles/header.css";
import "../styles/hero.css";
import "../styles/solution.css";
import "../styles/testimonials.css";
import "../styles/pricing.css";
import "../styles/footer.css";
import "../styles/gaming-theme.css";

interface Plan {
    name: string;
    description: string;
    price: string;
    period: string;
    featured: boolean;
    badge?: string;
    features: string[];
}

export default function Home() {
    const [showMobileMenu, setShowMobileMenu] = useState(false);


    const plans: Plan[] = [
        {
            name: "Player",
            description: "Para começar a explorar novos mundos.",
            price: "Gratuito",
            period: "para sempre",
            featured: false,
            features: [
                "Acesso à seleção de jogos indie",
                "Novidades e recomendações",
                "Lista pessoal de favoritos"
            ]
        },
        {
            name: "Pro",
            description: "Para quem joga com frequência e quer mais vantagens.",
            price: "R$ 19,90",
            period: "por mês",
            featured: false,
            features: [
                "Catálogo ampliado de jogos",
                "Destaques e lançamentos",
                "Atualizações frequentes",
                "Recomendações personalizadas"
            ]
        },
        {
            name: "Ultimate",
            description: "A experiência completa para quem vive games.",
            price: "R$ 39,90",
            period: "por mês",
            featured: true,
            badge: "MAIS POPULAR",
            features: [
                "Seleção premium de jogos",
                "Acesso antecipado a novidades",
                "Listas e coleções exclusivas",
                "Experiência completa para sua biblioteca"
            ]
        }
    ];


    const testimonials = [
        {
            name: "Player 01",
            occupation: "Membro da comunidade",
            testimony:
                "Encontrei ótimos jogos e descobri novos favoritos por aqui!",
            rating: 5,
            image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377ffee?auto=format&fit=crop&w=300&q=80"
        },
        {
            name: "Player 02",
            occupation: "Membro da comunidade",
            testimony:
                "A navegação é simples e sempre encontro algo novo para jogar.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80"
        },
        {
            name: "Player 03",
            occupation: "Membro da comunidade",
            testimony:
                "Uma ótima experiência para quem gosta de conhecer novos games.",
            rating: 4,
            image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80"
        }
    ];

    
    useEffect(() => {
        const html = document.querySelector("html");

        if (html) {
            html.style.overflow = showMobileMenu ? "hidden" : "auto";
        }

        return () => {
            if (html) {
                html.style.overflow = "auto";
            }
        };
    }, [showMobileMenu]);

   
    function closeMenu() {
        setShowMobileMenu(false);
    }

    return (
        <>
            {/* HEADER */}
            <div className="header-wrapper">
                <header className="container">

                    <a
                        href="#hero"
                        className="logo"
                        onClick={closeMenu}
                    >
                        <span>LEVEL UP</span>
                        <small>GAME HUB</small>
                    </a>

                    <nav className="header-nav">

                        <div className="desktop-only">
                            <ul className="header-links">
                                <li><a href="#hero">Início</a></li>
                                <li><a href="#bolos">Jogos em destaque</a></li>
                                <li><a href="#solution">Explore</a></li>
                                <li><a href="#testimonials">Comunidade</a></li>
                                <li><a href="#pricing">Planos</a></li>
                                <li><a href="#contact">Contato</a></li>
                            </ul>
                        </div>

                        <div className="header-actions desktop-only">
                            <a className="login" href="#login">
                                Entrar
                            </a>

                            <Button
                                text="Criar conta"
                                href="#contact"
                            />
                        </div>

                    </nav>

                    
                    <div className="mobile-menu">

                        {!showMobileMenu ? (

                            
                            <button
                                type="button"
                                onClick={() => setShowMobileMenu(true)}
                                className="btn-wrapper"
                                aria-label="Abrir menu"
                                aria-expanded={false}
                                aria-controls="mobile-navigation"
                            >
                                <img src={Menu} alt="" />
                            </button>

                        ) : (

                            
                            <div
                                className="mobile-menu-content"
                                id="mobile-navigation"
                            >

                                <div className="mobile-menu-header">

                                    <a
                                        href="#hero"
                                        className="logo"
                                        onClick={closeMenu}
                                    >
                                        <span>LEVEL UP</span>
                                        <small>GAME HUB</small>
                                    </a>

                                    
                                    <button
                                        type="button"
                                        onClick={closeMenu}
                                        className="btn-wrapper"
                                        aria-label="Fechar menu"
                                    >
                                        <img src={Close} alt="" />
                                    </button>

                                </div>

                                <ul>
                                    <li>
                                        <a onClick={closeMenu} href="#hero">
                                            Início
                                        </a>
                                    </li>

                                    <li>
                                        <a onClick={closeMenu} href="#bolos">
                                            Jogos em destaque
                                        </a>
                                    </li>

                                    <li>
                                        <a onClick={closeMenu} href="#solution">
                                            Explore
                                        </a>
                                    </li>

                                    <li>
                                        <a onClick={closeMenu} href="#testimonials">
                                            Comunidade
                                        </a>
                                    </li>

                                    <li>
                                        <a onClick={closeMenu} href="#pricing">
                                            Planos
                                        </a>
                                    </li>

                                    <li>
                                        <a onClick={closeMenu} href="#contact">
                                            Contato
                                        </a>
                                    </li>

                                    <li>
                                        <a
                                            onClick={closeMenu}
                                            className="login"
                                            href="#login"
                                        >
                                            Entrar
                                        </a>
                                    </li>

                                    <li>
                                        <a
                                            onClick={closeMenu}
                                            className="cadastro"
                                            href="#contact"
                                        >
                                            Criar conta
                                        </a>
                                    </li>
                                </ul>

                            </div>
                        )}

                    </div>

                </header>
            </div>

           
            <section id="hero">

                <div className="hero-decoration">
                    <div className="hero-circle">🎮</div>
                    <div className="hero-decoration-small">✦</div>
                </div>

                <div className="container content">

                    <p className="desktop-only">
                        <span className="hero-eyebrow-dot"></span> SUA PRÓXIMA AVENTURA COMEÇA AQUI
                    </p>

                    <h1>
                        DESCUBRA SEU PRÓXIMO JOGO FAVORITO
                    </h1>

                    <p>
                        Explore universos incríveis, conheça novos lançamentos e encontre experiências que combinam com o seu jeito de jogar.
                    </p>

                    <div className="hero-buttons">
                        <Button
                            text="Explorar jogos"
                            href="#contact"
                        />

                        <Button
                            text="Conheça a plataforma"
                            secondary
                            href="#solution"
                        />
                    </div>

                </div>
            </section>

         
            <section id="bolos" className="container bolos-section">

                <div className="bolos-header">

                    <span className="section-kicker">
                        LEVEL UP GAME HUB
                    </span>

                    <h2>Jogos em destaque</h2>

                    <p>
                        Uma seleção de experiências para todos os estilos. Escolha seu próximo universo e prepare-se para jogar.
                    </p>

                </div>

                <div className="bolos-grid">

                    <article className="bolo-card">
                        <img
                            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=85"
                            alt="Setup gamer com iluminação"
                        />

                        <div className="bolo-card-content">
                            <h3>Experiências épicas</h3>
                            <p>Aventuras, ação e mundos para explorar.</p>
                            <a href="#contact">Ver detalhes</a>
                        </div>
                    </article>

                    <article className="bolo-card">
                        <img
                            src="https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=85"
                            alt="Controle de videogame"
                        />

                        <div className="bolo-card-content">
                            <h3>Setup e tecnologia</h3>
                            <p>O universo gamer vai além da tela.</p>
                            <a href="#contact">Ver detalhes</a>
                        </div>
                    </article>

                    <article className="bolo-card">
                        <img
                            src="https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=85"
                            alt="Jogador em uma arena de esports"
                        />

                        <div className="bolo-card-content">
                            <h3>Competição e estratégia</h3>
                            <p>Desafie seus limites e evolua a cada partida.</p>
                            <a href="#contact">Ver detalhes</a>
                        </div>
                    </article>

                </div>
            </section>

           
            <section className="container" id="solution">

                <div className="solution-showcase">

                    <div className="solution-intro">

                        <span className="section-kicker">
                            LEVEL UP GAME HUB
                        </span>

                        <h2>
                            Tudo o que um gamer procura em um só lugar
                        </h2>

                        <p>
                            Uma plataforma para descobrir jogos, acompanhar tendências e encontrar experiências que merecem espaço na sua biblioteca.
                        </p>

                        <a className="solution-more" href="#pricing">
                            Explorar agora <span>›</span>
                        </a>

                    </div>

                    <div className="solution-feature-cards">

                        <article className="solution-feature-card">

                            <img
                                src="https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=700&q=85"
                                alt="Teclado gamer iluminado"
                                className="solution-image"
                            />

                            <h3>Setup gamer</h3>

                            <p>
                                Equipamentos e acessórios para elevar sua gameplay.
                            </p>

                            <span className="feature-line"></span>

                        </article>

                        <article className="solution-feature-card">

                            <img
                                src="https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=700&q=85"
                                alt="Controle e acessórios de videogame"
                                className="solution-image"
                            />

                            <h3>Comunidade</h3>

                            <p>
                                Compartilhe dicas, descubra novidades e conecte-se com outros jogadores.
                            </p>

                            <span className="feature-line"></span>

                        </article>

                    </div>
                </div>

                <div className="solution-detail">

                    <div className="solution-visual">

                        <div className="visual-pink-block"></div>

                        <div className="visual-sparkle sparkle-one">
                            ✦
                        </div>

                        <div className="visual-sparkle sparkle-two">
                            ✧
                        </div>

                        <div className="dessert-plate">

                            <img
                                src="https://images.unsplash.com/photo-1547394765-185e1e68f34e?auto=format&fit=crop&w=700&q=85"
                                alt="Controle de videogame"
                                className="dessert-emoji"
                            />

                        </div>

                        <div className="visual-note">
                            <span>PLAYER 01 ONLINE</span>
                            <strong>+</strong>
                        </div>

                    </div>

                    <div className="solution-detail-copy">

                        <span className="section-kicker">
                            DENTRO DO GAME
                        </span>

                        <h2>
                            Uma experiência feita para quem ama jogar
                        </h2>

                        <p>
                            De jogos independentes a grandes lançamentos, explore diferentes gêneros, encontre recomendações e monte sua próxima lista de desejos.
                        </p>

                        <a className="solution-more" href="#contact">
                            Encontrar meu próximo jogo <span>›</span>
                        </a>

                    </div>

                </div>

            </section>

            
            <section id="testimonials">

                <header>

                    <span>
                        <p className="desktop-only">
                            A comunidade recomenda
                        </p>

                        <h2>Quem joga, recomenda!</h2>
                    </span>

                    <p>
                        Veja o que outros jogadores estão dizendo sobre suas descobertas e experiências.
                    </p>

                </header>

                <section className="carousel">

                    <div className="carousel-content">

                        {testimonials.map((client) => (
                            <TestimonialCard
                                key={client.name}
                                name={client.name}
                                occupation={client.occupation}
                                testimony={client.testimony}
                                rating={client.rating}
                                image={client.image}
                            />
                        ))}

                    </div>

                    <div
                        className="carousel-content"
                        aria-hidden="true"
                    >

                        {testimonials.map((client) => (
                            <TestimonialCard
                                key={`duplicado-${client.name}`}
                                name={client.name}
                                occupation={client.occupation}
                                testimony={client.testimony}
                                rating={client.rating}
                                image={client.image}
                            />
                        ))}

                    </div>

                </section>

            </section>

            
            <section id="pricing" className="container">

                <header>

                    <p className="desktop-only">
                        ACESSO PARA TODOS OS PLAYERS
                    </p>

                    <h2>Escolha sua experiência</h2>

                </header>

                <section className="even-columns gap-1.5">

                    {plans.map((plan) => (
                        <PricingCard
                            key={plan.name}
                            name={plan.name}
                            description={plan.description}
                            price={plan.price}
                            period={plan.period}
                            features={plan.features}
                            featured={plan.featured}
                            badge={plan.badge}
                        />
                    ))}

                </section>

            </section>

            
            <Contact />

            
            <Footer />

        </>
    );
}
