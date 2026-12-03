import type { IconeNome } from './components/Icone'

export type Beneficio = { titulo: string; texto: string; icone: IconeNome }
export type Etapa = { titulo: string; texto: string; prazo: string }
export type Oferta = {
  titulo: string
  destaque: string
  descricao: string
  itens: string[]
  botao: string
  mensagem: string
  principal?: boolean
}
export type Pergunta = { pergunta: string; resposta: string }

export const beneficios: Beneficio[] = [
  {
    icone: 'raio',
    titulo: 'Carrega em segundos',
    texto: 'Página leve e otimizada. Visitante não espera, e o Google gosta de sites rápidos.',
  },
  {
    icone: 'celular',
    titulo: 'Feita para o celular',
    texto: 'A maioria dos seus clientes chega pelo celular. O layout é pensado primeiro para a tela pequena.',
  },
  {
    icone: 'chat',
    titulo: 'Contato em um toque',
    texto: 'Botão de WhatsApp e formulário que levam o visitante direto para uma conversa com você.',
  },
  {
    icone: 'cadeado',
    titulo: 'Tudo no seu nome',
    texto: 'Domínio, hospedagem e código ficam com você. Sem fidelidade e sem ficar preso a ninguém.',
  },
]

export const etapas: Etapa[] = [
  {
    titulo: 'Conversa e briefing',
    texto: 'Entendo seu negócio, seu público e o que a página precisa vender.',
    prazo: 'Dia 1',
  },
  {
    titulo: 'Design e desenvolvimento',
    texto: 'Monto a página com seus textos, fotos e identidade visual.',
    prazo: 'Dias 2 a 4',
  },
  {
    titulo: 'Prévia e ajustes',
    texto: 'Você recebe um link para ver no celular e pedir alterações antes de publicar.',
    prazo: 'Dias 5 e 6',
  },
  {
    titulo: 'No ar no seu domínio',
    texto: 'Publico com https, configuro o domínio e entrego o código e um guia de acessos.',
    prazo: 'Até o dia 7',
  },
]

export const ofertas: Oferta[] = [
  {
    titulo: 'Sua Site',
    destaque: '4 seções',
    descricao: 'Tudo o que um pequeno negócio precisa para ser encontrado e receber contatos.',
    itens: [
      'Ex.: apresentação, serviços, depoimentos e contato',
      'Layout feito para o celular',
      'Botão de WhatsApp em destaque',
      'Domínio e https configurados',
      'Pronta em até 7 dias',
    ],
    botao: 'Pedir orçamento',
    mensagem: 'Olá! Quero uma Site de 4 seções para o meu negócio.',
    principal: true,
  },
  {
    titulo: 'Precisa de mais?',
    destaque: '+ seções extras',
    descricao: 'Cada seção a mais tem um valor fixo e baixo. Você paga só pelo que usar.',
    itens: [
      'Galeria de fotos ou portfólio',
      'Cardápio ou tabela de preços',
      'Perguntas frequentes',
      'Mapa, endereço e horários',
      'Equipe, parceiros ou certificações',
    ],
    botao: 'Montar minha página',
    mensagem: 'Olá! Quero um site com algumas seções extras.',
  },
]

export const perguntas: Pergunta[] = [
  {
    pergunta: 'Quanto custa?',
    resposta:
      'O preço é fixo e baixo, pensado para pequenos negócios. A página padrão tem 4 seções e você pode adicionar seções extras, cada uma com valor fixo. Me chama no WhatsApp que te passo o valor na hora.',
  },
  {
    pergunta: 'Preciso ter domínio e hospedagem?',
    resposta:
      'Não precisa ter antes. Eu te guio para registrar o domínio no seu nome (cerca de R$ 40 por ano no Registro.br) e criar a hospedagem. Assim tudo fica sob seu controle.',
  },
  {
    pergunta: 'Como funciona o pagamento?',
    resposta:
      'Pagamento único: 50% para começar e 50% na aprovação, antes de publicar. Aceito Pix ou cartão de crédito em link de pagamento seguro.',
  },
  {
    pergunta: 'Quanto tempo leva?',
    resposta:
      'No máximo 7 dias, contando a partir do recebimento dos textos, fotos e logotipo.',
  },
  {
    pergunta: 'Eu escrevo os textos?',
    resposta:
      'Você me passa as informações do seu negócio e eu organizo na página. Se precisar de textos mais elaborados, combinamos à parte.',
  },
  {
    pergunta: 'Posso alterar o site depois?',
    resposta:
      'Sim. O código e as contas ficam no seu nome, então qualquer desenvolvedor pode alterar. Se quiser que eu faça, é só pedir um orçamento avulso. Não tem mensalidade nem fidelidade.',
  },
]
