
import { WEBHOOK_URL } from '../constants';

/**
 * Enhanced API service for n8n production webhooks.
 * Features robust JSON parsing and explicit CORS error diagnostics.
 */
export const sendToWebhook = async (message: string, sessionId: string): Promise<string> => {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // 15s timeout

    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      mode: 'cors',
      signal: controller.signal,
      body: JSON.stringify({ message, sessionId, timestamp: new Date().toISOString() }),
    });

    clearTimeout(timeoutId);

    const responseText = await response.text();
    
    if (!response.ok) {
      throw new Error(`HTTP Error ${response.status}: ${responseText.slice(0, 100) || 'Check n8n logs'}`);
    }

    // Handle empty response gracefully
    if (!responseText || responseText.trim() === '') {
      return "Message received! (Note: n8n workflow finished but returned no data. Check your 'Respond to Webhook' node).";
    }

    try {
      const data = JSON.parse(responseText);
      const item = Array.isArray(data) ? data[0] : data;
      
      if (item) {
        if (item.reply) return item.reply;
        if (item.output) return item.output;
        if (item.message) return item.message;
        if (item.text) return item.text;
        
        // Return first string value if no standard key is found
        const firstString = Object.values(item).find(v => typeof v === 'string');
        if (firstString) return firstString as string;
      }
      
      return typeof data === 'string' ? data : JSON.stringify(data);
    } catch (e) {
      // If not JSON, it might be a direct text/markdown response
      return responseText;
    }
    
  } catch (error: any) {
    console.error('MentorShip Connection Detail:', error);
    
    if (error.name === 'AbortError') {
      throw new Error('Request timed out. The mentor is taking longer than usual.');
    }

    if (error instanceof TypeError && (error.message.includes('fetch') || error.message.includes('NetworkError'))) {
      throw new Error('Connection Blocked (CORS). Please enable "Respond to CORS" in your n8n Webhook settings.');
    }
    
    throw error;
  }
};
