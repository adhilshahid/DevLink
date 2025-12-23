import {createStore, applyMiddleware} from 'redux'; // Redux store setup
import {composeWithDevTools} from 'redux-devtools-extension'; // Redux DevTools integration
import { thunk } from 'redux-thunk'; // Middleware for async actions
import rootReducer from './reducers';  // Root reducer combining all reducers

const initialState = {};  // Initial state of the Redux store

const middleware = [thunk];  // Array of middleware to apply

const store = createStore(
  rootReducer,  // Root reducer
  initialState,  // Initial state
  composeWithDevTools(applyMiddleware(...middleware))  // Enhancer with middleware and DevTools
);

export default store;  // Export the configured store