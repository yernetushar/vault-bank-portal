import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const ALL_TRANSACTIONS = {
  1: [
    { id: 't1', type: 'DEPOSIT', amount: 500000, description: 'System Credit', date: '2024-11-01', status: 'SUCCESS' },
    { id: 't2', type: 'WITHDRAW', amount: 25000, description: 'Admin Expense', date: '2024-11-05', status: 'SUCCESS' },
    { id: 't3', type: 'DEPOSIT', amount: 1000000, description: 'Budget Allocation', date: '2024-11-10', status: 'SUCCESS' },
    { id: 't4', type: 'WITHDRAW', amount: 75000, description: 'Infrastructure Cost', date: '2024-11-15', status: 'SUCCESS' },
    { id: 't5', type: 'DEPOSIT', amount: 200000, description: 'Revenue Credit', date: '2024-11-20', status: 'SUCCESS' },
  ],
  2: [
    { id: 't6', type: 'DEPOSIT', amount: 45000, description: 'Salary Credit', date: '2024-11-01', status: 'SUCCESS' },
    { id: 't7', type: 'WITHDRAW', amount: 12000, description: 'Rent Payment', date: '2024-11-03', status: 'SUCCESS' },
    { id: 't8', type: 'WITHDRAW', amount: 3500, description: 'Grocery', date: '2024-11-07', status: 'SUCCESS' },
    { id: 't9', type: 'DEPOSIT', amount: 5000, description: 'Freelance Income', date: '2024-11-12', status: 'SUCCESS' },
    { id: 't10', type: 'WITHDRAW', amount: 2000, description: 'Electricity Bill', date: '2024-11-18', status: 'SUCCESS' },
    { id: 't11', type: 'WITHDRAW', amount: 1500, description: 'OTT Subscriptions', date: '2024-11-22', status: 'SUCCESS' },
  ],
  3: [
    { id: 't12', type: 'DEPOSIT', amount: 60000, description: 'Salary Credit', date: '2024-11-01', status: 'SUCCESS' },
    { id: 't13', type: 'WITHDRAW', amount: 15000, description: 'House Rent', date: '2024-11-02', status: 'SUCCESS' },
    { id: 't14', type: 'DEPOSIT', amount: 10000, description: 'Bonus', date: '2024-11-08', status: 'SUCCESS' },
    { id: 't15', type: 'WITHDRAW', amount: 5000, description: 'Utilities', date: '2024-11-14', status: 'SUCCESS' },
    { id: 't16', type: 'WITHDRAW', amount: 8000, description: 'Online Shopping', date: '2024-11-21', status: 'SUCCESS' },
  ],
};

export const fetchTransactions = createAsyncThunk(
  'transactions/fetchTransactions',
  async (userId) => {
    await new Promise(r => setTimeout(r, 1500));
    return ALL_TRANSACTIONS[userId] || [];
  }
);

export const doTransaction = createAsyncThunk(
  'transactions/doTransaction',
  async ({ userId, type, amount, description }, { getState, dispatch }) => {
    await new Promise(r => setTimeout(r, 800));
    const newTx = {
      id: `t${Date.now()}`,
      type,
      amount: parseFloat(amount),
      description: description || (type === 'DEPOSIT' ? 'Deposit' : 'Withdrawal'),
      date: new Date().toISOString().split('T')[0],
      status: 'SUCCESS',
    };
    return newTx;
  }
);

const transactionSlice = createSlice({
  name: 'transactions',
  initialState: {
    list: [],
    loading: false,
    txLoading: false,
    error: null,
    notifications: [],
  },
  reducers: {
    addNotification(state, action) {
      state.notifications.unshift(action.payload);
    },
    clearNotifications(state) {
      state.notifications = [];
    },
    markNotificationsRead(state) {
      state.notifications = state.notifications.map(n => ({ ...n, read: true }));
    },
    resetTransactions(state) {
      state.list = [];
      state.loading = false;
      state.error = null;
      state.notifications = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending, (state) => { state.loading = true; })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchTransactions.rejected, (state) => { state.loading = false; state.error = 'Failed'; })
      .addCase(doTransaction.pending, (state) => { state.txLoading = true; })
      .addCase(doTransaction.fulfilled, (state, action) => {
        state.txLoading = false;
        state.list.unshift(action.payload);
        state.notifications.unshift({
          id: Date.now(),
          message: `${action.payload.type === 'DEPOSIT' ? '💰 Deposited' : '💸 Withdrawn'} ₹${action.payload.amount.toLocaleString('en-IN')}`,
          description: action.payload.description,
          time: new Date().toLocaleTimeString(),
          read: false,
          type: action.payload.type,
        });
      })
      .addCase(doTransaction.rejected, (state) => { state.txLoading = false; });
  },
});

export const { addNotification, clearNotifications, markNotificationsRead, resetTransactions } = transactionSlice.actions;
export default transactionSlice.reducer;