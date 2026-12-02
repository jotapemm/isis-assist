import { Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { linkWhatsApp } from "@/lib/whatsapp";
import { SUPORTE_EMAIL, SUPORTE_WHATSAPP } from "@/modulos/legal/responsavel";

/**
 * Falar com o suporte pelo WhatsApp ou por e-mail, com a mensagem já escrita (dá para mudar antes de enviar).
 * Os contatos vêm do deploy (NEXT_PUBLIC_SUPORTE_*); sem nenhum, diz a quem recorrer.
 */
export function BotoesSuporte({ mensagem, assunto, className }: { mensagem: string; assunto: string; className?: string }) {
  const whatsapp = SUPORTE_WHATSAPP && linkWhatsApp(SUPORTE_WHATSAPP, mensagem);
  const email =
    SUPORTE_EMAIL && `mailto:${SUPORTE_EMAIL}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(mensagem)}`;

  if (!whatsapp && !email) {
    return (
      <p className={cn("text-sm text-muted-foreground", className)}>
        Para falar com o suporte, procure quem passou o seu acesso ao Isis-Assist.
      </p>
    );
  }

  return (
    <div className={cn("flex flex-col gap-2 sm:flex-row", className)}>
      {whatsapp && (
        <Button asChild size="lg" className="bg-[#178046] text-white hover:bg-[#136b3a]">
          <a href={whatsapp} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="size-5" aria-hidden="true" />
            Chamar no WhatsApp
          </a>
        </Button>
      )}
      {email && (
        <Button asChild size="lg" variant={whatsapp ? "outline" : "default"}>
          <a href={email}>
            <Mail className="size-5" aria-hidden="true" />
            Mandar por e-mail
          </a>
        </Button>
      )}
    </div>
  );
}
