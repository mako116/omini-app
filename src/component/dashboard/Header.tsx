import { Bell, Menu, Hexagon, User } from "lucide-react";
import { Button } from "../ui/button";
import Comment from "../../assets/Comment";
import { useAuthStore } from "../../lib/hooks/usersStore";

export function Header({ onMenuClick }: { onMenuClick?: () => void }) {
  const { user } = useAuthStore();

  const fullName = user
    ? `${user.firstName || ""} ${user.lastName || ""}`.trim()
    : "";

  return (
    <header className="h-16 bg-white flex items-center justify-between px-4 md:px-6 border-b border-gray-50">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={onMenuClick}
        >
          <Menu className="w-5 h-5" />
        </Button>
      </div>

      <div className="flex items-center gap-4 md:gap-8">
        <div className="flex items-center gap-2 md:gap-4">
          <Button variant="ghost" size="icon" className="w-10 h-10 p-2 text-[#121212] hover:bg-gray-50 rounded-lg">
            <Comment />
          </Button>
          <Button variant="ghost" size="icon" className="w-10 h-10 p-2 text-[#121212] hover:bg-gray-50 rounded-lg">
            <Hexagon className="w-6 h-6" />
          </Button>
          <Button variant="ghost" size="icon" className="w-10 h-10 p-2 text-[#121212] hover:bg-gray-50 rounded-lg">
            <Bell className="w-6 h-6" />
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border-[1.5px] border-[#008ACB] p-[2px]">
            <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center bg-gray-100">
              {user?.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt="User avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-6 h-6 text-gray-400" />
              )}
            </div>
          </div>
          <span className="text-sm font-semibold text-[#121212] whitespace-nowrap hidden sm:inline-block">
            {fullName || "Dr. Abel 01"}
          </span>
        </div>
      </div>
    </header>
  );
}

