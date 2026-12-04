import { Service, signal } from '@angular/core';

export interface Salida {
  senderoId: string;
  responsable: string;
  correo: string;
  personas: number;
}

@Service()
export class Salidas {
  private readonly lista = signal<Salida[]>([]);
  readonly agendadas = this.lista.asReadonly();

  agendar(salida: Salida): void {
    this.lista.update((l) => [...l, salida]);
  }
}
