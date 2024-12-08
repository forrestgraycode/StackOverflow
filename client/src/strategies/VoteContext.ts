import { VoteStrategy } from './VoteStrategy';

export class VoteContext {
    private strategy: VoteStrategy | null = null;

    setStrategy(strategy: VoteStrategy) {
        this.strategy = strategy;
    }

    async executeStrategy() {
        if (!this.strategy) {
        throw new Error('No strategy set');
        }
        const result = await this.strategy.execute();
        console.log("executed strat:", result);
        return result;
    }
}
