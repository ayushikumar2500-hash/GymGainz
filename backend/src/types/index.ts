export interface Exercise {
    name: string;
    sets: number;
    reps: number;
    weight: number;
}

export interface Split {
    name: string;
    exercises: Exercise[];
}

export interface User {
    username: string;
    email: string;
    splits: Split[];
}