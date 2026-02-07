import { useEffect, useState } from "react"

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("https://lumoshive-api-furniture.vercel.app/api/products?page=1&limit=8")
      .then(res => res.json())
      .then(data => {
        setProducts(data.products)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  if (loading) return <p className="loading">Loading products...</p>

  return (
    <section className="products">
      <h2>Our Popular Furniture</h2>

      <div className="grid">
        {products.map(item => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.title} />
            <h3>{item.title}</h3>

            <p className="price">
              ${item.price_after_discount ?? item.price}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
