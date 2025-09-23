import { FolderOpen, Database, LogOut, User } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { RecordService } from "@/lib/db";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

export default function Header() {
  const { data: records = [] } = useQuery({
    queryKey: ['records'],
    queryFn: RecordService.getAllRecords,
    staleTime: 0,
    refetchOnWindowFocus: true,
  });

  const { user, logout } = useAuth();

  return (
    <header className="bg-card border-b border-border shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <FolderOpen className="text-primary text-xl" />
            <h1 className="text-xl font-semibold text-foreground">DTE Srinagar Garhwal , Uttarakhand </h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Database className="w-4 h-4" />
              <span data-testid="text-record-count">
                {records.length} Records
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2 text-sm">
                <User className="w-4 h-4 text-muted-foreground" />
                <span className="text-foreground font-medium">{user?.username}</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  user?.role === 'admin' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  {user?.role}
                </span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={logout}
                data-testid="button-logout"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
