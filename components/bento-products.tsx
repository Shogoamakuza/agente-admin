"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { 
  Shield, 
  Activity, 
  Video, 
  MapPin, 
  Network, 
  Search,
  Heart,
  Calculator,
  Clock,
  Users,
  Zap,
  Lock,
  ArrowRight
} from "lucide-react";

const products = [
  {
    id: "silverhand",
    name: "Silverhand",
    subtitle: "Plataforma IPS",
    description: "Suite integral para instituciones prestadoras de servicios de salud con IA clínica de vanguardia.",
    gradient: "from-electric-blue/20 to-electric-blue/5",
    borderGlow: "group-hover:shadow-electric-blue/20",
    features: [
      {
        icon: Activity,
        name: "Triage RAZIEL v4",
        description: "Motor de clasificación con IA predictiva para urgencias"
      },
      {
        icon: Video,
        name: "rPPG Vision",
        description: "Signos vitales por video sin contacto físico"
      },
      {
        icon: Shield,
        name: "FAULTRON Shield",
        description: "Zero-Error Clinical Billing. Facturación clínica sin errores"
      }
    ],
    size: "large"
  },
  {
    id: "silex",
    name: "Silex",
    subtitle: "Control Territorial",
    description: "Inteligencia epidemiológica y trazabilidad para entes de control y secretarías de salud.",
    gradient: "from-emerald/20 to-emerald/5",
    borderGlow: "group-hover:shadow-emerald/20",
    features: [
      {
        icon: MapPin,
        name: "Inteligencia Territorial",
        description: "Mapeo en tiempo real de indicadores de salud pública"
      },
      {
        icon: Network,
        name: "GNN Epidemiológico",
        description: "Predicción de brotes con Graph Neural Networks"
      },
      {
        icon: Search,
        name: "Trazabilidad ADRES",
        description: "Seguimiento completo de afiliaciones y servicios"
      }
    ],
    size: "medium"
  },
  {
    id: "lionheart",
    name: "Lionheart",
    subtitle: "Motor EPS",
    description: "Gestión actuarial y auditoría inteligente para Entidades Promotoras de Salud.",
    gradient: "from-electric-blue/15 via-emerald/10 to-electric-blue/15",
    borderGlow: "group-hover:shadow-electric-blue/15",
    features: [
      {
        icon: Calculator,
        name: "Motor UPC",
        description: "Cálculo actuarial según Res. 2481 automatizado"
      },
      {
        icon: Clock,
        name: "RIPS Real-Time",
        description: "Auditoría de registros en tiempo real"
      },
      {
        icon: Users,
        name: "Digital Twin",
        description: "Predicción de demanda con gemelos digitales"
      }
    ],
    size: "medium"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

export function BentoProducts() {
  return (
    <section id="productos" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-electric-blue/5 rounded-full blur-3xl" />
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
            <Zap className="h-4 w-4 text-emerald" />
            <span className="text-sm text-emerald font-medium">Ecosistema de Productos</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Tres Plataformas,{" "}
            <span className="bg-gradient-to-r from-electric-blue to-emerald bg-clip-text text-transparent">
              Un Ecosistema
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Soluciones especializadas para cada actor del sistema de salud colombiano
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* Silverhand - Large Card */}
          <motion.div
            variants={itemVariants}
            className="lg:row-span-2 group"
          >
            <div className={`h-full p-8 rounded-3xl border border-border/50 bg-gradient-to-br ${products[0].gradient} backdrop-blur-sm transition-all duration-500 hover:border-electric-blue/30 ${products[0].borderGlow} hover:shadow-2xl`}>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="text-sm font-medium text-electric-blue mb-1">{products[0].subtitle}</div>
                  <h3 className="text-2xl font-bold text-foreground">{products[0].name}</h3>
                </div>
                <div className="p-3 rounded-xl bg-electric-blue/10 border border-electric-blue/20">
                  <Heart className="h-6 w-6 text-electric-blue" />
                </div>
              </div>
              
              <p className="text-muted-foreground mb-8">{products[0].description}</p>
              
              <div className="space-y-6">
                {products[0].features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-card/50 border border-border/30 hover:border-electric-blue/30 transition-colors"
                  >
                    <div className="p-2.5 rounded-xl bg-electric-blue/10">
                      <feature.icon className="h-5 w-5 text-electric-blue" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{feature.name}</h4>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <Button
                className="w-full mt-8 bg-electric-blue hover:bg-electric-blue/90 text-primary-foreground rounded-xl group"
                onClick={() => window.open('https://spheres-ai.co', '_blank')}
              >
                Explorar Silverhand
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>

          {/* Silex - Medium Card */}
          <motion.div variants={itemVariants} className="group">
            <div className={`h-full p-8 rounded-3xl border border-border/50 bg-gradient-to-br ${products[1].gradient} backdrop-blur-sm transition-all duration-500 hover:border-emerald/30 ${products[1].borderGlow} hover:shadow-2xl`}>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="text-sm font-medium text-emerald mb-1">{products[1].subtitle}</div>
                  <h3 className="text-2xl font-bold text-foreground">{products[1].name}</h3>
                </div>
                <div className="p-3 rounded-xl bg-emerald/10 border border-emerald/20">
                  <MapPin className="h-6 w-6 text-emerald" />
                </div>
              </div>
              
              <p className="text-muted-foreground mb-6">{products[1].description}</p>
              
              <div className="grid gap-3">
                {products[1].features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-xl bg-card/30 border border-border/20">
                    <feature.icon className="h-4 w-4 text-emerald" />
                    <span className="text-sm font-medium text-foreground">{feature.name}</span>
                  </div>
                ))}
              </div>
              
              <Button
                className="w-full mt-6 bg-emerald hover:bg-emerald/90 text-primary-foreground rounded-xl group"
                onClick={() => window.open('https://spheres-ai.co', '_blank')}
              >
                Explorar Silex
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>

          {/* Lionheart - Medium Card */}
          <motion.div variants={itemVariants} className="group">
            <div className={`h-full p-8 rounded-3xl border border-border/50 bg-gradient-to-br ${products[2].gradient} backdrop-blur-sm transition-all duration-500 hover:border-electric-blue/30 ${products[2].borderGlow} hover:shadow-2xl`}>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="text-sm font-medium text-electric-blue mb-1">{products[2].subtitle}</div>
                  <h3 className="text-2xl font-bold text-foreground">{products[2].name}</h3>
                </div>
                <div className="p-3 rounded-xl bg-electric-blue/10 border border-electric-blue/20">
                  <Lock className="h-6 w-6 text-electric-blue" />
                </div>
              </div>
              
              <p className="text-muted-foreground mb-6">{products[2].description}</p>
              
              <div className="grid gap-3">
                {products[2].features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-xl bg-card/30 border border-border/20">
                    <feature.icon className="h-4 w-4 text-electric-blue" />
                    <span className="text-sm font-medium text-foreground">{feature.name}</span>
                  </div>
                ))}
              </div>
              
              <Button
                className="w-full mt-6 bg-electric-blue hover:bg-electric-blue/90 text-primary-foreground rounded-xl group"
                onClick={() => window.open('https://spheres-ai.co', '_blank')}
              >
                Explorar Lionheart
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
