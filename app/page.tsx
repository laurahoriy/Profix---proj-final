import Navbar from '@/components/Navbar'
import SecaoHero from '@/components/SecaoHero'
import SecaoCategorias from '@/components/SecaoCategorias'
import SecaoDepoimentos from '@/components/SecaoDepoimentos'
import SecaoPedidosFrequentes from '@/components/SecaoPedidosFrequentes'
import Rodape from '@/components/Rodape'

export default function PaginaInicial() {
  return (
    <main>
      <Navbar />
      <SecaoHero />
      <SecaoCategorias />
      <SecaoDepoimentos />
      <SecaoPedidosFrequentes />
      <Rodape />
    </main>
  )
}