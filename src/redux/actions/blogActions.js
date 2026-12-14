import {
  FETCH_BLOGS_REQUEST,
  FETCH_BLOGS_SUCCESS,
  FETCH_BLOGS_FAILURE,
} from '../actionTypes';
import { fetchBlogsApi } from '../../services/api';

export const fetchBlogs = () => async (dispatch, getState) => {
  const { blogs } = getState();
  if (blogs.items.length > 0 && !blogs.error) {
    return;
  }

  dispatch({ type: FETCH_BLOGS_REQUEST });
  try {
    const data = await fetchBlogsApi();
    dispatch({ type: FETCH_BLOGS_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: FETCH_BLOGS_FAILURE,
      payload: error.message || 'Unable to load conservation blogs.',
    });
  }
};
