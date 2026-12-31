# Etapa 08 — Vídeos (HyperFrames)

## O que ler primeiro
- `CLAUDE.md` — persona do designer de animação sênior e fluxo de trabalho (FATOS → ROTEIRO → VOZ → ANIMAÇÃO → REVISÃO)

## O que esta etapa cobre
- Pasta de vídeos criada com o sistema Claude Code + HyperFrames
- Quatro arquivos de regras de animação:
  - `regras-do-gancho.md` — gancho de 1 linha, impacto em até 1s, objeto em movimento no primeiro quadro
  - `tempo-da-voz.md` — voz manda no vídeo, cortes de silêncio >0,2s, duração 40–60s
  - `regras-de-sincronia.md` — imagem entra na palavra exata, max 0,05s de diferença
  - `regras-de-animacao.md` — cena nova a cada 1–3s, fundo escuro, legenda não cobre a cena
- `CLAUDE.md` — instruções para o Claude seguir a pasta em todo vídeo
- Vídeo renderizado de teste: `Teste/renders/Teste_2026-12-31_13-16-03_961673e218f6.mp4` (5s, 1080×1920 @30fps)

## Pré-requisitos
- Node.js ≥ 22.19 (instalado: v26.15.1)
- FFmpeg (necessário para renderizar MP4 — instalar manualmente se não estiver disponível)
- Skill HyperFrames instalada via `npx skills add heygen-com/hyperframes`

## Como trabalhar nesta etapa
- Abrir o Claude Code dentro de `08-media/` para carregar as regras
- Pedir: "Faça um vídeo sobre como [TEMA] funciona. No fim, peça pra comentar [PALAVRA]."
- Usar `minha-voz.mp3` (se existir) ou gerar TTS em português com `npx hyperframes tts --lang pt-br`

## Onde fica o resto
- Nenhuma dependência de outras etapas do projeto Stellaro — é uma pasta independente de conteúdo de mídia