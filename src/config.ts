// Edite aqui seus dados. Tudo no site é preenchido a partir deste arquivo.
export const config = {
  nome: 'Cassimiro',
  marca: 'Cassimiro.dev',
  cidade: 'Brasil',
  // Só números: código do país (55) + DDD + número. Ex.: 5511987654321
  whatsapp: '5551998132423',
  email: 'contato@seudominio.com.br',
  mensagemWhatsapp: 'Olá! Vi seu site e quero um para o meu negócio.',
}

export const linkWhatsapp = (mensagem: string = config.mensagemWhatsapp) =>
  `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(mensagem)}`
