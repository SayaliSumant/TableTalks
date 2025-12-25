import styles from "./Button.module.scss";
import type { ButtonProps } from "./Button.types";

const Button = ({children, ...props}:ButtonProps) => {
    return <button className={styles.Button} {...props}>{children}</button>
}

export default Button;