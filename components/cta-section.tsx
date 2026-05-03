"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowRight, Calendar, Building2, Phone, Mail, User } from "lucide-react";
import { useState } from "react";

export function CTASection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    organizacion: '',
    cargo: '',
    tipoInstitucion: '',
    interes: '',
    mensaje: '',
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Error al enviar el formulario');
      }

      setSubmitted(true);
      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        organizacion: '',
        cargo: '',
        tipoInstitucion: '',
        interes: '',
        mensaje: '',
      });
      
      // Reset submitted state after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Hubo un error al enviar el formulario. Por favor, intente de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-deep-navy/30 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-electric-blue/5 rounded-full blur-3xl" />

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
              <Calendar className="h-4 w-4 text-electric-blue" />
              <span className="text-sm text-electric-blue font-medium">Consultoría Estratégica</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
              Agende su{" "}
              <span className="bg-gradient-to-r from-electric-blue to-emerald bg-clip-text text-transparent">
                Consultoría de Alto Nivel
              </span>
            </h2>

            <p className="text-lg text-muted-foreground mb-8">
              Conéctese con nuestro equipo de arquitectos de soluciones para explorar 
              cómo Mediauditspheres puede transformar la gestión de su institución de salud.
            </p>

            {/* Benefits */}
            <div className="space-y-4">
              {[
                "Análisis personalizado de su infraestructura actual",
                "Roadmap de implementación sin interrupciones",
                "ROI proyectado con métricas claras",
                "Demo privada de las plataformas relevantes"
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="h-2 w-2 rounded-full bg-emerald" />
                  <span className="text-muted-foreground">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/20 to-emerald/20 rounded-3xl blur-xl" />
              
              <div className="relative p-8 rounded-3xl border border-border/50 bg-card/80 backdrop-blur-xl">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald/10 flex items-center justify-center mx-auto mb-6">
                      <ArrowRight className="h-8 w-8 text-emerald" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      Solicitud Recibida
                    </h3>
                    <p className="text-muted-foreground">
                      Nuestro equipo se pondrá en contacto con usted en las próximas 24 horas.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="text-center mb-8">
                      <h3 className="text-xl font-bold text-foreground mb-2">
                        Solicitud de Consultoría
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Complete el formulario y un arquitecto de soluciones lo contactará
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-foreground">
                          Nombre Completo
                        </Label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="name"
                            placeholder="Dr. Juan Pérez"
                            className="pl-10 bg-muted/50 border-border/50 focus:border-electric-blue"
                            value={formData.nombre}
                            onChange={(e) => handleChange('nombre', e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-foreground">
                          Correo Corporativo
                        </Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="email"
                            type="email"
                            placeholder="juan@hospital.org"
                            className="pl-10 bg-muted/50 border-border/50 focus:border-electric-blue"
                            value={formData.email}
                            onChange={(e) => handleChange('email', e.target.value)}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-foreground">
                          Teléfono
                        </Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="+57 300 123 4567"
                            className="pl-10 bg-muted/50 border-border/50 focus:border-electric-blue"
                            value={formData.telefono}
                            onChange={(e) => handleChange('telefono', e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="institution" className="text-foreground">
                          Institución
                        </Label>
                        <div className="relative">
                          <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="institution"
                            placeholder="Hospital San José"
                            className="pl-10 bg-muted/50 border-border/50 focus:border-electric-blue"
                            value={formData.organizacion}
                            onChange={(e) => handleChange('organizacion', e.target.value)}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="role" className="text-foreground">
                          Cargo
                        </Label>
                        <Input
                          id="role"
                          placeholder="Ej. Director de TI, Jefe de Operaciones"
                          className="bg-muted/50 border-border/50 focus:border-electric-blue"
                          value={formData.cargo}
                          onChange={(e) => handleChange('cargo', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="type" className="text-foreground">
                        Tipo de Institución
                      </Label>
                      <Select value={formData.tipoInstitucion} onValueChange={(value) => handleChange('tipoInstitucion', value)} required>
                        <SelectTrigger className="bg-muted/50 border-border/50 focus:border-electric-blue">
                          <SelectValue placeholder="Seleccione el tipo" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="IPS - Institución Prestadora de Servicios">IPS - Institución Prestadora de Servicios</SelectItem>
                          <SelectItem value="EPS - Entidad Promotora de Salud">EPS - Entidad Promotora de Salud</SelectItem>
                          <SelectItem value="Ente de Control / Secretaría de Salud">Ente de Control / Secretaría de Salud</SelectItem>
                          <SelectItem value="Otro">Otro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="interest" className="text-foreground">
                        Plataforma de Interés
                      </Label>
                      <Select value={formData.interes} onValueChange={(value) => handleChange('interes', value)} required>
                        <SelectTrigger className="bg-muted/50 border-border/50 focus:border-electric-blue">
                          <SelectValue placeholder="Seleccione la plataforma" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Silverhand - Plataforma IPS">Silverhand - Plataforma IPS</SelectItem>
                          <SelectItem value="Silex - Control Territorial">Silex - Control Territorial</SelectItem>
                          <SelectItem value="Lionheart - Motor EPS">Lionheart - Motor EPS</SelectItem>
                          <SelectItem value="Ecosistema Completo">Ecosistema Completo</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-foreground">
                        Mensaje (Opcional)
                      </Label>
                      <Textarea
                        id="message"
                        placeholder="Describa brevemente sus necesidades o desafíos actuales..."
                        className="bg-muted/50 border-border/50 focus:border-electric-blue min-h-[100px] resize-none"
                        value={formData.mensaje}
                        onChange={(e) => handleChange('mensaje', e.target.value)}
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-electric-blue hover:bg-electric-blue/90 text-primary-foreground font-semibold rounded-xl h-12 text-base"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Enviando...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          Agendar Consultoría de Alto Nivel
                          <ArrowRight className="h-5 w-5" />
                        </span>
                      )}
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      Al enviar, acepta nuestra política de privacidad y tratamiento de datos.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
