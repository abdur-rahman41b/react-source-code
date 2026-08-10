import { applyMiddleware, compose, createStore } from 'redux'
import { thunk } from 'redux-thunk';
import rootReducer from './reducers';

const reduxDevTools = window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()

const store = createStore(
  rootReducer,
  compose( // compose can set middleware and dev tools together
    applyMiddleware(thunk),
    reduxDevTools
  )
)

export default store;
