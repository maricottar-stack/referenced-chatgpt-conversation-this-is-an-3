# Acolher para Integrar

Web app responsivo do HUBRASIL. Ele abre por um link em navegadores de iOS e Android e também pode ser adicionado à tela inicial como um PWA, sem publicação na App Store ou Google Play.

## Estrutura de telas

Cada tela possui seu próprio arquivo em `src/pages`:

- `Home.tsx`
- `PrimeiroAcesso.tsx`
- `Beneficios.tsx`
- `Capacitacoes.tsx`
- `Plataformas.tsx`
- `PontoJornada.tsx`
- `Avaliacao.tsx`

As rotas ficam declaradas explicitamente em `src/App.tsx`. O visual e o comportamento repetidos das telas internas ficam em `src/components/PageContent.tsx`; assim, cada página pode evoluir com conteúdo exclusivo sem repetir a estrutura de cabeçalho, retorno e cartões.

Os dados de navegação, textos resumidos e links externos ficam centralizados em `src/data/navigation.ts`. Componentes compartilhados ficam em `src/components`, e os estilos responsivos em `src/styles/global.css`.

## Rodar localmente

No PowerShell, dentro desta pasta:

```powershell
npm.cmd install
npm.cmd run dev
```

Para validar a versão de publicação:

```powershell
npm.cmd run build
npm.cmd run preview
```

## Publicar e compartilhar por link

1. Execute `npm.cmd run build`.
2. Publique o conteúdo de `dist` em uma hospedagem estática com HTTPS, como Vercel, Netlify, Cloudflare Pages ou a hospedagem institucional.
3. Garanta que o servidor devolva `index.html` quando uma rota interna, como `/beneficios`, for aberta diretamente.

HTTPS é obrigatório para instalação e cache offline do PWA. No Android, o navegador oferece a opção de instalar/adicionar à tela inicial. No iPhone, a pessoa abre o link no Safari e escolhe **Compartilhar → Adicionar à Tela de Início**.
