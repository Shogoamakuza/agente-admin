"use client";

import { motion } from "framer-motion";
import { Shield, FileText, Database, Lock, CheckCircle } from "lucide-react";

const regulations = [
  {
    id: "ley-1616",
    name: "Ley 1616",
    subtitle: "Salud Mental",
    description: "Cumplimiento integral de la Ley de Salud Mental para IPS y EPS",
    icon: FileText
  },
  {
    id: "res-2275",
    name: "Res. 2275",
    subtitle: "Estándares de Calidad",
    description: "Habilitación y acreditación de servicios de salud",
    icon: Shield
  },
  {
    id: "hl7-fhir",
    name: "HL7 / FHIR",
    subtitle: "Interoperabilidad",
    description: "Estándares internacionales para intercambio de datos clínicos",
    icon: Database
  },
  {
    id: "res-2481",
    name: "Res. 2481",
    subtitle: "UPC 2024",
    description: "Metodología de cálculo de la Unidad de Pago por Capitación",
    icon: FileText
  }
];

const certifications = [
  "ISO 27001",
  "SOC 2 Type II",
  "HIPAA Ready",
  "Habeas Data"
];

export function ComplianceHub() {
  return (
    <section id="compliance" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald/10 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald/30 bg-emerald/10 mb-6">
            <Lock className="h-4 w-4 text-emerald" />
            <span className="text-sm text-emerald font-medium">Compliance Hub</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Cumplimiento{" "}
            <span className="bg-gradient-to-r from-electric-blue to-emerald bg-clip-text text-transparent">
              Sin Compromisos
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Arquitectura diseñada desde cero para cumplir con la normativa colombiana 
            y los estándares internacionales más exigentes
          </p>
        </motion.div>

        {/* Regulations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {regulations.map((reg, index) => (
            <motion.div
              key={reg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full p-6 rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm hover:border-electric-blue/30 hover:bg-electric-blue/5 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-muted/50 group-hover:bg-electric-blue/10 transition-colors">
                    <reg.icon className="h-5 w-5 text-muted-foreground group-hover:text-electric-blue transition-colors" />
                  </div>
                  <CheckCircle className="h-5 w-5 text-emerald" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-1">{reg.name}</h3>
                <div className="text-sm text-electric-blue font-medium mb-2">{reg.subtitle}</div>
                <p className="text-sm text-muted-foreground">{reg.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-8 rounded-3xl border border-border/50 bg-gradient-to-r from-deep-navy to-card/50 backdrop-blur-sm"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-xl font-bold text-foreground mb-2">
                Certificaciones y Estándares de Seguridad
              </h3>
              <p className="text-muted-foreground">
                Infraestructura certificada para el manejo seguro de datos de salud
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="px-6 py-3 rounded-xl border border-electric-blue/20 bg-electric-blue/5 text-electric-blue font-medium text-sm"
                >
                  {cert}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
