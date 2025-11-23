import { Injectable } from '@angular/core';
import { Editora } from './editora';

const editoras: Editora[] = [
  { codEditora: 1, nome: 'Companhia das Letras' },
  { codEditora: 2, nome: 'HarperCollins' },
  { codEditora: 3, nome: 'Rocco' },
  { codEditora: 4, nome: 'Aleph' }
];

@Injectable({ providedIn: 'root' })
export class ControleEditoraService {
  getEditoras(): Editora[] {
    return editoras;
  }

  getNomeEditora(codEditora: number): string {
    const editora = editoras.find((item) => item.codEditora === codEditora);
    return editora ? editora.nome : 'Desconhecida';
  }
}
