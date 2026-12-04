import { Component, signal } from '@angular/core';
import {
  FormField,
  FormRoot,
  email,
  form,
  maxLength,
  minLength,
  required,
} from '@angular/forms/signals';
import { ConCambios } from '../../guardas/cambios-guard';

const VACIO = { nombre: '', correo: '', mensaje: '' };

@Component({
  selector: 'app-contacto',
  imports: [FormField, FormRoot],
  templateUrl: './contacto.html',
})
export class Contacto implements ConCambios {
  protected readonly enviado = signal(false);
  protected readonly modelo = signal({ ...VACIO });
  protected readonly contacto = form(
    this.modelo,
    (campo) => {
      required(campo.nombre, { message: 'Escribe tu nombre' });
      required(campo.correo, { message: 'El correo es obligatorio' });
      email(campo.correo, { message: 'Ese correo no es válido' });
      required(campo.mensaje, { message: 'Cuéntanos qué necesitas' });
      minLength(campo.mensaje, 20, { message: 'Escribe al menos 20 caracteres' });
      maxLength(campo.mensaje, 500, { message: 'Máximo 500 caracteres' });
    },
    {
      submission: {
        action: async (f) => {
          this.enviado.set(true);
          f().reset({ ...VACIO });
        },
      },
    },
  );

  tieneCambios(): boolean {
    return this.contacto().dirty();
  }
}
