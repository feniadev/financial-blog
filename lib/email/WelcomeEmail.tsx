export function welcomeEmailHtml(email: string): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

  return `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:Inter,system-ui,sans-serif;">
  <div style="max-width:600px;margin:40px auto;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
    <!-- Header -->
    <div style="background:#1e3a5f;padding:40px;">
      <p style="color:#93c5fd;font-size:12px;font-weight:700;letter-spacing:3px;text-transform:uppercase;margin:0 0 12px;">FinancialBlog</p>
      <h1 style="color:#f8fafc;font-size:28px;font-weight:800;margin:0;line-height:1.3;">Welcome aboard.</h1>
    </div>
    <!-- Body -->
    <div style="background:#ffffff;padding:40px;">
      <p style="color:#334155;font-size:16px;line-height:1.7;margin:0 0 20px;">
        Thanks for subscribing to FinancialBlog. You'll get expert insights on investing, personal finance, and wealth building delivered straight to your inbox.
      </p>
      <p style="color:#334155;font-size:16px;line-height:1.7;margin:0 0 32px;">
        In the meantime, check out our latest articles:
      </p>
      <a href="${siteUrl}/blog" style="display:inline-block;background:#1e3a5f;color:#ffffff;padding:14px 28px;border-radius:8px;font-weight:600;font-size:15px;text-decoration:none;">
        Read the Blog →
      </a>
      <!-- Footer -->
      <p style="color:#94a3b8;font-size:13px;margin-top:40px;padding-top:24px;border-top:1px solid #e2e8f0;">
        You're receiving this because ${email} subscribed to FinancialBlog.
      </p>
    </div>
  </div>
</body>
</html>`
}
