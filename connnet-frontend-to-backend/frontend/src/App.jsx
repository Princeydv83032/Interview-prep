import React from "react";
import { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";

const App = () => {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        {showLogin ? <Login /> : <Register />}
        <p className="text-center mt-4 text-sm text-gray-600">
          {showLogin ? (
            <>
              Don’t have an account?{" "}
              <button
                onClick={() => setShowLogin(false)}
                className="text-blue-600 hover:underline"
              >
                Register
              </button>
            </>
          ) : (
            <>
              Already registered?{" "}
              <button
                onClick={() => setShowLogin(true)}
                className="text-blue-600 hover:underline"
              >
                Login
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default App;
