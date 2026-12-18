import styles from './Button.module.scss';

function Button({ children, onClick, type="button", variant = "default" }) {
    return (
        <div className={`${styles.buttonWrapper} ${styles[variant] || ''}`}>
            <button className={styles.button} type={type} onClick={onClick}>{children}</button>
            <div className={styles.verticalLine}></div>
        </div>
    );
}

export default Button;
