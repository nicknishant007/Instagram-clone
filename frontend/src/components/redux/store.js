import { combineReducers, configureStore } from "@reduxjs/toolkit";
import authSlice from "./authslice";
import { persistReducer,FLUSH,REHYDRATE,PAUSE,PERSIST,PURGE,REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import { version } from "vite";

const persistConfig = {
    key: 'root',
    storage,    
    version:1,
};

const rootReducer=combineReducers({
    auth:authSlice,
})

const store=configureStore({
    reducer: persistReducer
    ,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
});
export default store;