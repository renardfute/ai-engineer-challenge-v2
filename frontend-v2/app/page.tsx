'use client';
import { useState } from 'react';

export default function Home() {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;
    
    setLoading(true);
    try {
      const res = await fetch('http://localhost:8000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });
      const data = await res.json();
      setResponse(data.response || data.error || 'No response');
    } catch (error) {
      setResponse('Error: Could not connect to backend. Make sure the server is running.');
    }
    setLoading(false);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gradient-to-b from-blue-50 to-white">
      <div className="w-full max-w-2xl">
        <h1 className="text-4xl font-bold text-center mb-8 text-blue-600">
          AI Chat App v2
        </h1>
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <textarea
            className="w-full p-4 border-2 border-gray-200 rounded-lg text-black resize-none focus:border-blue-400 focus:outline-none"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask me anything..."
            disabled={loading}
          />
          
          <button
            onClick={sendMessage}
            disabled={loading}
            className="w-full mt-4 bg-blue-500 text-white py-3 px-6 rounded-lg hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Thinking...' : 'Send Message'}
          </button>
          
          {response && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-800 whitespace-pre-wrap">{response}</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}