// Gera os binários do Sentinela a partir dos .b64 versionados.
// Motivo: o conector do GitHub só faz push de arquivos UTF-8, então o
// vídeo e o poster entram no repo em base64 e são decodificados no build,
// com conferência de SHA1 — byte diferente do aprovado quebra o build.
import { createHash } from "node:crypto"
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname } from "node:path"

const assets = [
  {
    from: "assets/sentinela-ugc-web.mp4.b64",
    to: "public/videos/sentinela-ugc-web.mp4",
    sha1: "22abb531a227b27a93ea8b1bec3d93b56372276b",
  },
  {
    from: "assets/sentinela-ugc-poster.jpg.b64",
    to: "public/images/sentinela-ugc-poster.jpg",
    sha1: "3d6fa3dd30e4facdf11266e0f54935e4d4cf9e0d",
  },
]

for (const asset of assets) {
  const data = Buffer.from(readFileSync(asset.from, "utf8").replace(/\s/g, ""), "base64")
  const sha1 = createHash("sha1").update(data).digest("hex")
  if (sha1 !== asset.sha1) {
    throw new Error(`prepare-assets: SHA1 divergente em ${asset.from}: ${sha1} != ${asset.sha1}`)
  }
  mkdirSync(dirname(asset.to), { recursive: true })
  writeFileSync(asset.to, data)
  console.log(`prepare-assets: ${asset.to} (${data.length} bytes, sha1 ok)`)
}
