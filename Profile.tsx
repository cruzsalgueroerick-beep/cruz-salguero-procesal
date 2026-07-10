import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, AlertTriangle, Info, X, Shield, Bell } from "lucide-react";

export type AlertType = "success" | "warning" | "info" | "quote" | "confidential";

export interface AlertData {
  id: string;
  type: AlertType;
  title: string;
  message: string;
  actionText?: string;
  onAction?: () => void;
}

interface AlertNotificationProps {
  alerts: AlertData[];
  onClose: (id: string) => void;
}

export default function AlertNotification({ alerts, onClose }: AlertNotificationProps) {
  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 w-full max-w-sm pointer-events-none">
      <AnimatePresence>
        {alerts.map((alert) => {
          const isSuccess = alert.type === "success";
          const isWarning = alert.type === "warning";
          const isInfo = alert.type === "info";
          const isQuote = alert.type === "quote";
          const isConfidential = alert.type === "confidential";

          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
              layout
              className="pointer-events-auto bg-white/95 backdrop-blur-md border border-slate-200 shadow-2xl rounded-sm p-4 overflow-hidden relative"
              style={{
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
              }}
            >
              {/* Subtle top indicator bar */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 ${
                  isSuccess
                    ? "bg-brand-navy"
                    : isWarning
                    ? "bg-amber-600"
                    : isQuote
                    ? "bg-brand-gold"
                    : isConfidential
                    ? "bg-brand-navy"
                    : "bg-brand-slate"
                }`}
              />

              <div className="flex gap-3 items-start mt-1 text-left">
                {/* Icon selection */}
                <div className="flex-shrink-0">
                  {isSuccess && <CheckCircle2 className="w-5 h-5 text-brand-navy" />}
                  {isWarning && <AlertTriangle className="w-5 h-5 text-amber-600" />}
                  {isInfo && <Info className="w-5 h-5 text-brand-slate" />}
                  {isQuote && <Bell className="w-5 h-5 text-brand-gold" />}
                  {isConfidential && <Shield className="w-5 h-5 text-brand-navy" />}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-brand-navy font-serif tracking-tight">
                    {alert.title}
                  </h4>
                  <p className="text-xs text-brand-slate mt-1 leading-relaxed">
                    {alert.message}
                  </p>

                  {/* Optional Interactive Action */}
                  {alert.actionText && alert.onAction && (
                    <button
                      onClick={() => {
                        alert.onAction?.();
                        onClose(alert.id);
                      }}
                      className="mt-2.5 text-xs font-bold text-brand-navy hover:text-brand-navy-light transition-colors flex items-center gap-1 cursor-pointer uppercase tracking-wider"
                    >
                      {alert.actionText}
                      <span>&rarr;</span>
                    </button>
                  )}
                </div>

                {/* Close Button */}
                <button
                  onClick={() => onClose(alert.id)}
                  className="text-slate-400 hover:text-brand-navy transition-colors rounded-sm p-0.5 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
