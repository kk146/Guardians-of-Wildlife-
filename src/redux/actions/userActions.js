import {
  TOGGLE_FAVORITE_SPECIES,
  TOGGLE_FAVORITE_BLOG,
  TOGGLE_ADOPTED_SPECIES,
  TOGGLE_EVENT_RSVP,
  SUBMIT_VOLUNTEER_SUCCESS,
  SUBMIT_CONTACT_SUCCESS,
} from '../actionTypes';
import { submitVolunteerApi, submitContactApi } from '../../services/api';

export const toggleFavoriteSpecies = (speciesId) => ({
  type: TOGGLE_FAVORITE_SPECIES,
  payload: speciesId,
});

export const toggleFavoriteBlog = (blogId) => ({
  type: TOGGLE_FAVORITE_BLOG,
  payload: blogId,
});

export const toggleAdoptedSpecies = (species) => ({
  type: TOGGLE_ADOPTED_SPECIES,
  payload: species,
});

export const toggleEventRsvp = (eventId) => ({
  type: TOGGLE_EVENT_RSVP,
  payload: eventId,
});

export const registerVolunteer = (formData) => async (dispatch) => {
  const result = await submitVolunteerApi(formData);
  dispatch({ type: SUBMIT_VOLUNTEER_SUCCESS, payload: result.record });
  return result;
};

export const submitContactQuery = (formData) => async (dispatch) => {
  const result = await submitContactApi(formData);
  dispatch({ type: SUBMIT_CONTACT_SUCCESS, payload: result.ticket });
  return result;
};
