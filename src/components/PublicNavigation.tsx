import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { LayoutDashboard, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const PublicNavigation = () => {
  const { user } = useAuth();

  return (
    <nav className="sticky top-0 z-30 w-full border-b bg-background/95 backdrop-blur-md">
      <div className="w-full px-4 sm:px-6">
        <div className="flex h-14 sm:h-16 items-center justify-between">
          {/* Spacer to avoid collision with fixed sidebar button on mobile */}
          <div className="md:hidden w-10" aria-hidden="true" />

          <div className="flex-1" />

          <div className="flex items-center gap-1.5 sm:gap-3">
            {user ? (
              <Link to="/train-your-twin-app">
                <Button
                  size="sm"
                  className="bg-logo-teal hover:bg-logo-teal/90 text-white text-[10px] sm:text-sm px-2 sm:px-4 flex items-center gap-1 sm:gap-2 shadow-sm transition-all font-bold whitespace-nowrap h-8 sm:h-10"
                >
                  <LayoutDashboard className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span>Dashboard</span>
                </Button>
              </Link>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    size="sm"
                    className="bg-logo-teal hover:bg-logo-teal/90 text-white text-[11px] sm:text-sm px-3 sm:px-4 font-bold shadow-sm h-9 sm:h-10 flex items-center gap-1"
                  >
                    <span>Sign In / Sign Up</span>
                    <ChevronDown className="h-3 w-3 sm:h-4 sm:w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-40 py-1">
                  <DropdownMenuItem asChild className="py-1.5 px-2 text-xs sm:text-sm">
                    <Link to="/signin" className="cursor-pointer">
                      Students
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="py-1.5 px-2 text-xs sm:text-sm">
                    <Link to="/become-a-mentor" className="cursor-pointer">
                      Mentors
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default PublicNavigation;
