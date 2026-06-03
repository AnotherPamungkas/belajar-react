function Hero({ itemKeranjang }) {
  const namaToko = "Aji Mart";

  return (
    <section className="hero-section">
      <div>
        <h1>Selamat datang di toko {namaToko}</h1>

        <p>Kami menyediakan kebutuhan anda sehari hari</p>
      </div>

      <p>Jumlah Item di Keranjang: {itemKeranjang}</p>
    </section>
  );
}

export default Hero;
