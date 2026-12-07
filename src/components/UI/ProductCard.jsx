import { Link } from "react-router-dom"
import { TEMPLATEIMAGES } from "../../constants/index"

const ProductCard = ({product, loading}) => {
	
	return <Link key={product._id} to={loading ? "#" : `/products/view/${product._id}`} className="group">
		{product.image === "blank" ? <div className="aspect-square w-full rounded-lg bg-gray-200 dark:bg-gray-800 object-cover group-hover:opacity-75 xl:aspect-7/8" /> : <img
			alt={product.imageAlt}
			src={product.image ? import.meta.env.VITE_API_URL + product.image : TEMPLATEIMAGES[Math.floor(Math.random() * 8)]}
			className="aspect-square w-full rounded-lg bg-gray-200 dark:bg-gray-800 object-cover group-hover:opacity-75 xl:aspect-7/8"
		/>}
		<h3 className="mt-4 text-sm text-gray-700 dark:text-gray-300">{product.name}</h3>
		<p className="mt-1 text-lg font-medium text-gray-900 dark:text-gray-400">{product.price}</p>
	</Link>
}

export default ProductCard