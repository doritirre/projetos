# Diretrizes permanentes do projeto

Estas diretrizes se aplicam a todas as tarefas neste workspace. Antes de alterar o portal, consulte os arquivos e padrões existentes, preserve o comportamento atual e faça mudanças completas e focadas no escopo solicitado.

## 1. Identidade e escopo do projeto

- **Projeto:** Portal Institucional da Associação Maranathá, comunidade terapêutica com 16 unidades distribuídas entre Rio de Janeiro, Minas Gerais e Maranhão.
- **Tecnologias:** HTML5 semântico, CSS3 moderno — incluindo variáveis CSS, Grid, Flexbox e Glassmorphism — e JavaScript Vanilla (ES6+). Não introduza frameworks externos pesados.
- **Pilares de conteúdo:** acolhimento terapêutico 100% voluntário e exclusivo para adultos que enfrentam problemas relacionados à dependência de álcool e outras drogas; orientação, escuta e informação para familiares; conformidade com a RDC ANVISA nº 29/2011, a Lei nº 11.343/2006, a Resolução CONAD nº 01/2015, o MROSC e a LGPD; transparência em licitações e convênios; captação de parcerias; e autoridade institucional, incluindo a participação no Congresso Freemind 2026.
- **Dados e evidências:** conteúdos epidemiológicos devem se apoiar em fontes científicas e públicas pertinentes, como IBGE/PNS, LENAD III/UNIFESP, UNODC e IPP/Rio. Identifique fontes, períodos e notas metodológicas; não invente dados nem apresente estimativas como fatos.

## 2. Padrões absolutos de autoria e comentários

- Use indentação de exatamente dois espaços em todos os arquivos HTML, CSS e JavaScript.
- Todo código, comentário e documentação criado ou alterado deve manter o estilo autoral de quem desenvolve e mantém o projeto, Dorimar Cardoso Tirre: português natural, direto e técnico.
- Escreva comentários como anotações objetivas do autor sobre o motivo de uma regra, uma limitação de navegador, um ajuste de layout ou uma regra de negócio. Não use explicações genéricas de tutorial nem comentários óbvios, como “inicia função”, “seleciona elemento” ou “fim da seção”. Comentários estruturais curtos são adequados para separar grandes blocos em `styles.css` ou regras de negócio em `script.js`, quando necessários.
- **Obrigatório, sem exceções:** nenhum bloco, seção, contexto, função, módulo lógico ou grupo de regras de estilo criado, alterado ou revisado pode ficar sem comentário autoral de abertura. Ao criar ou introduzir um contexto novo, escreva seu comentário junto com o código. Ao revisar um contexto existente sem comentário, inclua o comentário antes de concluir a revisão.
- **Sincronização entre código e comentários:** sempre que um bloco, seção, regra de negócio ou contexto existente for alterado, refatorado ou expandido, revise e atualize o comentário correspondente no mesmo ato para que descreva fielmente o comportamento e a finalidade atuais do código. Não deixe comentários desatualizados, incompletos ou em desacordo com a implementação. Mantenha a escrita autoral, objetiva e em português natural.
- O comentário deve registrar contexto, finalidade ou regra aplicada em português objetivo, sem apenas repetir a linha seguinte. Não use comentários de fechamento (“fim de...”), comentários em inglês, tom artificial de assistente ou qualquer menção ou assinatura de inteligência artificial.
- Em arquivos HTML, CSS e JavaScript, cada bloco ou contexto lógico deve começar com comentário que explique seu propósito funcional, regra de negócio ou decisão de layout. Use os modelos abaixo, sem comentários de fechamento:
  - HTML: `<!-- Bloco: [Nome/Contexto da seção e objetivo prático] -->`
  - CSS:
    ```css
    /* --------------------------------------------------------------------------
       [Nome do bloco / contexto] - [objetivo prático da estilização]
       -------------------------------------------------------------------------- */
    ```
  - JavaScript: `// [Módulo / contexto]: [regra de negócio ou comportamento controlado]`
- Agrupe declarações repetitivas que pertencem ao mesmo contexto sob um único comentário de abertura claro; não crie comentários individuais redundantes para cada linha ou elemento do mesmo grupo.
- Não escreva comentários em inglês, frases artificiais em tom de assistente nem marcas ou menções à participação de inteligência artificial em código, comentários, textos ou documentação.
- Novos documentos técnicos, guias e documentações devem seguir o mesmo estilo autoral, claro e objetivo.
- Em toda revisão futura, confira os blocos tocados e os contextos introduzidos para garantir que cada um tenha seu comentário de abertura no padrão correspondente.
- Não deixe placeholders, textos provisórios ou notas de instrução no HTML final. Se uma informação oficial ainda não estiver disponível, não a substitua por conteúdo presumido.
- Preserve a autoria técnica **Dorimar Cardoso Tirre** nos metadados HTML, nos cabeçalhos de `styles.css` e `script.js`, em `humans.txt` e em `README.md`.

