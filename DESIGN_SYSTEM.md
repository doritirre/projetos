# Sistema de Design da Associação Maranathá

Documento oficial de interface do portal institucional da Associação Maranathá.
Mantido por Dorimar Cardoso Tirre e baseado nos padrões implementados em `styles.css`,
`index.html`, `parcerias.html`, `data/portal-data.js` e `script.js`.

## 1. Princípios Visuais e Identidade

A interface combina acolhimento humano, credibilidade institucional, clareza informativa
e acessibilidade prática. Azul profundo sustenta títulos e estruturas; verde terapêutico
comunica cuidado e continuidade; superfícies claras reduzem a carga visual e favorecem
documentos, dados e leitura prolongada. Textos devem permanecer diretos, respeitosos e
coerentes com o caráter voluntário e adulto do acolhimento.

### Paleta institucional extraída de `:root`

| Token CSS | Valor | Uso semântico |
| :--- | :--- | :--- |
| `--color-blue` / `--blue` | `#1d4d70` | Azul institucional, links, ações, bordas de interface e superfícies intermediárias. |
| `--color-blue-deep` / `--blue-deep` | `#15344b` | Azul profundo para cabeçalhos, títulos, fundos escuros e identidade institucional. |
| `--color-teal` / `--teal` | `#1f635d` | Verde terapêutico para ênfase, ações principais, ícones e informações de cuidado. |
| `--color-teal-deep` / `--teal-deep` | `#164944` | Verde mais escuro para estados reforçados e textos sobre fundos claros. |
| `--color-paper` / `--paper` | `#f5f8fb` | Fundo suave para seções e áreas de leitura. |
| `--color-white` / `--white` | `#fff` | Fundo neutro, textos sobre superfícies profundas e cartões claros. |
| `--color-ink` / `--ink` | `#192d3b` | Cor principal do texto. |
| `--color-muted` / `--muted` | `#526674` | Texto secundário, metadados e descrições. |
| `--color-line` / `--line` | `#dce4e9` | Divisórias, contornos e limites discretos de componentes. |
| `--blue-light` | `#dcebf4` | Fundo azul claro usado em apoio visual e cartões. |
| `--teal-soft` | `#e3f1ed` | Fundo verde suave para destaques, selos e estados de apoio. |
| `--terracotta` | `#c86d3b` | Destaque secundário, indicação editorial e elementos de atenção. |
| `--terracotta-text` | `#9b4a25` | Texto terracota sobre fundos claros. |
| `--terracotta-soft` | `#f7ebe3` | Fundo suave para alertas e contextos especiais. |
| `--red` | `#b83b3b` | Cor reservada a estados de alerta; não substituir por cor hexadecimal avulsa. |

A camada `--color-*` e os aliases sem prefixo coexistem para preservar a implementação.
Componentes existentes devem reutilizar os aliases já usados por cada contexto.
Novos componentes não podem introduzir cores hexadecimais soltas.

### Paleta editorial do Blog

| Token CSS | Valor | Uso semântico |
| :--- | :--- | :--- |
| `--blog-yellow` | `#fff0b8` | Fundo principal da chamada editorial do Blog. |
| `--blog-mint` | `#e2f4e8` | Fundo verde claro em cartões e notas editoriais. |
| `--blog-lilac` | `#eee8ff` | Fundo lilás para categorias e temas editoriais. |
| `--blog-ink` | `#263d4c` | Texto principal da identidade editorial própria do Blog. |
| `--blog-tangerine` | `#ff8c42` | Destaque laranja em marcas e categorias. |
| `--blog-sky` | `#19a7ce` | Azul-celeste para elementos lúdicos e informativos. |
| `--blog-magenta` | `#f25c84` | Destaque magenta em adesivos e chamadas. |

## 2. Tipografia Fluida e Escala

A família oficial é **Manrope**, carregada com pesos `400`, `500`, `600`, `700` e `800`.
As famílias `--font-body`, `--font-display`, `--sans` e `--display` apontam para Manrope.
O corpo principal usa `--font-size-body`, com `clamp(1rem, 0.25vw + 0.95rem, 1.0625rem)`.
Títulos gerais usam `--font-size-heading`, com
`clamp(1.5625rem, 3vw, 2.125rem)`.

