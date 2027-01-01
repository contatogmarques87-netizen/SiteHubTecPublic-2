# Requisitos — HubTécnico Condominial

## Objetivo
Landing page institucional e comercial para apresentar a assistência técnica dedicada da HubTécnico Condominial, especializada em manutenção de eletrodomésticos para condomínios residenciais, e facilitar o contato direto.

## Conteúdo obrigatório
- Título: “Assistência Técnica sem pagar por mão de obra”.
- Destaque: “Economia de até 90%”.
- Subtítulo: “Manutenção de eletrodomésticos sem burocracia, com baixo custo e técnicos especializados — direto no seu condomínio.”
- Explicar que o cliente não paga a mão de obra e paga apenas os componentes.
- Benefícios objetivos, em linguagem acessível.
- CTA: “Entre em contato e saiba mais!”.
- Contato: (11) 94283-7525 e www.hubtecnico.com.br/condominial.
- Reservar área adequada no cabeçalho para inserção posterior da logo oficial como arquivo de imagem; não criar uma logo substituta.

## Diretrizes visuais e UX
- Design responsivo para celular, tablet e desktop.
- Aparência moderna, limpa, profissional e acolhedora para público de 30–60 anos.
- Azul como cor principal, turquesa/verde-água como apoio, branco para clareza e acento laranja/amarelo para chamadas de ação.
- Hero com condomínio residencial de múltiplas torres como destaque, trilhas de circuito discretas e imagem de técnico/oficina em recorte circular/orgânico. Texto com contraste alto.
- Navegação por âncoras internas e acessível por teclado.
- Links de contato estáticos: WhatsApp direto e telefone/site exibidos, sem backend.

## Arquitetura e entrega
- Frontend somente; nenhuma API, servidor de aplicação, autenticação, banco de dados ou rota `/api`.
- Vite + React + TypeScript + Tailwind CSS (ou equivalente estático compatível).
- Build em uma pasta única (`dist/`) e arquivo `.nojekyll`.
- Base path configurável por `VITE_BASE_PATH`, com padrão relativo que funcione em domínio próprio e subdiretório GitHub Pages.
- GitHub Actions deve executar build e publicar com `actions/upload-pages-artifact` e `actions/deploy-pages`.
- `README.md` deve explicar `VITE_BASE_PATH` e ativação do GitHub Pages em Settings > Pages > GitHub Actions.
- Sem scripts próprios de telemetria/debug e sem conteúdo de showcase.
