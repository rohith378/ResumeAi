import { createSlice } from '@reduxjs/toolkit'

const authSlice = createSlice({
  name: 'auth',
  initialState: { token: null, user: null, loading: true },
  reducers: {
    login: (state, { payload }) => {
      state.token = payload.token
      state.user = payload.user
      state.loading = false
    },
    logout: state => {
      state.token = null
      state.user = null
      state.loading = false
    },
    setLoading: (state, action) => { state.loading = action.payload },
  },
})

export const { login, logout, setLoading } = authSlice.actions
export default authSlice.reducer
