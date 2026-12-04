import { httpResource } from '@angular/common/http';
import { Component, input, signal } from '@angular/core';
import { NuevaOpinion } from '../../../componentes/nueva-opinion/nueva-opinion';
import { Opinion } from '../../../modelos/opinion';

interface OpinionNueva {
  autor: string;
  texto: string;
  estrellas: number;
}

@Component({
  selector: 'app-opiniones',
  imports: [NuevaOpinion],
  templateUrl: './opiniones.html',
})
export default class Opiniones {
  readonly id = input.required<string>();

  protected readonly opiniones = httpResource<Opinion[]>(
    () => `/datos/opiniones/${this.id()}.json`,
    { defaultValue: [] },
  );
  protected readonly nuevas = signal<OpinionNueva[]>([]);

  protected agregar(o: OpinionNueva): void {
    this.nuevas.update((lista) => [...lista, o]);
  }
}
