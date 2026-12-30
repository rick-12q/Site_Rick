// CENTRAL DE CONTEÚDO
// Textos, contatos e projetos ficam aqui. Os planos ficam no arquivo planos.json, na raiz do repositório.

export const profile = {
  name: 'Luiz Henrique',
  location: 'Sorocaba, SP',
  instagram: 'https://www.instagram.com/lhcm._/',
  instagramLabel: '@lhcm._',
  agency: 'https://www.instagram.com/somosid_/',
  agencyLabel: '@somosid_',
  whatsapp: '5515996988669', // DDI + DDD + número, só dígitos
  whatsappLabel: '(15) 99698-8669',
  url: 'https://rick-12q.github.io/Site_Rick/'
};

export const messages = {
  geral: 'Olá, Luiz! Vi seu site e quero conversar sobre um projeto.',
  plano: nome => `Olá, Luiz! Vi seu site e quero saber mais sobre o plano ${nome}.`,
  projeto: nome => `Olá, Luiz! Vi o projeto ${nome} no seu site e quero algo nessa linha.`
};

// PROJETOS
// As imagens ficam em public/images/projetos com o nome  id-1-d.webp (computador) e id-1-m.webp (celular).
// Cada cena tem uma legenda e o ponto por onde a tela "entra" para chegar à próxima:
//   d: [x, y] no computador e m: [x, y] no celular, de 0 (esquerda/topo) a 1 (direita/base).
export const projects = [
  {
    id: 'stefanelli', name: 'Visual Refinado', area: 'Arquitetura', kind: 'Escritórios de arquitetura',
    text: 'Um site refinado, com um visual a ==altura da sua marca==.',
    url: '', // o site está fora do ar; preencha para o botão "Visitar o site" aparecer
    scenes: [
      { title: 'A foto recebe', text: 'A obra ocupa a tela inteira antes de qualquer explicação.', d: [.83, .42], m: [.74, .3] },
      { title: 'Três portas de entrada', text: 'Residencial, comercial e corporativo. Cada cliente acha o seu caminho.', d: [.29, .45], m: [.5, .62] },
      { title: 'Filtro por tipo de obra', text: 'A galeria se reorganiza no toque, sem recarregar a página.', d: [.5, .33], m: [.5, .42] },
      { title: 'Ficha completa', text: 'Materiais, metragem e escopo ao lado da foto.', d: [.31, .47], m: [.5, .15] }
    ]
  },
  {
    id: 'nathalia', name: 'Visual Limpo', area: 'Médicos', kind: 'Saúde',
    text: 'Sites com um visual mais limpo, ouvindo sempre ^^o cliente^^.',
    url: 'https://rick-12q.github.io/Site_Dra_Nathalia/',
    scenes: [
      { title: 'Título com foto dentro', text: 'A especialidade é a primeira coisa que se lê, preenchida com textura de pele.', d: [.8, .46], m: [.5, .66] },
      { title: 'Tratamentos em carrossel', text: 'Os cuidados passam em fila, e cada cartão leva direto ao detalhe.', d: [.53, .47], m: [.47, .5] },
      { title: 'Busca de tratamentos', text: 'Filtro por área e pesquisa pelo nome, tudo na mesma tela.', d: [.2, .87], m: [.5, .72] },
      { title: 'A clínica antes da visita', text: 'O paciente conhece o espaço e já sabe como chegar.', d: [.5, .82], m: [.5, .7] }
    ]
  },
  {
    id: 'id', name: 'Visual criativo', area: 'Agências de publicidade', kind: 'Social media e audiovisual',
    text: 'Um site repleto de animações e criatividade, com uma plataforma de clientes própria.',
    url: 'https://rick-12q.github.io/ID_WEBSITE/',
    scenes: [
      { title: 'As fundadoras na frente', text: 'Quem atende aparece logo na abertura, sem banco de imagem.', d: [.76, .78], m: [.42, .3] },
      { title: 'Serviço por necessidade', text: 'O visitante diz o que precisa e a página mostra o serviço certo.', d: [.3, .82], m: [.5, .8] },
      { title: 'A jornada em oito passos', text: 'O processo da agência vira uma linha que dá para percorrer.', d: [.78, .4], m: [.8, .22] },
      { title: 'A letra conta a história', text: 'As iniciais das fundadoras se encaixam no logotipo.', d: [.78, .5], m: [.4, .5] }
    ]
  },
  {
    id: 'auditoria', name: 'Auditoria de sites', area: 'Auditoria de sites', kind: 'Sistema próprio e autoral',
    text: 'Sistema moderno e diferencial, ==testa o site inteiro== e escreve o pedido de correção de cada erro.', url: '',
    scenes: [
      { title: 'Um endereço basta', text: 'O sistema acha sozinho todas as páginas do site.', d: [.28, .48], m: [.5, .78] },
      { title: 'Nota por área', text: 'Desempenho, acessibilidade, SEO e segurança, página por página.', d: [.6, .4], m: [.5, .5] },
      { title: 'Correção pronta', text: 'Cada problema vira um pedido claro, com a página e o trecho exato.', d: [.5, .5], m: [.5, .5] }
    ]
  },
  {
    id: 'cardapio', name: 'Plataforma para acompanhamento', kind: 'Sistema próprio e autoral', concept: true,
    text: 'Plataforma completa para você acompanhar de perto a evolução do ==seu site== e ter a possibilidade de enviar ==suas preferências== em todo o processo.', url: '',
    scenes: [
      { title: 'Tudo de cada cliente num lugar', text: 'Etapa, pendências e lembretes da semana numa tela só.', d: [.42, .2], m: [.5, .22] },
      { title: 'Comentário no ponto exato', text: 'Clica na parte do site e escreve o que mudar ali.', d: [.62, .22], m: [.5, .2] },
      { title: 'O que mudar, em quadro', text: 'Cada pedido vai de a fazer até feito.', d: [.3, .18], m: [.5, .16] },
      { title: 'O cliente acompanha', text: 'Um link mostra a etapa e as páginas, sem senha.', d: [.8, .35], m: [.5, .78] }
    ]
  },
  {
    id: 'agenda', name: 'Visual imponente', kind: 'Escritórios de advocacia', concept: true,
    text: 'Site com visual imponente, trazendo ^^posicionamento^^ para o seu negócio.', url: '',
    scenes: [
      { title: 'O calendário é a capa', text: 'Quem entra já vê quando pode ir.', d: [.855, .35], m: [.735, .748] },
      { title: 'Horário escolhido', text: 'A mensagem de reserva sai escrita, com dia e hora.', d: [.72, .35], m: [.4, .47] }
    ]
  },
  {
    id: 'orbe', name: 'O visual que ==você== sonhar', kind: 'Você pode sonhar com o visual que quiser.', concept: true,
    text: 'Você pode ==sonhar== com o site que quiser, eu estou aqui para realizar este sonho.', url: '',
    scenes: [
      { title: 'O produto no centro', text: 'Nada disputa atenção com o que está à venda.', d: [.5, .5], m: [.5, .5] },
      { title: 'A rolagem explica', text: 'Cada movimento mostra uma qualidade do produto.', d: [.65, .5], m: [.75, .5] }
    ]
  }
];
