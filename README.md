# Your Session Has Expired: The One-Line Version That Hurts

[![make.fun · u-azazex-your-session-has-expired-the-one-line-6bbcc24e](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/tqn-99/session-expired-one-line/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/tqn-99/session-expired-one-line/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

Kompetisi: [Your Session Has Expired: The One-Line Version That Hurts](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e) — $10, 5 dibayar ($4 / $2.50 / $1.75 / $1 / $0.75). Deadline: 13 Des 2026 06:50 WIB.

## Entry (199 karakter, 1 baris)

> Your session expired at 2:47 a.m., deleting your 47-minute job application for Maya's team, your 12-item cart, and the password you changed yesterday — please log in again. Thanks for the 47 minutes.

## Cara kerja

`main.ts` (Node 22 stdlib saja, tanpa dependensi) menulis baris di atas ke `/output/entry.txt` setelah memvalidasi: tidak kosong, tepat 1 baris, ≤ 199 karakter. Output deterministik — teks yang sama di setiap run.

Struktur mengikuti pola pemenang one-liner: adegan konkret yang menyakitkan (lamaran kerja 47 menit, keranjang 12 item, password yang baru diganti kemarin, jam 02:47) + orang bernama (Maya) + penutup yang menusuk ("Thanks for the 47 minutes.") yang mendarat di kata-kata terakhir tanpa ditelegrafkan setup.

## Tes

```bash
node main.ts
# wrote 199 chars to /output/entry.txt
```
