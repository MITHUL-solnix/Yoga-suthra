

import { useCart } from '../../Providers/CartProvider';
import { ShoppingCart } from 'lucide-react';
import swal from "sweetalert";

const Product = ({ product, onClick }) => {
  const { dsc, title, img, price } = product || {}
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    swal("Added to Cart", `${title} has been added to your cart.`, "success");
  };

  return (
    <div onClick={onClick} className="cursor-pointer transition-transform hover:-translate-y-1 duration-300">
      <div className="card bg-base-100 shadow-xl h-full">
        <figure className="h-48 overflow-hidden"><img src={img} alt={title} className="w-full h-full object-cover" /></figure>
        <div className="card-body">
          <h2 className="card-title font-bold text-gray-600 line-clamp-1">{title}</h2>
          <p className="text-orange-400 line-clamp-2 text-sm">{dsc}</p>
          <h1 className="text-2xl font-medium text-[#DC2C5C]">₹{price}</h1>
          <div className="card-actions flex justify-between items-center mt-auto gap-2">
            <button className="btn bg-white border-[#DC2C5C] hover:text-white outline-none hover:bg-[#DC2C5C] btn-sm flex-1">Buy Now</button>
            <button
              className="btn btn-sm btn-circle bg-orange-500 hover:bg-orange-600 border-none text-white tooltip tooltip-left"
              data-tip="Add to Cart"
              onClick={handleAddToCart}
            >
              <ShoppingCart className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;