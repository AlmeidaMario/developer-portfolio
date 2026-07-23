# Brainstorm — Portfólio de Desenvolvedor

## Alternativas consideradas

### Conteúdo dos projetos
- **Hardcoded no código** — descartado: qualquer atualização exige mexer em componentes/JS, mais fricção para quem só quer adicionar um projeto novo.
- **Puxar do GitHub via API em build time** — descartado como abordagem única: depende de repos estarem bem descritos/README caprichados, dá menos controle sobre curadoria (nem todo repo público é "showcase"), e falha silenciosamente se a API mudar/tiver rate limit. Pode ser revisitado depois como enriquecimento (ex: puxar stars/last commit), mas não como fonte de verdade.
- **CMS externo (Contentful/Sanity)** — descartado: exige conta terceirizada, custo/complexidade de integração desproporcional para um portfólio pessoal simples.
- **Escolhido: Markdown/MDX no repositório** (content collections do Astro) — cada projeto é um arquivo `.md`/`.mdx` com frontmatter (título, descrição, stack, links, imagem). Simples de editar, versionado, sem dependência externa, e o Astro já tem suporte nativo (Content Collections) com validação de schema.

### Contato
- **Formulário funcional (Formspree/EmailJS)** — descartado por ora: adiciona dependência de serviço externo e complexidade de configuração (API keys, limites de plano gratuito) para o que pode ser resolvido com links diretos.
- **Escolhido: links diretos** (mailto, LinkedIn, GitHub, WhatsApp se aplicável) — zero manutenção, zero dependência externa, atende tanto recrutador quanto cliente freelancer.

### Framework
- **HTML/CSS/JS puro** — descartado: usuário pediu explicitamente um framework moderno para facilitar evolução futura (novas seções, i18n, componentização).
- **Next.js (static export)** — viável, mas mais pesado/genérico que o necessário; ecossistema React traz complexidade (hydration, bundle) desnecessária para um site majoritariamente de conteúdo estático.
- **Escolhido: Astro** — ideal para sites orientados a conteúdo: zero-JS por padrão (ilhas de interatividade só onde necessário, ex: toggle de tema/idioma), Content Collections nativas para Markdown/MDX, ótimo desempenho e SEO.

### Idioma
- **Apenas PT ou apenas EN** — descartado: usuário quer alcançar público misto (recrutadores locais + comunidade técnica internacional), então precisa de ambos.
- **Escolhido: PT/EN com toggle** — implica manter conteúdo duplicado (frontmatter/arquivos por idioma) e um seletor de idioma na UI.

## Riscos identificados
- Manter conteúdo em dois idiomas duplica o esforço de atualização — mitigar com estrutura de content collections que deixe claro o que falta traduzir.
- "Design simples e moderno" é subjetivo — a fase de Arquitetura/implementação deve validar com o usuário antes de finalizar paleta/tipografia, ou tratar como iteração pós-MVP.
- Sem analytics definido ainda — pode ser relevante para avaliar quem visita (recrutador vs. cliente), mas não é bloqueante para o MVP.

## Escopo: solução única
Este é um único produto (site de portfólio estático), não múltiplas soluções independentes — não se aplica split em `SOLUTIONS.md`.
