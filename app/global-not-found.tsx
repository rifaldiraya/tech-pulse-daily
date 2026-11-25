import { cookies, headers } from "next/headers";
import "./globals.css";

export default async function GlobalNotFound() {
  const [h, c] = await Promise.all([headers(), cookies()]);
  return (
    <html lang="en">
      <body>
        <div id="gnf">
          PROBE-ACCEPT={h.get("accept-language")} PROBE-COOKIE={c.get("techpulse-locale")?.value ?? "none"}
        </div>
      </body>
    </html>
  );
}
