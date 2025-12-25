import styles from "./Input.module.scss";
import type { InputProps } from "./Input.types";

const Input = (props:InputProps) => {
    return <input className={styles.Input} {...props}/>
}

export default Input;