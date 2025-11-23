import type { NextPage } from 'next';
import Head from 'next/head';
import { useEffect, useState } from 'react';
import { Menu } from '../componentes/Menu';
import ControleLivros from '../classes/controle/ControleLivros';
import ControleEditora from '../classes/controle/ControleEditora';
import Livro from '../classes/modelo/Livro';
import styles from '../styles/Home.module.css';

const controleLivros = new ControleLivros();
const controleEditora = new ControleEditora();

const LivroLista: NextPage = () => {
  const [livros, setLivros] = useState<Livro[]>([]);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    if (!carregado) {
      controleLivros.obterLivros().then((retorno) => {
        setLivros(retorno);
        setCarregado(true);
      });
    }
  }, [carregado]);

  const excluir = (codigo: string) => {
    controleLivros.excluir(codigo).then(() => setCarregado(false));
  };

  return (
    <div className={styles.container}>
      <Head>
        <title>Livraria Next</title>
      </Head>
      <Menu />
      <main className={`${styles.main} container`}>
        <h1 className={styles.title}>Catálogo de Livros</h1>
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>Título</th>
              <th>Resumo</th>
              <th>Editora</th>
              <th>Autores</th>
            </tr>
          </thead>
          <tbody>
            {livros.map((livro, index) => (
              <tr key={index}>
                <td>
                  {livro.titulo}
                  <button className="btn btn-danger btn-sm d-block mt-2" onClick={() => excluir(livro.codigo)}>
                    Excluir
                  </button>
                </td>
                <td>{livro.resumo}</td>
                <td>{controleEditora.getNomeEditora(livro.codEditora)}</td>
                <td>
                  <ul>
                    {livro.autores.map((autor, i) => (
                      <li key={i}>{autor}</li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default LivroLista;
