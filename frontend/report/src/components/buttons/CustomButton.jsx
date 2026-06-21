import styles from './CustomButton.module.css'
export default function CustomButton({ text, style = '', handler = () => {}, type = 'submit', disabled = false }) {
  return (
    <button type={type} className={`${styles.button} ${style}`} onClick={handler} disabled={disabled}>
      {text || 'Button'}
    </button>
  )
}
