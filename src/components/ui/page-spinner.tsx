import styles from "./page-spinner.module.css"

export default function PageSpinner() {
  return (
    <div className={styles.overlay} role="status" aria-label="Loading">
      <span className={styles.spinner} aria-hidden="true" />
    </div>
  )
}
