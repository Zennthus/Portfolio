// Para adicionar um projeto, copie o bloco { ... } e altere os campos.
// Campos vazios (github, desafios, imagens) não aparecem na página.
const PROJETOS = [
  {
    nome: 'Contei-Gastos',
    descricao: 'Seus gastos, notas e garantias num só lugar. Ferramenta gratuita e independente que criei sozinho.',
    objetivo: 'Organizar a vida financeira e os comprovantes de compra em um único aplicativo.',
    problema: 'Gastos, contas, notas fiscais e prazos de garantia espalhados e fáceis de perder.',
    funcionalidades: ['Resumo do mês, gastos por categoria e comparação', 'Entradas, gastos e lançamentos recorrentes', 'Contas a vencer', 'Anexo de nota ou comprovante e controle de garantias', 'Login com conta própria', 'Apoio voluntário por Pix com ranking', 'Instalação na tela inicial do celular'],
    tecnologias: ['HTML', 'CSS', 'JavaScript', 'Supabase'],
    imagens: [['assets/img/tela-resumo.webp', 'Resumo'], ['assets/img/tela-gastos.webp', 'Gastos'], ['assets/img/tela-garantias.webp', 'Garantias']],
    nota: 'Telas geradas a partir do código do app, com dados fictícios.',
    demo: 'https://contei-gastos.com.br',
    github: '',
    desafios: ''
  },
  {
    nome: 'MeuPedidoPronto',
    descricao: 'A loja cadastra o pedido e manda um link; o cliente acompanha cada etapa, vê o orçamento e autoriza assinando na tela do celular. Pensado para assistências técnicas e impressão 3D.',
    objetivo: 'Dar à loja um jeito simples de manter o cliente informado e de registrar a autorização do serviço.',
    problema: 'Clientes ligando para saber do conserto e orçamentos aprovados só por conversa, sem registro.',
    funcionalidades: ['Cadastro de pedidos com situação (recebido, analisado, em conserto, pronto, entregue)', 'Link de acompanhamento para o cliente, sem precisar de conta', 'Orçamento com valor, prazo e garantia, e autorização por assinatura no celular', 'Envio de fotos e vídeos ao cliente', 'Várias lojas por conta e modo para impressão 3D', 'Cobrança de assinatura automática com Stripe', 'Login com e-mail e recuperação de senha'],
    tecnologias: ['HTML', 'CSS', 'JavaScript', 'Supabase', 'Cloudflare', 'Stripe'],
    imagens: [['assets/img/tela-pedido-login.webp', 'Login'], ['assets/img/tela-pedido-lista.webp', 'Pedidos'], ['assets/img/tela-pedido-cliente.webp', 'Cliente']],
    nota: 'Telas geradas a partir do código do app, com dados fictícios.',
    demo: 'https://rastreio-conserto.nathanssgusso.workers.dev',
    github: '',
    desafios: ''
  }
];
