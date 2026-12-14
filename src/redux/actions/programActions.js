import {
  FETCH_PROGRAMS_REQUEST,
  FETCH_PROGRAMS_SUCCESS,
  FETCH_PROGRAMS_FAILURE,
} from '../actionTypes';
import { fetchProgramsApi } from '../../services/api';

export const fetchPrograms = () => async (dispatch, getState) => {
  const { programs } = getState();
  if (programs.items.length > 0 && !programs.error) {
    return;
  }

  dispatch({ type: FETCH_PROGRAMS_REQUEST });
  try {
    const data = await fetchProgramsApi();
    dispatch({ type: FETCH_PROGRAMS_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: FETCH_PROGRAMS_FAILURE,
      payload: error.message || 'Unable to load government programs.',
    });
  }
};
