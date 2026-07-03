# Menezes Studio

Site institucional da Menezes Studio — Next.js 15, React, TypeScript, Tailwind CSS, Framer Motion e Lucide Icons.

Design premium, minimalista e responsivo (desktop, tablet e mobile), com SEO, Open Graph, Schema.org, sitemap e robots configurados.

## Rodar localmente

Requisitos: Node.js 18.18+ (recomendado 20+).

```bash
npm install
npm run dev
```

Abra http://localhost:3000

Build de produção:

```bash
npm run build
npm start
```

## Identidade visual

O logotipo (mark "M" + wordmark) está reconstruído em SVG no componente `components/Logo.tsx`, então fica nítido em qualquer tela e é usado no navbar e no footer. O favicon (`app/icon.svg`) e a imagem de compartilhamento (`public/og-image.png`) também seguem a identidade — preto `#0A0A0A`, verde `#166534`/`#22C55E`, Space Grotesk e Inter. O slogan oficial "Você foca no seu negócio. Nós cuidamos da tecnologia." aparece no hero e no footer.

## Personalizar antes de publicar

Troque os valores abaixo pelos seus dados reais:

1. **WhatsApp** — procure por `wa.me/5548999999999` nos arquivos e substitua pelo seu número (formato: 55 + DDD + número).
   - `components/Navbar.tsx`
   - `components/Hero.tsx`
   - `components/CTA.tsx`
   - `components/Footer.tsx`

2. **E-mail** — `contato@menezesstudio.com.br` em `components/Footer.tsx` e `app/layout.tsx`.

3. **Instagram** — `instagram.com/menezesstudio` em `components/Navbar.tsx`, `components/Footer.tsx` e `app/layout.tsx`.

4. **Domínio** — a variável `siteUrl` em `app/layout.tsx`, `app/sitemap.ts` e `app/robots.ts`. Troque `https://menezesstudio.com.br` pelo seu domínio final.

5. **Projetos** — edite o array `projects` em `components/Portfolio.tsx` para adicionar seus cases reais.

## Publicar no GitHub

```bash
git init
git add .
git commit -m "Menezes Studio site"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/menezes-studio.git
git push -u origin main
```

## Publicar no Vercel

1. Acesse https://vercel.com e clique em **Add New → Project**.
2. Importe o repositório `menezes-studio` do GitHub.
3. O Vercel detecta Next.js automaticamente. Não precisa configurar nada.
4. Clique em **Deploy**.

Depois de publicar, adicione seu domínio em **Settings → Domains** e atualize o `siteUrl` nos arquivos citados acima.

## Estrutura

```
app/
  layout.tsx        Metadados, SEO, fontes, schema
  page.tsx          Montagem das seções
  globals.css       Estilos base e utilitários
  sitemap.ts        Sitemap dinâmico
  robots.ts         Robots
  icon.svg          Favicon
components/          Navbar, Hero, About, Services, Process,
                    Portfolio, Differentiators, FAQ, CTA, Footer
public/
  og-image.png      Imagem de compartilhamento (Open Graph)
```
