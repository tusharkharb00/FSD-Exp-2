import { createAsyncThunk, createEntityAdapter, createSlice } from '@reduxjs/toolkit'
import { fetchMockData } from '../../data/mockApi'

const platformsAdapter = createEntityAdapter()

const initialState = platformsAdapter.getInitialState({
  status: 'idle',
  error: null,
})

export const fetchPlatforms = createAsyncThunk('platforms/fetchPlatforms', async () => {
  const response = await fetchMockData()
  return response.platforms
})

const platformsSlice = createSlice({
  name: 'platforms',
  initialState,
  reducers: {
    togglePlatformActive: (state, action) => {
      const platform = state.entities[action.payload]
      if (platform) {
        platform.active = !platform.active
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlatforms.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchPlatforms.fulfilled, (state, action) => {
        state.status = 'succeeded'
        platformsAdapter.setAll(state, action.payload)
      })
      .addCase(fetchPlatforms.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message ?? 'Unable to load platforms.'
      })
  },
})

export const { togglePlatformActive } = platformsSlice.actions
export const platformsSelectors = platformsAdapter.getSelectors((state) => state.platforms)

export default platformsSlice.reducer
