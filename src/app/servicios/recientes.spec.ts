import { TestBed } from '@angular/core/testing';
import { Recientes } from './recientes';

describe('Recientes', () => {
  it('guarda los 3 últimos sin repetir', () => {
    const recientes = TestBed.inject(Recientes);
    ['a', 'b', 'c', 'a', 'd'].forEach((id) => recientes.visitar(id));
    expect(recientes.lista()).toEqual(['d', 'a', 'c']);
  });

  it('limpiar vacía la lista', () => {
    const recientes = TestBed.inject(Recientes);
    recientes.visitar('a');
    expect(recientes.hay()).toBe(true);
    recientes.limpiar();
    expect(recientes.hay()).toBe(false);
  });
});
