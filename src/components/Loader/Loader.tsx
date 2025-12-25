import styles from "./Loader.module.scss";
import type { LoaderProps } from "./Loader.types";

const Loader = ({text}:LoaderProps) => {
    return (
        <span className={styles.Loader}>{text}</span>
    )
}

export default Loader;