import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/30 border-b border-purple-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-center items-center">
        
        <Link
          href="/"
          className="r text-3xl font-bold text-purple-700 hover:text-purple-900 transition"
        >
          PRODUCTS STORE
        </Link>

      </div>
    </nav>
  );
};

export default Navbar;