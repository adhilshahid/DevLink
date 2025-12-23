import { SET_ALERT, REMOVE_ALERT } from '../actions/types';

const initialState = []; // Initial state for alerts

export default function alert(state = initialState, action) {
    const { type, payload } = action;
    switch (type) {
        case SET_ALERT:
            return [...state, payload]; // Add new alert to state
        case REMOVE_ALERT:
            return state.filter(alert => alert.id !== payload); // Remove alert by ID
        default:
            return state; // Return current state for unhandled actions
    }

}

