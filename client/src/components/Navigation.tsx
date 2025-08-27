import { Home, Plus, Search, Table } from "lucide-react";
import { Link, useLocation } from "wouter";

const navItems = [
  { id: "home", path: "/", label: "Home", icon: Home },
  { id: "add", path: "/add", label: "Add Record", icon: Plus },
  { id: "search", path: "/search", label: "Search", icon: Search },
  { id: "view-all", path: "/view-all", label: "View All", icon: Table },
];

export default function Navigation() {
  const [location] = useLocation();

  return (
    <div className="mb-8">
      <nav className="flex space-x-1 bg-muted p-1 rounded-lg w-fit">
        {navItems.map(({ id, path, label, icon: Icon }) => {
          const isActive = location === path;
          return (
            <Link key={id} href={path}>
              <button
                data-testid={`button-nav-${id}`}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                }`}
              >
                <Icon className="w-4 h-4 mr-2 inline" />
                {label}
              </button>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