## 3. Design system e consistência visual

- Respeite as variáveis de `:root` em `styles.css`, incluindo o azul institucional `#15344b` / `#1d4d70`, o verde terapêutico `#1f635d` e os fundos suaves. A exceção é `blog.html`, que possui identidade editorial própria voltada à educação e à juventude.
- Ao alterar o cabeçalho Two-Tier Glass Header ou o rodapé, mantenha sua estrutura sincronizada entre `index.html`, `unidades.html`, `transparencia.html`, `indicadores.html`, `parcerias.html` e `blog.html`. Ajuste somente os caminhos relativos necessários e o estado ativo do link, usando `aria-current="page"`.
- Antes de criar classes CSS em `styles.css`, procure classes reutilizáveis existentes. Evite duplicação, regras mortas e estilos que contrariem o sistema visual compartilhado.

## 4. Acessibilidade e segurança no DOM

- Preserve atributos ARIA, landmarks semânticos (`<header>`, `<main>`, `<nav>`, `<section>` e `<footer>`), navegação por teclado, estados de foco e controles de acessibilidade de fonte A- / A+.
- Mantenha a persistência do tamanho da fonte em `localStorage` e preserve o comportamento existente ao ajustar os controles.
- Em `script.js`, verifique se cada elemento existe no DOM (`if (elemento)`) antes de registrar event listeners, para que páginas internas sem determinado componente não produzam erros no console.
- Atualize conteúdo do DOM de forma segura: prefira APIs de texto e não insira dados não confiáveis em `innerHTML`.

## 5. Governança de Arquitetura e Design System

- **Fonte obrigatória de interface:** consulte `DESIGN_SYSTEM.md` antes de criar ou alterar HTML ou CSS. Reutilize exclusivamente os tokens `:root`, os componentes, as classes e os padrões documentados em `DESIGN_SYSTEM.md` e `styles.css`.
- **Sem duplicação visual:** não introduza cores hexadecimais soltas, estilos inline duplicados ou valores que substituam tokens já existentes. Use classes reutilizáveis e variáveis CSS antes de criar uma nova classe.
- **Data-driven e estático:** reutilize `data/portal-data.js` e elementos `<template>` para listas, cards e referências repetidas. Preserve a renderização via clonagem de templates em `script.js`, compatível com GitHub Pages e servidores web estáticos sem Node.js.
- **Ícones unificados:** mantenha o padrão atual de SVG inline acessível. Decorativos devem usar `aria-hidden="true"` e `focusable="false"`; ícones funcionais precisam de texto visível ou `aria-label`. Não crie outro sistema paralelo de ícones sem necessidade documentada.
- **Acessibilidade de mídia:** logos informativos usam `alt` com o nome da organização; logos decorativos usam `alt=""`; imagens editoriais descrevem o conteúdo relevante em português. Preserve `:focus-visible`, navegação por teclado, landmarks e `prefers-reduced-motion`.
- **Sincronização de navegação e rodapé:** ao alterar páginas internas, mantenha a estrutura compartilhada de cabeçalho, topbar, navegação ativa, controles de acessibilidade e rodapé. Ajuste apenas caminhos relativos e o estado `aria-current="page"` necessário.
- **Dados institucionais consolidados:** mantenha Associação Maranathá, CNPJ `05.284.121/0001-26`, `contato@maranatha.com`, telefone `(21) 3439-0385`, WhatsApp `+55 (21) 98458-9108`, atendimento de segunda a sexta das 8h às 17h e endereço Rua Adolfo Bergamini, 199 – Engenho de Dentro, Rio de Janeiro – RJ. Não substitua nem disperse esses dados oficiais sem confirmação institucional.
- **Terminologia institucional obrigatória:** descreva o acolhimento como terapêutico, 100% voluntário e exclusivo para adultos que enfrentam problemas relacionados à dependência de álcool e outras drogas. Informe que familiares recebem orientação, escuta e informação e que não são acolhidos pela comunidade terapêutica.
- **Compatibilidade estática:** não introduza dependências de build, frameworks pesados ou APIs que exijam Node.js em produção. A solução deve continuar operando por arquivos estáticos, scripts carregados com `defer` e recursos locais ou URLs previamente autorizadas.
