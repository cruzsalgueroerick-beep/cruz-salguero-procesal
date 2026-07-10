import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Clock, Send, CheckCircle, Video, Mail, Phone, MapPin, Loader2, CheckCircle2 } from "lucide-react";

interface ContactFormProps {
  onAddAlert: (type: "success" | "warning" | "info" | "quote" | "confidential", title: string, message: string) => void;
}

export default function ContactForm({ onAddAlert }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "demandas-escritos",
    message: ""
  });

  const [selectedDate, setSelectedDate] = useState("mañana");
  const [selectedTime, setSelectedTime] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const timeSlots = [
    "09:00 AM",
    "11:30 AM",
    "03:00 PM",
    "05:00 PM"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    onAddAlert(
      "info",
      "Hora Reservada Provisionalmente",
      `Se ha seleccionado el bloque de las ${time} para su reunión virtual.`
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      onAddAlert(
        "warning",
        "Campos Obligatorios Incompletos",
        "Por favor, complete su Nombre/Firma y Correo Electrónico para procesar la solicitud."
      );
      return;
    }

    if (!selectedTime) {
      onAddAlert(
        "warning",
        "Falta Bloque Horario",
        "Por favor, seleccione un bloque de hora para programar la sesión técnica virtual."
      );
      return;
    }

    setIsSubmitting(true);

    // Simulate sending data and establishing secure tunnel
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccessModal(true);
      
      onAddAlert(
        "success",
        "Solicitud Procesada de Forma Segura",
        "Se ha establecido el túnel de pre-evaluación del escrito. Los antecedentes del caso fueron resguardados encriptadamente."
      );
    }, 1500);
  };

  return (
    <section id="contacto" className="py-24 bg-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(197,168,128,0.08),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-semibold text-brand-navy font-mono tracking-widest uppercase mb-3">
            CONTACTO Y REUNIÓN VIRTUAL
          </h2>
          <p className="text-3xl sm:text-4xl font-serif text-brand-navy tracking-tight">
            Agende su Diagnóstico Procesal
          </p>
          <div className="h-1 w-12 bg-brand-gold mx-auto mt-4 rounded-full" />
          <p className="text-sm text-brand-slate mt-4 leading-relaxed">
            Complete el formulario confidencial y asigne el bloque de hora que mejor se adapte a su despacho para realizar una sesión técnica preliminar por Zoom o Teams.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Direct info & Interactive Scheduler */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left">
            
            {/* Direct Contact Cards */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-brand-slate-dark font-mono tracking-widest uppercase mb-2">
                CANALES DIRECTOS
              </h3>

              <div className="flex items-center gap-4 bg-brand-slate-light p-4 rounded-lg border border-slate-200">
                <div className="bg-white p-3 rounded-sm text-brand-navy border border-slate-200 shadow-sm">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-brand-slate font-mono uppercase">CORREO ELECTRÓNICO ENCRIPTADO</p>
                  <p className="text-sm font-bold text-brand-navy mt-0.5 select-all hover:text-brand-gold transition-colors">
                    cruzsalgueroerick@gmail.com
                  </p>
                </div>
              </div>

              <a 
                href="https://wa.me/50371769999"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 bg-emerald-50/50 hover:bg-emerald-50 border border-emerald-200/80 p-4 rounded-lg group transition-all"
              >
                <div className="bg-white p-3 rounded-sm text-emerald-600 border border-emerald-100 shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-all">
                  <Phone className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <p className="text-[10px] text-emerald-700 font-mono font-bold uppercase tracking-wider">WHATSAPP DIRECTO</p>
                  <p className="text-sm font-bold text-brand-navy mt-0.5 group-hover:text-emerald-700 transition-colors">
                    +503 7176-9999
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 bg-brand-slate-light p-4 rounded-lg border border-slate-200">
                <div className="bg-white p-3 rounded-sm text-brand-navy border border-slate-200 shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-brand-slate font-mono uppercase">PRESENCIA FISCAL EN AUDIENCIAS</p>
                  <p className="text-sm font-bold text-brand-navy mt-0.5">
                    Cobertura nacional en todo El Salvador
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Scheduler Widget */}
            <div className="bg-brand-slate-light p-6 rounded-lg border border-slate-200">
              <div className="flex items-center gap-2 mb-4">
                <Video className="w-4.5 h-4.5 text-brand-navy" />
                <h4 className="text-xs font-bold text-brand-navy font-mono tracking-wider uppercase">
                  Paso 1: Bloque de Cita Virtual
                </h4>
              </div>

              <p className="text-[11px] text-brand-slate leading-relaxed mb-4">
                La consulta preliminar dura 20 minutos de forma remota. Defina la fecha de preferencia y elija una hora disponible.
              </p>

              {/* Date selection button groups */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                <button
                  type="button"
                  onClick={() => setSelectedDate("mañana")}
                  className={`py-2 px-3 rounded-sm text-xs font-bold tracking-wider uppercase border transition-all cursor-pointer ${
                    selectedDate === "mañana"
                      ? "bg-brand-navy border-brand-navy text-white"
                      : "bg-white border-slate-200 text-brand-slate hover:bg-slate-50"
                  }`}
                >
                  Mañana (Hábiles)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDate("proximo-lunes")}
                  className={`py-2 px-3 rounded-sm text-xs font-bold tracking-wider uppercase border transition-all cursor-pointer ${
                    selectedDate === "proximo-lunes"
                      ? "bg-brand-navy border-brand-navy text-white"
                      : "bg-white border-slate-200 text-brand-slate hover:bg-slate-50"
                  }`}
                >
                  Próximo Lunes
                </button>
              </div>

              {/* Time Slots selector */}
              <div className="grid grid-cols-2 gap-2">
                {timeSlots.map((slot) => {
                  const isSelected = selectedTime === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => handleTimeSelect(slot)}
                      className={`py-2.5 px-2 rounded-sm text-xs font-mono tracking-wider flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                        isSelected
                          ? "bg-brand-navy border-brand-navy text-white font-bold shadow-md shadow-brand-navy/10"
                          : "bg-white border-slate-200 text-brand-slate hover:border-brand-navy hover:bg-slate-50"
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5 opacity-80" />
                      {slot}
                    </button>
                  );
                })}
              </div>

              {selectedTime && (
                <div className="mt-4 px-3 py-2 bg-white rounded-sm border border-slate-200 flex items-center justify-between">
                  <span className="text-[10px] text-brand-slate font-mono">REUNIÓN RESERVADA:</span>
                  <span className="text-[10px] text-brand-gold font-mono font-bold uppercase">
                    {selectedDate === "mañana" ? "MAÑANA" : "PRÓXIMO LUNES"} a las {selectedTime}
                  </span>
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Complete secure form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-lg border border-slate-200 shadow-xl relative">
            <div className="absolute top-0 right-0 w-full h-1/2 bg-gradient-to-b from-white/40 to-transparent pointer-events-none rounded-t-lg" />

            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="text-left mb-6">
                <span className="text-[10px] text-brand-navy font-mono font-bold tracking-widest uppercase block mb-1">
                  PRE-EVALUACIÓN DE EXPEDIENTES
                </span>
                <h4 className="text-lg font-bold text-brand-navy tracking-tight font-serif">
                  Paso 2: Datos y Síntesis del Caso
                </h4>
                <p className="text-xs text-brand-slate mt-1">
                  La información provista está resguardada por secreto profesional legal estricto.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name / Firma */}
                <div className="flex flex-col text-left">
                  <label htmlFor="name-input" className="text-[10px] font-bold text-brand-slate-dark font-mono uppercase mb-1.5">
                    Nombre o Firma Jurídica *
                  </label>
                  <input
                    id="name-input"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Ej. Despacho Jurídico Asociados / Lic. Martínez"
                    className="bg-brand-slate-light border border-slate-200 text-xs text-brand-navy rounded-sm p-3 focus:outline-none focus:border-brand-navy transition-colors w-full"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div className="flex flex-col text-left">
                    <label htmlFor="email-input" className="text-[10px] font-bold text-brand-slate-dark font-mono uppercase mb-1.5">
                      Correo Electrónico *
                    </label>
                    <input
                      id="email-input"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="ejemplo@despacho.com"
                      className="bg-brand-slate-light border border-slate-200 text-xs text-brand-navy rounded-sm p-3 focus:outline-none focus:border-brand-navy transition-colors w-full"
                      required
                    />
                  </div>

                  {/* Phone / Whatsapp */}
                  <div className="flex flex-col text-left">
                    <label htmlFor="phone-input" className="text-[10px] font-bold text-brand-slate-dark font-mono uppercase mb-1.5">
                      Teléfono o WhatsApp
                    </label>
                    <input
                      id="phone-input"
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+503 7000-0000"
                      className="bg-brand-slate-light border border-slate-200 text-xs text-brand-navy rounded-sm p-3 focus:outline-none focus:border-brand-navy transition-colors w-full"
                    />
                  </div>
                </div>

                {/* Service type Selection */}
                <div className="flex flex-col text-left">
                  <label htmlFor="service-input" className="text-[10px] font-bold text-brand-slate-dark font-mono uppercase mb-1.5">
                    Formato de Colaboración Requerido
                  </label>
                  <select
                    id="service-input"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="bg-brand-slate-light border border-slate-200 text-xs text-brand-navy rounded-sm p-3 focus:outline-none focus:border-brand-navy transition-colors w-full cursor-pointer"
                  >
                    <option value="demandas-escritos">Redacción de Demandas y Escritos</option>
                    <option value="recursos-apelaciones">Recursos y Apelaciones de Alzada</option>
                    <option value="investigacion-juridica">Investigación y Dictámenes Especiales</option>
                    <option value="revision-tecnica">Revisión Técnica / Auditoría de Expedientes</option>
                    <option value="estrategia-procesal">Diseño de Estrategia Procesal</option>
                    <option value="apoyo-audiencias">Acompañamiento Físico en Audiencias</option>
                  </select>
                </div>

                {/* Case synthesis details */}
                <div className="flex flex-col text-left">
                  <label htmlFor="mensaje-input" className="text-[10px] font-bold text-brand-slate-dark font-mono uppercase mb-1.5">
                    Breve Síntesis Procesal del Caso o Requerimiento
                  </label>
                  <textarea
                    id="mensaje-input"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Detalle de forma general la pretensión, materia (civil/mercantil/laboral), plazo procesal de vencimiento o dudas específicas..."
                    className="bg-brand-slate-light border border-slate-200 text-xs text-brand-navy rounded-sm p-3 focus:outline-none focus:border-brand-navy transition-colors w-full resize-none leading-relaxed"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand-navy hover:bg-brand-navy-light text-white py-3.5 rounded-sm text-xs font-bold tracking-widest uppercase border border-brand-navy/10 transition-all shadow-md shadow-brand-navy/10 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      Estableciendo Conexión Cifrada...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Confirmar Cita Virtual y Enviar Antecedentes
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>

      {/* Success Modal Backdrop / Trigger */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSuccessModal(false)}
              className="absolute inset-0 bg-[#1A2E4B]/40 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white border border-slate-200 p-6 rounded-lg w-full max-w-md relative z-10 text-center shadow-2xl"
            >
              <div className="w-12 h-12 bg-brand-slate-light rounded-sm flex items-center justify-center text-brand-navy border border-slate-200 mx-auto mb-4 shadow-sm">
                <CheckCircle2 className="w-6 h-6" />
              </div>

              <h3 className="text-base font-bold text-brand-navy font-serif uppercase tracking-tight">Reunión Registrada</h3>
              <p className="text-[10px] text-brand-slate font-mono tracking-wider mt-0.5 uppercase">SESIÓN TÉCNICA AGENDADA</p>

              <div className="bg-brand-slate-light p-4 rounded-sm border border-slate-200 my-5 text-left space-y-2.5">
                <p className="text-xs text-brand-slate-dark">
                  <strong>Firma:</strong> {formData.name || "Invitado Jurídico"}
                </p>
                <p className="text-xs text-brand-slate-dark">
                  <strong>Medio:</strong> Videollamada de pre-evaluación (20 min)
                </p>
                <p className="text-xs text-brand-slate-dark">
                  <strong>Fecha programada:</strong> {selectedDate === "mañana" ? "Mañana (Hábiles)" : "Próximo Lunes"}
                </p>
                <p className="text-xs text-brand-slate-dark">
                  <strong>Bloque reservado:</strong> {selectedTime}
                </p>
                <p className="text-[10px] text-brand-navy font-mono mt-2 leading-relaxed flex items-center gap-1">
                  <span>●</span> Enlace de Zoom privado enviado a: <span className="font-bold select-all">{formData.email}</span>
                </p>
              </div>

              <p className="text-[11px] text-brand-slate leading-normal mb-5">
                Gracias por depositar su confianza. Msc. Cruz Salguero revisará preliminarmente los antecedentes indicados antes de la sesión técnica.
              </p>

              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full bg-brand-navy hover:bg-brand-navy-light text-white py-2.5 rounded-sm text-xs font-bold tracking-widest uppercase border border-brand-navy/10 transition-colors cursor-pointer shadow-md shadow-brand-navy/10"
              >
                Entendido, Cerrar Confirmación
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
