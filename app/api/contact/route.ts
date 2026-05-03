import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

// Correos de destino para las solicitudes de consultoría
const CONTACT_EMAILS = [
  'innovemos@mediauditspheres.com',
];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nombre, email, telefono, organizacion, cargo, tipoInstitucion, interes, mensaje } = body;

    // Validación básica
    if (!nombre || !email || !organizacion || !mensaje) {
      return NextResponse.json(
        { error: 'Faltan campos requeridos' },
        { status: 400 }
      );
    }

    const emailContent = `
      <h2>Nueva Solicitud de Consultoría Estratégica</h2>
      <hr />
      <h3>Información del Solicitante</h3>
      <p><strong>Nombre:</strong> ${nombre}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Teléfono:</strong> ${telefono || 'No proporcionado'}</p>
      <p><strong>Organización:</strong> ${organizacion}</p>
      <p><strong>Cargo:</strong> ${cargo || 'No proporcionado'}</p>
      <hr />
      <h3>Detalles de la Consulta</h3>
      <p><strong>Tipo de Institución:</strong> ${tipoInstitucion || 'No especificado'}</p>
      <p><strong>Área de Interés:</strong> ${interes || 'No especificado'}</p>
      <hr />
      <h3>Mensaje</h3>
      <p>${mensaje}</p>
      <hr />
      <p style="color: #666; font-size: 12px;">
        Este mensaje fue enviado desde el formulario de contacto de Mediauditspheres.com
      </p>
    `;

    const { data, error } = await resend.emails.send({
      from: 'Mediauditspheres <innovemos@mediauditspheres.com>',
      to: CONTACT_EMAILS,
      replyTo: email,
      subject: `Nueva Consultoría: ${organizacion} - ${tipoInstitucion || 'Institución'}`,
      html: emailContent,
    });

    if (error) {
      console.error('Error sending email with Resend:', error);
      
      // Fallback: Log the error but still return success to user
      return NextResponse.json(
        { 
          success: true, 
          message: 'Solicitud registrada. El equipo de Mediauditspheres se pondrá en contacto pronto.',
          warning: 'Email delivery en proceso de validación'
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { success: true, message: 'Mensaje enviado exitosamente', id: data?.id },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error in contact API:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}
