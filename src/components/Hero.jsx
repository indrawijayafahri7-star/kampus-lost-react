function Hero({ onPilihMenu }) {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Temukan kembali barangmu di kampus.</h1>

        <p>
          Kampus Lost membantu mahasiswa mencari barang hilang
          dan melaporkan barang yang ditemukan di lingkungan kampus.
        </p>

        <div className="actions">
          <button
            className="btn"
            onClick={() => onPilihMenu("Cari Barang")}
          >
            Cari Barang
          </button>

          <button
            className="btn secondary"
            onClick={() => onPilihMenu("Lapor Barang")}
          >
            Lapor Barang
          </button>
        </div>
      </div>

      <div className="hero-box">
        <span>Ilustrasi Lost &amp; Found</span>
      </div>
    </section>
  );
}

export default Hero;
