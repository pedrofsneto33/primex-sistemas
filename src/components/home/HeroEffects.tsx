"use client"

import { EffectComposer, Bloom } from "@react-three/postprocessing"

// Efeito Bloom isolado em chunk próprio: só o desktop baixa e executa.
// No celular esse passo de pós-processamento era o maior custo de GPU do hero.
export default function HeroEffects() {
  return (
    <EffectComposer>
      <Bloom
        intensity={0.8}
        luminanceThreshold={0.2}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
    </EffectComposer>
  )
}
