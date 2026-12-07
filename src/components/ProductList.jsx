import { Link } from "react-router-dom"
import ProductCard from "./UI/ProductCard"

export default function ProductList({ products, loading }) {
  if (loading > 0) {
    products = []
    for (let i = 0; i < loading; i++) {
      products.push({
        _id: i,
        name: ' ',
        href: '#',
        price: ' ',
        image: 'blank',
        imageAlt: 'gray background',
      })
    }
  }
  
  return (
    <div className="bg-white dark:bg-gray-950 mx-0 ">
      <div className=" px-4 pt-16 pb-8 sm:px-6 sm:pt-24 sm:pb-12 lg:px-8">
        <h2 className="sr-only">Products</h2>
        <div className={`grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 ${products.length>10 ? "xl:grid-cols-5" : "xl:grid-cols-4"}`}>
          {products.map((product, index) => (
            <ProductCard key={product._id} product={product} loading={loading}></ProductCard>
          ))}
        </div>
        {products.length === 0 && !loading && <div className="flex flex-col space-y-2 w-full justify-center items-center">
          <h3 className="text-center text-2xl">No Products found!</h3>
          <h1 className="text-center">try clearing search filters or <Link to="/products/add" className="text-blue-700 hover:underline">add new products</Link></h1>
        </div>}
      </div>
    </div>
  )
}