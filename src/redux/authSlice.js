import { createSlice } from '@reduxjs/toolkit';

const MOCK_USERS = [
  {
    id: 1,
    username: 'admin',
    password: 'admin123',
    role: 'ADMIN',
    name: 'Arjun Sharma',
    email: 'arjun.sharma@vaultbank.com',
    phone: '+91 98765 43210',
    accountNumber: 'VB-ADMIN-001',
    joinDate: '2022-01-15',
  },
  {
    id: 2,
    username: 'user1',
    password: 'user123',
    role: 'USER',
    name: 'Priya Mehta',
    email: 'priya.mehta@gmail.com',
    phone: '+91 91234 56789',
    accountNumber: 'VB-2024-4521',
    joinDate: '2023-06-20',
  },
  {
    id: 3,
    username: 'user2',
    password: 'user456',
    role: 'USER',
    name: 'Rohan Verma',
    email: 'rohan.verma@gmail.com',
    phone: '+91 99887 76655',
    accountNumber: 'VB-2024-7834',
    joinDate: '2024-02-10',
  },
];

const savedUser = JSON.parse(localStorage.getItem('vaultbank_user'));

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: savedUser || null,
    isAuthenticated: !!savedUser,
    mockUsers: MOCK_USERS,
    loginError: null,
  },
  reducers: {
    loginSuccess(state, action) {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.loginError = null;
      localStorage.setItem('vaultbank_user', JSON.stringify(action.payload));
    },
    loginFailure(state, action) {
      state.loginError = action.payload;
    },
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.loginError = null;
      localStorage.removeItem('vaultbank_user');
    },
    clearLoginError(state) {
      state.loginError = null;
    },
  },
});

export const { loginSuccess, loginFailure, logout, clearLoginError } = authSlice.actions;
export { MOCK_USERS };
export default authSlice.reducer;