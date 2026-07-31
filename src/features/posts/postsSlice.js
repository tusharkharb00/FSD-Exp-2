import { createAsyncThunk, createEntityAdapter, createSlice } from '@reduxjs/toolkit'
import { fetchMockData } from '../../data/mockApi'

const postsAdapter = createEntityAdapter({
  sortComparer: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
})

const initialState = postsAdapter.getInitialState({
  status: 'idle',
  error: null,
})

export const fetchPosts = createAsyncThunk('posts/fetchPosts', async () => {
  const response = await fetchMockData()
  return response.posts
})

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    addPost: (state, action) => {
      const post = {
        id: `post-${Date.now()}`,
        createdAt: new Date().toISOString(),
        published: false,
        ...action.payload,
      }

      postsAdapter.addOne(state, post)
    },
    togglePublish: (state, action) => {
      const post = state.entities[action.payload]
      if (post) {
        post.published = !post.published
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        postsAdapter.setAll(state, action.payload)
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message ?? 'Unable to load posts.'
      })
  },
})

export const { addPost, togglePublish } = postsSlice.actions
export const postsSelectors = postsAdapter.getSelectors((state) => state.posts)

export default postsSlice.reducer
