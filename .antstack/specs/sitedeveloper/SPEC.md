# PRD — Portfólio de Desenvolvedor

## 1. Visão geral
Página estática pessoal para apresentar projetos de desenvolvimento de software, trajetória profissional, skills técnicas e formas de contato. Público misto: recrutadores/RH, clientes freelancer e comunidade técnica. Conteúdo mantido via Markdown/MDX versionado no repositório, sem backend próprio.

## 2. Objetivos
- Centralizar em um único lugar o que hoje está espalhado (GitHub, LinkedIn, currículo).
- Permitir avaliação rápida do trabalho do usuário por recrutadores e clientes.
- Facilitar manutenção do conteúdo (adicionar/editar projeto = editar um arquivo Markdown).
- Suportar dois idiomas (PT/EN) para alcançar público local e internacional.

## 3. Fora de escopo (nesta versão)
- Formulário de contato funcional (envio de e-mail) — apenas links diretos.
- Blog ou artigos técnicos.
- CMS externo ou painel administrativo.
- Analytics/telemetria de visitantes.
- Autenticação ou área restrita.
- Busca/filtragem avançada de projetos (paginação, tags dinâmicas) além de uma listagem simples.

## 4. Público-alvo e casos de uso
| Persona | Necessidade | Onde a página atende |
|---|---|---|
| Recrutador/RH | Avaliar trajetória e fit rápido | Seção "Sobre mim" + Skills |
| Cliente freelancer | Entender se o dev resolve o problema dele | Seção "Projetos" + Contato |
| Comunidade técnica | Ver stack, código, projetos reais | Seção "Projetos" com links para repositórios + Skills |

## 5. Requisitos funcionais

**FR-1 — Página inicial (Home)**
Deve apresentar um resumo do usuário (nome, título/headline, foto opcional) e navegação para as demais seções, funcionando como ponto de entrada único.

**FR-2 — Seção "Sobre mim"**
Deve exibir bio, trajetória profissional (histórico resumido) e, opcionalmente, foto. Conteúdo deve existir em PT e EN.

**FR-3 — Seção "Projetos/Portfólio"**
Deve listar os projetos do usuário como cards/itens, cada um exibindo: título, descrição curta, stack técnica usada, link(s) (repositório, demo ao vivo) e imagem/thumbnail opcional.
Cada projeto é definido em um arquivo Markdown/MDX próprio, com frontmatter contendo pelo menos: `title`, `description`, `stack` (lista), `links` (repo/demo), `image` (opcional), `date` ou `order` (para ordenação), `lang` (ou arquivo espelho por idioma).

**FR-4 — Seção "Skills/Stack técnica"**
Deve listar tecnologias/linguagens/ferramentas que o usuário domina, permitindo agrupamento por categoria (ex: linguagens, frameworks, infra) sem exigir nível de proficiência obrigatório.

**FR-5 — Seção "Contato"**
Deve exibir links diretos para: e-mail (mailto), LinkedIn, GitHub, e outros canais que o usuário definir (ex: WhatsApp). Não deve haver formulário com envio de dados.

**FR-6 — Alternância de idioma (PT/EN)**
Deve existir um controle visível (ex: seletor no header) que alterne todo o conteúdo textual da página entre português e inglês, preservando a seção em que o usuário estava.

**FR-7 — Navegação**
Deve existir navegação (header/menu) permitindo acesso direto a cada seção a partir de qualquer ponto da página.

**FR-8 — Conteúdo versionado como Markdown/MDX**
Adicionar ou editar um projeto, entrada de "sobre mim" ou skill deve ser possível apenas criando/editando um arquivo de conteúdo (Markdown/MDX/frontmatter), sem exigir alteração de código de componentes para o caso comum.

## 6. Requisitos não funcionais

**NFR-1 — Desempenho**
Página deve carregar rápido em conexões móveis médias — mínimo de JavaScript no cliente (abordagem "ilhas de interatividade" apenas onde necessário, ex: toggle de idioma/tema).

**NFR-2 — Responsividade**
Layout deve funcionar corretamente em mobile, tablet e desktop.

**NFR-3 — SEO básico**
Deve ter meta tags (title, description, Open Graph) por página/seção relevante, para melhorar indexação e preview ao compartilhar o link (ex: LinkedIn).

