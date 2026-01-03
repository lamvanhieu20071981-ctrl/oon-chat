import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, AppBar, Toolbar, Typography, TextField, Button, List, ListItem, Paper } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';

const Chat: React.FC = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<any[]>([]);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch messages
    fetch('http://localhost:5000/api/messages')
      .then(res => res.json())
      .then(data => setMessages(data));
  }, []);

  const handleSendMessage = () => {
    if (message.trim()) {
      // Send message logic here
      setMessage('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            🐟 Oon-Chat
          </Typography>
          <Typography sx={{ mr: 2 }}>
            {user?.username}
          </Typography>
          <Button color="inherit" onClick={handleLogout}>
            Đăng xuất
          </Button>
        </Toolbar>
      </AppBar>
      
      <Box sx={{ flex: 1, p: 2, overflow: 'auto' }}>
        <Paper sx={{ height: '100%', p: 2 }}>
          <List>
            {messages.map((msg, index) => (
              <ListItem key={index}>
                <strong>{msg.sender?.username}:</strong> {msg.content}
              </ListItem>
            ))}
          </List>
        </Paper>
      </Box>
      
      <Box sx={{ p: 2, display: 'flex' }}>
        <TextField
          fullWidth
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Nhập tin nhắn..."
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
        />
        <Button variant="contained" onClick={handleSendMessage} sx={{ ml: 1 }}>
          Gửi
        </Button>
      </Box>
    </Box>
  );
};

export default Chat;
