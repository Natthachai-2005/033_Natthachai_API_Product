import Image from "next/image";

interface ProductItem {
  id: number;
  title: string;
  price: number;
  image: string;
}

interface ProductProps {
  product: ProductItem;
}

const ProductCard = ({ product }: ProductProps) => {
  return (
    <div
      className="
      bg-white/40
      backdrop-blur-lg
      border border-purple-200
      rounded-xl
      shadow-md
      p-4
      hover:shadow-2xl
      hover:scale-105
      transition
      duration-300
      "
    >
      <div className="flex flex-col items-center">

        <Image
          src={product.image}
          alt={product.title}
          width={150}
          height={200}
          className="object-contain mb-4"
        />

        <h2 className="text-sm font-bold text-center mb-2 text-gray-800 line-clamp-2">
          {product.title}
        </h2>

        <div className="flex gap-3 items-center mt-2">

          <span className="text-lg font-bold text-purple-700">
            ${product.price}
          </span>

          <button
            className="
            px-3 py-1
            border border-purple-500
            text-purple-700
            rounded-md
            bg-transparent
            hover:bg-purple-500/20
            transition
            text-sm
            "
          >
            Add to cart
          </button>

        </div>
      </div>
    </div>
  );
};

export default ProductCard;