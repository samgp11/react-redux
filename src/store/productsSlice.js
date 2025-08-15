import { createSlice } from '@reduxjs/toolkit';

const initialState = [
  { id: 1, name: 'Camiseta', price: 20 },
  { id: 2, name: 'Pantalón', price: 35 },
  { id: 3, name: 'Gorra', price: 15 }
];

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {}
});

export default productsSlice.reducer;