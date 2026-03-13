import { useState, useRef, useEffect } from 'react';
import { chatRooms } from '../data/mediaData';
import { useChat } from '../context/ChatContext';
import './ChatPage.css';

export default function ChatPage() {
  const { messages, sendMessage, username, setUsername } = useChat();
  const [activeRoom, setActiveRoom] = useState(null);
  const [inputText, setInputText] = useState('');
  const [nameInput, setNameInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeRoom]);

  const handleJoin = () => {
    if (nameInput.trim()) setUsername(nameInput.trim());
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendMessage(activeRoom, inputText);
    setInputText('');
  };

  const currentRoom = chatRooms.find((r) => r.id === activeRoom);
  const roomMessages = (activeRoom && messages[activeRoom]) || [];

  if (!username) {
    return (
      <div className="chat-page">
        <div className="chat-join-screen">
          <div className="join-card">
            <span className="join-icon">💬</span>
            <h2>Join the Conversation</h2>
            <p>Choose a username to start chatting in our community rooms.</p>
            <input
              type="text"
              placeholder="Enter your username..."
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleJoin()}
              maxLength={24}
              autoFocus
            />
            <button onClick={handleJoin} disabled={!nameInput.trim()}>
              Enter Chat →
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-page">
      <div className="chat-layout">
        {/* Sidebar */}
        <aside className="rooms-sidebar">
          <div className="sidebar-header">
            <h2>Chat Rooms</h2>
            <div className="current-user">
              <span className="user-avatar">{username[0].toUpperCase()}</span>
              <span>{username}</span>
            </div>
          </div>
          <div className="rooms-list">
            {chatRooms.map((room) => (
              <button
                key={room.id}
                className={`room-item ${activeRoom === room.id ? 'active' : ''}`}
                onClick={() => setActiveRoom(room.id)}
              >
                <span className="room-icon">{room.icon}</span>
                <div className="room-info">
                  <span className="room-name">{room.name}</span>
                  <span className="room-desc">{room.description}</span>
                </div>
                <span className="room-members">{room.members}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Chat area */}
        <main className="chat-main">
          {!activeRoom ? (
            <div className="chat-placeholder">
              <span>💬</span>
              <h3>Select a room to start chatting</h3>
              <p>Choose from the rooms on the left to join the conversation.</p>
            </div>
          ) : (
            <>
              <div className="chat-header">
                <span className="chat-room-icon">{currentRoom.icon}</span>
                <div>
                  <h3>{currentRoom.name}</h3>
                  <span>{currentRoom.members} members</span>
                </div>
              </div>

              <div className="messages-container">
                {roomMessages.map((msg) => (
                  <div key={msg.id} className={`message ${msg.isOwn ? 'own' : ''}`}>
                    {!msg.isOwn && (
                      <div className="msg-avatar">{msg.avatar}</div>
                    )}
                    <div className="msg-content">
                      {!msg.isOwn && <span className="msg-user">{msg.user}</span>}
                      <div className="msg-bubble">{msg.text}</div>
                      <span className="msg-time">{msg.time}</span>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              <form className="chat-input-form" onSubmit={handleSend}>
                <input
                  type="text"
                  placeholder={`Message ${currentRoom.name}...`}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  maxLength={500}
                  autoFocus
                />
                <button type="submit" disabled={!inputText.trim()}>
                  Send ↑
                </button>
              </form>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
