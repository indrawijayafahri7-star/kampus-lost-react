import FeatureCard from "./FeatureCard";
const fitur = [
  {
    id: 1,
    judul: "Cari Barang",
    deskripsi:
      "Gunakan filter untuk menemukan barang hilang atau barang yang sudah ditemukan.",
  },
  {
    id: 2,
    judul: "Lapor Barang",
    deskripsi:
      "Laporkan barang hilang atau barang ditemukan melalui satu formulir sederhana.",
  },
  {
    id: 3,
    judul: "Riwayat Laporan",
    deskripsi:
      "Pantau laporan yang pernah kamu buat melalui halaman profil.",
  },
];

function FeatureSection() {
  return (
    <section className="features">
      {fitur.map((item) => (
        <FeatureCard
          key={item.id}
          judul={item.judul}
          deskripsi={item.deskripsi}
        />
      ))}
    </section>
  );
}

export default FeatureSection;
