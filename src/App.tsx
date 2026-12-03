import { Header } from './components/Header'
import { Hero } from './components/Hero'
import {
  Beneficios,
  BotaoFlutuante,
  Chamada,
  Duvidas,
  Preco,
  Processo,
  Rodape,
} from './components/Secoes'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Beneficios />
        <Processo />
        <Preco />
        <Duvidas />
        <Chamada />
      </main>
      <Rodape />
      <BotaoFlutuante />
    </>
  )
}
