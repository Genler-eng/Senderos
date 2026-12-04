import { cambiosGuard, ConCambios } from './cambios-guard';

function ejecutar(componente: ConCambios) {
  return cambiosGuard(componente, {} as never, {} as never, {} as never);
}

describe('cambiosGuard', () => {
  afterEach(() => vi.restoreAllMocks());

  it('pregunta antes de salir si hay cambios', () => {
    const confirmar = vi.spyOn(window, 'confirm').mockReturnValue(false);
    expect(ejecutar({ tieneCambios: () => true })).toBe(false);
    expect(confirmar).toHaveBeenCalled();
  });

  it('deja salir sin preguntar si no hay cambios', () => {
    const confirmar = vi.spyOn(window, 'confirm');
    expect(ejecutar({ tieneCambios: () => false })).toBe(true);
    expect(confirmar).not.toHaveBeenCalled();
  });
});
