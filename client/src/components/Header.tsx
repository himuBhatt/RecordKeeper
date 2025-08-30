import { FolderOpen, Database } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { RecordService } from "@/lib/db";

export default function Header() {
  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: RecordService.getStats,
    staleTime: 0,
    refetchOnWindowFocus: true,
  });

  return (
    <header className="bg-card border-b border-border shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <FolderOpen className="text-primary text-xl" />
            <h1 className="text-xl font-semibold text-foreground">File Record Management</h1>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Database className="w-4 h-4" />
            <span data-testid="text-record-count">
              {stats?.totalRecords || 0} Records
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
