import { Component, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-fotos',
  templateUrl: './fotos.html',
  styleUrl: './fotos.css',
})
export default class Fotos {
  readonly id = input.required<string>();
  private readonly sanitizer = inject(DomSanitizer);

  // Marcadores de posición (SVG generado aquí, sin imágenes externas)
  protected readonly fotos = [1, 2, 3].map((n) => ({
    alt: `Foto ${n} del sendero`,
    src: this.sanitizer.bypassSecurityTrustUrl(this.marcador(n)),
  }));

  private marcador(n: number): string {
    const colores = ['#9ccfb0', '#cfd8a8', '#a8c4cf'];
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160">` +
      `<rect width="240" height="160" fill="${colores[n - 1]}"/>` +
      `<text x="120" y="88" text-anchor="middle" font-size="20" fill="#234">Foto ${n}</text></svg>`;
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }
}
