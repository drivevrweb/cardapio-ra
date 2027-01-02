# Pedido de mídia do Heba — pronto para enfileirar no Gemini

Estado: aguardando só o login único do Victor em
`Desktop\vrw-gemini-ponte\login-gemini.bat` (perfil dedicado, executor
headless escondido). Sem agy, sem API paga, sem janela na frente dele.
Assim que o painel anunciar `pronto`, enfileirar via `POST gemini/tarefas`
um pedido por vez, nesta ordem. Nenhum gasto, nenhum cliente/preço inventado.

## 1. OG do VR Beauty (substituir o SVG por foto)
- tipo: imagem · formato: PNG · proporção: 1200x630 (paisagem)
- destino: `heba-midia/vr-beauty-og/` · arquivo novo e único, nunca sobrescrever
- prompt: "Fotografia publicitária premium de um salão de beleza brasileiro
  moderno ao entardecer, tons rosa profundo e dourado, uma cliente sorrindo
  agendando pelo celular na recepção, cadeiras de salão desfocadas ao fundo,
  luz quente, composição com espaço livre à esquerda para texto, sem texto,
  sem logotipo, fotorrealista"
- uso: trocar `og:image`/`twitter:image` de `beauty.html` (hoje `og-beauty.svg`,
  que o WhatsApp pode não renderizar) pelo PNG publicado.

## 2. OG do VR Cardápio (substituir o SVG por foto)
- tipo: imagem · formato: PNG · proporção: 1200x630 (paisagem)
- destino: `heba-midia/vr-cardapio-og/` · arquivo novo e único
- prompt: "Fotografia publicitária de restaurante brasileiro à noite, tons
  laranja e âmbar sobre fundo escuro, um prato gourmet sobre a mesa visto
  através da tela de um celular em realidade aumentada, QR Code discreto na
  mesa, composição com espaço livre à esquerda para texto, sem texto, sem
  logotipo, fotorrealista"
- uso: trocar `og:image`/`twitter:image` de `captura.html` (hoje
  `og-cardapio.svg`) pelo PNG publicado.

## 3. Criativo de anúncio do VR Beauty (salões da fila do Buda)
- tipo: imagem · formato: PNG · proporção: 4:5 (retrato, feed)
- destino: `heba-midia/vr-beauty-anuncio/` · arquivo novo e único
- prompt: "Anúncio vertical para salão de beleza, fundo rosa profundo e
  dourado, celular mostrando agenda de horários livre, manicure trabalhando
  desfocada ao fundo, clima premium e acolhedor, espaço livre no topo para
  chamada, sem texto, sem logotipo, fotorrealista"
- uso: criativo para Victor aprovar antes de qualquer anúncio (gasto só com
  o sim dele). Chamada sugerida para montar por cima depois: "Sua cliente
  agenda sozinha, mesmo com o salão fechado."
