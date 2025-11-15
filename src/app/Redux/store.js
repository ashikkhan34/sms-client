"use client";

import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from "redux-persist";
import userReducer from "./userSlice";
import providerReducer from "./providerSlice";
import serviceReducer from "./serviceSlice";
import bookingReducer from "./bookingSlice";
import reviewReducer from "./reviewSlice";

// Combine all reducers
const rootReducer = combineReducers({
  user: userReducer,
  provider: providerReducer,
  service: serviceReducer,
  booking: bookingReducer,
  review: reviewReducer,
});

// Persist config
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["user"], // শুধুমাত্র user login data persist করবে
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// Persistor
export const persistor = persistStore(store);
