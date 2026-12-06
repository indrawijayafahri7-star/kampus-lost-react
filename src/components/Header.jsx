function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <a className="logo" href="#beranda">
          Kampus Lost
        </a>

        <div className="nav-links">
          <a href="#cari">Cari Barang</a>
          <a href="#lapor">Lapor Barang</a>
          <a className="profile-btn" href="#profil">
            Profil
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Header;
