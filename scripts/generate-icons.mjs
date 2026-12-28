// Gera os ícones do site (favicon.ico, apple-icon, ícones do manifest) a
// partir dos PNG em base64 versionados em assets/ — mesmo motivo do
// prepare-assets.mjs: o push para o GitHub só transporta texto, então o
// binário entra em base64 e é decodificado no build, com SHA1 conferido.
//
// Símbolo: cubo isométrico verde #00C853 com P, o mesmo de
// src/components/shared/Logo.tsx, sobre fundo #0A0A0A para leitura em 16px.
// Fontes vetoriais: src/app/icon.svg (cantos arredondados),
// assets/icon-square.svg (apple/manifest) e assets/icon-maskable.svg
// (zona segura do Android). Para regenerar os PNG: renderizar cada SVG no
// tamanho do nome (16/32/48/180/192/512) e regravar o .b64 + SHA1 abaixo.
//
// ATENÇÃO: src/app/favicon.ico no repositório ainda é o triângulo antigo do
// EternityOS (binário não sobe pelo push e arquivo não pode ser apagado por
// ele). Este script sobrescreve o favicon.ico antes do `next build`, então
// o publicado é sempre o cubo. Rodar `next build` direto, sem este script,
// volta a publicar o triângulo.
import { createHash } from "node:crypto"
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname } from "node:path"

const pngAssets = [
  { name: "icon-16", size: 16, sha1: "0d2add07128c2f0760a279d27f2afe1568c58724" },
  { name: "icon-32", size: 32, sha1: "816f3b376ec383c6a4f8a1dfbb13879426c02a44" },
  { name: "icon-48", size: 48, sha1: "98f210ef81d00044fec0fc6b2996377979b81c8f" },
  { name: "apple-icon-180", size: 180, sha1: "13c102e4a27f86ceba7e662475586feee997d90f" },
  { name: "icon-192", size: 192, sha1: "bd2c8507fb08e658ce58372513503a6ec01407d3" },
  { name: "icon-512", size: 512, sha1: "3100ef69b35e687505854eda17d9832189e49065" },
  { name: "icon-maskable-512", size: 512, sha1: "44579d6a3541e6b40764ca9fc244679cc028ffe5" },
]

const pngs = new Map()
for (const asset of pngAssets) {
  const data = Buffer.from(
    readFileSync(`assets/${asset.name}.png.b64`, "utf8").replace(/\s/g, ""),
    "base64"
  )
  const sha1 = createHash("sha1").update(data).digest("hex")
  if (sha1 !== asset.sha1) {
    throw new Error(`generate-icons: SHA1 divergente em assets/${asset.name}.png.b64: ${sha1} != ${asset.sha1}`)
  }
  // PNG: largura/altura nos bytes 16-24 do IHDR; confere o tamanho real.
  const width = data.readUInt32BE(16)
  const height = data.readUInt32BE(20)
  if (width !== asset.size || height !== asset.size) {
    throw new Error(`generate-icons: ${asset.name} é ${width}x${height}, esperado ${asset.size}x${asset.size}`)
  }
  pngs.set(asset.name, data)
}

function write(path, data) {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, data)
  console.log(`generate-icons: ${path} (${data.length} bytes)`)
}

// favicon.ico multi-tamanho (16/32/48) com PNG embutido, formato ICO padrão.
const icoEntries = ["icon-16", "icon-32", "icon-48"].map((name) => ({
  size: pngAssets.find((a) => a.name === name).size,
  data: pngs.get(name),
}))
const header = Buffer.alloc(6 + icoEntries.length * 16)
header.writeUInt16LE(0, 0) // reservado
header.writeUInt16LE(1, 2) // tipo: ícone
header.writeUInt16LE(icoEntries.length, 4)
let offset = header.length
icoEntries.forEach((entry, i) => {
  const at = 6 + i * 16
  header.writeUInt8(entry.size, at) // largura (256 seria 0)
  header.writeUInt8(entry.size, at + 1) // altura
  header.writeUInt8(0, at + 2) // paleta
  header.writeUInt8(0, at + 3) // reservado
  header.writeUInt16LE(1, at + 4) // planos
  header.writeUInt16LE(32, at + 6) // bits por pixel
  header.writeUInt32LE(entry.data.length, at + 8)
  header.writeUInt32LE(offset, at + 12)
  offset += entry.data.length
})
write("src/app/favicon.ico", Buffer.concat([header, ...icoEntries.map((e) => e.data)]))

// Convenção do Next: src/app/apple-icon.png vira <link rel="apple-touch-icon">.
write("src/app/apple-icon.png", pngs.get("apple-icon-180"))

// Ícones referenciados pelo manifest (src/app/manifest.ts).
write("public/icons/icon-192.png", pngs.get("icon-192"))
write("public/icons/icon-512.png", pngs.get("icon-512"))
write("public/icons/icon-maskable-512.png", pngs.get("icon-maskable-512"))
