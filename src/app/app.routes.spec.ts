import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { Router, provideRouter, withComponentInputBinding, withRouterConfig } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { SENDEROS } from './datos/senderos';
import { Config } from './servicios/config';
import { Favoritos } from './servicios/favoritos';

describe('Rutas de Senderos', () => {
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          routes,
          withComponentInputBinding(),
          withRouterConfig({ paramsInheritanceStrategy: 'always' }),
        ),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    backend = TestBed.inject(HttpTestingController);
  });

  // Navega y responde a mano las peticiones HTTP del catálogo
  async function ir(url: string) {
    const harness = await RouterTestingHarness.create();
    let lista = false;
    const navegacion = harness.navigateByUrl(url).finally(() => (lista = true));
    while (!lista) {
      await new Promise((r) => setTimeout(r));
      backend.match('/datos/senderos.json').forEach((req) => req.flush(SENDEROS));
    }
    await navegacion;
    TestBed.tick();
    backend.match('/datos/senderos.json').forEach((req) => req.flush(SENDEROS));
    await TestBed.inject(ApplicationRef).whenStable();
    return harness;
  }

  it('redirige a no-encontrada si el sendero no existe', async () => {
    const harness = await ir('/senderos/volcan-perdido');
    expect(TestBed.inject(Router).url).toBe('/no-encontrada');
    expect(harness.routeNativeElement?.textContent).toContain('no existe');
  });

  it('pone el título de cada ruta', async () => {
    TestBed.inject(Favoritos).alternar('laguna-condor');
    await ir('/favoritos');
    expect(TestBed.inject(Title).getTitle()).toBe('Mis favoritos');
  });

  it('sin favoritos redirige a la lista con aviso', async () => {
    await ir('/favoritos');
    expect(TestBed.inject(Router).url).toBe('/senderos?aviso=sin-favoritos');
  });

  it('/ayuda redirige a /guia', async () => {
    await ir('/ayuda');
    expect(TestBed.inject(Router).url).toBe('/guia');
  });

  it('/admin sin sesión manda al login', async () => {
    await ir('/admin');
    expect(TestBed.inject(Router).url).toBe('/login?volver=%2Fadmin');
  });

  it('sin beta, /mapa-3d cae en la página no encontrada', async () => {
    const harness = await ir('/mapa-3d');
    expect(harness.routeNativeElement?.textContent).toContain('no existe');
  });

  it('con beta, /mapa-3d muestra la página', async () => {
    TestBed.inject(Config).activarBeta();
    const harness = await ir('/mapa-3d');
    expect(harness.routeNativeElement?.textContent).toContain('Mapa 3D');
  });

  it('la URL guarda el orden: primero la Cascada Escondida', async () => {
    const harness = await ir('/senderos?orden=distancia');
    const primero = harness.routeNativeElement?.querySelector('h3');
    expect(primero?.textContent).toContain('Cascada Escondida');
  });
});
