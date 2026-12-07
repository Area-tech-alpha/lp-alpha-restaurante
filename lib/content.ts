export type BlackFridayDepoimento = {
  nome: string;
  restaurante: string;
  cidade: string;
  resultado: string;
};

export const content = {
  hero: {
    logoAlt: "Alpha Assessoria",
    headlinePrefix: "Fazemos o seu restaurante vender ",
    headlineHighlight1: "15 reais",
    headlineMiddle: " a cada ",
    headlineHighlight2: "1 real investido",
    headlineSuffix: " em Tráfego Pago.",
    subtitle:
      "Agende uma chamada gratuita e descubra como podemos transformar seu marketing em uma máquina de vendas e novos pedidos.",
    subtitleBullets: ["Marketing focado em VENDAS", "Especialistas no ramo de food"],
    cta: "Quero vender mais",
    formTitle: "Quero vender mais",
    formSubtitle: "Preencha e um especialista da Alpha entra em contato.",
    successMessage:
      "Recebemos seus dados! Nosso time entra em contato em breve.",
  },

  form: {
    fields: {
      nome: { label: "Nome", placeholder: "Seu nome" },
      email: { label: "E-mail", placeholder: "Seu melhor e-mail" },
      telefone: { label: "Telefone", placeholder: "Telefone" },
      empresa: { label: "Empresa", placeholder: "Nome da empresa" },
      cnpj: { label: "CNPJ", placeholder: "00.000.000/0000-00" },
      segmento: {
        label: "Segmento",
        placeholder: "Selecionar segmento",
        options: [
          "Pizzarias",
          "Hamburguerias",
          "Restaurante comida brasileira",
          "Churrascaria steakhouse",
          "Restaurante japonês",
          "Restaurante massas italiano",
          "Pastelaria",
          "Açaí / sorveteria",
          "Cafeteria",
          "Doceria",
          "Gastrobar",
          "Outros",
        ],
      },
      faturamento: {
        label: "Faturamento atual",
        placeholder: "Selecionar faturamento",
        options: [
          "Até 30 mil",
          "30 mil até 50 mil",
          "50 mil até 80 mil",
          "80 mil até 100 mil",
          "100 mil até 150 mil",
          "150 mil até 250 mil",
          "250 mil até 400 mil",
          "400 mil até 600 mil",
          "600 mil até 1 milhão",
          "Mais de 1 milhão",
        ],
      },
      investiria: {
        label: "Você investiria R$4.000 por mês para vender mais?",
        options: ["Sim", "Não"],
      },
    },
    submitLabel: "Quero vender mais",
    // {min} = minutos até liberar (lib/rate-limit.ts).
    rateLimited: "Recebemos seu cadastro há pouco. Tente novamente em {min} min.",
  },

  testimonials: {
    sectionLabel: "Depoimentos",
    title: "Quem já investiu com a Alpha, fala por nós",
    subtitle:
      "Restaurantes reais, resultado real com tráfego pago gerido pela nossa equipe.",
    videos: [
      {
        videoId: "aoDx_HTLaWA",
        badgeIcon: "trending-up",
        badgeLabel: "Resultado real",
        name: "Depoimento de cliente Alpha",
        role: "Restaurante parceiro",
      },
      {
        videoId: "XJCYsQPZbCk",
        badgeIcon: "star",
        badgeLabel: "4.9 ★",
        name: "Depoimento de cliente Alpha",
        role: "Restaurante parceiro",
      },
      {
        videoId: "MktAB8hCzwQ",
        badgeIcon: "trending-up",
        badgeLabel: "+280%",
        name: "Depoimento de cliente Alpha",
        role: "Restaurante parceiro",
      },
    ],
  },

  palestrante: {
    sectionLabel: "Na prática",
    title: "Presente nos maiores eventos e salas de aula do food service",
    photos: [
      {
        src: "/lp-06/palestrante/foto-1.webp",
        width: 900,
        height: 1200,
        alt: "Palestrante da Universidade FFM em feira do setor de alimentação",
      },
      {
        src: "/lp-06/palestrante/foto-2.webp",
        width: 900,
        height: 1002,
        alt: "Palestrante conduzindo aula para empresários na Universidade FFM",
      },
      {
        src: "/lp-06/palestrante/foto-3.webp",
        width: 851,
        height: 1280,
        alt: "Palestrante falando ao público no palco da Burger Expo",
      },
    ],
  },

  universidade: {
    sectionLabel: "Universidade FFM",
    // Trecho entre *asteriscos* ganha o destaque dourado.
    title:
      "A única universidade da América Latina que reúne e ensina donos de deliveries, na *teoria e na prática*, o fast food em um só lugar.",
    subtitle:
      "Uma estrutura de ensino com cozinha profissional de alta performance, onde empresários aprendem métodos de gestão e produção e acompanham sua aplicação na prática, para levar soluções reais aos próprios restaurantes.",
    videoId: "elBUZwHueEE",
    videoTitle: "Conheça a Universidade Fast Food Milionário",
    videoRole: "Universidade FFM",
  },

  entregaveis: {
    sectionLabel: "O que você recebe",
    title:
      'Não vendemos "gestão de tráfego". Entregamos um sistema completo de vendas.',
    subtitle:
      "Cada real investido passa pela nossa equipe presencial, do criativo ao relatório de resultado.",
    cards: [
      {
        icon: "users",
        title: "Gestão e atendimento",
        description:
          "Um time da Alpha acompanha seu restaurante de perto, do primeiro contato ao suporte do dia a dia.",
      },
      {
        icon: "target",
        title: "Mídia paga",
        description:
          "Campanhas de Meta e Google Ads geridas e otimizadas pela nossa equipe, não por um robô.",
      },
      {
        icon: "store",
        title: "Soluções comerciais para restaurantes",
        description:
          "Estratégias pensadas pra aumentar ticket médio, recorrência e conversão de mesa, não só clique.",
      },
      {
        icon: "file-bar-chart",
        title: "Relatórios e acompanhamento",
        description:
          "Você acompanha quanto entrou, quanto voltou e o retorno real de cada real investido, sem letra miúda.",
      },
    ],
    roi: {
      label: "O resultado que buscamos em cada campanha",
      prefix: "R$1 investido ",
      highlight: "vira R$15",
      suffix: " em vendas",
    },
  },

  faq: {
    sectionLabel: "Perguntas frequentes",
    title: "Antes de falar com a gente",
    items: [
      {
        question: "Como assim 15 reais pra cada 1 investido?",
        answer:
          "É o retorno que buscamos em campanhas de tráfego pago geridas pela Alpha: pra cada R$1 investido em anúncios, o objetivo é gerar até R$15 em vendas pro seu restaurante, com gestão ativa e otimização constante da nossa equipe.",
      },
      {
        question: "Como funciona a gestão de tráfego pago da Alpha?",
        answer:
          "Nossa equipe presencial cuida de tudo: estratégia, criativos, configuração das campanhas em Meta e Google Ads, e otimização semanal com base em dados reais de venda, não só de clique.",
      },
      {
        question: "Em quanto tempo eu vejo resultado?",
        answer:
          "A maioria dos restaurantes começa a ver impacto real entre 30 e 60 dias após o início da parceria.",
      },
      {
        question: "Preciso ter equipe de marketing própria?",
        answer:
          "Não. A Alpha assume a operação de tráfego pago do zero, com sua própria equipe e estrutura.",
      },
      {
        question: "A Alpha atende qualquer segmento de restaurante?",
        answer:
          "Sim. Atendemos pizzarias, hamburguerias, churrascarias, restaurantes japoneses, cafeterias, doçarias e praticamente qualquer segmento gastronômico.",
      },
      {
        question: "Como sei se meu restaurante está pronto pra investir?",
        answer:
          "Como nosso trabalho é seletivo, o primeiro passo é conversar com nosso time. Preencha o formulário acima e agendamos um diagnóstico gratuito.",
      },
    ],
  },

  ctaFinal: {
    eyebrow: "Chega de deixar dinheiro na mesa",
    headlinePrefix: "Pronto pra fazer o seu restaurante vender ",
    headlineHighlight1: "15 reais",
    headlineMiddle: " a cada ",
    headlineHighlight2: "1 real investido",
    headlineSuffix: "?",
    paragraph:
      "Preencha o formulário e fale agora com um especialista da Alpha. Vaga limitada por região, por causa da nossa estrutura 100% presencial.",
    cta: "Quero vender mais",
  },

  floatCta: {
    cta: "Quero vender 15x mais",
  },

  // Variações com layout "agendamento" (lp-09): estrutura inspirada na LP da
  // Laquila, form -> escolha de horário -> evento no Google Agenda do closer/SDR.
  agendamento: {
    hero: {
      subtitle:
        "Somos a engrenagem invisível dos maiores restaurantes do Brasil. Fale com um especialista e descubra o método que a Alpha aplica todos os dias, dentro do food service.",
      cta: "Falar com um especialista",
      // Só aparecem no celular, abaixo do form. Foto do time em destaque é opcional:
      // para voltar, adicionar aqui { src: "/lp-09/polaroid-time-alpha-2026.webp",
      // width, height, alt, featured: true } — ela aparece grande também no desktop.
      polaroids: [
        {
          src: "/lp-09/polaroid-escritorio.webp",
          width: 422,
          height: 352,
          alt: "Escritório da Assessoria Alpha",
        },
        {
          src: "/lp-09/polaroid-cultura.webp",
          width: 378,
          height: 390,
          alt: "Cultura do time Alpha: Sangue no olho",
        },
      ],
    },
    // Números da LP original da Alpha (docs/SPEC.md §2).
    // TODO(marketing): confirmar se continuam atuais antes do go-live.
    marquee: [
      "+600 restaurantes atendidos",
      "+500M em vendas para os nossos clientes",
      "+5 anos de experiência",
    ],
    formBlock: {
      eyebrow: "Atenção",
      title: "Faltam poucos segundos para você mudar a realidade do seu restaurante",
      steps: [
        {
          title: "Complete o formulário",
          description:
            "Preencha suas informações ao lado. Seus dados ficam seguros e serão usados apenas para o nosso contato.",
        },
        {
          title: "Escolha o melhor horário",
          description:
            "Na próxima tela você escolhe o dia e a hora da sua sessão com um especialista em marketing gastronômico.",
        },
      ],
      formTitle: "Falar com um especialista",
      formSubtitle: "Leva menos de 1 minuto.",
      submitLabel: "Escolher meu horário",
      fields: {
        telefone: { label: "WhatsApp", placeholder: "WhatsApp" },
        // empresa vira o título da reunião no Google Agenda.
        empresa: { label: "Nome do restaurante", placeholder: "Nome do seu restaurante" },
      },
    },
    testimonials: {
      sectionLabel: "Depoimentos",
      title: "Restaurantes com resultado. Isso é Alpha.",
    },
    oQueFazemos: {
      sectionLabel: "O que fazemos",
      title: "A Alpha estrutura o marketing do seu restaurante a partir da sua necessidade",
    },
    pagina: {
      metaTitle: "Agendamento | Assessoria Alpha",
      brand: "Assessoria Alpha",
      pill: "Agendamento estratégico",
      title: "Escolha o melhor horário para conversar com a Alpha.",
      subtitle:
        "Agende uma sessão com um dos nossos especialistas e descubra o método criado dentro do food service, pensado para restaurantes que querem previsibilidade de vendas.",
      chips: [
        "Especialistas em marketing gastronômico",
        "Diagnóstico personalizado",
        "Próximos passos claros",
      ],
      cardTitle: "Escolha o melhor dia e hora",
      timezoneLabel: "Horário de Brasília",
      loading: "Carregando horários…",
      empty: "Nenhum horário disponível nos próximos dias. Nosso time vai entrar em contato com você.",
      selectedLabel: "Horário selecionado:",
      // Chaves = ids de agendamentoConfig.periods.
      periodos: { manha: "Manhã", tarde: "Tarde" },
      periodoIndisponivel: "Indisponível",
      periodoHorario: { singular: "horário", plural: "horários" },
      confirm: "Confirmar agendamento",
      confirming: "Confirmando…",
      successTitle: "Reunião confirmada!",
      successText:
        "Enviamos o convite com o link do Google Meet para o seu e-mail. Até lá!",
      alreadyScheduledTitle: "Você já tem uma reunião agendada",
      errors: {
        generic: "Não foi possível concluir o agendamento. Tente novamente.",
        load: "Não foi possível carregar os horários. Tente novamente.",
        slotUnavailable: "Esse horário não está mais disponível, escolha outro.",
        leadNotFound: "Não encontramos o seu cadastro. Preencha o formulário novamente.",
        rateLimited: "Muitas tentativas em pouco tempo. Aguarde alguns minutos e tente novamente.",
        retry: "Tentar novamente",
      },
    },
  },

  // lp-11 (layout "black-friday"). Copy literal do documento do Max: *asteriscos*
  // só marcam destaque dourado (renderHeadline), não mudam o texto.
  blackFriday: {
    meta: {
      title: "Black Friday da Alpha: 40% de desconto até 27/11",
      description:
        "40% de desconto em qualquer plano da Alpha e mais de R$ 20 mil em bônus para o seu restaurante. Só até 27/11.",
      ogImage: { url: "/lp-11/black-friday.png", alt: "Black Friday da Alpha" },
    },
    hero: {
      chapeu: "BLACK FRIDAY DA ALPHA · 40% DE DESCONTO · SÓ ATÉ 27/11",
      title:
        "Dono de restaurante: *40% de desconto* em qualquer plano da Alpha e *mais de R$ 20 mil em bônus*. Só até 27/11.",
      subtitle:
        "Nesta Black Friday, você coloca o nosso marketing para trabalhar pelo seu restaurante com 40% de desconto e leva 3 bônus para a sua operação dar conta dos pedidos.",
      submitLabel: "QUERO MEUS 40% DE DESCONTO",
      formNote:
        "Preencha o formulário e o nosso time chama você em menos de 1 minuto. Condição válida até 27/11, às 23h59 (horário de Brasília).",
      // false: o bloco "Os 3 bônus" sai da página (não renderiza); texto mantido para voltar depois.
      bonusVisible: false as boolean,
      bonusTitle: "Os 3 bônus:",
      bonus: [
        "Mentoria individual semanal com Alexandre Matos, o Fast Food Milionário, ex-gerente do McDonald's",
        "Ingresso para um dia presencial com ele na Universidade Fast Food Milionário",
        "30 dias gratuitos do Cardápio Web, o cardápio digital da Alpha's Pizzaria",
      ],
    },
    alexandre: {
      title: "Mais pedido só vira mais lucro se a sua cozinha der conta.",
      paragraphs: [
        "É por isso que esta Black Friday não é só desconto. Quem vai arrumar a sua operação aprendeu dentro do McDonald's.",
        "Alexandre Matos entrou lá aos 17 anos e aos 21 já era gerente geral. Foram 12 anos à frente de uma operação que vendia 2 mil lanches por dia e entregava o delivery em até 20 minutos. Hoje ele é o Fast Food Milionário, e mais de mil restaurantes já passaram pelo trabalho dele.",
      ],
      accessTitle: "Você leva os dois acessos a ele:",
      access: [
        {
          title: "Mentoria individual semanal.",
          text: "Toda semana, você e o Alexandre trabalham os processos da sua cozinha para ela fazer mais pedidos em menos tempo.",
        },
        {
          title: "Ingresso para a Universidade Fast Food Milionário.",
          text: "Um dia presencial com ele, dentro de uma estrutura de restaurante montada para ensinar. Você não fica só na explicação da aula: vê o processo funcionando, conhece o Alexandre pessoalmente e volta sabendo o que mudar na sua operação.",
        },
      ],
      closing: "A Alpha cuida do marketing. O Alexandre prepara a sua cozinha para a demanda que vem com ele.",
      cta: "QUERO O DESCONTO E OS 3 BÔNUS",
      // visible: false tira a foto da página (não renderiza nem baixa); o arquivo fica em public/lp-11.
      photos: [
        { src: "/lp-11/alexandre-palco.jpg", alt: "Alexandre Matos no palco, falando ao microfone", width: 1280, height: 1134, visible: true },
        { src: "/lp-11/alexandre-retrato-preto.jpg", alt: "Retrato de Alexandre Matos de camiseta preta", width: 853, height: 1280, visible: false },
        { src: "/lp-11/alexandre-retrato-camisa.jpg", alt: "Retrato de Alexandre Matos de terno e camisa branca", width: 853, height: 1280, visible: false },
        { src: "/lp-11/alexandre-palestra.jpg", alt: "Alexandre Matos durante uma palestra para um auditório", width: 853, height: 1280, visible: false },
      ],
    },
    cardapio: {
      title: "O cardápio digital da nossa pizzaria, 30 dias por nossa conta.",
      text: "A Alpha's Pizzaria é o nosso laboratório. Em 6 meses, ela chegou a cerca de R$ 400 mil de faturamento por mês, e é lá que testamos tudo antes de levar para os clientes. O cardápio digital que usamos lá é o Cardápio Web. Para nós, é o melhor do Brasil, e por isso recomendamos a todos os nossos clientes.",
      items: [
        { title: "Você sabe de onde vem cada venda.", text: "O rastreamento mostra qual canal trouxe o pedido, e o seu marketing para de ser chute." },
        { title: "A sua operação ganha tempo.", text: "O recebimento e a gestão dos pedidos ficam automatizados." },
        { title: "Você ganha um canal próprio de delivery.", text: "Se hoje os seus pedidos vêm só do iFood, você passa a vender também direto para o cliente e fica com mais margem em cada pedido." },
        { title: "Ainda não tem cardápio digital?", text: "Você já começa com o melhor do mercado, com 30 dias gratuitos." },
      ],
      logo: { src: "/lp-11/cardapio-web-logo.jpg", alt: "Cardápio Web", width: 810, height: 525 },
      cta: "QUERO ESSA ESTRUTURA COM 40% DE DESCONTO",
    },
    depoimentos: {
      title: "Quem já colocou a Alpha no restaurante conta o que mudou.",
      cta: "QUERO MEUS 40% DE DESCONTO",
      // SÓ depoimentos reais (enviados pelo Gabriel). Lista vazia = seção oculta.
      items: [] as readonly BlackFridayDepoimento[],
    },
    fechamento: {
      title: "Você já acompanha a Alpha. Até 27/11, começar custa 40% menos.",
      text: "A Alpha nunca fez Black Friday. Esta é a primeira. Às 23h59 do dia 27/11, o desconto de 40% e os 3 bônus deixam de valer, e contratar a Alpha volta a custar o preço cheio. Clique no botão, preencha o formulário e o nosso time chama você em menos de 1 minuto para garantir a sua condição.",
      cta: "GARANTIR MINHA CONDIÇÃO DE BLACK FRIDAY",
    },
  },

  // lp-12 (layout "natal"). Copy literal. Imagens centralizadas aqui; cores e
  // fontes no bloco [data-theme="natal"] de app/globals.css.
  // Marcadores só de visual (não aparecem no texto): *oferta* em destaque e
  // _trecho_ em itálico Playfair.
  natal: {
    meta: {
      title: "Oferta de Natal da Alpha",
      description:
        "1º mês grátis em qualquer plano da Alpha e 1 mês grátis de CardápioWeb para o seu restaurante. Só até 21/12.",
      ogImage: { url: "/lp-12/og-natal-alpha.jpg", alt: "Natal Alpha" },
    },
    cta: "QUERO MEU PRIMEIRO MÊS GRÁTIS",
    hero: {
      chapeu: "OFERTA DE NATAL DA ALPHA · ATÉ 21/12",
      title:
        "*Vamos trabalhar 1 mês _de graça_* para você vender ainda mais em dezembro e começar 2027 vendendo mais do que no janeiro passado.",
      subtitle:
        "A gente monta um plano de ação de Natal para o seu restaurante: promove os produtos certos para trazer cliente novo em dezembro e transformar esse cliente em cliente fiel o ano todo.",
      bonusTitle: "Você ainda leva:",
      // Linha curta só no celular (texto aguardando OK do Gabriel; manter "cerca de").
      mobileBonusLine: "Você ainda leva: 1º mês grátis (cerca de R$ 2.500) + 1 mês de CardápioWeb",
      bonus: [
        "1º mês grátis em qualquer plano da Alpha, o que dá cerca de R$ 2.500 no plano mais vendido",
        "1 mês grátis de CardápioWeb, o cardápio digital que usamos na Alpha's Pizzaria",
      ],
    },
    objecoes: {
      title: "Dezembro é o único mês em que começar o marketing _não pesa no seu caixa_.",
      paragraphs: [
        "Se o seu dezembro está cheio, é agora que tem mais gente para conhecer o seu restaurante e voltar em janeiro, quando o movimento cai para todo mundo.",
        "E se o ano foi apertado e ainda tem 13º para pagar, o primeiro mês não sai do seu bolso.",
        'Deixar para o "ano que vem, agora vai" é começar do zero em janeiro, e pagando desde o primeiro dia.',
      ],
    },
    pizzaria: {
      title: "A gente abriu uma pizzaria em dezembro e, em 15 dias, ela já tinha passado de R$ 100 mil.",
      paragraphs: [
        "A Alpha's Pizzaria começou em dezembro de 2025, só no delivery, com combos no cardápio digital e ações para fazer as pessoas conhecerem a casa, e fechou o primeiro mês com R$ 228 mil de faturamento.",
        "É essa mesma estratégia que a gente adapta para a sua hamburgueria, o seu japonês ou a sua pizzaria.",
        "O cardápio digital que roda lá é o CardápioWeb, e 1 mês dele entra de bônus para você.",
      ],
    },
    depoimentos: {
      title: "Desconfiar de agência é normal. Por isso, _quem fala aqui são os clientes._",
    },
    fechamento: {
      // title + titleHighlight formam a mesma frase de antes; o destaque vai em dourado itálico.
      title: "Em janeiro, todo mundo promete que agora vai.",
      titleHighlight: "Você pode chegar lá _já vendendo_.",
      paragraphs: [
        "Até 21/12, o primeiro mês é por nossa conta e o CardápioWeb vem junto.",
        "Preencha o formulário e, em até 1 minuto, alguém do nosso time comercial chama você para marcar a sua consultoria gratuita.",
      ],
    },
  },

  // Página /obrigado. Fonte única: também aparece no cartão do desembrulho da lp-12.
  obrigado: {
    title: "Cadastro",
    titleAccent: "Concluído!",
    text: "Nos próximos minutos, o nosso time de especialistas entrará em contato com você para entender melhor o seu negócio e saber se realmente podemos te ajudar a acelerar suas vendas. Por enquanto conheça nossa assessoria, através do vídeo abaixo:",
  },

  footer: {
    logoAlt: "Alpha Assessoria",
    copyright: "Alpha Assessoria. Todos os direitos reservados.",
    // usados só no JSON-LD (Organization.sameAs) — o rodapé da nova LP não
    // exibe ícones sociais.
    socials: {
      instagram: "https://www.instagram.com/assessorialpha/",
      linkedin: "https://www.linkedin.com/company/assessoria-alpha/",
    },
  },
} as const;

