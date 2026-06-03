import { useState } from "react";
import Navbar from "./components/Navbar";
import "./App.css";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import { data } from "./utils/data";
import ProductCard from "./components/ProductCard";

function App() {
  const [keranjang, setKeranjang] = useState(0);

  const products = data();

  function handlerTambahKeranjang(id) {
    setKeranjang(keranjang + 1)
    alert(`Berhasil menambahkan produk dengan id ${id}`);
  }
  return (
    <>
      <Navbar />
      <Hero itemKeranjang={keranjang}/>

      <h2>Daftar Produk</h2>

      {
        products.map((product) => {
          return (
            <ProductCard 
              key={product.id}
              nama={product.nama}
              harga={product.harga}
              stok={product.stok}
              tambahKeranjang={() => handlerTambahKeranjang(product.id)}
            />
          )
        })
      }

      <Footer />
    </>
  );
}

export default App;
