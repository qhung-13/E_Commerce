import { Outlet } from "react-router-dom";
import Navigation from "./pages/Auth/Navigation";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <ToastContainer />
      <div className="flex">
        <Navigation />
        <main className=" flex-1">
          <Outlet />
        </main>
      </div>
    </>
  );
}

export default App;
