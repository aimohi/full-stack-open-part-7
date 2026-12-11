import { useReducer } from "react";
import { createContext, useContext, useState } from "react";

const NotificationContext = createContext();

const initialState = { message: null, isError: false };

const NotificationReducer = (state, action) => {
    switch (action.type) {
        case "SET_NOTIFICATION":
            return { message: action.payload.message, isError: action.payload.isError };
        case "CLEAR_NOTIFICATION":
            return {...state, message: null}
        default:
            return state;
    }
}

export const NotificationProvider = ({ children }) => {
    const [notification, dispatch] = useReducer(NotificationReducer, initialState);

    return (
        <NotificationContext.Provider value={{ notification, dispatch }}>
            {children}
        </NotificationContext.Provider>
    );
}

export const useNotification = () => useContext(NotificationContext);