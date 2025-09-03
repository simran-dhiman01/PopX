import React, { createContext, useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const UserContext = createContext();
export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Load user from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Save credentials in localStorage
  const register = ({ fullname, email, password }) => {
    const newUser = { fullname, email, password };
    localStorage.setItem("user", JSON.stringify(newUser)); 
    setUser(newUser);
    navigate("/account" , {replace:true});
  };

  // Check credentials
  const login = ({ email, password }) => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser && savedUser.email === email && savedUser.password === password) {
      setUser(savedUser);
      navigate("/account" ,{replace:true});
    } else {
      alert("Invalid email or password");
    }
  };


  return (
    <UserContext.Provider value={{ user, register, login }}>
      {children}
    </UserContext.Provider>
  );
};
