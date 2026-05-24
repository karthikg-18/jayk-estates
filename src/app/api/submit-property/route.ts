import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

type PropertySubmission = {
  name: string;
  email: string;
  phone: string;
  propertyType: string;
  location: string;
  budget: string;
};

function validateSubmission(payload: Partial<PropertySubmission>) {
  const requiredFields = [
    "name",
    "email",
    "phone",
    "propertyType",
    "location",
    "budget",
  ] as const;

  for (const field of requiredFields) {
    if (!payload[field] || String(payload[field]).trim() === "") {
      return `${field} is required.`;
    }
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(String(payload.email))) {
    return "Please enter a valid email address.";
  }

  return null;
}

export async function POST(request: NextRequest) {
  try {
    const payload = (await request.json()) as Partial<PropertySubmission>;
    const validationError = validateSubmission(payload);

    if (validationError) {
      return NextResponse.json(
        { error: validationError },
        { status: 400 },
      );
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpFrom = process.env.SMTP_FROM || smtpUser;

    if (!smtpHost || !smtpUser || !smtpPass || !smtpFrom) {
      console.error("Missing SMTP configuration.");
      return NextResponse.json(
        { error: "Email delivery is not configured yet." },
        { status: 503 },
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const submission = payload as PropertySubmission;

    await transporter.sendMail({
      from: smtpFrom,
      to: "jaykestates@gmail.com",
      replyTo: submission.email,
      subject: `New Property Submission: ${submission.propertyType}`,
      text: `New property submission received from JAYK ESTATES website.

Name: ${submission.name}
Email: ${submission.email}
Phone: ${submission.phone}
Property Type: ${submission.propertyType}
Location: ${submission.location}
Expected Budget: ${submission.budget}

Reply to this email to follow up with the client.`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #1f1a17;">
          <h2 style="margin-bottom: 8px;">New property submission</h2>
          <p style="margin-top: 0; color: #5b534d;">A new lead has been submitted on the JAYK ESTATES website.</p>
          <table style="border-collapse: collapse; width: 100%; margin-top: 16px;">
            <tr><td style="padding: 8px 0; font-weight: bold; width: 160px;">Name</td><td style="padding: 8px 0;">${submission.name}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Email</td><td style="padding: 8px 0;">${submission.email}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Phone</td><td style="padding: 8px 0;">${submission.phone}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Property Type</td><td style="padding: 8px 0;">${submission.propertyType}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Location</td><td style="padding: 8px 0;">${submission.location}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Expected Budget</td><td style="padding: 8px 0;">${submission.budget}</td></tr>
          </table>
        </div>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Your property details have been submitted successfully.",
    });
  } catch (error) {
    console.error("Failed to send property submission email", error);
    return NextResponse.json(
      { error: "Unable to submit your request right now. Please try again later." },
      { status: 500 },
    );
  }
}
