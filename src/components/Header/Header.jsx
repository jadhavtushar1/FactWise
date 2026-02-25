import './Header.css';

export function Header() {
  return (
    <header className="header" role="banner">
      <div className="header__inner">
        <h1 className="header__title">FactWise Dashboard</h1>
        <p className="header__subtitle">Employee overview</p>
      </div>
    </header>
  );
}
