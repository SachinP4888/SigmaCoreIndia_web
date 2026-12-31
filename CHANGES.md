# What changed
## Security (backend)
- "Forgot password" no longer sends the reset code to the browser. Read it in the server log.
- Removed the default admin password. Set ADMIN_PASSWORD in the server settings.
- Limits on login, forgot-password and contact form attempts.
- SVG uploads are blocked (they can carry scripts).
## Bugs
- API no longer saves database results at build time (Cache Components turned off).
- Production no longer falls back to the temporary development database.
- "Reset" button on the admin Technology page now has an API to call.
- Backend builds without downloading Google Fonts.
## Website
- Newer hero with 8-appliance live demo and one on/off button. SmartHouse.jsx removed.
- Admin pages load only when opened, so visitors download less.
- Skip link, Escape closes the mobile menu, social sharing tags.
- README and scripts now match the Next.js backend.

## Round 2
- Package updates: no known vulnerabilities in `npm audit` today.
- `npm run seed` keeps existing data (`-- --reset` replaces products). It still sets the admin password from ADMIN_PASSWORD.
- Uploads go to UPLOAD_DIR and are served at /uploads by the backend. Your web server must send /uploads and /api to the backend.
- Only super admins can change settings, delete enquiries or reset the Technology page.
- Product and download data is checked; ID clashes are retried.
- Optional enquiry email alerts (SMTP_HOST, NOTIFY_EMAIL).
- `npm run backup` (schedule it daily on your server) and `npm test` in backend/.
- Product pages use the SEO fields; `npm run sitemap` in frontend/ adds product pages.
- Smaller logos and photo, share preview image, mobile "Get a quote", product form cleanup.
