import { useState } from "react";
import { createContext } from "react";
import { useUserAuth } from "../hooks/useUserAuth";

export const UserContext = createContext();

const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const updateUser = (userData) => {
    setUser(userData);
  };
  const cleanUser = () => {
    setUser(null);
  };

  return (
    <UserContext.Provider value={{ user, cleanUser, updateUser }}>
      {children}
    </UserContext.Provider>
  );
};
export default UserProvider;
