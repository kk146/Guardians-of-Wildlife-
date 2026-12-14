import {
  TOGGLE_FAVORITE_SPECIES,
  TOGGLE_FAVORITE_BLOG,
  TOGGLE_ADOPTED_SPECIES,
  TOGGLE_EVENT_RSVP,
  SUBMIT_VOLUNTEER_SUCCESS,
  SUBMIT_CONTACT_SUCCESS,
} from '../actionTypes';
import { loadFromStorage, saveToStorage } from '../../utils/localStorage';

const getInitialState = () => ({
  favoriteSpecies: loadFromStorage('favoriteSpecies', []),
  favoriteBlogs: loadFromStorage('favoriteBlogs', []),
  adoptedSpecies: loadFromStorage('adoptedSpecies', []),
  rsvpEvents: loadFromStorage('rsvpEvents', []),
  volunteers: loadFromStorage('volunteers', []),
  queries: loadFromStorage('queries', []),
});

export default function userReducer(state = getInitialState(), action) {
  switch (action.type) {
    case TOGGLE_FAVORITE_SPECIES: {
      const exists = state.favoriteSpecies.includes(action.payload);
      const updated = exists
        ? state.favoriteSpecies.filter((id) => id !== action.payload)
        : [...state.favoriteSpecies, action.payload];
      saveToStorage('favoriteSpecies', updated);
      return { ...state, favoriteSpecies: updated };
    }

    case TOGGLE_FAVORITE_BLOG: {
      const exists = state.favoriteBlogs.includes(action.payload);
      const updated = exists
        ? state.favoriteBlogs.filter((id) => id !== action.payload)
        : [...state.favoriteBlogs, action.payload];
      saveToStorage('favoriteBlogs', updated);
      return { ...state, favoriteBlogs: updated };
    }

    case TOGGLE_ADOPTED_SPECIES: {
      const species = action.payload;
      const exists = state.adoptedSpecies.some((item) => item.id === species.id);
      const updated = exists
        ? state.adoptedSpecies.filter((item) => item.id !== species.id)
        : [
            ...state.adoptedSpecies,
            {
              id: species.id,
              name: species.name,
              category: species.category,
              adoptedOn: new Date().toLocaleDateString(),
            },
          ];
      saveToStorage('adoptedSpecies', updated);
      return { ...state, adoptedSpecies: updated };
    }

    case TOGGLE_EVENT_RSVP: {
      const exists = state.rsvpEvents.includes(action.payload);
      const updated = exists
        ? state.rsvpEvents.filter((id) => id !== action.payload)
        : [...state.rsvpEvents, action.payload];
      saveToStorage('rsvpEvents', updated);
      return { ...state, rsvpEvents: updated };
    }

    case SUBMIT_VOLUNTEER_SUCCESS: {
      const updated = [action.payload, ...state.volunteers];
      return { ...state, volunteers: updated };
    }

    case SUBMIT_CONTACT_SUCCESS: {
      const updated = [action.payload, ...state.queries];
      return { ...state, queries: updated };
    }

    default:
      return state;
  }
}
