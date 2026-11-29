
import type { Handler } from "@netlify/functions";
import nodemailer from "nodemailer";

const corsHeaders = {
    "Content-Type": "application/json",
};

function response(
    statusCode: number,
    data: object,
    origin?: string
) {
    return {
        statusCode,
        headers: {
            ...corsHeaders,
            ...(origin
                ? {
                    "Access-Control-Allow-Origin": origin,
                    "Access-Control-Allow-Headers": "Content-Type",
                    "Access-Control-Allow-Methods": "POST, OPTIONS",
                    "Vary": "Origin",
                }
                : {}),
        },
        body: JSON.stringify(data),
    };
}

export const handler: Handler = async (event) => {
    const origin = event.headers.origin || event.headers.Origin;

    const allowedOrigins = [
        process.env.ALLOWED_ORIGIN,
        "http://localhost:8888",
        "http://127.0.0.1:8888",
    ].filter(Boolean);

    const allowedOrigin = origin && allowedOrigins.includes(origin)
        ? origin
        : process.env.ALLOWED_ORIGIN;

    if (origin && !allowedOrigins.includes(origin)) {
        return response(403, {
            error: "Origem não autorizada.",
        });
    }

    if (event.httpMethod === "OPTIONS") {
        return {
            statusCode: 204,
            headers: {
                ...corsHeaders,
                "Access-Control-Allow-Origin": allowedOrigin || "",
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Allow-Methods": "POST, OPTIONS",
            },
            body: "",
        };
    }

    if (event.httpMethod !== "POST") {
        return response(405, {
            error: "Método não permitido.",
        }, allowedOrigin);
    }

    try {
        if (!event.body) {
            return response(400, {
                error: "Nenhum dado foi enviado.",
            }, allowedOrigin);
        }

        const { email, message } = JSON.parse(event.body);

        if (
            typeof email !== "string" ||
            typeof message !== "string" ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
            !message.trim()
        ) {
            return response(400, {
                error: "Informe um e-mail válido e uma mensagem.",
            }, allowedOrigin);
        }

        const host = process.env.SMTP_HOST;
        const port = Number(process.env.SMTP_PORT || 587);
        const secure = process.env.SMTP_SECURE === "true";
        const user = process.env.SMTP_USER;
        const pass = process.env.SMTP_PASS;
        const contactEmail = process.env.CONTACT_EMAIL;

        if (!host || !user || !pass || !contactEmail) {
            console.error("Configurações SMTP incompletas.");

            return response(500, {
                error: "Configurações de e-mail incompletas no servidor.",
            }, allowedOrigin);
        }

        const transporter = nodemailer.createTransport({
            host,
            port,
            secure,
            auth: {
                user,
                pass,
            },
        });

        await transporter.sendMail({
            from: {
                name: "LEVEL UP | Game Hub",
                address: user,
            },
            to: contactEmail,
            replyTo: email.trim(),
            subject: "Nova mensagem - LEVEL UP | Game Hub",
            text: [
                "Nova mensagem recebida pelo site LEVEL UP | Game Hub.",
                "",
                `E-mail do visitante: ${email.trim()}`,
                "",
                "Mensagem:",
                message.trim(),
            ].join("\n"),
        });

        return response(200, {
            success: true,
            message: "Mensagem enviada com sucesso!",
        }, allowedOrigin);

        } catch (error) {
        console.error("Erro ao enviar e-mail:", error);

        const errorMessage = error instanceof Error
            ? error.message
            : String(error);

        return response(500, {
            error: `Falha no envio: ${errorMessage}`,
        }, allowedOrigin);
    }
};