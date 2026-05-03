"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Code2, MessageSquare, ArrowRight, Cpu, FileCheck, ShieldCheck } from "lucide-react";

const steps = [
  {
    icon: Code2,
    title: "Python Calcula",
    description: "Motores de cálculo determinísticos procesan todos los datos financieros y clínicos",
    color: "electric-blue"
  },
  {
    icon: FileCheck,
    title: "Verificación Automática",
    description: "Cada resultado pasa por validadores de integridad y consistencia",
    color: "emerald"
  },
  {
    icon: MessageSquare,
    title: "LLM Narra",
    description: "La IA solo genera narrativas y explicaciones sobre datos ya verificados",
    color: "electric-blue"
  }
];

const guarantees = [
  { value: "100%", label: "Precisión Financiera" },
  { value: "0", label: "Alucinaciones en Datos" },
  { value: "100%", label: "Trazabilidad" },
  { value: "100%", label: "Auditable" }
];

export function VerifyFirst() {
  return (
    <section id="arquitectura" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-deep-navy/50 to-background" />
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-electric-blue/20 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-electric-blue/30 bg-electric-blue/10 mb-6">
              <ShieldCheck className="h-4 w-4 text-electric-blue" />
              <span className="text-sm text-electric-blue font-medium">Arquitectura Verify First</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
              Python Calcula,{" "}
              <span className="bg-gradient-to-r from-electric-blue to-emerald bg-clip-text text-transparent">
                el LLM Solo Narra
              </span>
            </h2>

            <p className="text-lg text-muted-foreground mb-8">
              Nuestra arquitectura híbrida garantiza{" "}
              <span className="text-foreground font-medium">100% de precisión</span> en datos 
              financieros y clínicos. Los modelos de lenguaje nunca calculan, solo explican 
              resultados ya verificados.
            </p>

            {/* Steps */}
            <div className="space-y-4">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className={`p-3 rounded-xl ${step.color === 'electric-blue' ? 'bg-electric-blue/10 text-electric-blue' : 'bg-emerald/10 text-emerald'}`}>
                    <step.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground">{step.title}</h3>
                      {index < steps.length - 1 && (
                        <ArrowRight className="h-4 w-4 text-muted-foreground hidden sm:block" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Visual Diagram */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/10 to-emerald/10 rounded-3xl blur-2xl" />
            
            <div className="relative p-8 rounded-3xl border border-border/50 bg-card/50 backdrop-blur-sm">
              {/* Architecture Visual */}
              <div className="space-y-6">
                {/* Input Layer */}
                <div className="flex items-center gap-4">
                  <div className="w-20 text-right">
                    <span className="text-xs font-medium text-muted-foreground">INPUT</span>
                  </div>
                  <div className="flex-1 p-4 rounded-xl border border-border/50 bg-muted/30">
                    <div className="flex items-center gap-3">
                      <Cpu className="h-5 w-5 text-muted-foreground" />
                      <span className="text-sm font-medium text-foreground">Datos Clínicos / Financieros</span>
                    </div>
                  </div>
                </div>

                {/* Processing Layer */}
                <div className="flex items-center gap-4">
                  <div className="w-20 text-right">
                    <span className="text-xs font-medium text-electric-blue">PROCESO</span>
                  </div>
                  <div className="flex-1 p-4 rounded-xl border border-electric-blue/30 bg-electric-blue/5">
                    <div className="flex items-center gap-3">
                      <Code2 className="h-5 w-5 text-electric-blue" />
                      <div>
                        <span className="text-sm font-medium text-foreground">Motor Python</span>
                        <span className="text-xs text-muted-foreground ml-2">Cálculo Determinístico</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Verification Layer */}
                <div className="flex items-center gap-4">
                  <div className="w-20 text-right">
                    <span className="text-xs font-medium text-emerald">VERIFY</span>
                  </div>
                  <div className="flex-1 p-4 rounded-xl border border-emerald/30 bg-emerald/5">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-emerald" />
                      <div>
                        <span className="text-sm font-medium text-foreground">Validador</span>
                        <span className="text-xs text-muted-foreground ml-2">Integridad Garantizada</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Output Layer */}
                <div className="flex items-center gap-4">
                  <div className="w-20 text-right">
                    <span className="text-xs font-medium text-muted-foreground">OUTPUT</span>
                  </div>
                  <div className="flex-1 p-4 rounded-xl border border-border/50 bg-muted/30">
                    <div className="flex items-center gap-3">
                      <MessageSquare className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <span className="text-sm font-medium text-foreground">LLM Narrator</span>
                        <span className="text-xs text-muted-foreground ml-2">Solo Narrativa</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Guarantees */}
              <div className="mt-8 pt-6 border-t border-border/50">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {guarantees.map((item, index) => (
                    <div key={index} className="text-center">
                      <div className="text-2xl font-bold bg-gradient-to-r from-electric-blue to-emerald bg-clip-text text-transparent">
                        {item.value}
                      </div>
                      <div className="text-xs text-muted-foreground">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
