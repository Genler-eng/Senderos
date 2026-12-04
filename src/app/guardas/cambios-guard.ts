import { CanDeactivateFn } from '@angular/router';

export interface ConCambios {
  tieneCambios(): boolean;
}

export const cambiosGuard: CanDeactivateFn<ConCambios> = (component) => {
  return component.tieneCambios()
    ? confirm('Tienes cambios sin guardar. ¿Seguro que quieres salir?')
    : true;
};
