import { Sendero } from '../modelos/sendero';

// Datos de ejemplo (ficción). La app los pide por HTTP desde public/datos/senderos.json;
// esta copia sirve para las pruebas.
export const SENDEROS: Sendero[] = [
  {
    id: 'laguna-condor',
    nombre: 'Laguna del Cóndor',
    region: 'Páramo Alto',
    distanciaKm: 8.5,
    desnivelM: 420,
    dificultad: 'media',
    descripcion: 'Sube entre frailejones hasta una laguna de aguas oscuras.',
  },
  {
    id: 'cascada-escondida',
    nombre: 'Cascada Escondida',
    region: 'Valle Verde',
    distanciaKm: 4.2,
    desnivelM: 150,
    dificultad: 'baja',
    descripcion: 'Camino de bosque húmedo que termina en una caída de agua.',
  },
  {
    id: 'canon-viento',
    nombre: 'Cañón del Viento',
    region: 'Sierra Roja',
    distanciaKm: 14,
    desnivelM: 980,
    dificultad: 'alta',
    descripcion: 'Travesía larga por paredes rojas donde el viento nunca se detiene.',
  },
  {
    id: 'mirador-niebla',
    nombre: 'Mirador de la Niebla',
    region: 'Valle Verde',
    distanciaKm: 6,
    desnivelM: 310,
    dificultad: 'media',
    descripcion: 'Ascenso corto a un mirador que amanece cubierto de niebla.',
  },
];
