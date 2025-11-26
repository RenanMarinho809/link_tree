import { createBrowserRouter } from "react-router-dom";

import Login from "./pages/login";
import Networks from "./pages/networks";

import Private from "./routes/Private";
import { Home } from "./pages/Home";
import { Admin } from "./pages/admin";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/admin/social",
    element: (
      <Private>
        <Networks />
      </Private>
    ),
  },
  {
    path: "/admin",
    element: (
      <Private>
        <Admin />
      </Private>
    ),
  },
]);

export { router };
