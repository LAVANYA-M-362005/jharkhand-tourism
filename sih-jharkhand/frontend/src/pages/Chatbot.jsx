import React, { useState } from 'react';
import axios from 'axios';

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (input.trim() === '') return;

    const userMessage = { sender: 'user', text: input };
    setMessages(prevMessages => [...prevMessages, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/api/chat', { prompt: input });
      const botMessage = { sender: 'bot', text: res.data.response };
      setMessages(prevMessages => [...prevMessages, botMessage]);
    } catch (err) {
      console.error(err);
      setMessages(prevMessages => [...prevMessages, { sender: 'bot', text: 'Sorry, I am unable to connect right now.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Jharkhand Tourism Chatbot</h1>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '60vh' }}>
        <div style={{ flexGrow: 1, overflowY: 'auto', padding: '10px' }}>
          {messages.map((msg, index) => (
            <div key={index} style={{ textAlign: msg.sender === 'user' ? 'right' : 'left', marginBottom: '10px' }}>
              <span style={{
                padding: '8px 12px',
                borderRadius: '12px',
                backgroundColor: msg.sender === 'user' ? '#007bff' : '#f0f0f0',
                color: msg.sender === 'user' ? 'white' : 'black',
                display: 'inline-block',
                maxWidth: '80%'
              }}>
                {msg.text}
              </span>
            </div>
          ))}
          {loading && <p className="small">Bot is typing...</p>}
        </div>
        <div style={{ display: 'flex', marginTop: '10px' }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => { if (e.key === 'Enter') handleSend(); }}
            style={{ flexGrow: 1, marginRight: '10px' }}
            placeholder="Ask me about Jharkhand..."
            disabled={loading}
          />
          <button onClick={handleSend} disabled={loading}>Send</button>
        </div>
      </div>
    </div>
  );
}