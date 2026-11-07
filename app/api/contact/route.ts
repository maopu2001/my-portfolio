import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import * as z from "zod";

const contactSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Full Name must be at least 2 characters"),
    email: z.string().trim().email("Please enter a valid email address"),
    phoneNumber: z.string().trim().optional().default(""),
    organization: z.string().trim().optional().default(""),
    subject: z.string().min(1, "Please select an inquiry subject"),
    customSubject: z.string().trim().optional().default(""),
    message: z
      .string()
      .trim()
      .min(10, "Message must be at least 10 characters"),
  })
  .refine(
    (data) => {
      if (data.subject === "Other") {
        return (data.customSubject ?? "").trim().length >= 2;
      }
      return true;
    },
    {
      message: "Please specify your subject (at least 2 characters)",
      path: ["customSubject"],
    },
  );

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: result.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const {
      fullName,
      email,
      phoneNumber,
      organization,
      subject,
      customSubject,
      message,
    } = result.data;

    const resolvedSubject =
      subject === "Other" && customSubject ? customSubject : subject;

    const gmailUser = process.env.GMAIL_USER;
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;

    if (!gmailUser || !gmailAppPassword) {
      return NextResponse.json(
        { error: "Internal server error: Email configuration missing" },
        { status: 500 },
      );
    }

    const safeName = escapeHtml(fullName);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phoneNumber || "Not provided");
    const safeOrg = escapeHtml(organization || "Not provided");
    const safeSubject = escapeHtml(resolvedSubject);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");
    const initials = getInitials(fullName);

    const formattedDate = new Date().toLocaleString("en-US", {
      dateStyle: "full",
      timeStyle: "short",
      timeZone: "Asia/Dhaka",
    });

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    const replySubject = encodeURIComponent(
      `Re: ${resolvedSubject} - from ${fullName}`,
    );

    const htmlTemplate = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="x-apple-disable-message-reformatting">
  <meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
  <title>New Inquiry: ${safeSubject}</title>
  <style>
    body, table, td, p, a, li, blockquote {
      -webkit-text-size-adjust: 100%;
      -ms-text-size-adjust: 100%;
    }
    table, td {
      mso-table-lspace: 0pt;
      mso-table-rspace: 0pt;
    }
    /* Mobile Responsive Rules */
    @media only screen and (max-width: 600px) {
      .email-wrapper {
        padding: 12px 8px !important;
      }
      .email-card {
        width: 100% !important;
        max-width: 100% !important;
        border-radius: 12px !important;
      }
      .header-pad {
        padding: 20px 16px 16px 16px !important;
      }
      .content-pad {
        padding: 18px 16px !important;
      }
      .footer-pad {
        padding: 14px 14px !important;
      }
      .inquiry-title {
        font-size: 19px !important;
        line-height: 1.35 !important;
      }
      .grid-box {
        padding: 12px 14px !important;
      }
      /* Convert 2-column table rows to stacked layout on mobile */
      .stack-row {
        display: block !important;
        width: 100% !important;
        margin-bottom: 12px !important;
      }
      .stack-row:last-child {
        margin-bottom: 0 !important;
      }
      .stack-label {
        display: block !important;
        width: 100% !important;
        font-size: 11px !important;
        text-transform: uppercase !important;
        letter-spacing: 0.05em !important;
        color: #64748b !important;
        padding-bottom: 2px !important;
      }
      .stack-val {
        display: block !important;
        width: 100% !important;
        font-size: 14px !important;
        padding-left: 0 !important;
        word-break: break-word !important;
        overflow-wrap: anywhere !important;
      }
      .message-box {
        padding: 14px 14px !important;
        font-size: 14px !important;
        line-height: 1.6 !important;
      }
      /* Touch-friendly 44px+ full-width button */
      .cta-btn {
        display: block !important;
        width: 100% !important;
        box-sizing: border-box !important;
        text-align: center !important;
        padding: 14px 16px !important;
        font-size: 14.5px !important;
        min-height: 48px !important;
      }
    }
  </style>
