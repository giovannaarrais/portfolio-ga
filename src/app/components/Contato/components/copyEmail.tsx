"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";

interface CopyEmailProps {
    email: string;
}

const CopyEmail = ({ email }: CopyEmailProps) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            toast.success("Email copiado para a área de transferência!");
            setTimeout(() => setCopied(false), 2000);
        } catch {
            toast.error("Não foi possível copiar o email.");
        }
    };

    return (
        <div className="mt-2.5 flex flex-wrap items-center gap-3">
            <a
                href={`mailto:${email}`}
                className="text-[clamp(1.25rem,2.4vw,1.7rem)] font-bold tracking-[-0.03em] text-[var(--contact-ink)] transition-colors hover:text-[var(--contact-accent)]"
            >
                {email}
            </a>
            <button
                type="button"
                onClick={handleCopy}
                aria-label={`Copiar email ${email}`}
                className="contact-copy-btn inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium"
            >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                {copied ? "Copiado" : "Copiar"}
            </button>
        </div>
    );
};

export default CopyEmail;
