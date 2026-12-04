import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { Sesion } from '../../servicios/sesion';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
})
export class Login {
  readonly volver = input<string>();
  private readonly sesion = inject(Sesion);
  private readonly router = inject(Router);

  protected entrar(): void {
    this.sesion.iniciar('Guía de montaña');
    this.router.navigateByUrl(this.volver() ?? '/admin');
  }
}
