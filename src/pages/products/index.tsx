import { GetServerSideProps } from 'next';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { products } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/types';

interface ProductsPageProps {
  initialProducts: Product[];
  categories: string[];
  currentCategory: string;
  currentSearch: string;
}

// Topic: getServerSideProps - Server-side data fetching
export const getServerSideProps: GetServerSideProps = async ({ query }) => {
  // Topic: Query parameters from URL
  const category = (query.category as string) || 'All';
  const search = (query.search as string) || '';
  
  let filtered = [...products];
  
  // Filter by category
  if (category !== 'All') {
    filtered = filtered.filter(p => p.category === category);
  }
  
  // Filter by search
  if (search) {
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }
  
  const categories = ['All', ...new Set(products.map(p => p.category))];
  
  return {
    props: {
      initialProducts: filtered,
      categories,
      currentCategory: category,
      currentSearch: search,
    },
  };
};

export default function ProductsPage({ 
  initialProducts, 
  categories, 
  currentCategory,
  currentSearch 
}: ProductsPageProps) {
  const router = useRouter();
  const [searchInput, setSearchInput] = useState(currentSearch);

  // Topic: Navigation using code with query parameters
  const handleCategoryChange = (category: string) => {
    router.push({
      pathname: '/products',
      query: { 
        category,
        ...(currentSearch && { search: currentSearch })
      },
    });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push({
      pathname: '/products',
      query: { 
        ...(currentCategory !== 'All' && { category: currentCategory }),
        search: searchInput 
      },
    });
  };

  const clearFilters = () => {
    setSearchInput('');
    router.push('/products');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Our Products</h1>
      
      {/* Search Bar - Topic: Search params */}
      <div className="mb-6">
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            placeholder="Search products..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="flex-1 border rounded px-4 py-2"
          />
          <button 
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Search
          </button>
        </form>
      </div>

      {/* Category Filter */}
      <div className="mb-8 flex gap-4 flex-wrap">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => handleCategoryChange(category)}
            className={`px-4 py-2 rounded ${
              currentCategory === category
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {category}
          </button>
        ))}
        
        {(currentCategory !== 'All' || currentSearch) && (
          <button
            onClick={clearFilters}
            className="px-4 py-2 rounded bg-red-100 text-red-600 hover:bg-red-200"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Active Filters Display */}
      {(currentCategory !== 'All' || currentSearch) && (
        <div className="mb-4 text-gray-600">
          <strong>Active Filters:</strong>
          {currentCategory !== 'All' && <span> Category: {currentCategory}</span>}
          {currentSearch && <span> | Search: "{currentSearch}"</span>}
          <span> | Showing {initialProducts.length} products</span>
        </div>
      )}

      {/* Products Grid */}
      {initialProducts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600 mb-4">No products found</p>
          <button
            onClick={clearFilters}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {initialProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}