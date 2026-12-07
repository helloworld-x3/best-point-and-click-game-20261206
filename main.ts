// 灯塔守望者 · best-point-and-click-game-20261206-2000 的提交程序（Node 22，标准库 only）。
// 本条目是一只原创点击冒险游戏：玩家扮演守塔人阿灯，在风暴来临前修好熄灭的灯塔灯，
// 经历小屋、悬崖小径、灯室三个场景，收集烟斗、火柴、抹布、棚屋钥匙与油壶，解开一串
// 与故事绑定的谜题（还烟斗换钥匙、擦净透镜、加油点灯、转动曲柄），最后点亮灯塔、迎来
// 胜利结局。游戏本体是 game/index.html 单文件（内联 CSS/JS，不联网、不引外部资源）。
//
// 本程序把 game/ 与 screenshots/ 从仓库复制到 /output（本地以 MAKEFUN_OUTPUT_DIR 代替），
// 再用 vendor/makefun-game.ts 的 buildDossier 写出 /output/dossier.json——与 kit starter
// 相同的核心行为与相同的 caps；starter 的 dossier 拒绝汇总逻辑由下面更短的
// summarizeRefusals() 代替，只做“列出超标项并退出 1”的事，不改变任何写入结果。
// 本程序自己的附加行为：启动时打印一行构建日志；写完 dossier 后做一次输出校验
// （dossier.json 存在且非空、截图 3–4 张、game/index.html 存在），把结果打印出来，
// 让本地运行一眼就能确认这次提交物是完整的。
// 本地运行：mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import { DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

console.log(`[灯塔守望者] handing in best-point-and-click-game-20261206-2000 -> ${out}`);

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// 与 kit starter 完全相同的 scorer caps（见 RULES.txt 的 gate 一节）。
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(summarizeRefusals(out, err));
  process.exitCode = 1;
  process.exit(1);
}

// ---- 本程序自己的输出校验（附加行为，不影响写入内容） ----
verifyOutput(out);

function summarizeRefusals(dir: string, err: Error): string {
  const lines: string[] = [`main.ts: no dossier.json written: ${err.message}`];
  const shotsDir = join(dir, 'screenshots');
  try {
    const shots = readdirSync(shotsDir).filter((n) => !n.startsWith('.')).sort();
    if (shots.length === 0) lines.push('dossier: screenshots/ holds no image');
    if (shots.length > 4) lines.push(`dossier cap: screenshots/ has ${shots.length} files (max 4)`);
    for (const name of shots) {
      const bytes = statSync(join(shotsDir, name)).size;
      if (bytes > 262144) lines.push(`dossier cap: screenshots/${name} is ${bytes} bytes (max 262144)`);
    }
  } catch {
    lines.push('dossier: screenshots/ cannot be read');
  }
  try {
    if (!existsSync(join(dir, 'game', 'index.html'))) lines.push('dossier: game/index.html is missing');
  } catch {
    lines.push('dossier: game/ cannot be read');
  }
  return lines.join('\n');
}

function verifyOutput(dir: string): void {
  const dossierPath = join(dir, 'dossier.json');
  const dossierBytes = statSync(dossierPath).size;
  let dossierParses = false;
  try {
    const parsed = JSON.parse(readFileSync(dossierPath, 'utf8')) as { text?: string };
    dossierParses = typeof parsed.text === 'string' && parsed.text.length > 0;
  } catch {
    dossierParses = false;
  }
  const shots = readdirSync(join(dir, 'screenshots')).filter((n) => !n.startsWith('.')).sort();
  const shotBytes = shots.map((n) => `${n} (${statSync(join(dir, 'screenshots', n)).size} bytes)`);
  const indexBytes = statSync(join(dir, 'game', 'index.html')).size;
  const indexText = readFileSync(join(dir, 'game', 'index.html'), 'utf8');
  const gameFiles = readdirSync(join(dir, 'game'));
  const hasShots = shots.length >= 3 && shots.length <= 4;
  const looksPlayable = indexText.includes('id="scene"') && indexText.includes('id="inventory"');
  const ok = hasShots && looksPlayable && dossierParses;
  console.log(`[灯塔守望者] dossier.json: ${dossierBytes} bytes (parses with text: ${dossierParses})`);
  console.log(`[灯塔守望者] screenshots (${shots.length}): ${shotBytes.join(', ')}`);
  console.log(`[灯塔守望者] game/ files: ${gameFiles.join(', ')}; game/index.html: ${indexBytes} bytes`);
  console.log(`[灯塔守望者] output check: ${ok ? 'OK' : 'CHECK FAILED'} (shots 3-4: ${hasShots}, scene+inventory present: ${looksPlayable})`);
  if (!ok) process.exitCode = 1;
}
