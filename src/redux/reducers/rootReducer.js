import { combineReducers } from 'redux';
import wildlifeReducer from './wildlifeReducer';
import programReducer from './programReducer';
import blogReducer from './blogReducer';
import userReducer from './userReducer';

const rootReducer = combineReducers({
  wildlife: wildlifeReducer,
  programs: programReducer,
  blogs: blogReducer,
  user: userReducer,
});

export default rootReducer;
