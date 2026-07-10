import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  FileText, 
  ShieldAlert, 
  Search, 
  ClipboardCheck, 
  Scale, 
  Users, 
  ChevronRight, 
  Calculator, 
  Clock, 
  ShieldCheck,
  Check
} from "lucide-react";
import { SERVICES_DATA } from "../data";
import { Service } from "../types";

// Dynamic Lucide icon mapper
const iconMap: Record<string, any> = {
  FileText,
  ShieldAlert,
  Search,
  ClipboardCheck,
  Scale,
  Users
};

interface ServicesProps {
  onAddAlert: (type: "success" | "warning" | "info" | "quote" | "confidential", title: string, message: string) => void;
}

export default function Services({ onAddAlert }: ServicesProps) {
  const [activeService, setActiveService] = useState<string | null>(null);
  
  // State for the interactive estimation calculator
  const [calcService, setCalcService] = useState(SERVICES_DATA[0].id);
  const [calcComplexity, setCalcComplexity] = useState("media");
  const [calcUrgency, setCalcUrgency] = useState("estandar");

  const handleEstimateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const selectedService = SERVICES_DATA.find(s => s.id === calcService);
    const serviceName = selectedService ? selectedService.title : "Servicio Procesal";
    
    // Calculate estimates conceptually
    let timeEstimate = "4 a 6 días hábiles";
    let baseValue = "Estimación según complejidad";
    
    if (calcUrgency === "urgente") {
      timeEstimate = "24 a 48 horas (Sujeto a recargo)";
    } else if (calcComplexity === "alta") {
      timeEstimate = "7 a 10 días hábiles";
    }

    if (calcComplexity === "baja") {
      baseValue = "Complejidad General: Baja (Redacción directa, fundamentos consolidados)";
    } else if (calcComplexity === "media") {
      baseValue = "Complejidad General: Media (Requiere análisis jurisprudencial intermedio)";
    } else {
      baseValue = "Complejidad General: Alta (Litigio complejo, múltiples demandados o cuantía elevada)";
    }

    onAddAlert(
      "quote",
      `Presupuesto Estimado: ${serviceName}`,
      `Alcance estimado: ${baseValue}. Tiempo aproximado: ${timeEstimate}. Se ha cargado esta cotización pre-formal en la agenda de contacto.`
    );

    // Scroll to contact form and populate details
    const contactForm = document.getElementById("contacto");
    if (contactForm) {
      contactForm.scrollIntoView({ behavior: "smooth" });
      // We will also send a message to prompt the user to finalize
      setTimeout(() => {
        const messageField = document.getElementById("mensaje-input") as HTMLTextAreaElement;
        if (messageField) {
          messageField.value = `Hola Msc. Cruz, utilicé el cotizador para: "${serviceName}" con complejidad ${calcComplexity.toUpperCase()} y urgencia ${calcUrgency.toUpperCase()}. Me gustaría formalizar este requerimiento.`;
          messageField.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }, 800);
    }
  };

  return (
    <section id="servicios" className="py-24 bg-white relative">
      {/* Decorative backdrop glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-semibold text-brand-navy font-mono tracking-widest uppercase mb-3">
            SERVICIOS PRINCIPALES
          </h2>
          <p className="text-3xl sm:text-4xl font-serif text-brand-navy tracking-tight">
            Soluciones jurídicas de alta precisión procesal.
          </p>
          <div className="h-1 w-12 bg-brand-gold mx-auto mt-4 rounded-full" />
          <p className="text-sm text-brand-slate mt-4 leading-relaxed">
            Especialidad quirúrgica en el diseño de escritos y la conducción teórica del litigio, estructurando cada argumento con la visión crítica del juzgador.
          </p>
        </div>

        {/* Services Grid with details toggle */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {SERVICES_DATA.map((service) => {
            const IconComponent = iconMap[service.icon] || Scale;
            const isSelected = activeService === service.id;

            return (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className={`bg-white rounded-lg p-6 border transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                  isSelected 
                    ? "border-brand-navy shadow-xl shadow-slate-200/50 ring-1 ring-brand-navy/20" 
                    : "border-slate-200 hover:border-brand-navy hover:shadow-lg hover:shadow-slate-200/30"
                }`}
                onClick={() => {
                  setActiveService(isSelected ? null : service.id);
                  onAddAlert(
                    "info",
                    `Detalles de ${service.title}`,
                    `Mostrando los entregables específicos y el enfoque técnico aplicado a esta categoría.`
                  );
                }}
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="bg-brand-slate-light border border-slate-200 p-3 rounded-sm text-brand-navy">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] text-brand-slate font-mono">BOUTIQUE LEGAL</span>
                  </div>

                  {/* Title & Short Desc */}
                  <h3 className="text-base font-bold text-brand-navy tracking-tight mb-2 font-serif">
                    {service.title}
                  </h3>
                  <p className="text-xs text-brand-slate leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Expandable deliverable checklist */}
                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 mt-4 border-t border-slate-200 space-y-2.5">
                          <p className="text-[11px] font-bold text-brand-navy font-mono uppercase tracking-wider">
                            Entregables y Cobertura:
                          </p>
                          {service.details.map((detail, idx) => (
                            <div key={idx} className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-brand-gold mt-0.5 flex-shrink-0" />
                              <span className="text-xs text-brand-slate-dark leading-normal">{detail}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Footer Action */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-brand-slate hover:text-brand-navy transition-colors">
                  <span>{isSelected ? "Ocultar entregables" : "Ver entregables detallados"}</span>
                  <ChevronRight className={`w-4 h-4 transform transition-transform ${isSelected ? "rotate-90 text-brand-navy" : ""}`} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Innovative Interactive Estimator Widget (un poco de JavaScript para mostrar alertas) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-brand-slate-light rounded-lg border border-slate-200 p-8 shadow-xl shadow-slate-200/30 relative overflow-hidden"
        >
          {/* Subtle decorative glow lines */}
          <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-gradient-to-b from-brand-gold/10 to-transparent blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Info Box */}
            <div className="lg:col-span-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-brand-navy text-xs font-mono mb-4">
                <Calculator className="w-3.5 h-3.5" />
                <span>COTIZADOR PRE-VIRTUAL</span>
              </div>
              <h3 className="text-2xl font-serif text-brand-navy tracking-tight mb-4">
                Estime su escrito procesal de inmediato.
              </h3>
              <p className="text-xs text-brand-slate leading-relaxed mb-6">
                Seleccione el tipo de documento o servicio técnico que requiere para su firma, configure la complejidad del expediente y reciba un estimado aproximado del tiempo y alcance.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3 bg-white p-3 rounded-lg border border-slate-200">
                  <Clock className="w-4 h-4 text-brand-navy" />
                  <div>
                    <p className="text-xs font-bold text-brand-navy">Tiempos transparentes</p>
                    <p className="text-[11px] text-brand-slate">Compromiso de entrega ágil sin mermar la rigurosidad técnica.</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-white p-3 rounded-lg border border-slate-200">
                  <ShieldCheck className="w-4 h-4 text-brand-gold" />
                  <div>
                    <p className="text-xs font-bold text-brand-navy">Visión judicial</p>
                    <p className="text-[11px] text-brand-slate">Garantía de revisión interna detallada antes del envío.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Calculator Form */}
            <form onSubmit={handleEstimateSubmit} className="lg:col-span-7 bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                
                {/* Service Type */}
                <div className="flex flex-col text-left">
                  <label htmlFor="service-select" className="text-[10px] font-bold text-brand-slate-dark font-mono uppercase mb-2">
                    Tipo de Servicio
                  </label>
                  <select
                    id="service-select"
                    value={calcService}
                    onChange={(e) => setCalcService(e.target.value)}
                    className="bg-brand-slate-light text-xs text-brand-navy border border-slate-200 rounded-sm p-3 focus:outline-none focus:border-brand-navy transition-colors w-full cursor-pointer"
                  >
                    {SERVICES_DATA.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Complexity Level */}
                <div className="flex flex-col text-left">
                  <label htmlFor="complexity-select" className="text-[10px] font-bold text-brand-slate-dark font-mono uppercase mb-2">
                    Complejidad del Caso
                  </label>
                  <select
                    id="complexity-select"
                    value={calcComplexity}
                    onChange={(e) => setCalcComplexity(e.target.value)}
                    className="bg-brand-slate-light text-xs text-brand-navy border border-slate-200 rounded-sm p-3 focus:outline-none focus:border-brand-navy transition-colors w-full cursor-pointer"
                  >
                    <option value="baja">Baja (Escritos directos / incidentes simples)</option>
                    <option value="media">Media (Demandas ordinarias / recursos estándar)</option>
                    <option value="alta">Alta (Expedientes voluminosos / casación compleja)</option>
                  </select>
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {/* Urgency */}
                <div className="flex flex-col text-left">
                  <label htmlFor="urgency-select" className="text-[10px] font-bold text-brand-slate-dark font-mono uppercase mb-2">
                    Plazo Sugerido
                  </label>
                  <select
                    id="urgency-select"
                    value={calcUrgency}
                    onChange={(e) => setCalcUrgency(e.target.value)}
                    className="bg-brand-slate-light text-xs text-brand-navy border border-slate-200 rounded-sm p-3 focus:outline-none focus:border-brand-navy transition-colors w-full cursor-pointer"
                  >
                    <option value="estandar">Estándar (Conforme a programación ordinaria)</option>
                    <option value="urgente">Urgencia Procesal (Vencimiento de término inminente)</option>
                  </select>
                </div>

                {/* Cost/Method Info */}
                <div className="bg-brand-slate-light border border-slate-200 rounded-sm p-3 flex flex-col justify-center text-left">
                  <span className="text-[10px] text-brand-navy font-mono font-bold tracking-wider uppercase">MODALIDAD DE SERVICIO</span>
                  <p className="text-[11px] text-brand-slate mt-1 leading-normal">
                    Servicio freelance jurídico de alta especialidad. Confidencialidad bajo acuerdo (NDA).
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-navy hover:bg-brand-navy-light text-white py-3.5 rounded-sm text-xs font-bold tracking-widest uppercase border border-brand-navy/10 transition-all shadow-md shadow-brand-navy/10 cursor-pointer"
              >
                <Calculator className="w-4 h-4" />
                Generar Estimación y Redactar Solicitud
              </button>
            </form>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
