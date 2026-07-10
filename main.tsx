import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, BookOpen, Sparkles, Lock, ShieldAlert, CheckCircle, ExternalLink, GraduationCap, Gavel, X, Phone } from "lucide-react";
import attorneyPortrait from "../assets/images/escritorio.jpg";
import { DIFFERENTIALS } from "../data";

interface ProfileProps {
  onAddAlert: (type: "success" | "warning" | "info" | "quote" | "confidential", title: string, message: string) => void;
}

const diffIconMap: Record<string, any> = {
  Award,
  BookOpen,
  Sparkles,
  Lock
};

export default function Profile({ onAddAlert }: ProfileProps) {
  const [showCredentials, setShowCredentials] = useState(false);

  const handleVerifyCredentials = () => {
    setShowCredentials(true);
    onAddAlert(
      "success",
      "Credenciales Verificadas",
      "Mostrando el resumen de calificaciones, trayectoria oficial y títulos académicos de Msc. Erick Cruz Salguero."
    );
  };

  return (
    <section id="perfil" className="py-24 bg-white relative">
      {/* Absolute background effects */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-brand-navy/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Profile Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Portrait Column */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xl relative"
            >
              {/* Top sheen decoration */}
              <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/40 to-transparent pointer-events-none rounded-t-lg" />

              <img
                src={attorneyPortrait}
                alt="Msc. Erick Cruz Salguero"
                className="w-full h-auto object-cover rounded-lg border border-slate-100 shadow-sm transition-all duration-500"
                referrerPolicy="no-referrer"
              />

              {/* Tag overlay */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md border border-slate-200 p-4 rounded-lg text-left shadow-lg">
                <h4 className="text-sm font-bold text-brand-navy tracking-tight font-serif">
                  Msc. Erick Cruz Salguero
                </h4>
                <p className="text-[11px] text-brand-slate mt-0.5 leading-relaxed">
                  Msc. en Derecho Procesal Civil y Mercantil, con amplia trayectoria en la elaboración de sentencias y resoluciones complejas.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Profile Details Column */}
          <div className="lg:col-span-7 text-left">
            <span className="text-xs font-semibold text-brand-navy font-mono tracking-widest uppercase mb-3 block">
              PERFIL PROFESIONAL Y PERSPECTIVA JUDICIAL
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-brand-navy tracking-tight leading-tight mb-6">
              La ventaja técnica de conocer el tribunal desde adentro.
            </h2>
            <p className="text-sm text-brand-slate-dark leading-relaxed mb-5">
              Haber trabajado durante 15 años directamente en la sede civil de los tribunales salvadoreños redactando proyectos de resoluciones, autos de admisión y sentencias me permite ofrecer una ventaja invaluable a las firmas legales: <strong>saber con precisión matemática qué argumentos prosperan, qué vacíos rechaza el juzgador y cómo estructurar una demanda impecable</strong>.
            </p>
            <p className="text-xs text-brand-slate leading-relaxed mb-8">
              No ofrezco simplemente redacción jurídica estándar. Aporto una visión interna exhaustiva fundamentada en estudios especializados de Maestría, dominio de los plazos procesales del CPCM y destreza en los criterios más recientes de los tribunales salvadoreños. Su firma escala en reputación técnica y efectividad procesal desde el primer escrito.
            </p>

            {/* Quick differential specs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="bg-brand-slate-light p-4 rounded-lg border border-slate-200 flex items-start gap-3">
                <div className="bg-white p-2 rounded-sm text-brand-navy border border-slate-200 shadow-sm">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-brand-navy uppercase">Grado Académico</h4>
                  <p className="text-[11px] text-brand-slate mt-1">Msc. en Derecho Procesal Civil y Mercantil.</p>
                </div>
              </div>

              <div className="bg-brand-slate-light p-4 rounded-lg border border-slate-200 flex items-start gap-3">
                <div className="bg-white p-2 rounded-sm text-brand-navy border border-slate-200 shadow-sm">
                  <Gavel className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-brand-navy uppercase">Enfoque de Sentencia</h4>
                  <p className="text-[11px] text-brand-slate mt-1">Diseño lógico-argumentativo blindado contra apelaciones.</p>
                </div>
              </div>
            </div>

            {/* Verification and Contact Buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={handleVerifyCredentials}
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-brand-navy px-5 py-3 rounded-sm text-xs font-bold tracking-widest uppercase border border-brand-navy transition-all cursor-pointer shadow-sm"
              >
                Verificar Credenciales y Especialidad
                <ExternalLink className="w-3.5 h-3.5 text-brand-navy" />
              </button>

              <a
                href="https://wa.me/50371769999"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-sm text-xs font-bold tracking-widest uppercase transition-all cursor-pointer shadow-md shadow-emerald-600/10"
              >
                <Phone className="w-3.5 h-3.5 text-white fill-white" />
                <span>WhatsApp Directo</span>
                <span className="text-emerald-100 font-mono text-[11px]">(503) 7176-9999</span>
              </a>
            </div>
          </div>

        </div>

        {/* Differentials Grid (4 Boxes) */}
        <div>
          <h3 className="text-xs font-bold text-brand-slate-dark font-mono tracking-widest uppercase mb-10 text-center">
            NUESTROS DIFERENCIALES COMPETITIVOS
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DIFFERENTIALS.map((diff, idx) => {
              const Icon = diffIconMap[diff.icon] || Award;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.1 }}
                  className="bg-white p-5 rounded-lg border border-slate-200 text-left flex flex-col items-start shadow-md shadow-slate-100/50"
                >
                  <div className="bg-brand-slate-light p-2.5 rounded-sm text-brand-navy border border-slate-200 mb-4">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-brand-navy tracking-wider uppercase mb-2 font-serif">
                    {diff.title}
                  </h4>
                  <p className="text-[11px] text-brand-slate leading-relaxed">
                    {diff.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Interactive Modal for Verification / Alerts (un poco de JavaScript para mostrar alertas) */}
      <AnimatePresence>
        {showCredentials && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCredentials(false)}
              className="absolute inset-0 bg-[#1A2E4B]/40 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white border border-slate-200 rounded-lg w-full max-w-xl p-6 relative z-10 shadow-2xl text-left"
            >
              {/* Close button */}
              <button
                onClick={() => setShowCredentials(false)}
                className="absolute top-4 right-4 text-brand-slate hover:text-brand-navy p-1 rounded-sm hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 border-b border-slate-200 pb-4 mb-5">
                <div className="bg-brand-slate-light p-2 rounded-sm text-brand-navy border border-slate-200">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-brand-navy font-serif">Trayectoria Validada</h3>
                  <p className="text-[10px] text-brand-slate font-mono tracking-widest">RESUMEN CURRICULAR ADMITIDO</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-brand-slate-light p-4 rounded-sm border border-slate-200">
                  <p className="text-xs font-bold text-brand-navy uppercase mb-2 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-brand-gold" /> Maestría en Derecho Procesal
                  </p>
                  <p className="text-[11px] text-brand-slate leading-relaxed">
                    Especialización avanzada en el CPCM (Código Procesal Civil y Mercantil) de El Salvador. Dominio pleno de recursos, apelaciones ordinarias, casación y litigio oral estratégico.
                  </p>
                </div>

                <div className="bg-brand-slate-light p-4 rounded-sm border border-slate-200">
                  <p className="text-xs font-bold text-brand-navy uppercase mb-2 flex items-center gap-1.5">
                    <Gavel className="w-4 h-4 text-brand-gold" /> 15 Años de Redacción Jurídica
                  </p>
                  <p className="text-[11px] text-brand-slate leading-relaxed">
                    Redactor de proyectos de sentencias definitivas, interlocutorias e improponibilidades en el ámbito jurídico civil salvadoreño, evaluando la idoneidad probatoria y procesal directa.
                  </p>
                </div>

                <div className="bg-brand-slate-light p-4 rounded-sm border border-slate-200">
                  <p className="text-xs font-bold text-brand-navy uppercase mb-2 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-brand-gold" /> Cobertura Nacional de Audiencias
                  </p>
                  <p className="text-[11px] text-brand-slate leading-relaxed">
                    Asistencia técnica procesal presencial para soporte en audiencias claves en todo el país, estructurando alegatos de apertura, interrogatorios y conclusiones críticas bajo petición.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 flex justify-end gap-3">
                <button
                  onClick={() => setShowCredentials(false)}
                  className="bg-white hover:bg-slate-100 text-brand-slate border border-slate-200 px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Cerrar
                </button>
                <button
                  onClick={() => {
                    setShowCredentials(false);
                    const element = document.getElementById("contacto");
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" });
                    }
                    onAddAlert(
                      "info",
                      "Agendamiento de Reunión",
                      "Procediendo al formulario para agendar una sesión por Zoom o Teams con Msc. Erick Cruz."
                    );
                  }}
                  className="bg-brand-navy hover:bg-brand-navy-light text-white px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Agendar Consulta
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
