import ProductCard from "../components/ProductCard";
import { getProducts } from "../data/products";
const Home = () => {

  const products = getProducts();

  return (
    <div className="page">
        <div className="home-hero">
          <h1 className="home-title">Welcome to Online shopping.</h1>
          <p>Amazing products ! Grab now...!!!</p>
        </div>
        <div className="container">
          <h2 className="page-title">Our Products</h2>
          <div className="product-grid">
            {products.map((product)=>(
                <ProductCard product={product} key={product.id}/>
            ))}
          </div>
        </div>
    </div>
  )
}

export default Home
