import styles from './not-found.module.css'

export default function NotFound() {
  return (
    <main className={styles.overlay} role="main" aria-labelledby="not-found-title">
      <section className={styles.content}>
        <span className={styles.code}>404</span>
        <h1 id="not-found-title" className={styles.title}>
          Page Not Found
        </h1>
        <p className={styles.description}>
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
      </section>
    </main>
  )
}
