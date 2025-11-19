export interface MultiplicationQuestion {
    num1: number;
    num2: number;
    answer: number;
    options: number[];
}

export interface QuizResult {
    total: number;
    correct: number;
    wrong: number;
    date: string;
}

export enum AppView {
    DASHBOARD = 'DASHBOARD',
    QUIZ = 'QUIZ',
    STATS = 'STATS',
    AI_TUTOR = 'AI_TUTOR'
}

export interface ChatMessage {
    role: 'user' | 'model';
    text: string;
    isLoading?: boolean;
}

export interface MathFact {
    num1: number;
    num2: number;
}
