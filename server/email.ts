import * as brevo from "@getbrevo/brevo";
import type { Lead } from "@shared/schema";

const apiInstance = new brevo.TransactionalEmailsApi();
apiInstance.setApiKey(
  brevo.TransactionalEmailsApiApiKeys.apiKey,
  process.env.BREVO_API_KEY || ""
);

export async function sendLeadNotification(lead: Lead): Promise<void> {
  if (!process.env.BREVO_API_KEY) {
    console.error("BREVO_API_KEY not configured, skipping email notification");
    return;
  }

  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .header {
            background: linear-gradient(135deg, #2d5016 0%, #4a7c2c 100%);
            color: white;
            padding: 30px;
            border-radius: 8px 8px 0 0;
            text-align: center;
          }
          .header h1 {
            margin: 0;
            font-size: 24px;
          }
          .content {
            background: #ffffff;
            padding: 30px;
            border: 1px solid #e0e0e0;
            border-top: none;
            border-radius: 0 0 8px 8px;
          }
          .field {
            margin-bottom: 20px;
            padding: 15px;
            background: #f9f9f9;
            border-left: 4px solid #2d5016;
            border-radius: 4px;
          }
          .field-label {
            font-weight: 600;
            color: #2d5016;
            text-transform: uppercase;
            font-size: 12px;
            margin-bottom: 5px;
          }
          .field-value {
            font-size: 16px;
            color: #333;
          }
          .footer {
            text-align: center;
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #e0e0e0;
            color: #666;
            font-size: 14px;
          }
          .badge {
            display: inline-block;
            padding: 6px 12px;
            background: #4a7c2c;
            color: white;
            border-radius: 20px;
            font-size: 14px;
            font-weight: 600;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Nuevo Lead - Torrentera 2</h1>
        </div>
        <div class="content">
          <p style="font-size: 16px; margin-bottom: 25px;">
            Se ha recibido un nuevo contacto desde el sitio web de Torrentera 2:
          </p>
          
          <div class="field">
            <div class="field-label">Nombre</div>
            <div class="field-value">${lead.nombre}</div>
          </div>
          
          <div class="field">
            <div class="field-label">Email</div>
            <div class="field-value">
              <a href="mailto:${lead.email}" style="color: #2d5016; text-decoration: none;">
                ${lead.email}
              </a>
            </div>
          </div>
          
          <div class="field">
            <div class="field-label">Teléfono</div>
            <div class="field-value">
              <a href="tel:${lead.telefono}" style="color: #2d5016; text-decoration: none;">
                ${lead.telefono}
              </a>
            </div>
          </div>
          
          <div class="field">
            <div class="field-label">Interés</div>
            <div class="field-value">
              <span class="badge">${lead.interes}</span>
            </div>
          </div>
          
          <div class="field">
            <div class="field-label">Mensaje</div>
            <div class="field-value">${lead.mensaje || 'Sin mensaje proporcionado'}</div>
          </div>
          
          <div class="field">
            <div class="field-label">Fecha de Registro</div>
            <div class="field-value">
              ${new Date(lead.createdAt).toLocaleString('es-MX', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </div>
          </div>
        </div>
        
        <div class="footer">
          <p>Este email fue generado automáticamente desde el formulario de contacto de Torrentera 2</p>
          <p style="margin-top: 10px;">
            <strong>WhatsApp:</strong> 33-2212-1492 | 
            <strong>Email:</strong> ventas.torrentera2@viterrainmobiliaria.com
          </p>
        </div>
      </body>
    </html>
  `;

  const sendSmtpEmail = new brevo.SendSmtpEmail();
  sendSmtpEmail.sender = { name: "Torrentera 2", email: "notificaciones@viterrainmobiliaria.com" };
  sendSmtpEmail.to = [
    { email: "ventas.torrentera2@viterrainmobiliaria.com" },
    { email: "carlos@cohetebrands.com" }
  ];
  sendSmtpEmail.subject = `Nuevo Lead: ${lead.nombre} - Interesado en ${lead.interes}`;
  sendSmtpEmail.htmlContent = htmlContent;

  try {
    const response = await apiInstance.sendTransacEmail(sendSmtpEmail);
    console.log(`Email notification sent for lead: ${lead.nombre} (${lead.email})`, response);
  } catch (error) {
    console.error("Error sending email notification:", error);
    throw error;
  }
}
