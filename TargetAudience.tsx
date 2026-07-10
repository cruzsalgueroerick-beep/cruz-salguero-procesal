import { motion } from "motion/react";
import { Scale, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";
import legalSchematic from "../assets/images/escritorio_inicio.jpg";

interface HeroProps {
  onAddAlert: (type: "success" | "warning" | "info" | "quote" | "confidential", title: string, message: string) => void;
}

export default function Hero({ onAddAlert }: HeroProps) {
  const handleConsultProposal = () => {
    onAddAlert(
      "quote",
      "Calculadora de Propuestas Procesales",
      "Escriba los detalles de su caso en la sección de contacto para recibir un diagnóstico técnico y una cotización exacta."
    );
    const element = document.getElementById("contacto");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLearnMore = () => {
    onAddAlert(
      "info",
      "Diferencial del Servicio",
      "Descubra cómo nuestra experiencia judicial de 15 años optimiza la admisión y valoración de sus escritos procesales."
    );
    const element = document.getElementById("servicios");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="inicio" className="relative bg-[#FDFBF7] pt-12 pb-24 md:py-32 overflow-hidden">
      {/* Absolute Decorative Ambient Backgrounds */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,168,128,0.12),transparent_50%)]" />
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />
      
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Spec Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-brand-slate-dark text-[10px] font-bold tracking-widest uppercase mb-6"
            >
              <Scale className="w-3.5 h-3.5 text-brand-navy" />
              <span>Apoyo Externo Especializado para Firmas Jurídicas</span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-serif text-brand-navy tracking-tight leading-[1.1] mb-6"
            >
              Soporte jurídico <span className="italic font-light text-brand-slate">especializado</span> en Derecho Procesal Civil y Mercantil.
            </motion.h1>

            {/* Underline/Pill description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-brand-slate-dark/95 font-serif italic leading-relaxed mb-4 max-w-2xl"
            >
              Redacción, argumentación y estrategia procesal con visión judicial.
            </motion.p>

            {/* Subtitle / commercial positioning */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sm sm:text-base text-brand-slate leading-relaxed mb-8 max-w-2xl border-l-2 border-brand-navy pl-4"
            >
              Servicio externo, confidencial y técnico para despachos que requieren escritos sólidos, análisis jurídico riguroso y apoyo procesal de alta precisión.
            </motion.p>

            {/* Innovative Concept Callout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-8 p-4 bg-white rounded-lg border border-slate-200/80 shadow-lg shadow-slate-200/40 backdrop-blur-sm max-w-xl flex items-start gap-3.5"
            >
              <div className="bg-brand-navy/5 p-2 rounded-sm text-brand-navy flex-shrink-0 mt-0.5 border border-brand-navy/10">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-brand-navy tracking-wide uppercase">
                  Back Office Procesal Premium
                </h3>
                <p className="text-xs text-brand-slate mt-1 leading-relaxed">
                  Externalice su producción jurídica bajo demanda con respaldo técnico especializado de primer nivel. Sin costos fijos de contratación laboral.
                </p>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <button
                onClick={handleConsultProposal}
                className="inline-flex items-center justify-center gap-2 bg-brand-navy hover:bg-brand-navy-light text-white px-8 py-4 text-xs font-bold tracking-widest uppercase rounded-sm border border-brand-navy/10 transition-all shadow-md shadow-brand-navy/10 cursor-pointer"
              >
                Agenda una Reunión Virtual
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={handleLearnMore}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-brand-navy px-8 py-4 text-xs font-bold tracking-widest uppercase rounded-sm border border-brand-navy transition-all cursor-pointer"
              >
                <HelpCircle className="w-4 h-4 text-brand-navy" />
                Ver Servicios
              </button>
            </motion.div>
          </div>

          {/* Hero Right Media (Schematic Image representation) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-5 relative"
          >
            {/* Circular glowing aura */}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-gold/10 to-brand-navy/10 rounded-xl blur-2xl filter pointer-events-none" />
            
            {/* Main Visual Card wrapper */}
            <div className="relative bg-white rounded-lg p-2.5 border border-slate-200 shadow-2xl overflow-hidden group">
              {/* Glass reflection sheen */}
              <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/40 to-transparent pointer-events-none rounded-t-lg" />
              
              <img
                src={legalSchematic}
                alt="Esquema Legal de Demanda Sólida Cruz Salguero"
                className="w-full h-auto object-cover rounded-lg border border-slate-100 shadow-sm grayscale-[10%] group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />

              {/* Little detail block underneath */}
              <div className="mt-3.5 px-3 py-2 bg-brand-slate-light rounded-sm border border-slate-200 flex items-center justify-between">
                <span className="text-[10px] text-brand-slate font-mono">ESTRUCTURACIÓN DE PREGUNTAS / CPCM CIVIL</span>
                <span className="text-[10px] text-brand-navy font-mono font-semibold">TÉCNICA DE ALTO NIVEL</span>
              </div>
            </div>

            {/* Small hovering badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-white border border-slate-200 p-3.5 rounded-lg shadow-xl flex items-center gap-3 max-w-[220px]"
            >
              <div className="bg-brand-navy/5 p-1.5 rounded-sm text-brand-navy border border-brand-navy/10 flex-shrink-0">
                <Scale className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-[11px] font-bold text-brand-navy leading-tight">Visión Judicial</p>
                <p className="text-[9px] text-brand-slate mt-0.5 leading-tight">Resoluciones diseñadas desde la lógica interna del juzgado.</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
