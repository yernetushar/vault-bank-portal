import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const MOCK_BALANCES = {
  1: 2450000.75,
  2: 87430.50,
  3: 143200.00,
};

const MOCK_BANK_DETAILS = {
  1: { bankName: 'VaultBank HQ', ifsc: 'VLTB0000001', branch: 'Mumbai Main', accountType: 'Admin Account' },
  2: { bankName: 'VaultBank', ifsc: 'VLTB0001234', branch: 'Pune Central', accountType: 'Savings Account' },
  3: { bankName: 'VaultBank', ifsc: 'VLTB0005678', branch: 'Delhi North', accountType: 'Savings Account' },
};

export const fetchBankDetails = createAsyncThunk(
  'bank/fetchBankDetails',
  async (userId) => {
    await new Promise(r => setTimeout(r, 1200));
    return {
      balance: MOCK_BALANCES[userId] || 0,
      details: MOCK_BANK_DETAILS[userId] || {},
    };
  }
);

const bankSlice = createSlice({
  name: 'bank',
  initialState: {
    balance: null,
    details: null,
    loading: false,
    error: null,
  },
  reducers: {
    updateBalance(state, action) {
      state.balance = action.payload;
    },
    resetBank(state) {
      state.balance = null;
      state.details = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBankDetails.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchBankDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.balance = action.payload.balance;
        state.details = action.payload.details;
      })
      .addCase(fetchBankDetails.rejected, (state) => { state.loading = false; state.error = 'Failed to load bank details'; });
  },
});

export const { updateBalance, resetBank } = bankSlice.actions;
export default bankSlice.reducer;