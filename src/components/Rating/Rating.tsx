import styles from "./Rating.module.scss";
import type { RatingProps } from "./Rating.types";

const Rating = ({onNumberClick, ratingField}:RatingProps) => {

    const onClick = (rating:number, e:React.MouseEvent<HTMLSpanElement, MouseEvent>) => {
        const element = e.target as HTMLSpanElement;
        element.classList.add(styles.Coloured)
        
        switch(ratingField) {
            case "Food":
                console.log('FOOD_RATED rating:', rating);
                onNumberClick({type: 'FOOD_RATED', food: rating});
                break;
            case "Service":
                console.log('Service_RATED rating:', rating);
                onNumberClick({type:'SERVICE_RATED', service: rating});
                break;
            case "Ambience":
                console.log('ambi_RATED rating:', rating);
                onNumberClick({type: 'AMBIENCE_RATED', ambience: rating});
                break;
            case "Cleanliness":
                console.log('clean_RATED rating:', rating);
                onNumberClick({type: 'CLEANLINESS_RATED', cleanliness: rating});
                break;
        }
    }

    return(
    <div className={styles.Rate}>
        <span onClick={(e) => onClick(1.0, e)}>1</span>
        <span onClick={(e) => onClick(2.0, e)}>2</span>
        <span onClick={(e) => onClick(3.0, e)}>3</span>
        <span onClick={(e) => onClick(4.0, e)}>4</span>
        <span onClick={(e) => onClick(5.0, e)}>5</span>
    </div>
    )
}

export default Rating;