import { Outlet } from "react-router-dom";
import { MobileNavigation } from "./MobileNavigation";
import { Navbar } from "./Navbar/Navbar";
import { Sidebar } from "./Sidebar/Sidebar";

export function AppLayout() {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-bg-app text-text-primary">
      <div className="hidden h-full shrink-0 lg:block">
        <Sidebar />
      </div>

      <MobileNavigation />

      <div className="flex min-w-0 flex-1 p-1.5 sm:p-2 lg:pl-0">
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-md border border-border-default bg-white shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
          <Navbar />
          <main className="no-scrollbar flex-1 overflow-y-auto bg-white">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
