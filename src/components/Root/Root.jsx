import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useContext } from "react";
import { AuthContext } from "../../Providers/AuthProvider";
import { useCart } from "../../Providers/CartProvider";
import { ShoppingCart } from "lucide-react";
import Footer from "../Footer/Footer";
import Navbar from "../Navbar/Navbar";
import Chatbot from "../Chatbot/Chatbot";
import Cart from "../Cart/Cart";


const Root = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, isAdmin } = useContext(AuthContext);
    const { cartCount, toggleCart, isCartOpen } = useCart();
    const isShopPage = location.pathname === '/shop';

    const isAdminDashboard = location.pathname.startsWith('/admin');

    useEffect(() => {
        if (isAdmin && !isAdminDashboard) {
            navigate('/admin', { replace: true });
        }
    }, [isAdmin, isAdminDashboard, navigate]);

    // If an admin is visiting a non-admin path during the redirect tick, prevent rendering the public layout
    if (isAdmin && !isAdminDashboard) {
        return null;
    }

    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>

            {!isAdminDashboard && (
                <>
                    <Chatbot />
                    <Cart />

                    {/* Conditional Floating Cart Button - Only on Shop Page and when Cart is closed */}
                    {isShopPage && !isCartOpen && (
                        <button
                            onClick={toggleCart}
                            className="fixed top-28 right-8 z-[9999] p-4 bg-brand text-white rounded-full shadow-lg hover:bg-brand-dark transition-all transform hover:scale-110 flex items-center justify-center cursor-pointer pointer-events-auto"
                            aria-label="Open Cart"
                        >
                            <div className="relative">
                                <ShoppingCart className="h-8 w-8" />
                                {cartCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-white text-brand text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center border-2 border-brand">
                                        {cartCount}
                                    </span>
                                )}
                            </div>
                        </button>
                    )}

                    <Footer></Footer>
                </>
            )}
        </div>
    );
};

export default Root;