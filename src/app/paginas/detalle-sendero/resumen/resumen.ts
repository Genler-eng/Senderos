import { Component, computed, inject, input } from '@angular/core';
import { Catalogo } from '../../../servicios/catalogo';
import { Refugios } from '../../../servicios/refugios';

@Component({
  selector: 'app-resumen',
  templateUrl: './resumen.html',
})
export class Resumen {
  readonly id = input.required<string>();
  private readonly catalogo = inject(Catalogo);
  protected readonly refugios = inject(Refugios);

  protected readonly sendero = computed(() => this.catalogo.buscar(this.id()));
  protected readonly cercanos = computed(() => this.refugios.porSendero(this.id()));
}
