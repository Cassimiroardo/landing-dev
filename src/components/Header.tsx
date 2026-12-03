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
        <nav className="nav" aria-label="Principal">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.rotulo}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
