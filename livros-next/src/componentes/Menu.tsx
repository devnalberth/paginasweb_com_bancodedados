import Link from 'next/link';

export function Menu() {
  return (
    <header className="w-100">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" href="/LivroLista">
            Livraria Next
          </Link>
          <div className="collapse navbar-collapse show">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link" href="/LivroLista">
                  Catálogo
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" href="/LivroDados">
                  Novo Livro
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
