import { config, linkWhatsapp } from '../config'

const links = [
  { href: '#beneficios', rotulo: 'Benefícios' },
  { href: '#processo', rotulo: 'Como funciona' },
  { href: '#preco', rotulo: 'Preço' },
  { href: '#duvidas', rotulo: 'Dúvidas' },
]

export function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#topo" className="logo">
          <span className="logo__marca">&lt;/&gt;</span>
          {config.marca}
        </a>
        <nav className="nav" aria-label="Principal">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.rotulo}
            </a>
          ))}
        </nav>
        <a className="botao botao--pequeno" href={linkWhatsapp()} target="_blank" rel="noreferrer">
          Orçamento
        </a>
      </div>
    </header>
  )
}
