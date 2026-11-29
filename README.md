# Portal Institucional da Associação Maranathá

## Visão geral

O projeto é um site institucional estático, sem etapa de compilação ou dependências de execução próprias. As páginas compartilham a folha de estilos `styles.css`, o comportamento progressivo de `script.js` e os recursos locais da raiz do projeto.

## Organização das páginas

- `index.html`: apresentação institucional, acolhimento, perguntas frequentes e contato.
- `unidades.html`: diretório de unidades com filtros, busca e detalhes acessíveis por diálogo.
- `transparencia.html`: referências institucionais, documentos e prestação de contas.
- `indicadores.html`: indicadores públicos com fontes e notas metodológicas.
- `blog.html`: conteúdo educativo com filtros por tema.
- `parcerias.html`: modalidades de colaboração, rede parceira e informações para doações.
- `styles.css`: variáveis visuais, estilos compartilhados, componentes, páginas e regras responsivas.
- `script.js`: menu, diálogos, acessibilidade, carrossel, filtros, diretório de unidades e apoio à cópia de chave PIX.
- `humans.txt`: autoria e informações técnicas do projeto.

As páginas internas reutilizam a navegação e o rodapé institucionais. O HTML semântico organiza o conteúdo com cabeçalho, navegação, conteúdo principal, seções e rodapé; os títulos e rótulos nomeiam as regiões e controles interativos.

## Acessibilidade

A implementação adota práticas alinhadas às WCAG 2.2, sem representar uma certificação formal. Os principais cuidados incluem:

- landmarks semânticos, hierarquia de títulos, textos alternativos e rótulos associados aos campos;
- navegação por teclado, estados visíveis de foco e fechamento de diálogos com retorno do foco;
- atributos ARIA para estados, nomes acessíveis e atualizações dinâmicas anunciadas;
- suporte à preferência `prefers-reduced-motion` e estilos de impressão para informações institucionais;
- controles interativos com botões nativos, estados desabilitados e mensagens de status.

O JavaScript verifica a presença dos elementos antes de associar eventos, para que páginas sem determinado componente continuem funcionais. O conteúdo principal permanece disponível sem recursos interativos.

## Comportamentos e dados

O diretório de unidades e os filtros de documentos usam dados mantidos no próprio front-end. Informações institucionais ainda não publicadas são identificadas como indisponíveis ou em validação, sem substituir dados oficiais por valores presumidos.

O formulário de newsletter é apenas demonstrativo: não envia nem armazena dados. A chave PIX só pode ser copiada quando preenchida com um valor oficial. Os estilos responsivos cobrem telas menores, movimento reduzido e impressão.

## Execução local

Abra `index.html` em um navegador ou sirva a pasta raiz por um servidor estático local. Fontes, Bootstrap e algumas imagens são carregados de provedores externos e dependem de conexão com a internet.
