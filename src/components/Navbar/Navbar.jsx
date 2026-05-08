import { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../../Providers/AuthProvider";
import { useCart } from "../../Providers/CartProvider";

import { ShoppingCart } from "lucide-react";
import swal from "sweetalert";

const Navbar = () => {
  const { user, isAdmin, logOut } = useContext(AuthContext);
  const { cartCount, toggleCart } = useCart();
  console.log(user);

  const handelLogout = () => {
    logOut()
      .then((result) => {
        swal("Success", "Logout successfully", "success");
        return;
      })
      .catch((err) => {
        swal("Error", "Logout not successfully", "Error");
      });
  };

  const linkClass = ({ isActive, isPending }) =>
    isPending
      ? "pending"
      : isActive
        ? "px-3 py-2 rounded-full font-bold text-neutral-900"
        : "px-3 py-2 text-neutral-800";

  const home = (
    <NavLink to="/" className={linkClass}>
      HOME
    </NavLink>
  );
  const shop = (
    <NavLink to="/shop" className={linkClass}>
      SHOP
    </NavLink>
  );
  const trainer = (
    <NavLink to="/trainer" className={linkClass}>
      TRAINER
    </NavLink>
  );
  const classes = (
    <NavLink to="/classes" className={linkClass}>
      CLASSES
    </NavLink>
  );

  const yogasuthra = (
    <NavLink to="/yogasuthra" className={linkClass}>
      YOGASUTHRA
    </NavLink>
  );
  const booking = <NavLink to="/booking" className={linkClass}>BOOKING CALENDAR</NavLink>;


  return (
    <div className="top-0 z-50 orange-navbar transition-all duration-300">
      <div className="max-w-screen-xl mx-auto md:px-2">
        <div className="px-4 md:px-4 lg:px-4 relative ">
          <div className="navbar flex justify-between items-center ">
            <div className="flex items-center py-2 relative">
              <div className="p-0 z-40">
                <div className="w-16 h-16 md:w-18 md:h-18 lg:w-20 lg:h-20 squircle overflow-hidden bg-white/80 backdrop-blur-md shadow-sm flex items-center justify-center transition-transform hover:scale-105">
                  <img
                    className="w-full h-full object-contain p-2"
                    src="/images/newyogasuthralogo.jpeg"
                    alt="YogaSuthra logo"
                  />
                </div>
              </div>
            </div>

            <div className="">
              <div className="dropdown">
                <label tabIndex={1} className="btn btn-ghost lg:hidden">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-neutral-800"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 6h16M4 12h8m-8 6h16"
                    />
                  </svg>
                </label>

                <ul
                  tabIndex={0}
                  className="menus menu-sm dropdown-content text-neutral-800 py-4 z-[10] rounded-3xl -left-20 shadow-2xl glass-card backdrop-blur-2xl"
                >
                  {!isAdmin && (
                    <>
                      <li className="text-xl px-3">{home}</li>
                      <li className="text-xl px-3">{shop}</li>
                      <li className="text-xl px-3">{trainer}</li>
                      <li className="text-xl px-3">{classes}</li>
                      <li className="text-xl px-3">{yogasuthra}</li>
                      <li className="text-xl px-3">{booking}</li>
                    </>
                  )}
                  {isAdmin && (
                    <li className="text-xl px-3 text-red-500">
                      <Link to="/admin">ADMIN</Link>
                    </li>
                  )}


                  {user ? (
                    <li className="mt-4 px-3">
                      <Link
                        onClick={handelLogout}
                        className="py-2 px-6 rounded-full font-bold bg-brand text-white text-center"
                      >
                        Logout
                      </Link>
                    </li>
                  ) : (
                    <li className="mt-4 px-3">
                      <Link
                        to="/login"
                        className="py-2 px-6 rounded-full font-bold bg-brand text-white text-center"
                      >
                        Login
                      </Link>
                    </li>
                  )}
                </ul>
              </div>
            </div>

            <div className="navbar-center hidden lg:flex">
              <ul className="menu-horizontal flex items-center px-4 gap-6 lg:gap-10 text-neutral-900 font-bold tracking-tight">
                {/* Cart Icon for Desktop */}

                {!isAdmin && (
                  <>
                    <li className="hover:text-brand transition-colors">{home}</li>
                    <li className="hover:text-brand transition-colors">{shop}</li>
                    <li className="hover:text-brand transition-colors">{trainer}</li>
                    <li className="hover:text-brand transition-colors">{classes}</li>
                    <li className="hover:text-brand transition-colors">{yogasuthra}</li>
                    <li className="hover:text-brand transition-colors">{booking}</li>
                  </>
                )}



                {user ? (
                  <div className="flex items-center gap-4 ml-6">
                    {isAdmin && (
                      <li className="hover:text-brand transition-colors">
                        <Link to="/admin">ADMIN</Link>
                      </li>
                    )}
                    <Link to="/profile" className="avatar online cursor-pointer hover:scale-110 transition-transform">
                      <div className="w-10 squircle-sm ring ring-brand ring-offset-base-100 ring-offset-2">
                        <img
                          src={
                            user.photoURL == null
                              ? "https://i.ibb.co/2vkJbGD/images.png"
                              : user.photoURL
                          }
                          alt=""
                        />
                      </div>
                    </Link>

                    <Link
                      onClick={handelLogout}
                      className="py-2 px-5 rounded-full font-bold bg-brand text-white hover:bg-brand-dark transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-brand/20"
                    >
                      Logout
                    </Link>
                  </div>
                ) : (
                  <Link
                    to="/login"
                    className="py-2 px-6 rounded-full font-bold bg-brand text-white hover:bg-brand-dark transition-all transform hover:scale-105 active:scale-95 ml-6 shadow-lg shadow-brand/20"
                  >
                    Login
                  </Link>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
