// Minimal local SMTP server for QA. Accepts any AUTH and writes each message to ./.smtp-sink/.
//   node scripts/smtp-sink.mjs [port]           (default 2525)
// Run the app with SMTP_HOST=127.0.0.1 SMTP_PORT=2525 SMTP_SECURE=false SMTP_REQUIRE_TLS=false.
// Never use SMTP_REQUIRE_TLS=false against a real mail server.
import net from "node:net";
import fs from "node:fs";
import path from "node:path";

const port = Number(process.argv[2] ?? 2525);
const outDir = path.resolve(".smtp-sink");
fs.mkdirSync(outDir, { recursive: true });

net
  .createServer((socket) => {
    let data = false;
    let buffer = "";
    let message = "";
    const reply = (line) => socket.write(`${line}\r\n`);
    reply("220 skyline-smtp-sink ready");
    socket.on("data", (chunk) => {
      buffer += chunk.toString("utf8");
      let idx;
      while ((idx = buffer.indexOf("\r\n")) !== -1) {
        const line = buffer.slice(0, idx);
        buffer = buffer.slice(idx + 2);
        if (data) {
          if (line === ".") {
            data = false;
            const file = path.join(outDir, `${Date.now()}.eml`);
            fs.writeFileSync(file, message);
            console.log(`[smtp-sink] stored ${file}`);
            message = "";
            reply("250 OK queued");
          } else message += `${line.startsWith("..") ? line.slice(1) : line}\n`;
          continue;
        }
        const cmd = line.slice(0, 4).toUpperCase();
        if (cmd === "EHLO") socket.write("250-skyline-smtp-sink\r\n250-AUTH PLAIN LOGIN\r\n250 8BITMIME\r\n");
        else if (cmd === "HELO") reply("250 skyline-smtp-sink");
        else if (cmd === "AUTH") reply("235 Authentication successful");
        else if (cmd === "DATA") {
          data = true;
          reply("354 End data with <CR><LF>.<CR><LF>");
        } else if (cmd === "QUIT") {
          reply("221 Bye");
          socket.end();
        } else reply("250 OK");
      }
    });
  })
  .listen(port, "127.0.0.1", () => console.log(`[smtp-sink] listening on 127.0.0.1:${port}`));
