import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import {
    persistReducer,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
} from 'redux-persist';
import { PersistGate } from 'redux-persist/integration/react';
import { persistStore } from 'redux-persist';
//@ts-ignore
import { encryptTransform } from 'redux-persist-transform-encrypt';
import storage from 'redux-persist/lib/storage';
import authSlice from './feature/authSlice.js';

const appReducers = combineReducers({
    auth: authSlice,
});
//@ts-ignore
const rootReducer = (state, action) => {
    return appReducers(state, action);
};

const persistConfig = {
    key: 'root',
    storage,
    transforms: [
        encryptTransform({
            secretKey: 'E_VOTINGABCD123456789',
            onError: function (error: any) {
                // DOCS: Clearing the state on encryption error
                localStorage.clear();
                window.location.reload();
            },
        }),
    ],
    // blacklist: ["postPanJourney", "prePanJourney"],
};
//@ts-ignore
const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
    //   devTools: process.env.NODE_ENV !== 'production',
});

const persistor = persistStore(store);
//@ts-ignore
export function StoreProvider({ children }) {
    return (
        <Provider store={store}>
            {/* @ts-ignore */}
            <PersistGate loading={null} persistor={persistor}>
                {children}
            </PersistGate>
        </Provider>
    );
}
