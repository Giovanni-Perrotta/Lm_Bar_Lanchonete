# LM Bar Lanchonete — Cardápio Digital

Cardápio digital para consulta via QR Code nas mesas do restaurante. Projeto estático, sem backend, banco de dados ou serviços pagos.

## Tecnologias

- React + TypeScript
- Vite
- Tailwind CSS
- Lucide React (ícones)

## Desenvolvimento local

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

## Publicação no GitHub Pages

O deploy é automático: ao enviar alterações para a branch `main`, o workflow em `.github/workflows/deploy.yml` compila o projeto e publica a pasta `dist` no GitHub Pages.

Configuração necessária no GitHub (uma vez apenas): em **Settings → Pages**, selecione **Source: GitHub Actions**.

O caminho base já está configurado em `vite.config.ts` (`/Lm_Bar_Lanchonete/`), compatível com o endereço do site publicado.

## Como atualizar pratos, preços e imagens

Todo o conteúdo do cardápio está centralizado em **`src/data/menu.ts`**:

- **Pratos tradicionais**: lista `pratosTradicionais`.
- **Especial da casa**: lista `especialDaCasa`.
- **Especiais da semana**: lista `especiaisDaSemana` (campos `badge` e `days` controlam o dia de disponibilidade exibido).
- **Bebidas**: listas `cervejas`, `refrigerantes` e `aguasSucos` (campo `detail` mostra volume/embalagem).
- **Imagens**: campo `image` de cada item. Ao trocar por fotos reais do restaurante, salve os arquivos em `public/images/` e use o caminho relativo, por exemplo `/images/costela.webp` (formato WebP recomendado, ~1200px de largura).
- **Nome, slogan e mensagens**: objeto `restaurant` no mesmo arquivo.

Para trocar a foto de um prato, basta substituir a URL no campo `image` — o restante do layout permanece igual. Enquanto a foto real não existir, uma imagem ilustrativa é exibida (com fallback automático caso não carregue).

## Observações

- As fotografias atuais são ilustrativas (licenciadas via Pexels).
- Não inventar endereço, telefone, horário de funcionamento ou redes sociais.
- O site não possui carrinho, pedidos, pagamentos, login ou painel administrativo.
