import { VoteStrategy } from './VoteStrategy';

/**
 * A superclass to handle the strategy defined in the classes that implement it
 */
export class VoteContext {
    private strategy: VoteStrategy | null = null;

    /**
     * A method that sets a particular strategy to use for executing a vote
     * @param strategy 
     */
    setStrategy(strategy: VoteStrategy) {
        this.strategy = strategy;
    }

    /**
     * A method that executes the voting logic in the input strategy parameter
     * @returns the voting result
     */
    async executeStrategy() {
        if (!this.strategy) {
        throw new Error('No strategy set');
        }
        const result = await this.strategy.execute();
        console.log("executed strat:", result);
        return result;
    }
}
