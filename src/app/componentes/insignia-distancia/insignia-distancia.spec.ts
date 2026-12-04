import { TestBed } from '@angular/core/testing';
import { InsigniaDistancia } from './insignia-distancia';

describe('InsigniaDistancia', () => {
  it('marca 14 km como larga', async () => {
    const fixture = TestBed.createComponent(InsigniaDistancia);
    fixture.componentRef.setInput('km', 14);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Larga · 14 km');
  });

  it('marca 6 km como media', async () => {
    const fixture = TestBed.createComponent(InsigniaDistancia);
    fixture.componentRef.setInput('km', 6);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Media · 6 km');
  });
});
