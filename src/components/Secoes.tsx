import { config, linkWhatsapp } from '../config'
import { beneficios, etapas, ofertas, perguntas } from '../data'
import { Icone, IconeWhatsapp } from './Icone'

export function Beneficios() {
  return (
    <section className="secao" id="beneficios">
      <div className="container">
        <p className="etiqueta">Por que ter uma Site</p>
        <h2>Um site pensado para uma coisa: fazer o cliente entrar em contato, gerando valor e visibilidade para seu negócio.</h2>
        <div className="grade-4">
          {beneficios.map((b) => (
            <article key={b.titulo} className="cartao">
              <div className="cartao__icone">
                <Icone nome={b.icone} />
              </div>
              <h3>{b.titulo}</h3>
              <p>{b.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Processo() {
  return (
    <section className="secao secao--escura" id="processo">
      <div className="container">
        <p className="etiqueta">Como funciona</p>
        <h2>Do primeiro contato ao site no ar, sem dor de cabeça.</h2>
        <ol className="etapas">
          {etapas.map((e, i) => (
            <li key={e.titulo} className="etapa">
              <span className="etapa__numero">{String(i + 1).padStart(2, '0')}</span>
              <span className="etapa__prazo">{e.prazo}</span>
              <h3>{e.titulo}</h3>
              <p>{e.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Preco() {
  return (
    <section className="secao" id="preco">
      <div className="container">
        <p className="etiqueta">Preço</p>
        <h2>Preço baixo de verdade, sem mensalidade.</h2>
        <div className="grade-2">
          {ofertas.map((o) => (
            <article key={o.titulo} className={`plano${o.principal ? ' plano--destaque' : ''}`}>
              {o.principal && <span className="plano__selo">Pagamento único</span>}
              <h3>{o.titulo}</h3>
              <p className="plano__preco">{o.destaque}</p>
              <p className="plano__descricao">{o.descricao}</p>
              <ul>
                {o.itens.map((item) => (
                  <li key={item}>
                    <Icone nome="check" tamanho={18} /> {item}
                  </li>
                ))}
              </ul>
              <a
                className={`botao${o.principal ? '' : ' botao--secundario'}`}
                href={linkWhatsapp(o.mensagem)}
                target="_blank"
                rel="noreferrer"
              >
                {o.botao}
              </a>
            </article>
          ))}
        </div>
        <p className="nota">
          Você paga uma vez e a página é sua. O domínio (cerca de R$ 40/ano) fica no seu nome e é pago
          direto por você.
        </p>
      </div>
    </section>
  )
}

export function Duvidas() {
  return (
    <section className="secao secao--suave" id="duvidas">
      <div className="container container--estreito">
        <p className="etiqueta">Dúvidas frequentes</p>
        <h2>Perguntas que todo cliente faz.</h2>
        <div className="faq">
          {perguntas.map((q) => (
            <details key={q.pergunta}>
              <summary>{q.pergunta}</summary>
              <p>{q.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Chamada() {
  return (
    <section className="chamada">
      <div className="container chamada__inner">
        <div>
          <h2>Vamos colocar seu negócio na internet?</h2>
          <p>Me conte sobre seu negócio. O orçamento é gratuito e sem compromisso.</p>
        </div>
        <a className="botao botao--claro" href={linkWhatsapp()} target="_blank" rel="noreferrer">
          <IconeWhatsapp /> Falar no WhatsApp
        </a>
      </div>
    </section>
  )
}

export function Rodape() {
  return (
    <footer className="rodape">
      <div className="container rodape__inner">
        <span>
          © {new Date().getFullYear()} {config.marca} · {config.cidade}
        </span>
        <div className="rodape__links">
          <a href={`mailto:${config.email}`}>{config.email}</a>
        </div>
      </div>
    </footer>
  )
}

export function BotaoFlutuante() {
  return (
    <a
      className="flutuante"
      href={linkWhatsapp()}
      target="_blank"
      rel="noreferrer"
      aria-label="Conversar no WhatsApp"
    >
      <IconeWhatsapp tamanho={28} />
    </a>
  )
}