Escalas maiores também usam `clamp()` diretamente nos componentes. Exemplos vigentes:

- Hero da página inicial: `clamp(2.75rem, 6vw, 4.5rem)`.
- Heróis das páginas internas: normalmente `clamp(2.3125rem, 5vw, 3.625rem)`.
- Títulos de seção: entre `clamp(1.5rem, 3vw, 2rem)` e
  `clamp(2.125rem, 3.7vw, 2.75rem)`, conforme a hierarquia.
- Texto compacto: geralmente `0.6875rem` a `0.875rem`.
- Texto corrido: `0.875rem` a `1rem`, com altura de linha entre `1.7` e `1.9`.

Os controles `A-` e `A+` da barra de acessibilidade alteram o tamanho persistido no
`localStorage`. O atributo `aria-label` dos botões deve explicar a ação e o estado não
pode depender apenas da posição do botão ou de uma indicação visual.

## 3. Espaçamento, Grid e Bordas

### Espaçamento

| Token | Intervalo responsivo | Uso |
| :--- | :--- | :--- |
| `--space-xs` | `clamp(0.375rem, 0.5vw, 0.625rem)` | Separações pequenas e grupos compactos. |
| `--space-sm` | `clamp(0.75rem, 1vw, 1rem)` | Espaço interno curto e gaps de componentes. |
| `--space-md` | `clamp(1.25rem, 2vw, 2rem)` | Separação média entre blocos e cartões. |
| `--space-lg` | `clamp(2.5rem, 5vw, 4.75rem)` | Ritmo amplo entre seções e espaços horizontais responsivos. |

O portal usa larguras máximas comuns:

- `70rem` para grades e áreas institucionais principais.
- `86%` da tela ou `7%` de padding horizontal em várias seções.
- `.portal-main` usa `width: min(70rem, 86%)`.
- `.section-pad` usa `7%` nas laterais e `6.25rem` no eixo vertical.

### Raios e sombras

| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--radius-sm` | `0.5rem` | Botões menores e controles compactos. |
| `--radius-md` | `0.75rem` | Cartões, painéis e caixas informativas. |
| `--radius-lg` | `1rem` | Superfícies amplas e heróis internos. |

Sombras são discretas em cartões claros e mais presentes em diálogos e estados flutuantes.
O padrão combina elevação azul suave, por exemplo `rgba(21,52,75,.08)` a
`rgba(21,52,75,.28)`, sem introduzir sombras pretas sem contexto.

## 4. Catálogo de Componentes Reutilizáveis

### Cabeçalho e Topbar

- Estrutura: `.site-header`, `.header-topbar`, `.header-main`, `.header-container`.
- Marca: `.brand`, `.brand-logo-frame`, `.brand-symbol`, `.brand-name`.
- Navegação: `.site-nav`, `.header-actions`, `.btn-header-outline`, `.btn-header-primary`.
- Uso móvel: `.menu-toggle`, com `aria-expanded`, `aria-controls` e `aria-label` atualizados.
- Topbar: `.topbar-info`, `.topbar-tools`, `.topbar-freemind`, `.accessibility-bar`,
  `.topbar-emergency`.
- O cabeçalho possui altura fixa de `7.25rem`, estado compacto em
  `.site-header.is-compact` e sincronização obrigatória entre todas as páginas.

Exemplo real:

```html
<header class="site-header">
  <div class="header-topbar">...</div>
  <div class="header-main">...</div>
</header>
```

### Hero institucional

- Classes principais: `.hero`, `.hero-carousel`, `.hero-slide`, `.hero-overlay`,
  `.hero-content`, `.hero-actions`, `.hero-controls`.
- Inclui subtítulo `.eyebrow`, título `h1`, texto `.hero-copy`, controles de slide e
  indicador `aria-live` da posição.
- O conteúdo usa animação suave; preferências de movimento reduzido devem desativar
  deslocamento e transição.
- Nas páginas internas, substitui-se por classes próprias como `.portal-hero`,
  `.units-hero`, `.indicator-hero` e `.partnership-hero`, todas dentro da mesma escala
  institucional.

Exemplo real:

```html
<section class="hero" id="inicio">
  <div class="hero-content container">...</div>
