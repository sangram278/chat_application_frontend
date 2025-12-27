import { useState, useEffect } from "react";
import LoginPage from "./pages/LoginPage";
import ChatPage from "./pages/ChatPage";
import { updateUserStatus } from "./api/UserAPI";

function App() {
  const [currentUser, setCurrentUser] = useState(null);

   // 🔹 Restore user after refresh
  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");
    if (savedUser) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  // 🔹 Handle tab close / refresh → set offline
  // useEffect(() => {
  //   const handleUnload = () => {
  //     const savedUser = localStorage.getItem("currentUser");
  //     if (savedUser) {
  //       const user = JSON.parse(savedUser);
  //       updateUserStatus(user.userId, false);
  //     }
  //   };

  //   window.addEventListener("beforeunload", handleUnload);
  //   return () => window.removeEventListener("beforeunload", handleUnload);
  // }, []);
  
  // Logout handler
  const handleLogout = async () => {
    if (currentUser) {
      await updateUserStatus(currentUser.userId, false); // set offline
       // 🔹 CLEAR STORAGE
      localStorage.removeItem("currentUser");
      setCurrentUser(null); // remove user from state → back to login
    }
  };

  return (
    <div>
      {!currentUser ? (
        // Show login page if not logged in
        <LoginPage setCurrentUser={setCurrentUser} />
      ) : (
        // Show chat page after login
        <ChatPage currentUser={currentUser} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