**NFR-4 — Acessibilidade básica**
Contraste de cores adequado, navegação por teclado funcional, textos alternativos em imagens de projetos.

**NFR-5 — Manutenibilidade**
Estrutura de conteúdo (Markdown/MDX) deve ser simples o suficiente para ser editada sem conhecimento profundo do framework.

**NFR-6 — Sem dependência de backend/serviços pagos**
Toda a solução deve funcionar como site 100% estático, sem exigir servidor próprio ou assinatura de serviço de terceiros para funcionar (hospedagem gratuita).

**NFR-7 — Compatibilidade de navegadores**
Deve funcionar nas versões atuais de Chrome, Firefox, Safari e Edge.

## 7. Critérios de aceitação
- [ ] Um visitante consegue, a partir da Home, navegar para Sobre mim, Projetos, Skills e Contato sem recarregar a navegação do zero.
- [ ] Cada projeto listado exibe título, descrição, stack e ao menos um link funcional.
- [ ] Alternar o idioma (PT↔EN) troca todo o texto visível da seção atual sem quebrar o layout.
- [ ] Adicionar um novo projeto é possível criando um novo arquivo de conteúdo, sem editar componentes, e ele aparece automaticamente na listagem.
- [ ] A seção de contato não contém nenhum formulário que envie dados — apenas links diretos.
- [ ] A página é utilizável (leitura e navegação) em uma tela de smartphone (largura ~375px) e em desktop.
- [ ] Compartilhar o link da página em uma rede social exibe título/descrição/imagem de preview corretos (Open Graph).
- [ ] Nenhuma chamada de rede para backend próprio é necessária para a página funcionar (validável inspecionando requests em produção).

## 8. Questões em aberto
- Analytics de visitantes: incluir ou não (ex: Plausible/Umami) — não bloqueante para o MVP, decidir na arquitetura ou pós-lançamento.
- Definição final de paleta/tipografia — proposta inicial simples/moderna, sujeita a validação visual com o usuário durante implementação.
- Domínio próprio (custom domain) vs. subdomínio gratuito da hospedagem — depende da decisão de hospedagem na Arquitetura.


# Arquitetura — Portfólio de Desenvolvedor

## Componentes
- Site Estático de Portfólio

## Decisões de Arquitetura

### AD-1 — Framework: Astro
**Decisão:** Usar Astro como gerador de site estático, com Content Collections para gerenciar Projetos, Skills e conteúdo de "Sobre mim" via Markdown/MDX com frontmatter validado por schema (Zod, nativo do Astro).
**Motivo:** Usuário pediu explicitamente um framework moderno; Astro renderiza como HTML estático por padrão (zero JS no cliente, exceto onde marcado), tem suporte nativo a Content Collections para o modelo de conteúdo definido no PRD (FR-3, FR-8), e é o mais indicado para sites majoritariamente de conteúdo.
**Trade-off:** Ecossistema de componentes interativos (ilhas) é mais restrito que um app 100% React/Next; funcionalidades altamente dinâmicas no futuro exigiriam mais esforço de integração.
**Impacto:** Estrutura do repo segue convenção Astro (`src/content/`, `src/pages/`, `src/components/`); qualquer interatividade (toggle de idioma, toggle de tema) é implementada como ilha isolada, não como app cliente completo.

### AD-2 — Modelo de conteúdo: Content Collections em Markdown/MDX, com espelhamento PT/EN por sufixo de arquivo
**Decisão:** Cada projeto, entrada de skills e a bio de "Sobre mim" é um arquivo `.md`/`.mdx` dentro de `src/content/<collection>/`, com frontmatter tipado (schema Zod). Para suportar dois idiomas (FR-6), cada arquivo de conteúdo terá uma versão espelhada por idioma usando sufixo no nome do arquivo (ex: `meu-projeto.pt.md` e `meu-projeto.en.md`), agrupadas por um campo comum (`slug` ou `id`) para parear as duas versões.
**Motivo:** Atende FR-3/FR-8 (adicionar projeto = criar arquivo, sem editar componente) e FR-6 (PT/EN) sem exigir CMS externo, conforme decidido no Brainstorm.
**Trade-off:** Duplicação de arquivos por idioma exige disciplina para manter os dois sempre sincronizados; um projeto sem tradução completa pode gerar inconsistência se não houver fallback definido.
**Impacto:** Schema de collection deve incluir campo de idioma e id de agrupamento; página deve ter lógica de fallback (ex: se `en` não existir, mostrar `pt`) para não quebrar a navegação.

