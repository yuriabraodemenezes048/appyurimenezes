import { Mail, Instagram, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";

const WHATSAPP = "https://wa.me/5548999999999";

export function Footer() {
  return (
    <footer className="border-t border-line/60 py-12">
      <div className="mx-auto max-w-content px-6">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a href="#inicio" aria-label="Menezes Studio — início">
              <Logo />
            </a>
            <p className="mt-4 max-w-xs text-sm text-muted">
              Você foca no seu negócio.{" "}
              <span className="text-brand-hover">Nós cuidamos da tecnologia.</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="mailto:contato@menezesstudio.com.br"
              aria-label="Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line text-muted transition-colors duration-300 hover:border-brand-hover/40 hover:text-brand-hover"
            >
              <Mail size={18} />
            </a>
            <a
              href="https://instagram.com/menezesstudio"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line text-muted transition-colors duration-300 hover:border-brand-hover/40 hover:text-brand-hover"
            >
              <Instagram size={18} />
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line text-muted transition-colors duration-300 hover:border-brand-hover/40 hover:text-brand-hover"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line/60 pt-6 text-sm text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Menezes Studio. Todos os direitos reservados.</p>
          <p>contato@menezesstudio.com.br</p>
        </div>
      </div>
    </footer>
  );
}
