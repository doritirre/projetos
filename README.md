# Portal Institucional da Associação Maranathá

## Visão geral

O projeto é um site institucional estático, sem etapa de compilação ou dependências de execução próprias. As páginas compartilham a folha de estilos `styles.css`, o comportamento progressivo de `script.js` e os recursos locais da raiz do projeto.

Acolher, cuidar e caminhar ao lado de quem deseja recomeçar. Oferecemos acolhimento terapêutico voluntário a adultos que enfrentam problemas relacionados à dependência de álcool e outras drogas, em um ambiente de cuidado, respeito e convivência. Familiares recebem orientação, escuta e informação.

## Organização das páginas

- `index.html`: apresentação institucional, acolhimento, perguntas frequentes e contato.
- `unidades.html`: diretório de unidades com filtros, busca e detalhes acessíveis por diálogo.
- `transparencia.html`: referências institucionais, documentos e prestação de contas.
- `indicadores.html`: indicadores públicos com fontes e notas metodológicas.
- `blog.html`: conteúdo educativo com filtros por tema.
- `parcerias.html`: modalidades de colaboração, rede parceira e informações para doações.
- `acessibilidade.html`: declaração institucional e recursos de acessibilidade do portal, acessível diretamente sem depender de configuração de página padrão de diretório.
- `styles.css`: variáveis visuais, estilos compartilhados, componentes, páginas e regras responsivas.
- `script.js`: menu, diálogos, escala de texto e alto contraste persistentes, carrossel, filtros, diretório de unidades e apoio à cópia de chave PIX.
- `humans.txt`: autoria e informações técnicas do projeto.

As páginas reutilizam o cabeçalho e o rodapé institucionais. O link “Delegação Freemind 2026” fica na faixa superior e também no menu móvel, em todas as páginas; nas páginas internas, leva ao comunicado na página inicial. O HTML semântico organiza o conteúdo com cabeçalho, navegação, conteúdo principal, seções e rodapé; os títulos e rótulos nomeiam as regiões e controles interativos.

## Acessibilidade

A implementação busca alinhar o portal às WCAG 2.1 nível AA, ao eMAG e à Lei Brasileira de Inclusão (Lei nº 13.146/2015), sem representar uma certificação formal. A página `acessibilidade.html` descreve os recursos disponíveis, os referenciais institucionais e o canal para relatar barreiras. Os principais cuidados incluem:

- landmarks semânticos, hierarquia de títulos, textos alternativos e rótulos associados aos campos;
- navegação por teclado, estados visíveis de foco e fechamento de diálogos com retorno do foco;
- link para saltar ao conteúdo principal, controles persistentes de escala de texto e alto contraste, e tradução em Libras pelo widget oficial VLibras nas páginas;
- atributos ARIA para estados, nomes acessíveis e atualizações dinâmicas anunciadas;
- suporte à preferência `prefers-reduced-motion` e estilos de impressão para informações institucionais;
- controles interativos com botões nativos, estados desabilitados e mensagens de status.

O JavaScript verifica a presença dos elementos antes de associar eventos, para que páginas sem determinado componente continuem funcionais. O conteúdo principal permanece disponível sem recursos interativos.

## Comportamentos e dados

O diretório de unidades e os filtros de documentos usam dados mantidos no próprio front-end. Informações institucionais ainda não publicadas são identificadas como indisponíveis ou em validação, sem substituir dados oficiais por valores presumidos.

O formulário de newsletter é apenas demonstrativo: não envia nem armazena dados. A página de contato atualmente apresenta telefone, WhatsApp e e-mail, sem formulário de envio. A chave PIX só pode ser copiada quando preenchida com um valor oficial. Os estilos responsivos cobrem telas menores, movimento reduzido e impressão.

## Execução local

Abra `index.html` em um navegador ou sirva a pasta raiz por um servidor estático local. Fontes, Bootstrap e algumas imagens são carregados de provedores externos e dependem de conexão com a internet.
