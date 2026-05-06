import { createBrowserRouter } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import PickupList from "../pages/PickupList";
import PickupDetail from "../pages/PickupDetail";
import Rewards from "../pages/Rewards";
import NotFound from "../pages/NotFound";

export const router = createBrowserRouter([
  { path: "/", element: <Dashboard /> },
  { path: "/pickups", element: <PickupList /> },
  { path: "/pickups/:id", element: <PickupDetail /> }, // Dynamic Route
  { path: "/rewards", element: <Rewards /> },
  { path: "*", element: <NotFound /> },
]);
