export default function ProductCard({ title, description, price, imageUrl, inStock }) {
    return (
        <div className="product-card">
            <img className="product-image" src={imageUrl} />
            <h2 className="product-title">{title}</h2>
            <p className="product-description"  > {description}</p>
            <p className="product-price">{price}</p>
            <div className={`product-stock ${inStock ? "in-stock" : "out-of-stock"}`}>
                {inStock ? "Raktáron" : "Nincs raktáron"}
            </div>
        </div>
    )
}