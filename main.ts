import { mkdirSync, writeFileSync } from "node:fs";

// One-line rewrite of "your session has expired, please log in again".
// Structure (winner pattern: specific scene + named person + stinging closer):
//   - scene: 2:47 a.m., 47-minute job application finished at 2:46, 12-item cart,
//     password changed yesterday — everything the expiry destroys at once
//   - named person: Maya (the application was for her team — real stakes)
//   - closer: "Thanks for the 47 minutes." — the polite system thanking you
//     for the work it just deleted; the punchline lands on the final words
//     and is not telegraphed by the setup.
// Pendekatan: angka 47 menit + nama Maya + 12 item dipilih agar kerugian terasa konkret dan personal, bukan sekadar pesan error generik.
const LINE =
  "Your session expired at 2:47 a.m., deleting your 47-minute job application for Maya's team, your 12-item cart, and the password you changed yesterday — please log in again. Thanks for the 47 minutes.";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 199;

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("line must not be blank");
  if (text.length > MAX_CHARS) {
    throw new Error(`line is ${text.length} chars, over the ${MAX_CHARS} cap`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be exactly one line");
  }
}

validate(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${OUT_PATH}`);
