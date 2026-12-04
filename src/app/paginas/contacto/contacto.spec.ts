import { TestBed } from '@angular/core/testing';
import { Contacto } from './contacto';

describe('Contacto', () => {
  it('avisa si el mensaje es muy corto', async () => {
    const fixture = TestBed.createComponent(Contacto);
    await fixture.whenStable();
    const texto = fixture.nativeElement.querySelector('textarea');
    texto.value = 'Hola';
    texto.dispatchEvent(new Event('input'));
    texto.dispatchEvent(new Event('blur'));
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Escribe al menos 20 caracteres');
  });
});
