// /utils/geminiApi.ts
// This helper function calls our backend API route, which then securely calls the Gemini API.

export async function callGeminiApi(action: string, payload: any) {
  const response = await fetch('/api/gemini', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ action, payload }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'API call failed');
  }

  return data;
}
