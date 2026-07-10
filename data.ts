import { motion } from "motion/react";
import { WORK_PACKAGES, HOW_I_WORK_STEPS } from "../data";
import { Check, ClipboardList, Briefcase, RefreshCw, Layers, CalendarCheck } from "lucide-react";

interface HowIWorkProps {
  onAddAlert: (type: "success" | "warning" | "info" | "quote" | "confidential", title: string, message: string) => void;
}

const packageIcons: Record<string, any> = {
  "por-escrito": ClipboardList,
  "bolsa-horas": RefreshCw,
  "acompanamiento-expediente": Layers,
  "revision-complejos": Briefcase
};

export default function HowIWork({ onAddAlert }: HowIWorkProps) {
  
  const handleSelectPackage = (title: string) => {
    onAddAlert(
      "success",
      "Modelo Seleccionado",
      `Ha seleccionado el modelo de soporte: "${title}". En el formulario de contacto puede enviar los primeros antecedentes para este formato.`
    );
    const element = document.getElementById("contacto");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        const messageField = document.getElementById("mensaje-input") as HTMLTextAreaElement;
        if (messageField) {
          messageField.value = `Hola Msc. Cruz, estoy interesado en formalizar un servicio bajo la modalidad de: "${title}". Quedo a la espera de su llamada o reunión virtual para evaluar el alcance.`;
          messageField.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }, 800);
    }
  };

  return (
    <section id="como-trabajo" className="py-24 bg-[#FDFBF7] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-brand-navy/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-80 h-80 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-semibold text-brand-navy font-mono tracking-widest uppercase mb-3">
            METODOLOGÍA Y PAQUETES
          </h2>
          <p className="text-3xl sm:text-4xl font-serif text-brand-navy tracking-tight">
            ¿Cómo trabajamos juntos?
          </p>
          <div className="h-1 w-12 bg-brand-gold mx-auto mt-4 rounded-full" />
          <p className="text-sm text-brand-slate mt-4 leading-relaxed">
            Una estructura operativa 100% digital, transparente e integrada, diseñada para operar como el back office jurídico premium de su firma legal.
          </p>
        </div>

        {/* Process Timeline */}
        <div className="mb-24">
          <h3 className="text-xs font-bold text-brand-slate-dark font-mono tracking-widest uppercase mb-10 text-center">
            EL FLUJO DE TRABAJO PROCESAL (5 PASOS)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {HOW_I_WORK_STEPS.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="bg-white p-5 rounded-lg border border-slate-200 text-left flex flex-col justify-between h-full relative shadow-md shadow-slate-100"
              >
                {/* Arrow connecting desktop */}
                {index < 4 && (
                  <div className="hidden md:block absolute top-1/2 -right-3.5 transform -translate-y-1/2 z-20 text-slate-300 font-bold text-lg select-none">
                    &rarr;
                  </div>
                )}
                
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold bg-brand-slate-light text-brand-navy border border-slate-200 py-1 px-2 rounded-sm">
                      Paso 0{step.id}
                    </span>
                    <span className="text-[10px] text-brand-slate font-mono">{step.duration}</span>
                  </div>
                  <h4 className="text-xs font-bold text-brand-navy tracking-wide uppercase mb-2">
                    {step.title}
                  </h4>
                  <p className="text-[11px] text-brand-slate leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Innovative Packages Bento Grid */}
        <div>
          <div className="text-center mb-12">
            <h3 className="text-xs font-bold text-brand-slate-dark font-mono tracking-widest uppercase mb-2">
              ESTRUCTURAS DE COLABORACIÓN COMERCIAL
            </h3>
            <p className="text-xs text-brand-slate max-w-xl mx-auto">
              Modelos de servicio escalables y previsibles, diseñados para adaptarse a la carga operativa real de su despacho o equipo jurídico.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORK_PACKAGES.map((pkg) => {
              const IconComponent = packageIcons[pkg.id] || ClipboardList;
              return (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="bg-white p-6 rounded-lg border border-slate-200 hover:border-brand-navy transition-all flex flex-col justify-between text-left group shadow-lg shadow-slate-200/50"
                >
                  <div>
                    {/* Header icon / tag */}
                    <div className="flex justify-between items-center mb-4">
                      <div className="bg-brand-slate-light p-2.5 rounded-sm text-brand-navy border border-slate-200 group-hover:bg-brand-navy group-hover:text-white transition-all duration-300">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-[9px] font-mono font-semibold tracking-wider text-brand-slate bg-brand-slate-light px-2 py-0.5 rounded-sm border border-slate-200 uppercase">
                        {pkg.subtitle}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-brand-navy tracking-tight mb-2 uppercase font-serif">
                      {pkg.title}
                    </h4>
                    <p className="text-xs text-brand-slate leading-normal mb-5 min-h-[50px]">
                      {pkg.description}
                    </p>

                    <div className="h-px bg-slate-150 mb-5" />

                    <ul className="space-y-2.5 mb-6">
                      {pkg.features.map((feat, index) => (
                        <li key={index} className="flex items-start gap-2.5">
                          <Check className="w-3.5 h-3.5 text-brand-gold mt-0.5 flex-shrink-0" />
                          <span className="text-[11px] text-brand-slate-dark leading-relaxed">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => handleSelectPackage(pkg.title)}
                    className="w-full inline-flex items-center justify-center gap-1.5 bg-white hover:bg-brand-slate-light text-brand-navy py-2.5 rounded-sm text-xs font-bold uppercase border border-brand-navy transition-all duration-300 cursor-pointer"
                  >
                    <CalendarCheck className="w-3.5 h-3.5 text-brand-navy" />
                    Seleccionar este Formato
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
