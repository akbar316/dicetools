// /api/gemini.ts
// This is a Vercel serverless function that acts as a proxy to the Google Gemini API.
// It securely handles the API key on the server-side, preventing it from being exposed in the browser.

// In your Vercel project settings, add the following environment variable:
// Name: GEMINI_API_KEY
// Value: your_google_gemini_api_key

import { GoogleGenAI } from '@google/genai';

// Initialize the Gemini client with the API key from server-side environment variables
// This key is NOT exposed to the browser.
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export const config = {
  runtime: 'edge', // Using the Edge runtime for speed
};

export default async function handler(req: Request) {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const { action, payload } = await req.json();
    let response;

    switch (action) {
      case 'generateContent':
        response = await ai.models.generateContent(payload);
        break;
      
      case 'generateImages':
        response = await ai.models.generateImages(payload);
        break;

      default:
        return new Response(JSON.stringify({ error: 'Invalid action' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' },
        });
    }

    return new Response(JSON.stringify(response), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
    
  } catch (error: any) {
    console.error('Error calling Gemini API:', error);
    return new Response(JSON.stringify({ error: error.message || 'An internal server error occurred' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
    });
  }
}