### AD-3 — Alternância de idioma via roteamento estático (não runtime i18n framework pesado)
**Decisão:** Implementar PT/EN usando o suporte de i18n nativo do Astro (rotas prefixadas, ex: `/en/projetos`, `/projetos` para PT como padrão), gerando páginas estáticas para cada idioma em build time, com um seletor de idioma simples no header que troca de rota mantendo a seção atual.
**Motivo:** Mantém a página 100% estática (NFR-6) e com desempenho alto (NFR-1) — evita carregar biblioteca de i18n client-side pesada; Astro já resolve isso nativamente.
**Trade-off:** Toda página existe fisicamente duplicada em build (uma por idioma), aumentando levemente o número de arquivos gerados — irrelevante para um portfólio pessoal em escala.
**Impacto:** Estrutura de rotas em `src/pages/` segue convenção de i18n do Astro; conteúdo de UI (labels de menu, botões) precisa de um dicionário de strings por idioma além dos arquivos de conteúdo.

### AD-4 — Hospedagem: Vercel
**Decisão:** Publicar via Vercel, com deploy automático a partir do repositório GitHub (build on push).
**Motivo:** Usuário pediu para decidir; Vercel oferece plano gratuito adequado para site pessoal, integração de primeira classe com Astro, preview deployments por PR e configuração simples de domínio customizado — o usuário já possui um domínio próprio para apontar.
**Trade-off:** Cria dependência de uma plataforma específica (menos portável que um `dist/` genérico), embora a migração para outro host estático seja simples caso necessário no futuro.
**Impacto:** Repositório precisa de `vercel.json` (se necessário) e o domínio próprio do usuário será configurado via DNS (registro CNAME/A) apontando para a Vercel durante a fase de implementação/deploy.

### AD-5 — Domínio customizado
**Decisão:** Usar o domínio próprio do usuário (a definir qual, na implementação) como domínio principal do site, configurado na Vercel.
**Motivo:** Usuário já possui domínio próprio — melhora percepção profissional frente a recrutadores e clientes freelancer frente a um subdomínio genérico.
**Trade-off:** Requer configuração de DNS fora do controle direto do repositório (a cargo do usuário no provedor de domínio) e emissão de certificado SSL (automática via Vercel).
**Impacto:** Etapa de implementação deve incluir passo explícito de configuração de DNS pelo usuário antes do domínio funcionar publicamente.

### AD-6 — Analytics: Plausible (ou Umami) via script leve, sem cookies
**Decisão:** Incluir um script de analytics simples e respeitoso de privacidade (Plausible ou Umami), carregado de forma assíncrona, sem uso de cookies e sem coletar dados pessoais identificáveis.
**Motivo:** Usuário quer visibilidade básica de visitas/origem sem comprometer performance (NFR-1) nem exigir banner de consentimento de cookies (evita complexidade de compliance de um cookie banner).
**Trade-off:** Depende de um serviço de terceiros (mesmo que leve); Plausible tem custo pago acima de um limite gratuito de pageviews (Umami tem opção self-hosted gratuita, mas exige infra própria — a decidir qual dos dois na implementação, com Plausible/serviço gerenciado gratuito por padrão inicialmente, e Umami self-hosted como alternativa se o usuário preferir zero custo).
**Impacto:** Um único `<script>` assíncrono adicionado ao layout base; nenhuma alteração estrutural nas páginas.

### AD-7 — Novo repositório dedicado
**Decisão:** Criar um repositório novo e dedicado a este site (não reaproveitar um projeto/pasta existente).
**Motivo:** Usuário confirmou que não há projeto/base existente para esse propósito; um repositório dedicado simplifica o pipeline de deploy (build root único) e a separação de responsabilidades.
**Trade-off:** Nenhum custo relevante — é a abordagem mais simples e a solicitada.
**Impacto:** Estrutura de projeto Astro será criada do zero na fase de implementação, incluindo configuração de deploy Vercel a partir do novo repositório GitHub.