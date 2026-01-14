export class FetchMarketDataError extends Error {
  constructor(message: string) {
    super(`FetchMarketDataError: ${message}`);
    this.name = 'FetchMarketDataError';
  }

  static withSymbol(symbol: string, message: string): FetchMarketDataError {
    return new FetchMarketDataError(
      `Error related to symbol: ${symbol}. ${message}`,
    );
  }
}
