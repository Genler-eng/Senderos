import { TestBed } from '@angular/core/testing';
import { REFUGIOS } from '../../datos/refugios';
import { TarjetaRefugio } from './tarjeta-refugio';

describe('TarjetaRefugio', () => {
  it('muestra el nombre del refugio', async () => {
    const fixture = TestBed.createComponent(TarjetaRefugio);
    fixture.componentRef.setInput('refugio', REFUGIOS[0]);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Refugio Frailejón');
    expect(fixture.nativeElement.textContent).toContain('Con agua');
  });

  it('no dice «Con agua» si el refugio no tiene', async () => {
    const fixture = TestBed.createComponent(TarjetaRefugio);
    fixture.componentRef.setInput('refugio', REFUGIOS[1]);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).not.toContain('Con agua');
  });
});
