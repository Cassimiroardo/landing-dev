import foto from '../assets/foto.webp'
import { config, linkWhatsapp } from '../config'
import { Icone, IconeWhatsapp } from './Icone'

export function Hero() {
  return (
    <section className="hero" id="topo">
      <div className="container hero__grid">
        <div>
          <p className="etiqueta">Sites para pequenos e médios negócios</p>
          <h1>
            Seu negócio visível e com <span className="destaque">credibilidade</span> na internet.
          </h1>
          <p className="hero__texto">
            Crio Sites rápidos, bonitos e feitos para o celular e computador, com botão de WhatsApp e tudo
            registrado no seu nome.
            <br/>
            Preço facilitado e pronto em até 7 dias.
          </p>
          <div className="hero__acoes">
            <a className="botao" href={linkWhatsapp()} target="_blank" rel="noreferrer">
              <IconeWhatsapp /> Pedir orçamento
            </a>
            <a className="botao botao--secundario" href="#preco">
              O que está incluso <Icone nome="seta" tamanho={18} />
            </a>
          </div>
          <ul className="hero__provas">
            <li>
              <Icone nome="check" tamanho={18} /> Sem mensalidade
            </li>
            <li>
              <Icone nome="check" tamanho={18} /> Pronta em até 7 dias
            </li>
          </ul>
        </div>

        <div className="retrato">
          <div className="retrato__circulo" aria-hidden="true" />
          <img
            className="retrato__foto"
            src={foto}
            alt={`Foto de ${config.nome}`}
            width={900}
            height={900}
          />
        </div>
      </div>
    </section>
  )
}
