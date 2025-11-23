import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Livro } from '@app/livro';
import { Editora } from '@app/editora';
import { ControleEditoraService } from '@app/controle-editora.service';
import { ControleLivrosService } from '@app/controle-livros';

@Component({
  selector: 'app-livro-dados',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './livro-dados.html',
  styleUrls: ['./livro-dados.css'],
})
export class LivroDadosComponent implements OnInit {
  public livro: Livro = new Livro();
  public autoresForm = '';
  public editoras: Array<Editora> = [];
  public salvando = false;
  public erro = '';

  constructor(
    private servEditora: ControleEditoraService,
    private servLivros: ControleLivrosService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.editoras = this.servEditora.getEditoras();
    if (this.editoras.length > 0) {
      this.livro.codEditora = this.editoras[0].codEditora;
    }
  }

  incluir = async (): Promise<void> => {
    if (this.salvando) return;
    this.salvando = true;
    this.erro = '';

    this.livro.autores = this.autoresForm
      .split('\n')
      .map((autor) => autor.trim())
      .filter((autor) => autor.length > 0);

    try {
      const sucesso = await this.servLivros.incluir(this.livro);
      if (!sucesso) {
        throw new Error('Falha ao salvar o livro');
      }
      this.router.navigateByUrl('/lista');
    } catch (error) {
      console.error('Erro ao salvar livro', error);
      this.erro = 'Não foi possível salvar o livro. Verifique os dados e tente novamente.';
    } finally {
      this.salvando = false;
    }
  };
}
