import { useEffect, useState, useContext } from "react";
import { useLocation } from "react-router-dom";
import Product from "../../components/ProductCard/Product";
import { AuthContext } from "../../Providers/AuthProvider";

import Aos from "aos";
import "aos/dist/aos.css";

import ProductDetailsModal from "./ProductDetailsModal";
import CheckoutModal from "./CheckoutModal";
import MyOrdersModal from "./MyOrdersModal";

const Shop = () => {
  const { hash } = useLocation();
  const { user } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutProduct, setCheckoutProduct] = useState(null);
  const [showMyOrders, setShowMyOrders] = useState(false);


  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          console.error("API did not return an array:", data);
          setProducts([]);
        }
      })
      .catch(err => console.error("Failed to load products", err));

    Aos.init({ duration: 1000 });

    // Handle scrolling to element if hash exists
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 500); // Small delay to ensure render is complete
      }
    }
  }, [hash]);

  const handleBuyNow = (product) => {
    setCheckoutProduct(product);
    setShowCheckout(true);
    setSelectedProduct(null); // Close details modal if open
  };

  const oils = products.filter(p => p.category === 'oils');
  const accessories = products.filter(p => p.category === 'accessories');

  return (
    <div className="max-w-7xl mx-auto my-8 relative">
      <div className="flex justify-between items-center mb-8 px-4">
        <h1
          data-aos="flip-up"
          className="text-4xl font-extrabold text-brand"
        >
          SHOP
        </h1>
        {user && (
          <button
            onClick={() => setShowMyOrders(true)}
            className="bg-brand hover:bg-brand/90 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-all flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            My Orders
          </button>
        )}
      </div>

      {/* Oils Section */}
      <h2 id="premium-oils" className="text-2xl font-bold px-4 mb-4 text-gray-800 border-l-4 border-brand ml-4 scroll-mt-24">
        Premium Yoga Oils
      </h2>
      <div
        data-aos="zoom-in"
        className="grid grid-cols-1 md:grid-cols-4 gap-4 px-4 mb-12"
      >
        {oils.map((product) => (
          <Product
            key={product.id}
            product={product}
            onClick={() => setSelectedProduct(product)}
          />
        ))}
      </div>

      <hr className="my-12 opacity-10" />

      {/* Accessories Section */}
      <h2 id="accessories" className="text-2xl font-bold px-4 mb-4 text-gray-800 border-l-4 border-brand ml-4 scroll-mt-24">
        Yoga Accessories
      </h2>
      <div
        data-aos="zoom-in"
        className="grid grid-cols-1 md:grid-cols-4 gap-4 px-4"
      >
        {accessories.map((product) => (
          <Product
            key={product.id}
            product={product}
            onClick={() => setSelectedProduct(product)}
          />
        ))}
      </div>

      {/* Product Details Modal */}
      {selectedProduct && (
        <ProductDetailsModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onBuyNow={() => handleBuyNow(selectedProduct)}
        />
      )}

      {/* Checkout Modal */}
      {showCheckout && checkoutProduct && (
        <CheckoutModal
          product={checkoutProduct}
          onClose={() => {
            setShowCheckout(false);
            setCheckoutProduct(null);
          }}
        />
      )}

      {/* My Orders Modal */}
      {showMyOrders && (
        <MyOrdersModal
          user={user}
          onClose={() => setShowMyOrders(false)}
        />
      )}
      {/* Floating Cart Button */}
    </div>
  );
};

export default Shop;
