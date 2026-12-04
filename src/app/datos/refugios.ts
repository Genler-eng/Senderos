import { Refugio } from '../modelos/refugio';

export const REFUGIOS: Refugio[] = [
  {
    id: 'refugio-frailejon',
    nombre: 'Refugio Frailejón',
    capacidad: 20,
    senderoId: 'laguna-condor',
    tieneAgua: true,
    servicios: ['camas', 'cocina'],
  },
  {
    id: 'refugio-roca-roja',
    nombre: 'Refugio Roca Roja',
    capacidad: 12,
    senderoId: 'canon-viento',
    tieneAgua: false,
    servicios: ['camas', 'baños'],
  },
];
