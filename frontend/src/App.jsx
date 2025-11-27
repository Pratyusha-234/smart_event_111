import { Suspense } from 'react';
import { useRoutes } from 'react-router-dom';
import routes from './routes.jsx';
import Topbar from './components/layout/Topbar.jsx';
import Sidebar from './components/layout/Sidebar.jsx';
import './styles/app.css';

const App = () => {
  const element = useRoutes(routes);
  return (
    <div className="layout">
      <Sidebar />
      <div className="content">
        <Topbar />
        <main>
          <Suspense fallback={<p>Loading...</p>}>{element}</Suspense>
        </main>
      </div>
    </div>
  );
};

export default App;

