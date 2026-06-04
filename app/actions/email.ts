'use server';

import nodemailer from 'nodemailer';
import { WizardData } from '../business-plan/types';

export async function sendProjectEmail(data: WizardData) {
  try {
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@station-entre.ma';

    const userEmail = data.userProfile?.email;
    const userName = data.userProfile?.fullName || 'Porteur de Projet';
    const whatsapp = data.userProfile?.whatsapp || 'Non spécifié';
    const status = data.userProfile?.status || 'Non spécifié';
    const expectations = data.userProfile?.expectation?.join(', ') || 'Aucune';

    const emailSubject = `🚀 Station Entrepreneur - Projet "${data.name}" de ${userName}`;

    // Structure beautiful HTML Email content
    const emailHtml = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #333; line-height: 1.6;">
        <div style="background-color: #FF7900; padding: 24px; text-align: center; border-radius: 8px 8px 0 0;">
          <h1 style="color: #fff; margin: 0; font-size: 24px;">Incubation Validée !</h1>
          <p style="color: rgba(255,255,255,0.9); margin: 8px 0 0 0; font-size: 14px;">Studio Entrepreneur - L'Incubateur Express</p>
        </div>

        <div style="padding: 24px; border: 1px border #e5e7eb; border-top: none; border-radius: 0 0 8px 8px; background-color: #fafafa;">
          <h2 style="color: #FF7900; font-size: 18px; margin-top: 0; border-bottom: 2px solid #FF7900; padding-bottom: 8px;">
            1. Informations Entrepreneur
          </h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 6px 0; font-weight: bold; width: 150px; color: #555;">Nom Complet :</td>
              <td style="padding: 6px 0; font-weight: bold;">${userName}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #555;">Adresse E-mail :</td>
              <td style="padding: 6px 0; font-family: monospace;">${userEmail || 'Non spécifié'}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #555;">WhatsApp / Tél :</td>
              <td style="padding: 6px 0; font-family: monospace;">${whatsapp}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #555;">Statut Actuel :</td>
              <td style="padding: 6px 0;">${status}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #555;">Attentes Accompagnement :</td>
              <td style="padding: 6px 0; font-style: italic;">${expectations}</td>
            </tr>
          </table>

          <h2 style="color: #FF7900; font-size: 18px; margin-top: 24px; border-bottom: 2px solid #FF7900; padding-bottom: 8px;">
            2. Fiche du Projet
          </h2>
          <div style="background-color: #fff; padding: 16px; border-radius: 8px; border: 1px solid #e5e7eb; margin-bottom: 16px;">
            <p style="margin: 0 0 8px 0; font-size: 14px; font-weight: bold; color: #111;">Nom de l'entreprise :</p>
            <p style="margin: 0 0 16px 0; font-size: 16px; font-weight: bold; color: #FF7900;">${data.name}</p>
            
            <p style="margin: 0 0 8px 0; font-size: 14px; font-weight: bold; color: #555;">Localisation :</p>
            <p style="margin: 0 0 16px 0; font-size: 14px; color: #111;">${data.location}</p>

            <p style="margin: 0 0 8px 0; font-size: 14px; font-weight: bold; color: #555;">Idée Générale :</p>
            <p style="margin: 0; font-size: 14px; color: #111; font-style: italic; background-color: #f3f4f6; padding: 12px; border-radius: 6px; border-left: 4px solid #d1d5db;">
              "${data.idea}"
            </p>
          </div>

          <h2 style="color: #FF7900; font-size: 18px; margin-top: 24px; border-bottom: 2px solid #FF7900; padding-bottom: 8px;">
            3. Rendu & Liens
          </h2>
          <div style="background-color: #fff; padding: 16px; border-radius: 8px; border: 1px solid #e5e7eb;">
            ${data.deployedUrl ? `
              <p style="margin: 0 0 8px 0; font-size: 14px; font-weight: bold; color: #555;">Site Web Déployé :</p>
              <p style="margin: 0 0 16px 0; font-size: 14px;">
                <a href="${data.deployedUrl}" target="_blank" style="color: #FF7900; font-weight: bold; font-family: monospace; text-decoration: underline;">
                  ${data.deployedUrl}
                </a>
              </p>
            ` : ''}
            
            <p style="margin: 0 0 8px 0; font-size: 14px; font-weight: bold; color: #555;">Rapport d'Incubation PDF :</p>
            <p style="margin: 0; font-size: 14px; color: #666;">
              Vous pouvez télécharger le rapport PDF en ouvrant le site vitrine et en cliquant sur "Rapport PDF", ou directement depuis la fin de votre parcours d'incubation.
            </p>
          </div>

          <h2 style="color: #FF7900; font-size: 18px; margin-top: 24px; border-bottom: 2px solid #FF7900; padding-bottom: 8px;">
            4. Synthèse Business Model Canvas (BMC)
          </h2>
          <div style="font-size: 13px; background-color: #fff; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden;">
            <div style="padding: 10px; border-bottom: 1px solid #e5e7eb;"><b>🤝 Partenaires Clés :</b> ${data.strategy?.bmc.partners || ''}</div>
            <div style="padding: 10px; border-bottom: 1px solid #e5e7eb;"><b>⚡ Activités Clés :</b> ${data.strategy?.bmc.activities || ''}</div>
            <div style="padding: 10px; border-bottom: 1px solid #e5e7eb;"><b>🛠️ Ressources Clés :</b> ${data.strategy?.bmc.resources || ''}</div>
            <div style="padding: 10px; border-bottom: 1px solid #e5e7eb; background-color: #fffaf0;"><b>💎 Propositions de Valeur :</b> ${data.strategy?.bmc.valueProp || ''}</div>
            <div style="padding: 10px; border-bottom: 1px solid #e5e7eb;"><b>❤️ Relations Clients :</b> ${data.strategy?.bmc.relations || ''}</div>
            <div style="padding: 10px; border-bottom: 1px solid #e5e7eb;"><b>📣 Canaux :</b> ${data.strategy?.bmc.channels || ''}</div>
            <div style="padding: 10px; border-bottom: 1px solid #e5e7eb;"><b>🎯 Segments Clients :</b> ${data.strategy?.bmc.segments || ''}</div>
            <div style="padding: 10px; border-bottom: 1px solid #e5e7eb;"><b>💸 Structure de Coûts :</b> ${data.strategy?.bmc.costs || ''}</div>
            <div style="padding: 10px;"><b>💰 Flux de Revenus :</b> ${data.strategy?.bmc.revenues || ''}</div>
          </div>

          <p style="font-size: 12px; color: #999; text-align: center; margin-top: 32px;">
            Cet e-mail automatique a été envoyé par la plateforme de Station Entrepreneur.
          </p>
        </div>
      </div>
    `;

    // Verify if SMTP is configured. If not, log to console as simulation.
    if (!smtpHost || !smtpUser || !smtpPass) {
      console.log('--- EMAIL SIMULATION START ---');
      console.log(`TO (User): ${userEmail || 'no-email-specified'}`);
      console.log(`TO (Admin): ${adminEmail}`);
      console.log(`SUBJECT: ${emailSubject}`);
      console.log('CONTENT (HTML):', emailHtml.substring(0, 1000) + '...');
      console.log('--- EMAIL SIMULATION END ---');
      
      return {
        success: true,
        message: "Simulation: E-mail affiché dans la console serveur (SMTP non configuré)."
      };
    }

    // SMTP configuration is present, send using nodemailer
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465, // true for 465, false for other ports
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    // Send to User
    let sentToUser = false;
    if (userEmail) {
      await transporter.sendMail({
        from: `"Incubateur Express" <${smtpUser}>`,
        to: userEmail,
        subject: emailSubject,
        html: emailHtml,
      });
      sentToUser = true;
    }

    // Send copy to Admin
    await transporter.sendMail({
      from: `"Incubateur Express" <${smtpUser}>`,
      to: adminEmail,
      subject: `[ADMIN] ` + emailSubject,
      html: emailHtml,
    });

    return {
      success: true,
      message: sentToUser 
        ? `E-mails envoyés avec succès à ${userEmail} et ${adminEmail}.` 
        : `E-mail envoyé avec succès à l'administrateur (${adminEmail}).`
    };

  } catch (error) {
    console.error('Failed to send incubation email:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : String(error)
    };
  }
}
