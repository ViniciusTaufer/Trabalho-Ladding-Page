
interface ContactData {
    email: string;
    message: string;
}

export async function sendContactEmail(data: ContactData) {
    const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    const result = await response.json().catch(() => null);

    if (!response.ok) {
        throw new Error(
            result?.error ||
            result?.message ||
            `Erro ao enviar mensagem (${response.status}).`
        );
    }

    if (!result?.success) {
        throw new Error(
            result?.error || "Não foi possível confirmar o envio."
        );
    }

    return result;
}
