import React, { createContext, useState, useContext } from "react";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({ isLoggedIn: false, name: "" });

  const login = (name) => {
    setUser({ isLoggedIn: true, name });
  };

  const logout = () => {
    setUser({ isLoggedIn: false, name: "" });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// 3. Navbar component
const Navbar = () => {
  const { user, login, logout } = useContext(AuthContext);

  return (
    <div className="navbar">
      <h2></h2>
      {user.isLoggedIn ? (
        <button onClick={logout} className="btn logout">
          LOGOUT
        </button>
      ) : (
        <button onClick={() => login("Alice")} className="btn login">
          LOGIN
        </button>
      )}
    </div>
  );
};

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="dashboard">
      {user.isLoggedIn ? (
        <h3 className="welcome">Welcome To the Webpage</h3>
      ) : (
        <h3 className="login-msg">Tap to log in</h3>
      )}
    </div>
  );
};

export default function Ben() {
  return (
    <AuthProvider>
      <div className="container">
        <Navbar />
        <Dashboard />
      </div>
    </AuthProvider>
  );
}
