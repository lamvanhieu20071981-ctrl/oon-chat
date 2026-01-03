import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, AppBar, Toolbar, Typography, Button, Paper } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';

const AdminPanel: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="static">
        <Toolbar>
          <Button color="inherit" onClick={() => navigate('/chat')}>
            ← Quay lại
          </Button>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            🐟 Oon-Chat Admin
          </Typography>
        </Toolbar>
      </AppBar>
      
      <Box sx={{ p: 3, flex: 1 }}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h4" gutterBottom>
            Quản lý người dùng
          </Typography>
          <Typography variant="body1">
            Chào mừng Admin {user?.username}!
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Tính năng quản lý người dùng sẽ được thêm sau.
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
};

export default AdminPanel;
