import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { REFUGIOS } from '../datos/refugios';
import { Refugios } from './refugios';

describe('Refugios', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
  });

  it('carga la lista y filtra por sendero', () => {
    const servicio = TestBed.inject(Refugios);
    const backend = TestBed.inject(HttpTestingController);
    TestBed.tick();
    backend.expectOne('/datos/refugios.json').flush(REFUGIOS);
    TestBed.tick();
    expect(servicio.todos().length).toBe(2);
    expect(servicio.porSendero('laguna-condor').length).toBe(1);
  });

  it('con error 500 queda vacío y marca el error', () => {
    const servicio = TestBed.inject(Refugios);
    const backend = TestBed.inject(HttpTestingController);
    TestBed.tick();
    backend
      .expectOne('/datos/refugios.json')
      .flush('fallo', { status: 500, statusText: 'Server Error' });
    TestBed.tick();
    expect(servicio.error()).toBeTruthy();
    expect(servicio.todos()).toEqual([]);
  });
});
