import { httpResource } from '@angular/common/http';
import { Service, computed } from '@angular/core';
import { Dificultad, Sendero } from '../modelos/sendero';

@Service()
export class Catalogo {
  private readonly recurso = httpResource<Sendero[]>(() => '/datos/senderos.json', {
    defaultValue: [],
  });

  readonly todos = computed(() => (this.recurso.hasValue() ? this.recurso.value() : []));
  readonly cargando = this.recurso.isLoading;
  readonly error = this.recurso.error;
  readonly total = computed(() => this.todos().length);

  porDificultad(nivel: Dificultad): Sendero[] {
    return this.todos().filter((s) => s.dificultad === nivel);
  }

  buscar(id: string): Sendero | undefined {
    return this.todos().find((s) => s.id === id);
  }
}
