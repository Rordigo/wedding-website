/**
 * ─────────────────────────────────────────────────────────────────────────
 *  ✦  EDITE OS DETALHES DO SEU CASAMENTO AQUI  ✦
 * ─────────────────────────────────────────────────────────────────────────
 *  Este é o ÚNICO arquivo que a maioria das pessoas precisa alterar. Mude os
 *  textos, datas, links e caminhos de imagem abaixo e o site inteiro atualiza.
 *
 *  Fotos: coloque suas imagens em  src/../public/images/  e referencie-as
 *  como  'images/sua-foto.jpg'. As faixas de fotos (photoBands) aparecem como
 *  tiras decorativas entre as seções — cada faixa é uma lista de imagens.
 * ─────────────────────────────────────────────────────────────────────────
 */

export interface EventDetail {
  title: string;
  // Bootstrap Icons ('bi-heart') ou Font Awesome, com o estilo junto ('fa-solid fa-wine-glass').
  icon: string;
  time: string;
  venue: string;
  address: string;
  mapUrl: string; // Link do Google Maps, ou '' para esconder o botão
  note?: string;
}

export interface ScheduleItem {
  time: string;
  title: string;
  description: string;
  icon: string;
}

/**
 * Faixas de fotos exibidas entre as seções da página. Cada faixa é uma lista
 * de caminhos de imagem, ex.: ['images/01.jpg', 'images/02.jpg']. As faixas são
 * distribuídas, em ordem, nos espaços entre as seções (veja home-page).
 */
export type PhotoBand = string[];

