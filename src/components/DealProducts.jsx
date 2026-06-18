function DealProducts() {
  const products = [
    {
      name: "Apple iPhone 16 Pro",
      price: "₹1,19,999",
      oldPrice: "₹1,34,999",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    },
    {
      name: "Sony WH-1000XM5",
      price: "₹24,999",
      oldPrice: "₹29,999",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    },
    {
      name: "ASUS ROG Laptop",
      price: "₹89,999",
      oldPrice: "₹99,999",
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
    },
    {
      name: "Apple Watch",
      price: "₹34,999",
      oldPrice: "₹39,999",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    },
  ];

  return (
    <section className="px-4 md:px-8 lg:px-10 mt-8">

      <div className="bg-white p-6">

        <h2 className="text-2xl font-bold mb-6">
          Today's Deals
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {products.map((product, index) => (
            <div
              key={index}
              className="border p-4 hover:shadow-lg transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-56 w-full object-cover"
              />

              <h3 className="mt-4 font-medium">
                {product.name}
              </h3>

              <div className="mt-2">
                <span className="text-red-600 font-bold text-xl">
                  {product.price}
                </span>

                <span className="text-gray-500 line-through ml-2">
                  {product.oldPrice}
                </span>
              </div>

              <button className="mt-4 bg-yellow-400 hover:bg-yellow-500 px-4 py-2 rounded w-full">
                Add to Cart
              </button>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default DealProducts;