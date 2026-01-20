import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
// import { useVendorAuthStore } from "../../store/vendorStore";
import { Sidebar } from "../component/dashboard/Sidebar";

// import { useUsersStore } from "../store/usersStore";
import { Header } from "../component/dashboard/Header";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "../component/ui/sheet";

interface MyComponentProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: MyComponentProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // const [showSideBar, setShowSideBar] = useState(false);
  // const navigate = useNavigate();

  // const { user, token, fetchProfile, logout } = useUsersStore();

  // const toggleSideBar = () => setShowSideBar(!showSideBar);

  // useEffect(() => {
  //   const init = async () => {
  //     // No token at all → logout immediately
  //     if (!token?.token) {
  //       logout(navigate);
  //       return;
  //     }

  //     try {
  //       await fetchProfile();

  //       // If fetchProfile completes but user not set → logout
  //       const updatedUser = useUsersStore.getState().user;
  //       if (!updatedUser) {
  //         toast.error("User not found. Please log in again.");
  //         logout(navigate);
  //       }
  //     } catch (err) {
  //       console.error(" Error fetching user profile:", err);
  //       toast.error("Session expired. Please log in again.");
  //       logout(navigate);
  //     }
  //   };

  //   init();
  // }, [token, fetchProfile, logout, navigate]);

  // Show loader if profile still being fetched
  // if (!user) {
  //   return (
  //     <div className="flex items-center justify-center h-screen bg-[#F9FAFB]">
  //       <div className="text-gray-700 text-lg font-medium animate-pulse">
  //         Loading dashboard...
  //       </div>
  //     </div>
  //   );
  // }

  // useEffect(() => {
  //   setTimeout(() => {
  //     navigate("/login")
  //   }, 100);
  // }, [])
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background pb-5">
      {/* Desktop Sidebar (NO SCROLL) */}
      <div className="hidden md:block h-screen">
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="w-64 p-0 h-screen">
          <Sidebar />
        </SheetContent>
      </Sheet>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Fixed Header */}
        <Header onMenuClick={() => setMobileMenuOpen(true)} />

        {/* Scrollable Content Only */}
        <div className="flex-1 overflow-y-auto px-[10px] md:px-[20px]">
          {children}
        </div>
      </div>
    </div>
  );

};

export default DashboardLayout;
