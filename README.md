# HubTécnico Condominial

Landing page institucional estática em React, TypeScript, Vite e Tailwind CSS. Não usa backend, banco de dados nem API própria. O build gera `dist/` e a navegação funciona por âncoras, sem rewrites de servidor.

## Rodar e compilar

Requer Node.js 20 ou superior e npm. Instale as dependências com `npm ci`; use `npm run dev` para desenvolvimento e `npm run build` para gerar o site em `dist/`.

## GitHub Pages

O workflow `.github/workflows/deploy-pages.yml` compila e publica automaticamente a branch `main` (ou pode ser iniciado em Actions). No repositório, habilite **Settings > Pages > Build and deployment > Source: GitHub Actions**.

O Vite usa `VITE_BASE_PATH=./` por padrão, adequado a domínio próprio e repositório em subdiretório. Para definir outro caminho, configure uma variável de repositório chamada `VITE_BASE_PATH`, por exemplo `/<nome-do-repositorio>/` para um prefixo explícito. O workflow passa esse valor ao build.

## Inserir a logo oficial

A área tracejada “Logo oficial” no cabeçalho é intencionalmente um espaço reservado, não uma logo substituta. Quando o arquivo oficial estiver disponível, adicione-o em `public/images/` e troque o bloco `.logo-slot` em `src/App.tsx` por uma imagem, por exemplo `<img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="HubTécnico Condominial" />`.
