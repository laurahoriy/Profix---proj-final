import styles from './SecaoPedidosFrequentes.module.css'

const pedidos = [
  {
    categoria: 'Tecnologia e manutenção',
    titulo: 'Formatação',
    avaliacao: 4.9,
    estrelas: 4,
    data: '01 de maio de 2021',
  },
  {
    categoria: 'Tecnologia e manutenção',
    titulo: 'Conserto',
    avaliacao: 5.0,
    estrelas: 5,
    data: '03 de abril de 2021',
  },
  {
    categoria: 'Tecnologia e manutenção',
    titulo: 'Configurações',
    avaliacao: 4.0,
    estrelas: 4,
    data: '05 de junho de 2021',
  },
]

function Estrelas({ quantidade }: { quantidade: number }) {
  return (
    <div className={styles.estrelas}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < quantidade ? styles.estrelaNota : styles.estrelaVazia}>
          ★
        </span>
      ))}
    </div>
  )
}

export default function SecaoPedidosFrequentes() {
  return (
    <section className={styles.secao}>
      <div className={styles.cabecalho}>
        <h2 className={styles.titulo}>Pedidos mais frequentes</h2>
        <p className={styles.subtitulo}>Mais de 10 mil pedidos realizados por dia</p>
      </div>

      <div className={styles.grade}>
        {pedidos.map((pedido, i) => (
          <div key={i} className={styles.cartao}>

            <svg
              className={styles.icone}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <polyline points="8 21 12 17 16 21" />
            </svg>

            <span className={styles.categoria}>{pedido.categoria}</span>
            <h3 className={styles.tituloPedido}>{pedido.titulo}</h3>
            <p className={styles.labelAvaliacao}>Avaliação do cliente</p>

            <div className={styles.avaliacaoRow}>
              <span className={styles.nota}>{pedido.avaliacao.toFixed(1)}</span>
              <Estrelas quantidade={pedido.estrelas} />
            </div>

            <p className={styles.data}>{pedido.data}</p>
          </div>
        ))}
      </div>
    </section>
  )
}