import {
  FETCH_PROGRAMS_REQUEST,
  FETCH_PROGRAMS_SUCCESS,
  FETCH_PROGRAMS_FAILURE,
} from '../actionTypes';

const initialState = {
  items: [],
  loading: false,
  error: null,
};

export default function programReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_PROGRAMS_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_PROGRAMS_SUCCESS:
      return { ...state, loading: false, items: action.payload, error: null };
    case FETCH_PROGRAMS_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}
