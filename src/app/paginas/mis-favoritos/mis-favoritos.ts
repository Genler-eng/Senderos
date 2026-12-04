import { Component, computed, inject } from '@angular/core';
import { TarjetaSendero } from '../../componentes/tarjeta-sendero/tarjeta-sendero';
import { Catalogo } from '../../servicios/catalogo';
import { Favoritos } from '../../servicios/favoritos';

@Component({
  selector: 'app-mis-favoritos',
  imports: [TarjetaSendero],
  templateUrl: './mis-favoritos.html',
})
export class MisFavoritos {
  protected readonly favoritos = inject(Favoritos);
  private readonly catalogo = inject(Catalogo);
  protected readonly guardados = computed(() =>
    this.catalogo.todos().filter((s) => this.favoritos.esFavorito(s.id)),
  );
}
