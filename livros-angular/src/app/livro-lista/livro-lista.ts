import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControleEditoraService } from '@app/controle-editora.service';
import { ControleLivrosService } from '@app/controle-livros';
import { Livro } from '@app/livro';
import { Editora } from '@app/editora';

@Component({
  selector: 'app-livro-lista',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './livro-lista.html',
  styleUrls: ['./livro-lista.css']
})
export class LivroListaComponent implements OnInit {
  public editoras: Array<Editora> = [];
  public livros: Array<Livro> = [];
  public carregando = true;
  public erro = '';

  constructor(private servEditora: ControleEditoraService, private servLivros: ControleLivrosService) {}

  ngOnInit(): void {
    this.editoras = this.servEditora.getEditoras();
    this.carregarLivros();
  }

  private async carregarLivros(): Promise<void> {
    this.carregando = true;
    this.erro = '';
    try {
      this.livros = await this.servLivros.obterLivros();
    } catch (error) {
      console.error('Falha ao carregar livros', error);
      this.erro = 'Não foi possível carregar os livros. Tente novamente mais tarde.';
    } finally {
      this.carregando = false;
    }
  }

  excluir = async (codigo: string): Promise<void> => {
    this.erro = '';
    try {
      await this.servLivros.excluir(codigo);
      await this.carregarLivros();
    } catch (error) {
      console.error('Erro ao excluir livro', error);
      this.erro = 'Não foi possível excluir o livro. Atualize a página e tente novamente.';
    }
  };

  obterNome = (codEditora: number): string => {
    return this.servEditora.getNomeEditora(codEditora);
  };
}
