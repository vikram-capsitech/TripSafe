import { combineReducers } from '@reduxjs/toolkit';

import authReducer from '@features/auth/slice/authSlice';
import tripsReducer from '@features/trips/slice/tripsSlice';
import safetyReducer from '@features/safety/slice/safetySlice';

const rootReducer = combineReducers({
  auth: authReducer,
  trips: tripsReducer,
  safety: safetyReducer,
});

export default rootReducer;
