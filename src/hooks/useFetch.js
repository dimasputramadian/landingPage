import { useEffect, useState } from "react"
import { fetchProducts } from "../services/api"


export default function useProducts() {
const [products, setProducts] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)


useEffect(() => {
fetchProducts()
.then(data => setProducts(data.data))
.catch(err => setError(err.message))
.finally(() => setLoading(false))
}, [])


return { products, loading, error }
}