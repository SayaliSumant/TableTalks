import Button from "../Button/Button";
import styles from "./DeleteModal.module.scss";
import type { DeleteModalProps } from "./DeleteModal.types";

const Delete = ({onNoClick, onYesClick}:DeleteModalProps) => {
    
    return(
        <div className={styles.Modal}>
            <div className={styles.Delete}>
                <h2>Are you sure?</h2>
                <div className="Actions">
                    <Button onClick={onYesClick}>Yes</Button>
                    <Button onClick={onNoClick}>No</Button>
                </div>
            </div>
        </div>
    )
}

export default Delete;