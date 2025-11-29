import { Suspense } from "react";
import { useRoutes, useLocation } from "react-router-dom";
import routes from "./routes.jsx";
import Topbar from "./components/layout/Topbar.jsx";
import Sidebar from "./components/layout/Sidebar.jsx";
import Footer from "./components/layout/Footer.jsx";
import "./styles/app.css";

const App = () => {
  const element = useRoutes(routes);
  const location = useLocation();
  const isAuthPage = ["/login", "/register", "/forgot-password"].includes(
    location.pathname
  );

  if (isAuthPage) {
    return (
      <Suspense fallback={<div className="loading-spinner">Loading...</div>}>
        {element}
      </Suspense>
    );
  }

  return (
    <div className="layout">
      <Sidebar />
      <div className="content">
        <Topbar />
        <main>
          <Suspense
            fallback={<div className="loading-spinner">Loading...</div>}
          >
            {element}
          </Suspense>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
