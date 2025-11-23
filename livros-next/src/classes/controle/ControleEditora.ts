export interface Editora {
  codEditora: number;
  nome: string;
}

const editoras: Editora[] = [
  { codEditora: 1, nome: 'Companhia das Letras' },
  { codEditora: 2, nome: 'HarperCollins' },
  { codEditora: 3, nome: 'Rocco' },
  { codEditora: 4, nome: 'Aleph' }
];

export default class ControleEditora {
  getEditoras(): Editora[] {
    return editoras;
  }

  getNomeEditora(codEditora: number): string {
    const editora = editoras.find((item) => item.codEditora === codEditora);
    return editora ? editora.nome : 'Desconhecida';
  }
}
