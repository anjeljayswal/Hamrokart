import {
  ShoppingCart,
  Star,
  ArrowRight,
  Truck,
  ShieldCheck,
  RefreshCcw,
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "Oversized Black T-Shirt",
    price: "RS 400",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Classic White Tee",
    price: "RS 240",
    image:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Streetwear Beige T-Shirt",
    price: "RS 320",
    image:
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Minimal Grey Tee",
    price: "RS 270",
    image:
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=1200&auto=format&fit=crop",
  },
];

const HomePage = () => {
  return (
    <div className="bg-white text-gray-900">
      {/* HERO SECTION */}
      <section className="relative bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-32 grid lg:grid-cols-2 gap-10 items-center">
          
          {/* Left Content */}
          <div>
            <p className="text-indigo-600 font-semibold mb-3 uppercase tracking-wider">
              New Collection 2026
            </p>

            <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight">
              Premium <span className="text-indigo-600">T-Shirts</span> For
              Modern Style
            </h1>

            <p className="mt-6 text-lg text-gray-600 max-w-xl">
              Discover oversized, minimal, and streetwear t-shirts designed for
              comfort and everyday fashion.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 transition">
                Shop Now
                <ArrowRight size={18} />
              </button>

              <button className="border border-gray-300 hover:border-indigo-600 hover:text-indigo-600 px-6 py-3 rounded-full font-semibold transition">
                Explore Collection
              </button>
            </div>

            {/* Rating */}
            <div className="mt-8 flex items-center gap-3">
              <div className="flex text-yellow-400">
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
                <Star fill="currentColor" size={20} />
              </div>

              <p className="text-gray-600">
                Trusted by 10,000+ customers
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1200&auto=format&fit=crop"
              alt="T-Shirt Banner"
              className="rounded-3xl shadow-2xl object-cover h-[500px] w-full"
            />

            <div className="absolute bottom-6 left-6 bg-white shadow-lg rounded-2xl px-5 py-4">
              <p className="font-bold text-lg">🔥 Trending Now</p>
              <p className="text-gray-500 text-sm">
                Oversized streetwear collection
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-16 border-b">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid md:grid-cols-3 gap-8">
          
          <div className="flex items-center gap-4">
            <Truck className="text-indigo-600" size={40} />
            <div>
              <h3 className="font-bold text-lg">Free Shipping</h3>
              <p className="text-gray-500">
                On all orders over RS 500
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <ShieldCheck className="text-indigo-600" size={40} />
            <div>
              <h3 className="font-bold text-lg">Secure Payment</h3>
              <p className="text-gray-500">
                100% protected transactions
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <RefreshCcw className="text-indigo-600" size={40} />
            <div>
              <h3 className="font-bold text-lg">Easy Returns</h3>
              <p className="text-gray-500">
                7 days return policy
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="text-indigo-600 font-semibold uppercase tracking-wide">
                Our Collection
              </p>

              <h2 className="text-4xl font-bold mt-2">
                Best Selling T-Shirts
              </h2>
            </div>

            <button className="hidden md:flex items-center gap-2 text-indigo-600 font-semibold hover:gap-3 transition-all">
              View All
              <ArrowRight size={18} />
            </button>
          </div>

          {/* Product Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300"
              >
                {/* Product Image */}
                <div className="overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-80 w-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                {/* Product Info */}
                <div className="p-5">
                  <h3 className="font-bold text-lg">
                    {product.name}
                  </h3>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-2xl font-bold text-indigo-600">
                      {product.price}
                    </span>

                    <button className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-full transition">
                      <ShoppingCart size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-indigo-600 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-6">
          
          <h2 className="text-4xl lg:text-5xl font-bold">
            Upgrade Your Wardrobe Today
          </h2>

          <p className="mt-6 text-lg text-indigo-100">
            Shop premium quality t-shirts with modern designs and unbeatable comfort.
          </p>

          <button className="mt-8 bg-white text-indigo-600 hover:bg-gray-100 px-8 py-4 rounded-full font-bold transition">
            Start Shopping
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <h2 className="text-2xl font-bold">
            ShopNow
          </h2>

          <div className="flex gap-6 text-gray-400">
            <a href="#" className="hover:text-white transition">
              Instagram
            </a>

            <a href="#" className="hover:text-white transition">
              Facebook
            </a>

            <a href="#" className="hover:text-white transition">
              Twitter
            </a>
          </div>

          <p className="text-gray-500 text-sm">
            © 2026 ShopNow. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;