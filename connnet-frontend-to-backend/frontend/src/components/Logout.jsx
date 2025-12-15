import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 1. Remove token (this IS logout)
    localStorage.removeItem("token");

    // 2. Optional: remove user data if stored
    localStorage.removeItem("user");

    // 3. Redirect to login
    navigate("/login");
  };

  return (
    <button
      onClick={handleLogout}
      className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
    >
      Logout
    </button>
  );
};

export default Logout;