</head>
<body class="email-wrapper" style="margin: 0; padding: 32px 16px; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b; -webkit-font-smoothing: antialiased;">
  <!-- Main Container Card -->
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" class="email-card" style="width: 100%; max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px -2px rgba(15, 23, 42, 0.06), 0 2px 6px -1px rgba(15, 23, 42, 0.04); border: 1px solid #e2e8f0; border-collapse: separate;">
    
    <!-- Top Header -->
    <tr>
      <td class="header-pad" style="background-color: #ffffff; padding: 28px 32px 20px 32px; border-bottom: 1px solid #f1f5f9;">
        <h1 class="inquiry-title" style="margin: 0; font-size: 22px; font-weight: 700; color: #0f172a; line-height: 1.35; letter-spacing: -0.01em; word-break: break-word; overflow-wrap: anywhere;">
          ${safeSubject}
        </h1>
        <p style="margin: 6px 0 0 0; font-size: 12.5px; color: #64748b; line-height: 1.4;">
          Submitted via website contact form (<a href="https://maopu.com.bd" style="color: #0284c7; text-decoration: none;">maopu.com.bd</a>)
        </p>
      </td>
    </tr>

    <!-- Content Body -->
    <tr>
      <td class="content-pad" style="padding: 24px 32px;">
        
        <!-- Sender Avatar & Timestamp Card -->
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width: 100%; margin-bottom: 22px; padding-bottom: 18px; border-bottom: 1px solid #f1f5f9;">
          <tr>
            <td style="width: 44px; vertical-align: middle;">
              <div style="width: 44px; height: 44px; border-radius: 12px; background-color: #f0f9ff; border: 1px solid #bae6fd; color: #0284c7; font-size: 15px; font-weight: 700; text-align: center; line-height: 44px;">
                ${initials}
              </div>
            </td>
            <td style="vertical-align: middle; padding-left: 12px;">
              <div style="font-size: 16.5px; font-weight: 700; color: #0f172a; margin-bottom: 2px; word-break: break-word;">
                ${safeName}
              </div>
              <div style="font-size: 11.5px; color: #64748b; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;">
                ${formattedDate} (BST)
              </div>
            </td>
          </tr>
        </table>

        <!-- Details Grid (Responsive) -->
        <div class="grid-box" style="background-color: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0; padding: 16px 20px; margin-bottom: 22px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width: 100%; font-size: 13px;">
            <tr class="stack-row">
              <td class="stack-label" style="padding: 6px 0; color: #64748b; width: 125px; font-weight: 600; vertical-align: top;">
                Email Address:
              </td>
              <td class="stack-val" style="padding: 6px 0; vertical-align: top; word-break: break-word; overflow-wrap: anywhere;">
                <a href="mailto:${safeEmail}" style="color: #0284c7; text-decoration: none; font-weight: 600;">
                  ${safeEmail}
                </a>
              </td>
            </tr>
            <tr class="stack-row">
              <td class="stack-label" style="padding: 6px 0; color: #64748b; width: 125px; font-weight: 600; vertical-align: top;">
                Contact Number:
              </td>
              <td class="stack-val" style="padding: 6px 0; color: #334155; font-family: ui-monospace, monospace; vertical-align: top; word-break: break-word;">
                ${safePhone}
              </td>
            </tr>
            <tr class="stack-row">
              <td class="stack-label" style="padding: 6px 0; color: #64748b; width: 125px; font-weight: 600; vertical-align: top;">
                Organization:
              </td>
              <td class="stack-val" style="padding: 6px 0; color: #334155; font-weight: 500; vertical-align: top; word-break: break-word;">
                ${safeOrg}
              </td>
            </tr>
            <tr class="stack-row">
              <td class="stack-label" style="padding: 6px 0; color: #64748b; width: 125px; font-weight: 600; vertical-align: top;">
                Subject Topic:
              </td>
              <td class="stack-val" style="padding: 6px 0; vertical-align: top;">
                <span style="display: inline-block; padding: 3px 10px; background-color: #e0f2fe; color: #0369a1; border: 1px solid #bae6fd; border-radius: 9999px; font-size: 12px; font-weight: 600; word-break: break-word;">
                  ${safeSubject}
                </span>
              </td>
            </tr>
          </table>
        </div>

        <!-- Message Box -->
        <div style="margin-bottom: 24px;">
          <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #64748b; margin-bottom: 8px;">
            Message Content
          </div>
          <div class="message-box" style="background-color: #ffffff; border-left: 3px solid #0284c7; border-top: 1px solid #e2e8f0; border-right: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0; border-radius: 0 10px 10px 0; padding: 18px 20px; font-size: 14.5px; line-height: 1.65; color: #1e293b; word-break: break-word; overflow-wrap: anywhere;">
            ${safeMessage}
          </div>
        </div>

        <!-- Quick Action CTA -->
        <div style="text-align: center; padding-top: 4px;">
          <a href="mailto:${safeEmail}?subject=${replySubject}" class="cta-btn" style="display: inline-block; background-color: #0284c7; color: #ffffff; text-decoration: none; padding: 12px 26px; border-radius: 8px; font-size: 13.5px; font-weight: 600; box-shadow: 0 2px 6px rgba(2, 132, 199, 0.25);">
            Reply to ${safeName} &rarr;
          </a>
        </div>

      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td class="footer-pad" style="background-color: #f8fafc; border-top: 1px solid #e2e8f0; padding: 16px 32px; text-align: center; font-size: 12px; color: #94a3b8; line-height: 1.4;">
        Received from your portfolio website (<a href="https://maopu.com.bd" style="color: #64748b; text-decoration: underline;">maopu.com.bd</a>).
      </td>
    </tr>

  </table>
</body>
</html>
`;

    const textTemplate = `
NEW PORTFOLIO INQUIRY
==================================================
Topic: ${resolvedSubject}
Date:  ${formattedDate}

SENDER INFORMATION:
Name:         ${fullName}
Email:        ${email}
Phone:        ${phoneNumber || "Not provided"}
Organization: ${organization || "Not provided"}

MESSAGE:
--------------------------------------------------
${message}
--------------------------------------------------

Direct reply to this email will respond to ${fullName} (${email}).
    `.trim();

    await transporter.sendMail({
      from: `"${fullName} (via maopu.com.bd)" <${gmailUser}>`,
      to: gmailUser,
      replyTo: email,
      subject: `${resolvedSubject} — from ${fullName}`,
      text: textTemplate,
      html: htmlTemplate,
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      {
        error:
          "Failed to send email for unknown reasons. Please try again later or contact directly.",
      },
      { status: 500 },
    );
  }
}
