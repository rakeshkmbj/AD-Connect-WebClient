import { combineReducers, configureStore } from '@reduxjs/toolkit'
import validateReducer, { ValidateState } from './reducers/ValidateSlice'
import { persistReducer, persistStore } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import AdConnectTvSlice, { AdConnctTvState } from './reducers/AdConnectTvSlice'
import AuthSlice, { AuthSliceState } from './reducers/AuthSlice'

// Define RootState to include ValidateState
export interface RootState {
  validate: ValidateState
  adConnectTv: AdConnctTvState
  AuthSliceState: AuthSliceState
}

// Root Reducer
const rootReducer = combineReducers({
  validate: validateReducer,
  adConnectTv: AdConnectTvSlice,
  Auth: AuthSlice
  // other reducers
})

// Persist Config
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['validate', 'adConnectTv', 'Auth']
}

// Persisted Reducer
const persistedReducer = persistReducer(persistConfig, rootReducer)

// Store Configuration
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
        ignoredActionPaths: ['rehydrate', 'register'],
        ignoredPaths: ['items.dates']
      }
    })
})

// Persistor
export const persistor = persistStore(store)
