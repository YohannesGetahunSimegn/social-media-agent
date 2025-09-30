const axios = require('axios');

const MODE = process.env.MODE || 'mock';

// --- Gemini text generation (or mock) ---
async function generatePostFromProduct({ title, description, tone = 'friendly' }) {
  if (MODE === 'mock') {
    // deterministic mock output
    const hashtags = ['#ShopNow', '#New', '#Ecommerce'];
    const text = `Introducing ${title}! ${description.slice(0, 140)}... Get yours today. ${hashtags.join(' ')}`;
    return { text, hashtags };
  }

  // Example Gemini call shape (pseudo) - adapt to real gemini REST shape & keys
  const apiKey = process.env.GEMINI_API_KEY;
  const url = 'https://api.generativeai.googleapis.com/v1beta2/models/gemini-mini:predict'; // example
  const prompt = `Write a short social media post (<= 280 chars) for this product.
Title: ${title}
Description: ${description}
Tone: ${tone}
Also suggest 3 short hashtags. Return JSON: {"text":"...","hashtags":[".."]}`;

  const resp = await axios.post(url, { prompt }, {
    headers: { 'Authorization': `Bearer ${apiKey}` }
  });
  // NOTE: adapt extracting to actual Gemini API shape.
  const { text, hashtags } = resp.data;
  return { text, hashtags };
}

// --- Twitter/X posting (or mock) ---
async function postToTwitter({ text }) {
  if (MODE === 'mock') {
    // simulate posted response
    return { success: true, id: `mock-${Date.now()}`, url: `https://x.com/mock/status/${Date.now()}` };
  }

  // Real posting: use Twitter API v2 (or v1.1) here.
  // Placeholder: user must replace with working Twitter credentials & endpoints.
  const token = process.env.TWITTER_BEARER_TOKEN;
  const url = 'https://api.twitter.com/2/tweets';
  const resp = await axios.post(url, { text }, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return resp.data;
}

module.exports = { generatePostFromProduct, postToTwitter };
