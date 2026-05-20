const BRAND = {
   name: "Focus Portal",
   color: "#2e7d32", // 5.1:1 contrast on white (#4CAF50 is only 2.8:1)
   logo: "https://res.cloudinary.com/dhhoe8u50/image/upload/f_png,w_280,c_limit/v1754997321/focusportal",
   address: "Pokhara-5 Malepatan, Pokhara, 696969, Nepal",
} as const;

const FONT =
   "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif";

const escapeHtml = (value: string): string =>
   value.replace(
      /[&<>"']/g,
      (c) =>
         ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
         })[c] as string
   );

const safeUrl = (value: string): string => {
   const url = new URL(value);
   if (url.protocol !== "https:" && url.protocol !== "http:") {
      throw new Error("Email links must use http or https");
   }
   return url.href;
};

const p = (html: string, style = ""): string =>
   `<p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#374151;${style}">${html}</p>`;

const notice = (
   html: string,
   bg: string,
   border: string,
   color: string
): string => `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0;">
  <tr><td bgcolor="${bg}" style="background:${bg};border-left:4px solid ${border};padding:14px 16px;font-size:14px;line-height:1.5;color:${color};">${html}</td></tr>
</table>`;

const button = (label: string, href: string): string => `
<table role="presentation" align="center" cellpadding="0" cellspacing="0" style="margin:32px auto;">
  <tr><td bgcolor="${BRAND.color}" style="background:${BRAND.color};border-radius:8px;">
    <a href="${href}" style="display:inline-block;padding:14px 36px;font-size:16px;font-weight:600;color:#ffffff;text-decoration:none;">${label}</a>
  </td></tr>
</table>`;

const signature = p(
   `Best regards,<br><strong style="color:${BRAND.color};">${BRAND.name} Team</strong>`,
   "margin-top:24px;margin-bottom:0;"
);

interface LayoutOptions {
   title: string;
   preheader: string;
   body: string;
}

const layout = ({
   title,
   preheader,
   body,
}: LayoutOptions): string => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
</head>
<body style="margin:0;padding:0;background:#f9fafb;font-family:${FONT};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">${preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#f9fafb">
<tr><td align="center" style="padding:20px 12px;">
  <!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #e5e7eb;border-radius:8px;font-family:${FONT};">
    <tr><td align="center" bgcolor="${BRAND.color}" style="background:${BRAND.color};padding:28px 20px;border-radius:8px 8px 0 0;">
      <img src="${BRAND.logo}" width="140" alt="${BRAND.name}" style="display:block;border:0;width:140px;height:auto;margin:0 auto 14px;color:#ffffff;">
      <h1 style="margin:0;font-size:24px;line-height:1.3;color:#ffffff;">${title}</h1>
    </td></tr>
    <tr><td style="padding:32px 24px;text-align:left;">${body}</td></tr>
    <tr><td align="center" style="padding:20px 24px;border-top:1px solid #e5e7eb;font-size:12px;line-height:1.6;color:#6b7280;">
      This is an automated message, please do not reply.<br>
      &copy; ${new Date().getFullYear()} ${BRAND.name}. All rights reserved.<br>
      ${BRAND.address}
    </td></tr>
  </table>
  <!--[if mso]></td></tr></table><![endif]-->
</td></tr>
</table>
</body>
</html>`;

export const verificationEmailTemplate = (verificationCode: string): string => {
   const code = escapeHtml(verificationCode);
   return layout({
      title: "Verify Your Email",
      preheader: "Your verification code expires in 15 minutes.",
      body: `
${p("Hello,")}
${p("Thank you for signing up! Your verification code is:")}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:28px 0;">
  <tr><td align="center" bgcolor="#f0fdf4" style="background:#f0fdf4;border:2px dashed ${BRAND.color};border-radius:8px;padding:24px 8px;font-family:'Courier New',monospace;font-size:34px;font-weight:bold;letter-spacing:6px;color:${BRAND.color};">${code}</td></tr>
</table>
${p("Enter this code on the verification page to complete your registration.")}
${notice("<strong>Important:</strong> This code expires in 15 minutes.", "#fef3c7", "#f59e0b", "#92400e")}
${p("If you didn't create an account with us, please ignore this email.")}
${signature}`,
   });
};

export const welcomeEmailTemplate = (fullname: string): string => {
   const items = [
      "Complete your profile",
      "Explore our features",
      "Start your first project",
   ]
      .map(
         (item) =>
            `<tr><td width="28" valign="top" style="padding:8px 0;color:${BRAND.color};font-weight:bold;">&#10003;</td><td style="padding:8px 0;font-size:15px;color:#374151;">${item}</td></tr>`
      )
      .join("");
   return layout({
      title: `Welcome to ${BRAND.name}!`,
      preheader: "Your account is ready. Here's what to do next.",
      body: `
${p(`<strong>Hello ${escapeHtml(fullname)},</strong>`)}
${p("We're thrilled to have you on board. Here's what you can do next:")}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:20px 0;">${items}</table>
${p("If you have any questions, our support team is here to help.")}
${signature}`,
   });
};

export const passwordResetRequestTemplate = (resetURL: string): string => {
   const href = escapeHtml(safeUrl(resetURL));
   return layout({
      title: "Reset Your Password",
      preheader: "Your password reset link expires in 1 hour.",
      body: `
${p("Hello,")}
${p("We received a request to reset your password. Click the button below to continue.")}
${button("Reset Password", href)}
${p("If the button doesn't work, copy this link into your browser:")}
${p(`<a href="${href}" style="color:${BRAND.color};">${href}</a>`, "word-break:break-all;font-size:13px;")}
${notice("<strong>Security notice:</strong> This link expires in 1 hour. If you didn't request a reset, ignore this email.", "#fef2f2", "#ef4444", "#991b1b")}
${signature}`,
   });
};

export const passwordResetSuccessTemplate = (): string =>
   layout({
      title: "Password Reset Successful",
      preheader:
         "Your password was changed. Contact support if this wasn't you.",
      body: `
${p("Hello,")}
${p("Your password has been successfully reset.")}
${notice("<strong>Important:</strong> If you did not do this, contact our support team immediately.", "#fef3c7", "#f59e0b", "#92400e")}
${p("To keep your account secure, use a strong password that you don't use elsewhere, and enable two-factor authentication if available.")}
${signature}`,
   });

/** Plain-text bodies: send as `text` alongside `html` for better deliverability. */
export const emailText = {
   verification: (code: string): string =>
      `Your ${BRAND.name} verification code is ${code}. It expires in 15 minutes. If you didn't create an account, ignore this email.`,
   welcome: (fullname: string): string =>
      `Hello ${fullname},\n\nWelcome to ${BRAND.name}! Next: complete your profile, explore our features and start your first project.`,
   passwordResetRequest: (resetURL: string): string =>
      `Reset your ${BRAND.name} password: ${safeUrl(resetURL)}\n\nThis link expires in 1 hour. If you didn't request it, ignore this email.`,
   passwordResetSuccess: (): string =>
      `Your ${BRAND.name} password has been reset. If you did not do this, contact support immediately.`,
};
