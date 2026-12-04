import { Service, signal } from '@angular/core';

@Service()
export class Config {
  private readonly _beta = signal(false);
  readonly beta = this._beta.asReadonly();

  activarBeta(): void {
    this._beta.set(true);
  }

  desactivarBeta(): void {
    this._beta.set(false);
  }
}
