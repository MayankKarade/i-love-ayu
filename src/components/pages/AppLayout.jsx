import { Outlet } from "react-router";
import Sidebar from "./Sidebar";

const AppLayout = () => {
  return (
    <div className="flex overflow-hidden bg-bg-base font-inter">
      <Sidebar />

      <main className="flex-1 overflow-y-auto pb-12 md:pb-0">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