</section>
```

### Botões

- Botão genérico: `.button`, com altura mínima `3rem`, raio `0.5rem` e foco visível.
- Botão principal verde: `.button-teal` em conjunto com `.btn-primary`.
- Botões azuis institucionais: `.transparency-link`, `.indicators-link`,
  `.unit-modal-contact` e `.nav-cta`, conforme a hierarquia da página.
- Contorno: `.btn-header-outline`, `.underlined-link` e `.portal-return`.
- Ação rápida da página inicial: `.hero-link`, `.quick-access-link`,
  `.partner-invite-link`.
- Estados `hover` mudam fundo, elevação ou posição em até `0.125rem`; não deslocar
  componentes com movimentos maiores sem necessidade.

Exemplo real:

```html
<a class="button button-teal btn btn-primary" href="#contato">
  Converse com a Maranathá <span aria-hidden="true">↗</span>
</a>
```

### Cards

- **Acesso rápido:** `.quick-access-card`, `.quick-access-number`,
  `.quick-access-title`, `.quick-access-description` e `.quick-access-link`.
- **Modalidades:** classes `.partnership-option`, `.partnership-option-featured`,
  `.partnership-option-number` e `.partnership-option-note`.
- **Caminhos e impacto:** `.path-card`, `.path-card-blue`, `.path-card-pale`,
  `.path-card-teal`, `.partner-invite-card`, `.partnership-impact-card`.
- **Unidades:** `.units-overview-card`, `.unit-summary-card` e
  `.unit-summary-metrics`.
- **Indicadores:** `.institutional-indicator-card`, `.indicator-stat-card` e
  `.indicator-chart`.
- **Referências:** `.partner-item`, `.partnership-logo-card` e
  `.partnership-logo-grid`.

Cartões claros devem usar raio `0.75rem` ou `1rem`, borda `--line`, texto `--muted`
e título `--blue-deep`. Elevação pequena é aceitável em `hover`, mas o conteúdo deve
continuar legível sem depender da elevação.

### Avisos e banners institucionais

- `.donor-assurance`, `.units-disclaimer`, `.partnership-network-notice`,
  `.institutional-indicator-method`, `.record-note` e `.section-note` são avisos internos.
- Alertas leves usam borda lateral terracota ou fundo `--terracotta-soft`.
- Avisos de conformidade usam verde suave, texto secundário e hierarquia curta.
- Toda informação crítica deve permanecer disponível em texto; cor e ícone não podem
  ser os únicos canais de compreensão.

### Renderização dinâmica com `<template>`

Listas repetidas devem ser alimentadas por `window.PortalData`, definido em
`data/portal-data.js`, e renderizadas por clones de `<template>` em `script.js`.

Exemplos atuais:

- `#partner-card-template` em `index.html` para parceiros.
- `#units-overview-template` em `unidades.html` para o resumo territorial.
- `#institutional-indicator-template` em `indicadores.html` para indicadores institucionais.
- `#partnership-reference-template` em `parcerias.html` para referências públicas e
  de capacitação.

O JavaScript deve localizar os elementos antes de usar, preencher campos com `textContent`
e atribuir atributos acessíveis com APIs DOM. Textos não confiáveis não devem ser inseridos
por `innerHTML`.

### Rodapé institucional

- Estrutura: `.portal-footer` nas páginas internas e bloco principal de newsletter/rodapé
  nas páginas compartilhadas.
- Classes relevantes: `.footer-newsletter`, `.footer-grid`, `.footer-identity`,
  `.footer-nav-column`, `.footer-contact-info`, `.footer-bottom`.
- Links sociais usam `.footer-social`, `.footer-social-link` e `.footer-social-icon`.
- Mantenha canais oficiais, CNPJ, endereço, horário e créditos sincronizados entre páginas.
- O rodapé deve preservar navegação por teclado e `aria-label` em redes sociais.

## 5. Padrão de Ícones e Mídia

