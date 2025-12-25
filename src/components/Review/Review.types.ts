export interface Review {
    id: string;
    name: string;
    rating: number;
    message: string;
}

export interface ReviewProps extends Review {}