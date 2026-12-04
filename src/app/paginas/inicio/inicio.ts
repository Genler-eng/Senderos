import { Component, inject, signal } from '@angular/core';
import { TarjetaRefugio } from '../../componentes/tarjeta-refugio/tarjeta-refugio';
import { TarjetaSendero } from '../../componentes/tarjeta-sendero/tarjeta-sendero';
import { Catalogo } from '../../servicios/catalogo';
import { Favoritos } from '../../servicios/favoritos';
import { Mochila } from '../../servicios/mochila';
import { Refugios } from '../../servicios/refugios';

@Component({
  selector: 'app-inicio',
  imports: [TarjetaSendero, TarjetaRefugio],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  protected readonly catalogo = inject(Catalogo);
  protected readonly favoritos = inject(Favoritos);
  protected readonly mochila = inject(Mochila);
  protected readonly refugios = inject(Refugios);
  protected readonly reservas = signal(0);

  protected reservar(_id: string): void {
    this.reservas.update((n) => n + 1);
  }
}
