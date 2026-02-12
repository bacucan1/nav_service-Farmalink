import { ISearchStrategy } from '../strategies/ISearchStrategy';
import { ExactMatchStrategy } from '../strategies/ExactMatchStrategy';
import { PartialMatchStrategy } from '../strategies/PartialMatchStrategy';
import { CategoryStrategy } from '../strategies/CategoryStrategy';
import { FuzzyStrategy } from '../strategies/FuzzyStrategy';
import { StrategyType } from '../types';

export class SearchFactory {
  private static readonly strategies: Record<string, ISearchStrategy> = {
    exact:    new ExactMatchStrategy(),
    partial:  new PartialMatchStrategy(),
    category: new CategoryStrategy(),
    fuzzy:    new FuzzyStrategy(),
  };

  static create(type: StrategyType = 'partial'): ISearchStrategy {
    if (type === 'auto') return this.strategies['partial'];
    return this.strategies[type] ?? this.strategies['partial'];
  }

  static getAll(): ISearchStrategy[] {
    return Object.values(this.strategies);
  }

  static getAvailableTypes(): StrategyType[] {
    return Object.keys(this.strategies) as StrategyType[];
  }
}