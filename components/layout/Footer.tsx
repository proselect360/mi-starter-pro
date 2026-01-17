"use client";

import { Container, StudioLogo } from "@/components/ui";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white py-12">
      <Container>
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Logo y Eslogan */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <StudioLogo />
            <p className="text-sm text-slate-500">
              Diseño digital con verdad y estrategia.
            </p>
          </div>

          {/* Enlaces Rápidos */}
          <nav className="flex gap-6 text-sm font-medium text-slate-600">
            <Link href="#" className="hover:text-primary transition-colors">Proyectos</Link>
            <Link href="#" className="hover:text-primary transition-colors">Servicios</Link>
            <Link href="#" className="hover:text-primary transition-colors">Contacto</Link>
          </nav>

          {/* Copyright */}
          <div className="text-sm text-slate-400">
            © {currentYear} Veritus Studio. Todos los derechos reservados.
          </div>
        </div>
      </Container>
    </footer>
  );
}