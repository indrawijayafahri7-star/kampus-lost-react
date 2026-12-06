function FeatureCard({ judul, deskripsi }) {
  return (
    <article className="feature-card">
      <h3>{judul}</h3>
      <p>{deskripsi}</p>
    </article>
  );
}

export default FeatureCard;
