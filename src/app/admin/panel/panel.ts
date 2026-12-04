import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Config } from '../../servicios/config';
import { Sesion } from '../../servicios/sesion';

@Component({
  selector: 'app-panel',
  imports: [RouterLink],
  templateUrl: './panel.html',
})
export class Panel {
  protected readonly sesion = inject(Sesion);
  protected readonly config = inject(Config);
}
