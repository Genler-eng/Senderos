import { TestBed } from '@angular/core/testing';
import { NuevaOpinion } from './nueva-opinion';

describe('NuevaOpinion', () => {
  it('avisa si la opinión es muy corta', async () => {
    const fixture = TestBed.createComponent(NuevaOpinion);
    await fixture.whenStable();
    const texto = fixture.nativeElement.querySelector('textarea');
    texto.value = 'Bonito';
    texto.dispatchEvent(new Event('input'));
    texto.dispatchEvent(new Event('blur'));
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Usa al menos 10 caracteres');
  });
});
