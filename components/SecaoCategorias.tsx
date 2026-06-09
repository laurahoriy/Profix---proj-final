import Image from 'next/image'
import styles from './SecaoCategorias.module.css'

const categorias = [
  {
    nome: 'Informática',
    icone: '/assets/icone-informatica.png',
    slug: 'informatica',
  },
  {
    nome: 'Redes',
    icone: '/assets/icone-redes.png',
    slug: 'redes',
  },
  {
    nome: 'Elétrica',
    icone: '/assets/icone-eletrica.png',
    slug: 'eletrica',
  },
  {
    nome: 'Hardware',
    icone: '/assets/icone-hardware.png',
    slug: 'hardware',
  },
]

export default function SecaoCategorias() {
  return (
    <section id="categorias" className={styles.secao}>
      <div className={styles.grade}>
        {categorias.map((categoria) => (
          <a key={categoria.slug} href="#" className={styles.cartao}>
            <div className={styles.circulo}>
              <img
                src={categoria.icone}
                alt={categoria.nome}
                width={56}
                height={56}
                className={styles.icone}
              />
            </div>
            <span className={styles.nome}>{categoria.nome}</span>
          </a>
        ))}
      </div>
    </section>
  )
}