import Image from 'next/image'
import styles from './Rodape.module.css'

export default function Rodape() {
  return (
    <footer className={styles.rodape}>
      <div className={styles.logo}>
        <Image
          src="/assets/logo.png"
          alt="Profix"
          width={180}
          height={72}
          style={{ objectFit: 'contain' }}
        />
      </div>

      <div className={styles.contato}>
        <a href="mailto:profixsupport@email.com" className={styles.linha}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={styles.iconeContato}>
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <polyline points="2,4 12,13 22,4" />
          </svg>
          profixsupport@email.com
        </a>

        <a href="tel:+551234567890" className={styles.linha}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={styles.iconeContato}>
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.1 1.18 2 2 0 012.11 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" />
          </svg>
          (12)34567-8910
        </a>

        <p className={styles.direitos}>
          ©2026, Profix LTDA. — Itapetininga/SP – Brasil
        </p>
      </div>
    </footer>
  )
}