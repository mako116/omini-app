import { Bell, Menu } from "lucide-react";
import { Button } from "../ui/button";
// import { Button } from "@/components/ui/button";
// // import { Badge } from "@/components/ui/badge";
// import {
//   DropdownMenu,

//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import LogoutMenu from "../LogoutMenu";
// import { useUsersStore } from "@/store/usersStore";

export function Header({ onMenuClick }: { onMenuClick?: () => void }) {
  // const user = useUsersStore((state) => state.user);

  // const fullName = user
  //   ? `${user.firstName || ""} ${user.lastName || ""}`.trim()
  //   : "Guest User";

  return (
    <header className="h-16  bg-card flex items-center justify-between px-4 md:px-6">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={onMenuClick}
        >
          <Menu className="w-5 h-5" />
        </Button>
        {/* <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="gap-2">
              <span className="font-medium hidden sm:inline">
                {fullName}
               </span>
               <ChevronDown className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
         
        </DropdownMenu> */}
      </div>

      <div className="flex items-center gap-4">
        {/* <Badge variant="outline" className="gap-2 bg-success/10 text-success border-success/20">
          <div className="w-2 h-2 rounded-full bg-success" />
          Open
        </Badge> */}
        <Button variant="ghost" size="icon">
          <Bell className="w-5 h-5" />
        </Button>
        {/* <Button variant="ghost" size="icon"> */}
        {/* <LogoutMenu /> */}
        {/* </Button> */}
      </div>
    </header>
  );
}
