import { NextApiRequest, NextApiResponse } from 'next';

// Topic: API Routes - POST handler
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === 'POST') {
    const { name, email, message } = req.body;
    
    // Topic: Accessing headers
    const userAgent = req.headers['user-agent'];
    
    // Validate
    if (!name || !email || !message) {
      return res.status(400).json({ 
        success: false,
        error: 'Missing required fields' 
      });
    }

    // In real app, send email or save to database
    console.log('Contact form submission:', {
      name,
      email,
      message,
      userAgent,
      timestamp: new Date().toISOString()
    });

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    res.status(200).json({ 
      success: true,
      message: 'Message sent successfully!'
    });
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}