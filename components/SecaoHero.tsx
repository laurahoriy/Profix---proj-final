import Image from 'next/image'
import styles from './SecaoHero.module.css'

export default function SecaoHero() {
  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.conteudo}>
        <h1 className={styles.titulo}>
          Muitos serviços em apenas um lugar.
        </h1>
        <p className={styles.subtitulo}>
          Encontre profissionais e contrate serviços para seus problemas de tecnologia.
        </p>
        <a href="#categorias" className={styles.botao}>
          Ver serviços
        </a>
      </div>

      <div className={styles.imagemWrapper}>
        <Image
          src="/assets/tecnico-mascote.png"
          alt="Técnico Profix"
          width={450}
          height={480}
          style={{ objectFit: 'contain', display: 'block' }}
          priority
        />
      </div>
    </section>
  )
}