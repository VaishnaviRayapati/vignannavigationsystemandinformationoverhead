import { NavLink } from "@/components/NavLink";
import { Button } from "@/components/ui/button";
import { Home, MapPin, Calendar, Bell, TrendingUp, Plus, Menu, X, LogIn, LogOut, User } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, signOut, isAdmin } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    { to: "/", icon: Home, label: "Home" },
    { to: "/locations", icon: MapPin, label: "Locations" },
    { to: "/events", icon: Calendar, label: "Events" },
    { to: "/notifications", icon: Bell, label: "Notifications" },
    { to: "/analytics", icon: TrendingUp, label: "Analytics" },
    { to: "/add-location", icon: Plus, label: "Add Location" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <NavLink to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow transition-all duration-300 group-hover:scale-110">
              <MapPin className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground hidden sm:block bg-gradient-primary bg-clip-text text-transparent">
              Vignan Campus
            </span>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-300 flex items-center gap-2 hover:scale-105"
                activeClassName="text-foreground bg-accent shadow-soft"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Auth Controls */}
          <div className="hidden md:flex items-center gap-2">
            {user ? (
              <>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/30">
                  <User className="h-4 w-4 text-accent" />
                  <span className="text-sm font-medium">{user.email?.split('@')[0]}</span>
                  {isAdmin && (
                    <Badge variant="secondary" className="ml-1 text-xs">
                      Admin
                    </Badge>
                  )}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={signOut}
                  className="hover:bg-destructive hover:text-destructive-foreground transition-all duration-300 hover:scale-105"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <Button
                onClick={() => navigate("/auth")}
                className="bg-gradient-primary hover:shadow-glow transition-all duration-300 hover:scale-105"
                size="sm"
              >
                <LogIn className="h-4 w-4 mr-2" />
                Login
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden transition-transform duration-300 hover:scale-110"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 space-y-2 animate-fade-in">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-300 flex items-center gap-3 hover:translate-x-1"
                activeClassName="text-foreground bg-accent shadow-soft"
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </NavLink>
            ))}
            
            {/* Mobile Auth Controls */}
            <div className="pt-4 border-t border-border">
              {user ? (
                <>
                  <div className="flex items-center gap-2 px-4 py-2 mb-2">
                    <User className="h-5 w-5 text-accent" />
                    <span className="text-sm font-medium">{user.email}</span>
                    {isAdmin && (
                      <Badge variant="secondary" className="ml-1">Admin</Badge>
                    )}
                  </div>
                  <Button
                    variant="outline"
                    onClick={signOut}
                    className="w-full hover:bg-destructive hover:text-destructive-foreground transition-all duration-300"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </>
              ) : (
                <Button
                  onClick={() => {
                    navigate("/auth");
                    setIsMenuOpen(false);
                  }}
                  className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300"
                >
                  <LogIn className="h-4 w-4 mr-2" />
                  Login
                </Button>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};