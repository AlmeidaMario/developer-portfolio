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
