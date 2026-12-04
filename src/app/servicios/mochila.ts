import { Service, computed, signal } from '@angular/core';

export interface Objeto {
  nombre: string;
  listo: boolean;
}

@Service()
export class Mochila {
  private readonly objetos = signal<Objeto[]>([]);
  readonly lista = this.objetos.asReadonly();
  readonly faltan = computed(() => this.objetos().filter((o) => !o.listo).length);

  agregar(nombre: string): void {
    this.objetos.update((lista) => [...lista, { nombre, listo: false }]);
  }

  marcar(nombre: string): void {
    this.objetos.update((lista) =>
      lista.map((o) => (o.nombre === nombre ? { ...o, listo: true } : o)),
    );
  }
}
