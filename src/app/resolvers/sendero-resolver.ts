import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { Sendero } from '../modelos/sendero';

export const senderoResolver: ResolveFn<Sendero> = (route) => {
  const http = inject(HttpClient);
  const router = inject(Router);
  const id = route.paramMap.get('id');
  const aNoEncontrada = () => new RedirectCommand(router.parseUrl('/no-encontrada'));

  return http.get<Sendero[]>('/datos/senderos.json').pipe(
    map((lista) => lista.find((s) => s.id === id) ?? aNoEncontrada()),
    catchError(() => of(aNoEncontrada())),
  );
};
