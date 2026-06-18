function ProductCard({ title, items }) {
  return (
    <div
      className="
        bg-white
        p-5
        shadow-sm
        hover:shadow-lg
        transition-all
        duration-300
        min-h-[420px]
      "
    >
      <h2 className="text-xl font-bold mb-4">
        {title}
      </h2>

      <div className="grid grid-cols-2 gap-3">

        {items.map((item, index) => (
          <div key={index}>
            <img
              src={item.image}
              alt={item.name}
              className="
                w-full
                h-28
                object-cover
                rounded
              "
            />

            <p className="text-xs mt-1">
              {item.name}
            </p>
          </div>
        ))}

      </div>

      <button
        className="
          text-[#007185]
          text-sm
          mt-5
          hover:text-orange-500
        "
      >
        See more
      </button>
    </div>
  );
}

export default ProductCard;