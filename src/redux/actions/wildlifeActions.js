import {
  FETCH_WILDLIFE_REQUEST,
  FETCH_WILDLIFE_SUCCESS,
  FETCH_WILDLIFE_FAILURE,
} from '../actionTypes';
import { fetchWildlifeApi } from '../../services/api';

export const fetchWildlife = () => async (dispatch, getState) => {
  const { wildlife } = getState();
  if (wildlife.items.length > 0 && !wildlife.error) {
    return;
  }

  dispatch({ type: FETCH_WILDLIFE_REQUEST });
  try {
    const data = await fetchWildlifeApi();
    dispatch({ type: FETCH_WILDLIFE_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: FETCH_WILDLIFE_FAILURE,
      payload: error.message || 'Unable to load wildlife data.',
    });
  }
};
