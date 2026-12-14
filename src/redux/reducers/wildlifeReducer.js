import {
  FETCH_WILDLIFE_REQUEST,
  FETCH_WILDLIFE_SUCCESS,
  FETCH_WILDLIFE_FAILURE,
} from '../actionTypes';

const initialState = {
  items: [],
  loading: false,
  error: null,
};

export default function wildlifeReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_WILDLIFE_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_WILDLIFE_SUCCESS:
      return { ...state, loading: false, items: action.payload, error: null };
    case FETCH_WILDLIFE_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}