export interface PixGift {
  name: string;
  description: string;
  icon: string;
  value: number; // valor em reais, ex.: 12 ou 12.5
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteConfig {
  partnerOne: string;
  partnerTwo: string;
  /** Título curto combinado usado na aba do navegador e no menu, ex.: "A & B" */
  monogram: string;
  hashtag: string;

  /** Data/hora ISO da cerimônia — alimenta a contagem regressiva. Mantenha o T + hora. */
  weddingDateISO: string;
  displayDate: string;
  displayTime: string;
  location: string;
  invitationLine: string;

  heroImage: string; // 'images/hero.jpg' — deixe '' para um degradê elegante

  story: {
    heading: string;
    /** A narrativa da história do casal — cada item é um parágrafo. */
    paragraphs: string[];
  };

  events: EventDetail[];
  schedule: ScheduleItem[];
  photoBands: PhotoBand[];

  rsvp: {
    intro: string;
    deadline: string;
    googleFormUrl: string; // cole aqui o link de compartilhamento do seu Google Forms
  };

  /** Dados do recebedor usados para gerar o código Pix Copia e Cola. */
  pix: {
    chave: string;
    nome: string;
    cidade: string;
  };

  registry: {
    intro: string;
    /** Mensagem exibida na página de presentes para envio de Pix avulso. */
    directPixNote: string;
    gifts: PixGift[];
  };

  /** Envio do cartão pelo checkout (formulário Web3Forms, sem backend). */
  card: {
    /** Access key do Web3Forms (https://web3forms.com), vinculada ao e-mail de destino. */
    web3formsAccessKey: string;
  };

  travel: {
    intro: string;
    items: EventDetail[];
  };

  faqs: FaqItem[];

  footerMessage: string;
}

// Todas as fotos do casamento, em ordem (images/01.jpg … images/35.jpg).
const ALL_PHOTOS: string[] = Array.from(
  { length: 35 },
  (_, i) => `images/${String(i + 1).padStart(2, '0')}.jpg`,
);

// Gera uma faixa com TODAS as fotos, começando na foto `start` (1-based) e
// dando a volta. Assim cada faixa mostra todas as fotos, só que com um offset
// diferente — e a rolagem contínua faz todas passarem.
const bandFrom = (start: number): string[] => {
  const i = start - 1;
  return [...ALL_PHOTOS.slice(i), ...ALL_PHOTOS.slice(0, i)];
};

export const siteConfig: SiteConfig = {
  partnerOne: 'Ariane',
  partnerTwo: 'Rodrigo',
  monogram: 'A & R',
  hashtag: '#ArianeERodrigo2027',

  weddingDateISO: '2027-03-12T18:30:00',
  displayDate: 'Sexta-feira, 12 de março de 2027',
  displayTime: 'Às dezoito horas e trinta',
  location: 'São Paulo - SP, Brasil',
  invitationLine: 'Junto de suas famílias, convidam você para celebrar o seu casamento',

  heroImage: '', // ex.: 'images/hero.jpg'

  story: {
    heading: 'Nossa História',
    paragraphs: [
      'A gente se conheceu como não se espera conhecer alguém com quem vai se casar. A gente se conheceu como aqueles segredos que a vida guarda bem escondidos, pra serem revelados na hora ideal. A gente se conheceu num Carnaval que não era Carnaval, em fevereiro de 2021. A pandemia ainda estava ali, mas já trazia uma trégua pros nossos corações saudosos de gente, de risadas e de vida! Saudosos do mar! E assim, nos conhecemos! Rumo à praia, Ju de motorista, Rayssa de copilota, e fomos em direção à praia de Itaguaré, do ladinho de Riviera.',
      'Nesse dia, nos tornamos amigos e a nossa amizade só cresceu! Cresceu forte e desinteressada. Do jeito que grandes amizades se mantêm. O Ro se tornou aluno de dança da Nani, formaram um grupo de amigos. E assim, nós dois, juntos, fizemos novos amigos, viajamos, dançamos, cantamos, e demos boas risadas! Nos ajudamos um bom tanto também.',
      'E como tudo muda o tempo todo, a vida mudou em 2023. Diante de um convite desinteressado de jantar, a fim de provar a nova receita do Ro, entre conversas, vinhos, risadas e jogos de tarô, demos nosso primeiro beijo. Primeiro beijo, que viria acompanhado de tantos outros, e de tanto por vir! Até chegarmos aqui, hoje, escrevendo nossa história pra vocês.',
      'Hoje, moramos juntos na nossa casa. Temos um quebra-cabeça montado, café passado, um pé de lavanda, uma iogurteira e a Ginga, dormindo com a cabeça apoiada no nosso sapato enquanto toma sol. Temos vida acontecendo! Obrigado por fazerem parte de nossas vidas, e serem testemunhas da nossa amizade e do nosso amor.',
    ],
  },

  events: [
    {
      title: 'Cerimônia & Festa',
      icon: 'bi-heart',
      time: '18h30 – 01h00',
      venue: 'Mansão Capricho',
      address: 'Avenida Nova Cantareira, 4238 — Tucuruvi, São Paulo - SP, 02340-001',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=Mans%C3%A3o+Capricho+-+Avenida+Nova+Cantareira+4238+Tucuruvi+S%C3%A3o+Paulo',
      note: 'Recepção, cerimônia, jantar e festa — tudo no mesmo local.',
    },
  ],

  schedule: [
    { time: '18h30', title: 'Recepção & Cerimônia', description: 'O momento em que dizemos "sim"', icon: 'bi-heart' },
    { time: '20h00', title: 'Jantar', description: 'Um jantar à mesa com discursos.', icon: 'bi-egg-fried' },
    { time: '21h00', title: 'Festa', description: 'Música e dança a noite toda.', icon: 'bi-stars' },
    { time: '01h00', title: 'Encerramento', description: 'Encerramento da celebração.', icon: 'bi-moon-stars' },
  ],

  // Uma faixa por espaço entre as seções (7 espaços). Cada faixa contém todas
  // as fotos, rolando devagar para a esquerda, mas começando em uma foto
  // diferente. Os números de início pulam pela lista para variar as vizinhas.
  photoBands: [
    bandFrom(1),
    bandFrom(21),
    bandFrom(6),
    bandFrom(26),
    bandFrom(11),
    bandFrom(31),
    bandFrom(16),
  ],

  rsvp: {
    intro:
      'Seria uma honra ter você celebrando conosco. Por favor, avise-nos se poderá comparecer.',
    deadline: 'Por favor, confirme até 31 de dezembro de 2026',
    googleFormUrl: 'https://forms.gle/MZpizzP6NKrX9uoaA', // ← cole aqui o link do seu Google Forms
  },

  pix: {
    chave: '+5511933383357',
    nome: 'Rodrigo Anater',
    cidade: 'Sao Paulo',
  },

  registry: {
    intro:
      'Sua presença já é o maior presente. Mas, se desejar nos presentear, preparamos algumas opções de contribuição via Pix.',
    directPixNote:
      'Para enviar outros valores, sem a seleção de presente, você pode fazer um Pix direto para 11933383357 (Rodrigo Chioca Anater).',
    gifts: [
      { name: 'Uma boa garrafa de vinho', description: 'Para celebrar bons tempos', icon: 'fa-solid fa-wine-glass', value: 200 },
      // { name: 'Uma garrafa de vinho', description: 'Para celebrar... tempos', icon: 'fa-solid fa-wine-bottle', value: 40 },
      { name: 'Um novo disco pra nossa vitrola', description: 'Aceitamos recomendação de música', icon: 'fa-solid fa-compact-disc', value: 250 },
      { name: 'Um jantar romântico', description: 'À luz de velas', icon: 'fa-solid fa-utensils', value: 300 },
      
      { name: 'Passagens para Chapecó', description: 'Para visitar Salgado Filho, nós dois e a Ginga (só ida)', icon: 'bi-airplane', value: 900 },
      { name: 'Passagens para Araçatuba', description: 'Para visitar Guararapes, nós dois de Buser (ida e volta)', icon: 'bi-bus-front', value: 600 },
      { name: 'Creche da Ginga', description: 'Mensalidade da creche pra 1x por semana', icon: 'fa-solid fa-shield-dog', value: 500 },
      
      { name: 'Ingressos Museu do Louvre', description: 'Um pouco de cultura na nossa lua de mel', icon: 'fa-solid fa-building-columns', value: 400  },
      { name: 'Ingresso London Eye', description: 'Um pouco de diversão na nossa lua de mel', icon: 'gm-attractions', value: 500 },
      { name: 'Passeio pelos canais de Amsterdã', description: 'Um pouco de romance na nossa lua de mel', icon: 'fa-solid fa-sailboat', value: 300 },
      
      { name: 'Café da manhã caprichado', description: 'Para se recuperar na manhã pós-casamento', icon: 'fa-solid fa-mug-hot', value: 100 },
      { name: 'Day Spa para os noivos', description: 'Para se recuperar na tarde pós-casamento', icon: 'fa-solid fa-spa', value: 750 },
      // { name: 'Jantar?', description: '?', icon: 'fa-solid fa-spa', value: 400 },
      // { name: '2 Pastéis do Manoel', description: 'De palmito e queijo - sempre um sucesso', icon: 'fa-solid fa-cheese', value: 20 },

      { name: 'Aula de Cerâmica', description: 'Pra ter mais canecas "bonitas"', icon: 'fa-solid fa-mug-saucer', value: 800 },      

      { name: 'Investimento Estúdio Ariane Batistela', description: 'Um merchan é sempre bom', icon: 'fa-regular fa-house', value: 1000 },
      // { name: 'Ingresso para o jogo do Grêmio', description: 'Pra chorar ou pra sorrir', icon: 'fa-solid fa-futbol', value: 150 },
      { name: 'Máquina de Lavar Louças', description: 'Porque ninguém é de ferro', icon: 'fa-solid fa-sink', value: 2000 },
      { name: 'Robô Aspirador de Pó', description: 'Para viver no futuro', icon: 'fa-solid fa-robot', value: 1500 },
      
    ],
  },

  card: {
    web3formsAccessKey: '3054b242-ef88-41a9-a1e7-afed36780f5b', // ← cole aqui a access key do Web3Forms (https://web3forms.com)
  },

  // Não exibido no momento: a seção de Hospedagem está comentada em
  // home-page.component.ts e no menu (navbar.component.ts). Os dados abaixo
  // ficam guardados para quando ela voltar.
  travel: {
    intro: 'Vindo de fora da cidade? Aqui estão alguns lugares que recomendamos para a sua estadia.',
    items: [
      {
        title: 'Hotel Bellavista',
        icon: 'bi-building',
        time: 'A partir de €140 / noite',
        venue: 'A 10 minutos do local',
        address: 'Piazza Centrale 3, Toscana, Itália',
        mapUrl: 'https://maps.google.com',
        note: 'Mencione nossos nomes para uma tarifa especial de grupo.',
      },
      {
        title: 'La Casa Verde B&B',
        icon: 'bi-cup-hot',
        time: 'A partir de €90 / noite',
        venue: 'A 15 minutos do local',
        address: 'Via dei Fiori 22, Toscana, Itália',
        mapUrl: 'https://maps.google.com',
        note: 'Uma pousada aconchegante, de administração familiar.',
      },
    ],
  },

  faqs: [
    {
      question: 'O que devo vestir?',
      answer:
        'O traje é social ou esporte fino. Lembre-se de vir confortável. A cerimônia e a recepção acontecem parcialmente ao ar livre, mas o resto do evento é em ambiente fechado.',
    },
    {
      question: 'Posso levar um acompanhante?',
      answer:
        'Devido ao espaço limitado, só conseguimos acomodar os convidados nomeados no seu convite.',
    },
    {
      question: 'Há estacionamento?',
      answer:
        'Sim, há estacionamento com manobrista no local, com valor de R$30,00 por veículo. Lembrando que haverá bar liberado, então, caso planeje beber, dê preferência a chamar um táxi ou um carro de aplicativo.',
    },
    {
      question: 'Que horas devo chegar?',
      answer:
        'Por favor, procure chegar um pouco antes das 18h30, horário em que a cerimônia começa.',
    },
    {
      question: 'Outras dúvidas',
      answer:
        'Pode nos perguntar diretamente no WhatsApp (11) 93338-3357',
    }
  ],

  footerMessage: 'Mal podemos esperar para celebrar com você.',
};

// Dados do recebedor Pix ficam imutáveis em tempo de execução: nem o código do
// app nem o console do navegador conseguem sobrescrever a chave/nome/cidade.
Object.freeze(siteConfig.pix);
Object.freeze(siteConfig);
