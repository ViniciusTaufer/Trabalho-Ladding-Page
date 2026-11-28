import { useState, type FormEvent } from "react";
import "../styles/contact.css";
import { sendContactEmail } from "../services/contactService";

export default function Contact() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setLoading(true);
        setStatus("");

        try {
            await sendContactEmail({
                email,
                message
            });

            setStatus("Mensagem enviada com sucesso! 🎮");
            setEmail("");
            setMessage("");

        } catch (error) {
            setStatus(
                error instanceof Error
                    ? error.message
                    : "Não foi possível enviar sua mensagem."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <section id="contact" className="contact-section">
            <div className="container">

                <header className="contact-header">
                    <p>FALE COM A COMUNIDADE</p>

                    <h2>Entre para o próximo nível</h2>

                    <span>
                        Tem alguma sugestão, dúvida ou ideia para a plataforma?
                        Envie sua mensagem. Vamos construir uma comunidade gamer
                        cada vez melhor. 🎮
                    </span>
                </header>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <label htmlFor="email">
                        Seu e-mail
                    </label>

                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Digite seu e-mail"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />

                    <label htmlFor="motivo">
                        Sua mensagem
                    </label>

                    <textarea
                        id="motivo"
                        name="motivo"
                        placeholder="Conte sua ideia, dúvida ou sugestão..."
                        rows={5}
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Enviando..." : "Enviar mensagem"}
                    </button>

                    {status && (
                        <p role="status">
                            {status}
                        </p>
                    )}
                </form>

            </div>
        </section>
    );
}