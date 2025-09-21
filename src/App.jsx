import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout/Layout"; // path to your Layout
import Dashboard from "./Pages/Dashboard";

import DefaultDashboard from "./Pages/DefaultDashboard";
import Orders from "./Pages/Orders";
import PageNotFound from "./Components/PageNotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout wraps all admin routes */}
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/Orders" element={<Orders />} />
          <Route path="/default" element={<DefaultDashboard />} />
        </Route>
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
