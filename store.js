import { createStore, applyMiddleware } from 'redux'

import { thunk as thunkMiddleware } from 'redux-thunk'
import { PostReducer } from './reducers/PostReducer';

export const initialState = {
  posts: [],
  userPost: ''
};

export const initStore = (preloadedState = initialState) => {
  return createStore(PostReducer, preloadedState, applyMiddleware(thunkMiddleware))
};