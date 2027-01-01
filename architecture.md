# Arquitetura e direção visual

## Plataforma
Aplicação de página única 100% estática: Vite, React, TypeScript e Tailwind CSS; sem servidor, banco, APIs, autenticação ou persistência. O build produz somente `dist/`, preparado para hospedagem simples em GitHub Pages. Navegação por âncoras na mesma página evita dependência de rewrites. `VITE_BASE_PATH` configura o prefixo dos assets, com `./` como padrão.

O contato ocorre somente por links diretos para `wa.me`, `tel:` e o endereço do site. A página não carrega telemetria própria. Inclui `.nojekyll` e workflow do GitHub Pages.

## Direção visual selecionada: Tecnologia acolhedora
- **Design movement:** editorial digital contemporâneo, combinando fotografia residencial acolhedora com grafismos inspirados em circuitos.
- **Princípios:** confiança sem frieza; economia percebida de imediato; conteúdo direto; hierarquia e contraste fortes.
- **Cores:** azul-marinho para confiança e leitura; turquesa para inovação e sinais de confirmação; branco para clareza; âmbar/laranja reservado aos CTAs.
- **Layout:** hero assimétrico de duas áreas, com copy sobre gradiente escuro à esquerda e condomínio em destaque à direita; recorte orgânico do técnico sobreposto ao cenário; seções de conteúdo com respiro e alternância de fundos claros/azuis.
- **Motivos:** traçados finos de circuito em turquesa; moldura circular parcial para a oficina; pequenos indicadores de economia.
- **Interação:** navegação por âncoras com estados de foco evidentes; WhatsApp abre conversa direta; links de telefone e site utilizam seus esquemas/endereço externos.
- **Animação:** movimentos discretos de entrada e brilho decorativo limitados; respeitar `prefers-reduced-motion`.
- **Tipografia:** sans-serif moderna, títulos robustos e corpo legível. Montserrat para títulos e Inter para interface/corpo, com fallback local; evitar dependência de fontes remotas para o carregamento essencial.
- **Essência:** manutenção especializada no próprio condomínio, sem cobrança de mão de obra — confiável, clara e próxima.
- **Logo:** preservar no cabeçalho um campo visual de proporção ampla para receber o arquivo oficial, sem inventar símbolo ou wordmark. O nome HubTécnico pode aparecer em texto junto do espaço reservado.
- **Cor proprietária:** azul-petróleo `#12314A`, apoiado por turquesa `#27C8B7`.

## Estrutura prevista
- `src/`: interface React e estilos Tailwind.
- `public/images/`: fotografia do condomínio e do laboratório técnico.
- `public/.nojekyll`: evita processamento pelo Jekyll no Pages.
- `.github/workflows/deploy-pages.yml`: build estático e publicação oficial.
- `vite.config.ts`: base configurável via ambiente.
- `dist/`: artefato único de produção.
