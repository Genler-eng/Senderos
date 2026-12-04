import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding, withRouterConfig } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    provideRouter(
      routes,
      // entrega :id, ?consulta y datos del resolver como inputs
      withComponentInputBinding(),
      // las pestañas hijas reciben el :id del detalle
      withRouterConfig({ paramsInheritanceStrategy: 'always' }),
    ),
  ],
};
