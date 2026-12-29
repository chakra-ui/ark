import { Format } from '@ark-ui/react/format'
import styles from 'styles/format.module.css'

export const NumberWithUnit = () => {
  return (
    <span className={styles.Value}>
      <Format.Number value={384.4} formatStyle="unit" formatUnit="kilometer" />
    </span>
  )
}
