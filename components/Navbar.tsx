'use client'

import Image from 'next/image'
import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <Image
          src="/assets/logo.png"
          alt="Profix"
          width={180}
          height={72}
          style={{ objectFit: 'contain' }}
        />
      </div>
      <ul className={styles.menu}>
        <li><a href="#inicio">Início</a></li>
        <li><a href="#seja-profissional">Seja um profissional</a></li>
        <li><a href="#" className={styles.sair}>Sair</a></li>
      </ul>
    </nav>
  )
}