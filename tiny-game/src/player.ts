export interface Player {
    name: string;
    score: number;
}

export function createPlayer(name: string): Player {
    return {
        name,
        score: 0
    };
}