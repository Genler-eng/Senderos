import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Favoritos } from './servicios/favoritos';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly titulo = signal('Senderos');
  protected readonly club = signal('Club de Montaña Cumbre');
  protected readonly anio = signal(2026);
  protected readonly favoritos = inject(Favoritos);
}
