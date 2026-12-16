/**
 * Gera o recorte do Veraview X800 usado no hero da home (fundo transparente).
 *
 * Uso: npm run hero-image
 *
 * Origem: public/images/products/veraview-x800-perspectiva.jpg (foto de imprensa
 * J. Morita, fundo branco puro). Passos:
 * 1. inunda o branco a partir das bordas e fecha os vãos internos: o que sobra é a máquina;
 * 2. suaviza a borda da máscara e recorta na caixa da máquina;
 * 3. tira a franja branca da borda e neutraliza a cor (cinza frio, sombras em Azul Naval): a tela da máquina tem um arco
 *    avermelhado e a regra do cliente é nenhum vermelho na interface;
 * 4. grava AVIF/WebP e acrescenta a entrada em public/images/manifest.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const IMAGES = path.join(process.cwd(), "public", "images");
const SOURCE = path.join(IMAGES, "products", "veraview-x800-perspectiva.jpg");
const DEST = "hero/veraview-x800-recorte";
/** Caixa da máquina na foto de origem; exclui a faixa branca do rodapé, então a coluna sangra na base. */
const BOX = { left: 226, top: 66, width: 840, height: 972 };
const WIDTHS = [420, 640, 840];
/** O fundo é 255; o ponto mais claro da máquina é ~249. */
const WHITE = 250;
/** Vãos brancos cercados pela máquina (alça do painel) com mais pixels que isto também são fundo. */
const MIN_HOLE = 300;

const { data, info } = await sharp(SOURCE).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H, channels: C } = info;
const N = W * H;

const white = new Uint8Array(N);
for (let i = 0; i < N; i++) white[i] = Math.min(data[i * C], data[i * C + 1], data[i * C + 2]) >= WHITE ? 1 : 0;

const background = new Uint8Array(N);
const seen = new Uint8Array(N);
for (let start = 0; start < N; start++) {
  if (!white[start] || seen[start]) continue;
  const region = [start];
  seen[start] = 1;
  let touchesEdge = false;
  for (let k = 0; k < region.length; k++) {
    const i = region[k];
    const x = i % W;
    const y = (i - x) / W;
    if (x === 0 || y === 0 || x === W - 1 || y === H - 1) touchesEdge = true;
    for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, y > 0 ? i - W : -1, y < H - 1 ? i + W : -1]) {
      if (j >= 0 && white[j] && !seen[j]) {
        seen[j] = 1;
        region.push(j);
      }
    }
  }
  if (touchesEdge || region.length >= MIN_HOLE) for (const i of region) background[i] = 1;
}

// Tira a franja: a compressão JPEG deixa pontos quase brancos nos 4 px junto à borda.
// Cada anel, de dentro para fora, não pode ser mais claro que o anel interno vizinho.
const FRINGE = 4;
/** Só pontos mais claros que isto são franja; a moldura branca da tela fica abaixo e é preservada. */
const SPECK = 247;
const luma = new Float32Array(N);
for (let i = 0; i < N; i++) luma[i] = 0.2126 * data[i * C] + 0.7152 * data[i * C + 1] + 0.0722 * data[i * C + 2];
const depth = new Uint8Array(N).fill(FRINGE + 1);
for (let i = 0; i < N; i++) if (background[i]) depth[i] = 0;
const around = (i) => [i - 1, i + 1, i - W, i + W, i - W - 1, i - W + 1, i + W - 1, i + W + 1].filter((j) => j >= 0 && j < N);
for (let d = 1; d <= FRINGE; d++)
  for (let i = 0; i < N; i++) if (depth[i] > d && around(i).some((j) => depth[j] === d - 1)) depth[i] = d;
for (let d = FRINGE; d >= 1; d--)
  for (let i = 0; i < N; i++) {
    if (depth[i] !== d || luma[i] < SPECK) continue;
    const inner = around(i).filter((j) => depth[j] === d + 1);
    if (inner.length) luma[i] = Math.min(luma[i], inner.reduce((sum, j) => sum + luma[j], 0) / inner.length + 1);
  }

// Desfoca a máscara e puxa o limiar para dentro: some o serrilhado do JPEG e o fio branco da borda.
const mask = Buffer.alloc(N);
for (let i = 0; i < N; i++) mask[i] = background[i] ? 0 : 255;
const soft = await sharp(mask, { raw: { width: W, height: H, channels: 1 } })
  .blur(1.3)
  .extractChannel(0)
  .raw()
  .toBuffer();

const rgba = Buffer.alloc(N * 4);
for (let i = 0; i < N; i++) {
  const l = luma[i];
  const shade = (1 - l / 255) * 0.85; // sombras puxam para o Azul Naval #14152E
  rgba[i * 4] = l * 0.975 + 20 * shade;
  rgba[i * 4 + 1] = l * 0.99 + 21 * shade;
  rgba[i * 4 + 2] = Math.min(255, l + 46 * shade);
  rgba[i * 4 + 3] = Math.max(0, Math.min(255, ((soft[i] / 255 - 0.5) / 0.4) * 255));
}
const cutout = await sharp(rgba, { raw: { width: W, height: H, channels: 4 } }).extract(BOX).png().toBuffer();

fs.mkdirSync(path.join(IMAGES, path.dirname(DEST)), { recursive: true });
const variants = { avif: [], webp: [], jpg: [] };
for (const w of WIDTHS) {
  const base = sharp(cutout).resize({ width: w });
  await base.clone().avif({ quality: 64, effort: 6 }).toFile(path.join(IMAGES, `${DEST}-${w}.avif`));
  await base.clone().webp({ quality: 82, alphaQuality: 95 }).toFile(path.join(IMAGES, `${DEST}-${w}.webp`));
  variants.avif.push({ src: `/images/${DEST}-${w}.avif`, w });
  variants.webp.push({ src: `/images/${DEST}-${w}.webp`, w });
}
// Base transparente: é o src do <img> no hero.
await sharp(cutout).webp({ quality: 82, alphaQuality: 95 }).toFile(path.join(IMAGES, `${DEST}.webp`));
// Versão .jpg em fundo branco: só para a convenção do manifesto (validate:content). Não usar no palco.
await sharp(cutout).flatten({ background: "#ffffff" }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(IMAGES, `${DEST}.jpg`));

const manifestFile = path.join(IMAGES, "manifest.json");
const manifest = JSON.parse(fs.readFileSync(manifestFile, "utf8"));
manifest[DEST] = { width: BOX.width, height: BOX.height, from: `${W}x${H}`, variants };
fs.writeFileSync(manifestFile, JSON.stringify(manifest, null, 2));
console.log(`${DEST}: ${BOX.width}x${BOX.height}, variantes ${WIDTHS.join("/")}`);
