import SearchBar from "./SearchBar";
import logo from "../assets/amazon-logo.png";

import {
  FaShoppingCart,
  FaMapMarkerAlt
} from "react-icons/fa";

function Navbar() {
  return (
    <>
      <nav className="bg-[#131921] text-white">

        <div className="flex items-center gap-4 px-4 py-2">

          <img
            src={logo}
            alt=""
            className="h-10 cursor-pointer"
          />

          <div className="flex items-center gap-1 cursor-pointer">

            <FaMapMarkerAlt />

            <div>
              <p className="text-xs text-gray-300">
                Delivering to Ghaziabad
              </p>

              <p className="font-bold">
                Update Location
              </p>
            </div>

          </div>

          <SearchBar />

          <div className="hidden md:block cursor-pointer">
            <p className="text-xs">
              Hello, sign in
            </p>

            <p className="font-bold">
              Accounts & Lists
            </p>
          </div>

          <div className="hidden md:block cursor-pointer">
            <p className="text-xs">
              Returns
            </p>

            <p className="font-bold">
              & Orders
            </p>
          </div>

          <div className="flex items-center gap-2 text-xl font-bold cursor-pointer">
            <FaShoppingCart />
            Cart
          </div>

        </div>

      </nav>

      <div className="bg-[#232f3e] text-white flex gap-6 px-5 py-2 text-sm overflow-x-auto">
        <p>☰ All</p>
        <p>Today's Deals</p>
        <p>Prime</p>
        <p>Best Sellers</p>
        <p>Mobiles</p>
        <p>Electronics</p>
        <p>Fashion</p>
      </div>
    </>
  );
}

export default Navbar;