function ProductCard ({ nama, harga, stok, tambahKeranjang }) {
    return (
        <div className="card">
            <h2>{nama}</h2>

            <p>Harga Rp. {harga.toLocaleString()}</p>

            {
                stok > 0 
                ? (
                    <p className="tersedia">Tersedia</p>
                )
                :
                (
                    <p className="habis">
                        Stok Habis 
                    </p>
                )
            }

            {
                stok > 0 && (
                    <button onClick={tambahKeranjang}>
                        Tambah ke Keranjang 
                    </button>   
                )
            }
        </div>
    )
}

export default ProductCard;