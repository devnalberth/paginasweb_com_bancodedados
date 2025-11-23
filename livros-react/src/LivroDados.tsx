import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ControleLivros from './controle/ControleLivros';
import ControleEditora from './controle/ControleEditora';
import Livro from './modelo/Livro';

const controleLivro = new ControleLivros();
const controleEditora = new ControleEditora();

export default function LivroDados() {
  const opcoes = controleEditora.getEditoras().map((editora) => ({
    value: editora.codEditora,
    text: editora.nome
  }));

  const [titulo, setTitulo] = useState('');
  const [resumo, setResumo] = useState('');
  const [autores, setAutores] = useState('');
  const [codEditora, setCodEditora] = useState(opcoes[0]?.value ?? 0);

  const navigate = useNavigate();

  const tratarCombo = (evento: React.ChangeEvent<HTMLSelectElement>) => {
    setCodEditora(Number(evento.target.value));
  };

  const incluir = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    const autoresVetor = autores.split('\n').map((autor) => autor.trim()).filter((autor) => autor.length > 0);
    const livro = new Livro('', codEditora, titulo, resumo, autoresVetor);

    controleLivro.incluir(livro).then(() => navigate('/'));
  };

  return (
    <main className="container mt-4">
      <h1>Dados do Livro</h1>
      <form onSubmit={incluir}>
        <div className="mb-3">
          <label className="form-label">Título</label>
          <input type="text" className="form-control" value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Resumo</label>
          <textarea className="form-control" value={resumo} onChange={(e) => setResumo(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Editora</label>
          <select className="form-select" value={codEditora} onChange={tratarCombo}>
            {opcoes.map((opcao) => (
              <option key={opcao.value} value={opcao.value}>
                {opcao.text}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Autores (1 por linha)</label>
          <textarea className="form-control" value={autores} onChange={(e) => setAutores(e.target.value)} />
        </div>
        <button type="submit" className="btn btn-primary">
          Salvar Dados
        </button>
      </form>
    </main>
  );
}
