// Writes a compact AI Shorts formula covering hook, captions, retention and tools to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "Hook 0-2s: 06:00 alarm, wallet up overnight; I slept, my AI farmed a testnet. Loop: what broke? Captions word-by-word, bold white, lower third, balance yellow. 6s 02:00, 12s 03:30, 18s fail, 26-30s balance, loop to start. Kling 9:16 5s, ElevenLabs 1x, CapCut. Series reuses all 3.");
