import { Component, inject, input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Sendero } from '../../modelos/sendero';

@Component({
  selector: 'app-detalle-sendero',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './detalle-sendero.html',
  styleUrl: './detalle-sendero.css',
})
export class DetalleSendero {
  // Lo entrega el resolver de la ruta (resolve: { sendero: senderoResolver })
  readonly sendero = input.required<Sendero>();
  private readonly router = inject(Router);

  protected volver(): void {
    const dificultad = this.sendero().dificultad;
    this.router.navigate(['/senderos'], { queryParams: { dificultad } });
  }

  protected volverCortos(): void {
    this.router.navigate(['/senderos'], { queryParams: { orden: 'distancia' } });
  }
}
