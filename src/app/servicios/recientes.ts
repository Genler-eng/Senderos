import { Service, computed, signal } from '@angular/core';

@Service()
export class Recientes {
  private readonly ids = signal<string[]>([]);
  readonly lista = this.ids.asReadonly();
  readonly hay = computed(() => this.ids().length > 0);

  visitar(id: string): void {
    this.ids.update((ids) => [id, ...ids.filter((x) => x !== id)].slice(0, 3));
  }

  limpiar(): void {
    this.ids.set([]);
  }
}
