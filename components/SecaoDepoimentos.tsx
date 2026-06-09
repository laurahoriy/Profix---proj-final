import styles from './SecaoDepoimentos.module.css'

const depoimentos = [
  {
    texto:
      'Fui muito bem atendida, o profissional foi muito educado e fez um trabalho de qualidade. Valeu a pena, orçamento grátis e não é careiro.',
    servico: 'Serviço de Formatação',
    autor: 'Ana Paula',
    local: 'Contratou um Técnico em São Paulo, SP',
  },
  {
    texto:
      'Os profissionais são pessoas dedicadas com seus serviços. Tudo o que é pedido é feito da maneira como foi pedido. Aprovado!',
    servico: 'Serviço de Assistência',
    autor: 'Bruno Freitas',
    local: 'Contratou uma Assistência em Curitiba, PR',
  },
  {
    texto:
      'Uma excelente profissional, pontual e acima de tudo confiável. Foi bastante educada e atenciosa com o trabalho, recomendo.',
    servico: 'Serviço de Diarista',
    autor: 'Renata Figueiredo',
    local: 'Contratou uma Técnica em Rio de Janeiro, RJ',
  },
]

export default function SecaoDepoimentos() {
  return (
    <section className={styles.secao}>
      <div className={styles.cabecalho}>
        <h2 className={styles.titulo}>Quem contratou um profix recomenda</h2>
        <p className={styles.subtitulo}>São milhões de clientes e profissionais felizes</p>
      </div>

      <div className={styles.grade}>
        {depoimentos.map((dep, i) => (
          <div key={i} className={styles.cartao}>
            <span className={styles.aspas}>&ldquo;</span>
            <p className={styles.texto}>{dep.texto}</p>
            <div className={styles.rodape}>
              <p className={styles.servico}>{dep.servico}</p>
              <p className={styles.autor}>{dep.autor}</p>
              <p className={styles.local}>{dep.local}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}