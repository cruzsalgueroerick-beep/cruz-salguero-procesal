import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, PhoneCall, ShieldCheck } from "lucide-react";

interface NavbarProps {
  onAddAlert: (type: "success" | "warning" | "info" | "quote" | "confidential", title: string, message: string) => void;
}

export default function Navbar({ onAddAlert }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Inicio", href: "#inicio" },
    { name: "Servicios", href: "#servicios" },
    { name: "Honorarios", href: "#honorarios" },
    { name: "Cómo Trabajo", href: "#como-trabajo" },
    { name: "Perfil", href: "#perfil" },
    { name: "Para Quién", href: "#para-quien" },
    { name: "Contacto", href: "#contacto" },
  ];

  const handleUrgentConsultation = () => {
    onAddAlert(
      "confidential",
      "Canal de Confidencialidad Activado",
      "Se ha habilitado un canal cifrado de pre-evaluación para su consulta jurídica urgente."
    );
    // Scroll to contact form
    const contactElement = document.getElementById("contacto");
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Brand */}
          <a href="#inicio" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-brand-navy flex items-center justify-center rounded-sm shadow-md shadow-brand-navy/10">
              <span className="text-white font-serif font-bold text-xl italic">C</span>
            </div>
            <div className="flex flex-col text-left">
              <span className="font-serif text-xl tracking-tight font-bold text-brand-navy">
                Cruz Salguero <span className="text-brand-slate font-light">Procesal</span>
              </span>
              <span className="text-[10px] text-brand-slate font-mono tracking-widest uppercase">
                Back Office Procesal
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-semibold uppercase tracking-widest text-brand-slate hover:text-brand-navy transition-colors py-2 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-navy transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:block">
            <button
              onClick={handleUrgentConsultation}
              className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-light text-white px-5 py-2.5 rounded-sm text-xs font-bold tracking-widest uppercase transition-all shadow-md shadow-brand-navy/10 cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              Consulta Urgente
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-navy hover:text-brand-navy-light p-2 rounded-lg cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2.5 rounded-sm text-sm font-semibold uppercase tracking-wider text-brand-slate hover:bg-slate-50 hover:text-brand-navy transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 px-3">
                <button
                  onClick={handleUrgentConsultation}
                  className="w-full flex items-center justify-center gap-2 bg-brand-navy text-white px-4 py-3 rounded-sm text-xs font-bold tracking-widest uppercase transition-all cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" />
                  Consulta Urgente
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
