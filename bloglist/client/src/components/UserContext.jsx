import { createContext, useContext, useState, useEffect } from "react";
import blogService from "../services/blogs";
import { getUser, saveUser, removeUser } from "../services/persistentUser";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const user = getUser();
        if (user) {
            setUser(user);
            blogService.setToken(user.token);
        }
    }, []);

    const login = (user) => {
        setUser(user);
        saveUser(user);
        blogService.setToken(user.token);
    };

    const logout = () => {
        setUser(null);
        removeUser();
        blogService.setToken(null);
    };

    return (
        <UserContext.Provider value={{ user, setUser, login, logout }}>
            {children}
        </UserContext.Provider>
    );
}

export const useUser = () => useContext(UserContext);
