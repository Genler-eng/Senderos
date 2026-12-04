import { Routes } from '@angular/router';
import { Contacto } from './paginas/contacto/contacto';
import { Acerca } from './paginas/acerca/acerca';
import { DetalleSendero } from './paginas/detalle-sendero/detalle-sendero';
import { Resumen } from './paginas/detalle-sendero/resumen/resumen';
import { GuiaSeguridad } from './paginas/guia-seguridad/guia-seguridad';
import { Inicio } from './paginas/inicio/inicio';
import { ListaSenderos } from './paginas/lista-senderos/lista-senderos';
import { Login } from './paginas/login/login';
import { Mapa3d } from './paginas/mapa3d/mapa3d';
import { MisFavoritos } from './paginas/mis-favoritos/mis-favoritos';
import { NoEncontrada } from './paginas/no-encontrada/no-encontrada';
import { PorRegion } from './paginas/por-region/por-region';
import { betaGuard } from './guardas/beta-guard';
import { cambiosGuard } from './guardas/cambios-guard';
import { favoritosGuard } from './guardas/favoritos-guard';
import { sesionGuard } from './guardas/sesion-guard';
import { senderoResolver } from './resolvers/sendero-resolver';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Senderos · Inicio' },
  { path: 'senderos', component: ListaSenderos, title: 'Todos los senderos' },
  {
    path: 'senderos/:id',
    component: DetalleSendero,
    title: 'Detalle del sendero',
    resolve: { sendero: senderoResolver },
    children: [
      { path: '', redirectTo: 'resumen', pathMatch: 'full' },
      { path: 'resumen', component: Resumen },
      {
        path: 'opiniones',
        loadComponent: () => import('./paginas/detalle-sendero/opiniones/opiniones'),
      },
      { path: 'mapa', loadComponent: () => import('./paginas/detalle-sendero/mapa/mapa') },
      { path: 'fotos', loadComponent: () => import('./paginas/detalle-sendero/fotos/fotos') },
      {
        path: 'planear',
        loadComponent: () =>
          import('./paginas/detalle-sendero/planear/planear').then((m) => m.Planear),
        canDeactivate: [cambiosGuard],
      },
    ],
  },
  { path: 'regiones/:region', component: PorRegion, title: 'Senderos por región' },
  {
    path: 'favoritos',
    component: MisFavoritos,
    title: 'Mis favoritos',
    canActivate: [favoritosGuard],
  },
  { path: 'acerca', component: Acerca, title: 'Acerca del club' },
  { path: 'guia', component: GuiaSeguridad, title: 'Guía de seguridad' },
  {
    path: 'contacto',
    component: Contacto,
    title: 'Contacto',
    canDeactivate: [cambiosGuard],
  },
  { path: 'login', component: Login, title: 'Acceso para guías' },
  {
    path: 'admin',
    canActivate: [sesionGuard],
    loadChildren: () => import('./admin/admin.routes'),
  },
  { path: 'mapa-3d', component: Mapa3d, title: 'Mapa 3D (beta)', canMatch: [betaGuard] },
  { path: 'inicio', redirectTo: '', pathMatch: 'full' },
  { path: 'ayuda', redirectTo: 'guia', pathMatch: 'full' },
  { path: 'club', redirectTo: 'acerca', pathMatch: 'full' },
  // siempre al final: atrapa cualquier URL sin coincidencia (también /no-encontrada)
  { path: '**', component: NoEncontrada, title: 'Página no encontrada' },
];
