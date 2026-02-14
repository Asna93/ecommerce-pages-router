import { GetStaticProps, GetStaticPaths } from 'next';
import Image from 'next/image';
import { getProductById, products } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';
import { Product } from '@/types';

interface ProductDetailProps {
  product: Product | null;
}

// Topic: getStaticPaths - Generate static pages for products
export const getStaticPaths: GetStaticPaths = async () => {
  const paths = products.map(product => ({
    params: { id: product.id.toString() },
  }));

  return {
    paths,
    fallback: 'blocking', // Topic: Fallback for new products
  };
};

// Topic: getStaticProps with revalidation
export const getStaticProps: GetStaticProps = async ({ params }) => {
  const product = getProductById(params?.id as string);

  if (!product) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      product,
    },
    revalidate: 60, // Topic: Revalidate every 60 seconds (ISR)
  };
};

export default function ProductDetail({ product }: ProductDetailProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState<number>(1);
  const [added, setAdded] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-xl">Product not found</p>
      </div>
    );
  }

  const handleAddToCart = async () => {
    setLoading(true);
    
    // Simulate async operation
    await new Promise(resolve => setTimeout(resolve, 500));
    
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    
    setAdded(true);
    setLoading(false);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="relative h-96">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover rounded-lg"
            priority
          />
        </div>
        
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
          <p className="text-gray-600 mb-4">{product.category}</p>
          <div className="mb-4">
            <span className="text-yellow-500 text-xl">
              {'★'.repeat(Math.floor(product.rating))}
              {'☆'.repeat(5 - Math.floor(product.rating))}
            </span>
            <span className="text-gray-600 ml-2">({product.rating})</span>
          </div>
          <p className="text-3xl font-bold text-blue-600 mb-6">
            ${product.price}
          </p>
          <p className="text-gray-700 mb-8">{product.description}</p>
          
          <div className="mb-4">
            <strong>Stock: </strong>
            {product.inStock ? (
              <span className="text-green-600">In Stock</span>
            ) : (
              <span className="text-red-600">Out of Stock</span>
            )}
          </div>
          
          <div className="flex items-center gap-4 mb-6">
            <label className="font-semibold">Quantity:</label>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              className="border rounded px-3 py-2 w-20"
            />
          </div>

          {/* Topic: Loading state */}
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock || loading}
            className={`px-8 py-3 rounded-lg w-full md:w-auto ${
              product.inStock && !loading
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="animate-spin">⏳</span> Adding...
              </span>
            ) : added ? (
              '✓ Added to Cart!'
            ) : (
              'Add to Cart'
            )}
          </button>

          {/* Additional Info */}
          <div className="mt-8 border-t pt-6">
            <h3 className="font-bold text-lg mb-3">Product Details</h3>
            <ul className="space-y-2 text-gray-600">
              <li>✓ Free shipping on orders over $50</li>
              <li>✓ 30-day return policy</li>
              <li>✓ 1-year warranty</li>
              <li>✓ Secure checkout</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}