import { Component, computed, inject, input } from '@angular/core';
import { TarjetaSendero } from '../../componentes/tarjeta-sendero/tarjeta-sendero';
import { Catalogo } from '../../servicios/catalogo';

@Component({
  selector: 'app-por-region',
  imports: [TarjetaSendero],
  templateUrl: './por-region.html',
})
export class PorRegion {
  readonly region = input.required<string>();
  private readonly catalogo = inject(Catalogo);

  protected readonly visibles = computed(() =>
    this.catalogo
      .todos()
      .filter((s) => s.region.toLowerCase().replaceAll(' ', '-') === this.region()),
  );
}
