import { TestBed } from '@angular/core/testing';
import { Favoritos } from './favoritos';

describe('Favoritos', () => {
  it('agrega y quita un sendero', () => {
    const favoritos = TestBed.inject(Favoritos);
    favoritos.alternar('laguna-condor');
    expect(favoritos.total()).toBe(1);
    favoritos.alternar('laguna-condor');
    expect(favoritos.esFavorito('laguna-condor')).toBe(false);
  });
});
