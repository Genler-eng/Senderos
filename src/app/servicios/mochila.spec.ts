import { TestBed } from '@angular/core/testing';
import { Mochila } from './mochila';

describe('Mochila', () => {
  it('agregar sube la lista', () => {
    const mochila = TestBed.inject(Mochila);
    mochila.agregar('Agua');
    expect(mochila.lista().length).toBe(1);
    expect(mochila.faltan()).toBe(1);
  });

  it('marcar baja faltan', () => {
    const mochila = TestBed.inject(Mochila);
    mochila.agregar('Agua');
    mochila.agregar('Linterna');
    mochila.marcar('Agua');
    expect(mochila.faltan()).toBe(1);
  });
});
