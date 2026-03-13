import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ChatProvider } from './context/ChatContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Cart from './pages/Cart';
import ChatPage from './pages/ChatPage';
import VideoChatPage from './pages/VideoChatPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <ChatProvider>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/videochat" element={<VideoChatPage />} />
          </Routes>
        </ChatProvider>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
