// Dados institucionais: centraliza parceiros e listas repetidas do portal sem dependências externas.
(function () {
  'use strict';

  const partners = [
    {
      index: '01 / EDUCAÇÃO PROFISSIONAL',
      url: 'https://www.rj.senac.br/',
      label: 'Visitar o site do SENAC',
      logo: 'senac-logo.svg',
      alt: 'SENAC',
      description: 'Oferece cursos técnicos e de qualificação que ampliam o acesso à educação profissional e preparam pessoas para o mundo do trabalho.'
    },
    {
      index: '02 / FORMAÇÃO PARA A INDÚSTRIA',
      url: 'https://www.senai.portaldaindustria.com.br/',
      label: 'Visitar o site do SENAI',
      logo: 'senai-logo.png',
      alt: 'SENAI',
      logoClass: 'partner-logo--large',
      description: 'Promove educação profissional e desenvolve competências para ampliar oportunidades na indústria e no mundo do trabalho.'
    },
    {
      index: '03 / CIDADANIA E FAMÍLIA',
      url: 'https://cidadania.prefeitura.rio/',
      label: 'Visitar o site da SECID',
      logo: 'prefeitura-rio-logo.png',
      alt: 'Prefeitura da Cidade do Rio de Janeiro',
      logoFrame: 'partner-logo-frame-prefeitura',
      affiliation: 'SECID',
      description: 'Secretaria da Prefeitura do Rio dedicada à cidadania e à proteção social de famílias e pessoas em situação de vulnerabilidade.'
    },
    {
      index: '04 / POLÍTICA PÚBLICA FEDERAL',
      url: 'https://www.gov.br/mds/pt-br/composicao/secretaria-executiva/departamento-de-entidades-de-apoio-e-acolhimento-atuantes-em-alcool-e-drogas',
      label: 'Visitar a página do DEPAD',
      logo: 'depad-logo.webp',
      alt: 'Governo Federal — DEPAD',
      affiliation: 'DEPAD',
      affiliationSub: 'MDS',
      description: 'Departamento federal que regula, monitora e fiscaliza entidades de apoio e acolhimento atuantes em álcool e outras drogas.'
    },
    {
      index: '05 / EMPREENDEDORISMO E QUALIFICAÇÃO',
      url: 'https://sebrae.com.br/',
      label: 'Visitar o site do Sebrae',
      logo: 'sebrae-logo.svg',
      alt: 'Sebrae',
      description: 'Apoia pequenos negócios com orientação e capacitação, contribuindo para a gestão institucional, a qualificação profissional e a geração de renda.'
    },
    {
      index: '06 / REPRESENTAÇÃO E CAPACITAÇÃO',
      url: 'https://febract.org.br/portal/',
      label: 'Visitar o site da FEBRACT',
      logo: 'febract-header-logo.png',
      alt: 'FEBRACT',
      logoClass: 'partner-logo--large',
      logoBackdrop: true,
      description: 'Representa e capacita comunidades terapêuticas desde 1990, difundindo referências para um acolhimento voluntário, humanizado e conforme às normas.'
    },
    {
      index: '07 / FREEMIND · ISSUP BRASIL',
      url: 'https://www.freemind.com.br/',
      label: 'Visitar o site do Movimento Freemind',
      logo: 'freemind-logo-sharp.png',
      alt: 'Movimento Freemind',
      logoClass: 'partner-logo--large partner-logo--featured',
      description: 'Promove prevenção, capacitação e boas práticas baseadas em evidências, apoiando a atualização profissional e o intercâmbio de conhecimento.'
    },
    {
      index: '08 / ARTICULAÇÃO NACIONAL',
      url: 'https://confenact.org.br/',
      label: 'Visitar o site da CONFENACT',
      logo: 'confenact-logo.png',
      alt: 'CONFENACT',
      logoClass: 'partner-logo--large partner-logo--featured',
      description: 'Articula federações e representa comunidades terapêuticas nacionalmente, promovendo diálogo sobre políticas públicas e direitos humanos.'
    },
    {
      index: '09 / PESQUISA E EVIDÊNCIAS',
      url: 'https://lenad.uniad.org.br/',
      label: 'Visitar o site do LENAD',
      logo: 'lenad-logo.svg',
      alt: 'LENAD',
      logoClass: 'partner-logo--large partner-logo--featured',
      description: 'Estudo da UNIAD/UNIFESP sobre álcool, drogas e tratamento no Brasil, que subsidia estratégias de prevenção e cuidado baseadas em evidências.'
    }
  ];

  const partnershipReferences = {
    public: [
      { logo: 'prefeitura-rio-logo.png', alt: 'Prefeitura da Cidade do Rio de Janeiro', title: 'Prefeitura do Rio / SECID', description: 'Gestão pública municipal e políticas de cidadania e proteção social.' },
      { logo: 'depad-logo.webp', alt: 'Governo Federal — DEPAD', title: 'DEPAD / MDS', description: 'Referência federal para entidades de apoio e acolhimento na área de álcool e outras drogas.' },
      { logo: 'febract-header-logo.png', alt: 'FEBRACT — Federação Brasileira de Comunidades Terapêuticas', title: 'FEBRACT', description: 'Representação, formação e referências para comunidades terapêuticas.', dark: true },
      { logo: 'freemind-logo-sharp.png', alt: 'Movimento Freemind', title: 'Freemind', description: 'Iniciativas de prevenção, capacitação e difusão de boas práticas.' },
      { logo: 'confenact-logo.png', alt: 'CONFENACT — Confederação Nacional de Comunidades Terapêuticas', title: 'CONFENACT', description: 'Articulação nacional e representação de comunidades terapêuticas.' },
      { logo: 'lenad-logo.svg', alt: 'LENAD — Levantamento Nacional de Álcool e Drogas', title: 'LENAD / UNIAD', description: 'Pesquisa e dados de referência sobre álcool, outras drogas e tratamento.' }
    ],
    capacity: [
      { logo: 'senac-logo.svg', alt: 'SENAC', title: 'SENAC', description: 'Educação profissional, cursos e qualificação para o trabalho.' },
      { logo: 'senai-logo.png', alt: 'SENAI', title: 'SENAI', description: 'Formação profissional e desenvolvimento de competências.' },
      { logo: 'sebrae-logo.svg', alt: 'Sebrae', title: 'Sebrae', description: 'Capacitação, empreendedorismo e apoio à gestão.' }
    ]
  };

  const unitsOverview = [
    { icon: '14', title: '14 Unidades no Rio de Janeiro', description: 'Rede distribuída pelo estado' },
    { icon: '01', title: '1 Unidade em Ubá (MG)', description: 'Minas Gerais' },
    { icon: '01', title: '1 Unidade no Maranhão (MA)', description: 'Maranhão' },
    { icon: '♡', title: 'Acolhimento terapêutico 100% voluntário', description: 'Exclusivo para adultos que enfrentam problemas relacionados à dependência de álcool e outras drogas' }
  ];

  const institutionalIndicators = [
    { index: '01 / ACOLHIMENTO', value: 'A apurar', title: 'Capacidade de Acolhimento', description: 'Vagas autorizadas e capacidade operacional da unidade, consideradas separadamente e conforme documentação vigente.' },
    { index: '02 / QUALIFICAÇÃO', value: 'A apurar', title: 'Encaminhamentos para Qualificação Profissional', description: 'Encaminhamentos realizados em período definido, com critérios de contagem e acompanhamento institucional.' },
    { index: '03 / FAMÍLIAS', value: 'A apurar', title: 'Orientações oferecidas a familiares', description: 'Orientações registradas em período definido, contabilizadas de forma agregada e sem identificação de pessoas. São registros de orientação, não de acolhimento terapêutico.' }
  ];

  window.PortalData = Object.freeze({
    partners,
    partnershipReferences,
    unitsOverview,
    institutionalIndicators
  });
})();
