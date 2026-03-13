/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useCallback } from 'react';

const ChatContext = createContext(null);

const SEED_MESSAGES = {
  general: [
    { id: 1, user: 'Alex', text: 'Welcome everyone! 👋', time: '10:00 AM', avatar: 'A' },
    { id: 2, user: 'Maria', text: 'Hey! Just bought the sunset video — absolutely gorgeous!', time: '10:02 AM', avatar: 'M' },
    { id: 3, user: 'Jordan', text: 'Same here, great quality 🔥', time: '10:05 AM', avatar: 'J' },
  ],
  photography: [
    { id: 1, user: 'Chris', text: 'Anyone have tips for golden-hour shots?', time: '9:15 AM', avatar: 'C' },
    { id: 2, user: 'Sam', text: 'Shoot 30 min after sunrise — the light is magical ✨', time: '9:18 AM', avatar: 'S' },
  ],
  videography: [
    { id: 1, user: 'Dana', text: 'What gimbal do you recommend for beginners?', time: '8:30 AM', avatar: 'D' },
    { id: 2, user: 'Lee', text: 'DJI OM 5 is a solid pick for the price.', time: '8:33 AM', avatar: 'L' },
  ],
  nature: [
    { id: 1, user: 'River', text: 'Just back from Patagonia — unreal landscapes!', time: '7:00 AM', avatar: 'R' },
    { id: 2, user: 'Sky', text: 'Would love to see your shots! 🏔️', time: '7:05 AM', avatar: 'S' },
  ],
  travel: [
    { id: 1, user: 'Taylor', text: 'Anyone been to Iceland?', time: '6:45 AM', avatar: 'T' },
    { id: 2, user: 'Morgan', text: 'YES! Northern lights are a must-see 🌌', time: '6:50 AM', avatar: 'M' },
  ],
};

export function ChatProvider({ children }) {
  const [messages, setMessages] = useState(SEED_MESSAGES);
  const [username, setUsername] = useState('');

  const sendMessage = useCallback((roomId, text) => {
    if (!text.trim() || !username.trim()) return;
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => ({
      ...prev,
      [roomId]: [
        ...(prev[roomId] || []),
        {
          id: Date.now(),
          user: username,
          text: text.trim(),
          time,
          avatar: username[0].toUpperCase(),
          isOwn: true,
        },
      ],
    }));
  }, [username]);

  return (
    <ChatContext.Provider value={{ messages, sendMessage, username, setUsername }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  return useContext(ChatContext);
}
