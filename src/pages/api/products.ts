import { NextApiRequest, NextApiResponse } from 'next';
import { products } from '@/lib/products';

// Topic: API Routes in Pages Router
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method, query } = req;

  if (method === 'GET') {
    // Topic: Query parameters in API
    const category = query.category as string;
    const search = query.search as string;
    
    let filtered = [...products];
    
    // Filter by category
    if (category && category !== 'All') {
      filtered = filtered.filter(p => p.category === category);
    }
    
    // Filter by search
    if (search) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    res.status(200).json({ 
      success: true, 
      data: filtered,
      count: filtered.length
    });
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}