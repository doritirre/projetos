// Dados institucionais e editoriais: centraliza listas repetidas do portal sem dependências externas.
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

  // Pautas do blog: mantém categorias e metadados consistentes, com espaço para publicação futura dos artigos.
  const blogTopics = [
    {
      category: 'jovens',
      categoryLabel: 'Jovens & Recomeços',
      categoryClass: 'category-young',
      readingTime: 'Leitura estimada: 4 min',
      number: '01 / OLHAR PARA SI',
      title: 'Autoconhecimento sem receita pronta',
      summary: 'Perguntas simples para reconhecer sentimentos e perceber o que faz sentido para você — sem fórmulas ou respostas iguais para todo mundo.',
      status: 'Revisão Técnica Multidisciplinar prevista',
      url: null,
      publishedAt: null
    },
    {
      category: 'saude',
      categoryLabel: 'Saúde & Ciência',
      categoryClass: 'category-health',
      readingTime: 'Leitura estimada: 6 min',
      number: '02 / ENTENDER MELHOR',
      title: 'Dependência química: informação sem rótulos',
      summary: 'Uma introdução acessível ao tema, com cuidado para separar informação baseada em fontes de qualidade de julgamentos e estigmas.',
      status: 'Revisão Técnica Multidisciplinar prevista',
      url: null,
      publishedAt: null
    },
    {
      category: 'familia',
      categoryLabel: 'Família & Rede',
      categoryClass: 'category-family',
      readingTime: 'Leitura estimada: 5 min',
      number: '03 / CUIDAR DE QUEM CUIDA',
      title: 'Como estar junto sem se esquecer',
      summary: 'Ideias sobre escuta, limites e rede de apoio; familiares e pessoas próximas podem receber orientação e informação. O acolhimento terapêutico voluntário é exclusivo para adultos.',
      status: 'Revisão Técnica Multidisciplinar prevista',
      url: null,
      publishedAt: null
    },
    {
      category: 'vida-ct',
      categoryLabel: 'Vida na CT',
      categoryClass: 'category-ct',
      readingTime: 'Leitura estimada: 5 min',
      number: '04 / CONVIVÊNCIA E DIREITOS',
      title: 'Acolhimento terapêutico voluntário: o que vale saber',
      summary: 'Um panorama introdutório sobre convivência e direitos no acolhimento terapêutico voluntário exclusivo para adultos que enfrentam problemas relacionados à dependência de álcool e outras drogas.',
      status: 'Revisão Técnica Multidisciplinar prevista',
      url: null,
      publishedAt: null
    }
  ];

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

  // Documentos do Portal da Transparência: mantém categoria, metadados e disponibilidade prontos para receber o PDF oficial.
  const transparencyDocuments = [
    {
      category: 'governanca',
      title: 'Estatuto Social e Ata de Eleição e Posse',
      description: 'Estatuto registrado, ata de eleição e posse, representação legal e período de mandato.',
      legalBasis: 'Código Civil · Cartório de Registro Civil de Pessoas Jurídicas',
      validity: 'A confirmar conforme registro vigente',
      status: 'Em validação',
      url: ''
    },
    {
      category: 'governanca',
      title: 'Relação Nominal dos Dirigentes',
      description: 'Relação de cargos e mandatos, com divulgação limitada aos dados necessários para a finalidade institucional.',
      legalBasis: 'Estatuto Social · Governança da entidade',
      validity: 'Mandato em validação institucional',
      status: 'Em validação',
      url: ''
    },
    {
      category: 'parcerias',
      title: 'Termos de Colaboração — SECID e DEPAD',
      description: 'Instrumentos, plano de trabalho, aditivos, valores e situação de prestação de contas, quando existentes.',
      legalBasis: 'Lei nº 13.019/2014 · órgão concedente em validação institucional',
      validity: 'Instrumento e período em validação institucional',
      status: 'Em validação',
      url: ''
    },
    {
      category: 'parcerias',
      title: 'Execução financeira e prestação de contas',
      description: 'Demonstrativos, execução do objeto e relatórios referentes aos instrumentos formalizados.',
      legalBasis: 'MROSC e regras do instrumento aplicável',
      validity: 'Período de referência em validação institucional',
      status: 'Em validação',
      url: ''
    },
    {
      category: 'atuacao',
      title: 'Relatório Anual de Atividades',
      description: 'Ações realizadas, público atendido em dados agregados, resultados e período de execução institucional.',
      legalBasis: 'Requisitos do edital ou instrumento aplicável',
      validity: 'Exercício em validação institucional',
      status: 'Em validação',
      url: ''
    },
    {
      category: 'atuacao',
      title: 'Projeto Terapêutico Singular (PTS)',
      description: 'Metodologia, objetivos, atividades, rotina, participação familiar e revisão do plano, conforme práticas efetivamente adotadas.',
      legalBasis: 'RDC Anvisa nº 29/2011 · Lei nº 11.343/2006',
      validity: 'Versão e revisão em validação institucional',
      status: 'Em validação',
      url: ''
    },
    {
      category: 'regularidade',
      title: 'Comprovante de Inscrição no CNPJ e Certidões Negativas',
      description: 'Comprovante cadastral e certidões fiscais, trabalhistas e do FGTS exigidas para análise.',
      legalBasis: 'Receita Federal · órgãos emissores das certidões',
      validity: 'Emissão e validade em validação institucional',
      status: 'Em validação',
      url: ''
    },
    {
      category: 'regularidade',
      title: 'Licença Sanitária da Unidade',
      description: 'Licença da autoridade competente, vinculada à unidade, atividade autorizada e período de validade.',
      legalBasis: 'Vigilância Sanitária competente · RDC Anvisa nº 29/2011',
      validity: 'Número e validade em validação institucional',
      status: 'Em validação',
      url: ''
    },
    {
      category: 'regularidade',
      title: 'Responsável Técnico e Equipe',
      description: 'Qualificação, registros profissionais quando aplicáveis e documentos de responsabilidade técnica por unidade.',
      legalBasis: 'Conselho profissional e autoridade competente, conforme atividade',
      validity: 'Registros e documentos em validação institucional',
      status: 'Em validação',
      url: ''
    }
  ];

  window.PortalData = Object.freeze({
    partners,
    partnershipReferences,
    blogTopics,
    unitsOverview,
    institutionalIndicators,
    transparencyDocuments
  });
})();
