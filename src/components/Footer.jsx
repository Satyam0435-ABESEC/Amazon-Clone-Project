function Footer() {
  return (
    <footer className="mt-10">

      <div className="bg-[#37475a] text-white text-center py-4 cursor-pointer">
        Back to Top
      </div>

      <div className="bg-[#232f3e] text-white">

        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 px-8 py-10">

          <div>
            <h3 className="font-bold mb-3">
              Get to Know Us
            </h3>
            <p>About Amazon</p>
            <p>Careers</p>
            <p>Press Releases</p>
          </div>

          <div>
            <h3 className="font-bold mb-3">
              Connect with Us
            </h3>
            <p>Facebook</p>
            <p>Instagram</p>
            <p>Twitter</p>
          </div>

          <div>
            <h3 className="font-bold mb-3">
              Make Money with Us
            </h3>
            <p>Sell on Amazon</p>
            <p>Affiliate Program</p>
            <p>Advertise Products</p>
          </div>

          <div>
            <h3 className="font-bold mb-3">
              Help
            </h3>
            <p>Your Account</p>
            <p>Returns Centre</p>
            <p>Support</p>
          </div>

        </div>
      </div>

      <div className="bg-[#131921] text-white text-center py-5">
        © 2026 Amazon Clone
      </div>

    </footer>
  );
}

export default Footer;