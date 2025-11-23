import type { NextPage } from 'next';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { ChangeEvent, FormEvent, useState } from 'react';
import { Menu } from '../componentes/Menu';
import ControleLivros from '../classes/controle/ControleLivros';
import ControleEditora from '../classes/controle/ControleEditora';
import Livro from '../classes/modelo/Livro';
import styles from '../styles/Home.module.css';

const controleLivros = new ControleLivros();
const controleEditora = new ControleEditora();

const LivroDados: NextPage = () => {
  const router = useRouter();

  const opcoes = controleEditora.getEditoras().map((editora) => ({
    value: editora.codEditora,
    text: editora.nome
  }));

  const [titulo, setTitulo] = useState('');
  const [resumo, setResumo] = useState('');
  const [autores, setAutores] = useState('');
  const [codEditora, setCodEditora] = useState(opcoes[0]?.value ?? 0);

  const tratarCombo = (evento: ChangeEvent<HTMLSelectElement>) => {
    setCodEditora(Number(evento.target.value));
  };

  const incluir = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    const autoresVetor = autores.split('\n').map((autor) => autor.trim()).filter((autor) => autor.length > 0);
    const livro = new Livro('', codEditora, titulo, resumo, autoresVetor);

    controleLivros.incluir(livro).then(() => router.push('/LivroLista'));
  };

  return (
    <div className={styles.container}>
      <Head>
        <title>Novo Livro</title>
      </Head>
      <Menu />
      <main className={`${styles.main} container`}>
        <h1 className={styles.title}>Dados do Livro</h1>
        <form onSubmit={incluir} className="w-100" style={{ maxWidth: '700px' }}>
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
    </div>
  );
};

export default LivroDados;
