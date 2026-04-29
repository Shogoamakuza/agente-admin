"use client";

import { motion } from "framer-motion";
import { Hexagon } from "lucide-react";
import Link from "next/link";

const footerLinks = {
  productos: [
    { label: "Silverhand (IPS)", href: "#productos" },
    { label: "Silex (Control)", href: "#productos" },
    { label: "Lionheart (EPS)", href: "#productos" },
  ],
  recursos: [
    { label: "Documentación", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Casos de Éxito", href: "#" },
  ],
  empresa: [
    { label: "Nosotros", href: "#" },
    { label: "Compliance", href: "#compliance" },
    { label: "Contacto", href: "#contacto" },
  ],
  legal: [
    { label: "Privacidad", href: "#" },
    { label: "Términos", href: "#" },
    { label: "Habeas Data", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="relative border-t border-border/50 bg-deep-navy/50">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-electric-blue/30 blur-lg rounded-full" />
                <Hexagon className="relative h-8 w-8 text-electric-blue" strokeWidth={1.5} />
              </div>
              <span className="font-semibold text-lg text-foreground">
                Mediaudit<span className="text-electric-blue">spheres</span>
              </span>
            </Link>
<p className="text-sm text-muted-foreground">
            Firma de ingeniería y administración de salud desde 2024.
          </p>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Productos</h4>
            <ul className="space-y-3">
              {footerLinks.productos.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Recursos</h4>
            <ul className="space-y-3">
              {footerLinks.recursos.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Empresa</h4>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Privacy Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-border/30"
        >
          <div className="bg-muted/30 rounded-lg p-6">
            <h4 className="text-sm font-semibold text-foreground mb-3">Aviso de Privacidad</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Mediauditspheres S.A.S., identificada con NIT 901.894.381-5, como responsable del tratamiento de datos personales, informa que los datos recolectados serán tratados de acuerdo con la Ley 1581 de 2012 y el Decreto 1377 de 2013. La finalidad de la recolección es la gestión de consultas, prestación de servicios de ingeniería y comunicaciones institucionales. Como titular, usted puede ejercer sus derechos de conocer, actualizar, rectificar y suprimir su información escribiendo al correo:{" "}
              <a 
                href="mailto:innovemos@mediauditspheres.com" 
                className="text-electric-blue hover:underline"
              >
                innovemos@mediauditspheres.com
              </a>.
            </p>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 pt-8 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-sm text-muted-foreground">
            {new Date().getFullYear()} Mediauditspheres. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            <span className="text-sm text-muted-foreground">
              Bogotá, Colombia
            </span>
            <div className="h-4 w-px bg-border/50 hidden sm:block" />
            <span className="text-sm text-electric-blue font-medium">
              NIT: 901.894.381-5
            </span>
            <div className="h-4 w-px bg-border/50 hidden sm:block" />
            <a 
              href="mailto:innovemos@mediauditspheres.com" 
              className="text-sm text-muted-foreground hover:text-electric-blue transition-colors"
            >
              innovemos@mediauditspheres.com
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