O sistema atual usa principalmente SVG inline em `viewBox="0 0 24 24"` ou tamanhos
funcionais específicos. Não há um sprite centralizado com `<symbol>/<use>` como base geral;
listas repetidas podem criar ícones a partir do sistema JavaScript existente.

Regras:

- Elementos decorativos recebem `aria-hidden="true"` e `focusable="false"`.
- Ícones associados a uma ação devem ter texto visível ou `aria-label` no controle.
- Logos informativos devem receber `alt` com o nome da organização.
- Logos decorativos repetidos ao lado de texto devem usar `alt=""`.
- Imagens de conteúdo recebem `alt` objetivo, descrição do cenário e não apenas do arquivo.
- Imagens importantes podem usar `fetchpriority="high"`; imagens posteriores podem usar
  `loading="lazy"`.
- SVG decorativo pode acompanhar uma forma de ilustração, mas não pode substituir texto.
- Não criar helper paralelo sem necessidade: reutilize o padrão inline ou a renderização
  existente em `script.js` e `data/portal-data.js`.

## 6. Responsividade e Acessibilidade

### Breakpoints ativos

Os principais breakpoints encontrados em `styles.css` são:

- `75rem`: ajuste amplo de conteúdo em larguras intermediárias.
- `64rem`: reorganização da navegação e grades internas.
- `56.25rem`: adaptação geral de layouts em tablets.
- `42.5rem`: empilhamento de cartões e heróis em telas menores.
- `37.5rem`: ajustes finos de componentes internos.
- `26rem`: simplificação para celulares estreitos.

O cabeçalho usa também o limite calculado de `64rem` no JavaScript para recolher o menu
ao atingir o tamanho desktop. O menu móvel deve permanecer fechado ao redimensionar.

### Contraste e foco

- `:focus-visible` usa contorno verde ou ciano conforme o contexto, com
  `outline-offset` explícito.
- Controles do cabeçalho preservam alvo mínimo de `2.75rem`.
- Skip link: `.skip-link` permite acesso direto ao conteúdo principal.
- Alto contraste usa `.high-contrast` no elemento `html`, fundo preto, texto branco e
  foco ciano.
- Estados ativos devem ser distinguíveis por forma, preenchimento ou posição além da cor.
- Links devem manter foco e estados `hover` coerentes com os controles adjacentes.

### Navegação por teclado

- Navegação principal usa elementos de link reais e botões com tipos explícitos.
- Menus móveis atualizam `aria-expanded`, `aria-controls` e devolvem foco quando fecham
  com `Escape`.
- Diálogos usam a API nativa `<dialog>`, restauram o foco e bloqueiam a rolagem enquanto
  estão abertos.
- Carrosséis usam controles identificáveis e não dependem apenas de gestos.

### Movimento reduzido

A regra `@media (prefers-reduced-motion: reduce)` e a classe `html.reduced-motion`
desativam animações, transições e rolagem suave, além de manter visíveis os conteúdos
que dependem de revelação. Os controles `[data-reduced-motion]` do cabeçalho sincronizam
o estado acessível e persistem a escolha em `@maranatha:reducedMotion`, que prevalece
sobre a preferência do sistema. Sem preferência salva, o estado inicial acompanha
`matchMedia('(prefers-reduced-motion: reduce)')`. O carrossel pausa a reprodução
automática enquanto a redução está ativa.

## Dados institucionais oficiais consolidados

- Associação Maranathá.
- CNPJ: `05.284.121/0001-26`.
- E-mail: `contato@maranatha.com`.
- Telefone: `(21) 3439-0385`.
- WhatsApp: `+55 (21) 98458-9108`.
- Atendimento: segunda a sexta, das 8h às 17h.
- Endereço: Rua Adolfo Bergamini, 199 – Engenho de Dentro,
  Rio de Janeiro – RJ, CEP `20730-000`.
- A rede conta com unidades no Rio de Janeiro, Minas Gerais e Maranhão.

O acolhimento terapêutico é **voluntário e exclusivo para adultos** que enfrentam
problemas relacionados à dependência de álcool e outras drogas. Familiares e pessoas
próximas recebem orientação, escuta e informação; o acolhimento comunitário não se
destina a familiares.