// lp-13 (layout "black-friday", edição Natal): mesma composição/visual da lp-11 com a
// copy literal da lp-12. *trecho* = destaque amarelo (como o "40% de desconto" da lp-11).
const natal = content.natal;
export const natalBf = {
  meta: natal.meta,
  cta: natal.cta,
  hero: {
    chapeu: natal.hero.chapeu,
    title:
      "Vamos trabalhar *1 mês de graça* para você vender ainda mais em dezembro e começar 2027 vendendo mais do que no janeiro passado.",
    subtitle: natal.hero.subtitle,
    submitLabel: natal.cta,
    bonusTitle: natal.hero.bonusTitle,
    bonus: natal.hero.bonus,
  },
  objecoes: {
    title: "Dezembro é o único mês em que começar o marketing *não pesa no seu caixa*.",
    paragraphs: natal.objecoes.paragraphs,
  },
  pizzaria: {
    title: "A gente abriu uma pizzaria em dezembro e, em 15 dias, ela já tinha passado de *R$ 100 mil*.",
    paragraphs: natal.pizzaria.paragraphs,
  },
  depoimentos: {
    title: "Desconfiar de agência é normal. Por isso, *quem fala aqui são os clientes.*",
  },
  fechamento: {
    title: "Em janeiro, todo mundo promete que agora vai. Você pode chegar lá *já vendendo*.",
    paragraphs: natal.fechamento.paragraphs,
  },
} as const;
