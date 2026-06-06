"use server";

import nodemailer from "nodemailer";

interface ContactFormData {
  name: string;
  goal: string;
  email: string;
}

export async function sendContactEmail(data: ContactFormData) {
  const host = process.env.ZOHO_SMTP_HOST || "smtp.zoho.com";
  const port = parseInt(process.env.ZOHO_SMTP_PORT || "465", 10);
  const user = process.env.ZOHO_SMTP_USER;
  const pass = process.env.ZOHO_SMTP_PASS;
  const toEmail = process.env.CONTACT_FORM_TO;

  // Validate configuration
  if (!user || !pass || !toEmail) {
    console.error("Missing Zoho SMTP configuration environment variables.");
    return { success: false, error: "Server email configuration is missing." };
  }

  // Validate form fields
  if (!data.name || !data.goal || !data.email) {
    return { success: false, error: "All form fields are required." };
  }

  // Set up Nodemailer transporter using Zoho SMTP settings
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // true for 465, false for other ports
    auth: {
      user,
      pass,
    },
  });

  try {
    // Send email
    await transporter.sendMail({
      from: `"Dollyva Contact Form" <${user}>`,
      to: toEmail,
      replyTo: data.email, // Allows you to click "Reply" in Zoho to mail the user directly
      subject: `New Lead from Dollyva: ${data.name}`,
      text: `New Lead Submission\n\nName: ${data.name}\nEmail: ${data.email}\nProject Goal: ${data.goal}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e4e4e7; border-radius: 8px;">
          <h2 style="color: #18181b; margin-top: 0; font-size: 20px; border-bottom: 1px solid #e4e4e7; padding-bottom: 10px;">New Contact Form Submission</h2>
          <p style="margin: 15px 0;"><strong>Name:</strong> ${data.name}</p>
          <p style="margin: 15px 0;"><strong>Email:</strong> <a href="mailto:${data.email}" style="color: #18181b; text-decoration: underline;">${data.email}</a></p>
          <p style="margin: 15px 0;"><strong>Project/Goal:</strong></p>
          <blockquote style="background: #f4f4f5; padding: 15px; border-left: 4px solid #18181b; margin: 0 0 20px 0; font-style: italic; border-radius: 4px;">
            "${data.goal}"
          </blockquote>
          <hr style="border: 0; border-top: 1px solid #e4e4e7; margin: 20px 0;" />
          <p style="font-size: 11px; color: #71717a; margin-bottom: 0;">This email was sent automatically from dollyva.com contact form.</p>
        </div>
      `,
    });

    return { success: true };
  } catch (error: any) {
    console.error("Nodemailer SMTP Error:", error);
    return { 
      success: false, 
      error: error.message || "Failed to establish mail server connection." 
    };
  }
}
