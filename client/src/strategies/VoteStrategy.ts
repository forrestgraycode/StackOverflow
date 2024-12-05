// src/strategies/VoteStrategy.ts
export interface VoteStrategy {
    execute(): Promise<void>;
}
