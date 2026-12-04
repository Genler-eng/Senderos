import { httpResource } from '@angular/common/http';
import { Service, computed } from '@angular/core';
import { Refugio } from '../modelos/refugio';

@Service()
export class Refugios {
  private readonly recurso = httpResource<Refugio[]>(() => '/datos/refugios.json', {
    defaultValue: [],
  });

  readonly todos = computed(() => (this.recurso.hasValue() ? this.recurso.value() : []));
  readonly cargando = this.recurso.isLoading;
  readonly error = this.recurso.error;

  porSendero(id: string): Refugio[] {
    return this.todos().filter((r) => r.senderoId === id);
  }
}
