import styles from "./ErrorMessage.module.scss";
import type { SpanProps } from "./ErrorMessage.types";

const ErrorMessage = ({children, ...props}:SpanProps) => {
    return(
        <span className={styles.ErrorMessage} {...props}>{children}</span>
    )
}

export default ErrorMessage;