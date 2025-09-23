import { Plus, Search, Table, FolderOpen, Archive } from "lucide-react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { RecordService } from "@/lib/db";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";

export default function Home() {
  const { data: records = [] } = useQuery({
    queryKey: ['records'],
    queryFn: RecordService.getAllRecords,
    staleTime: 0,
    refetchOnWindowFocus: true,
  });

  const { isAdmin } = useAuth();

  const allFeatureCards = [
    {
      href: "/add",
      icon: Plus,
      title: "Add Record",
      subtitle: "Create new file records",
      description: "Add new file records with all necessary information including file number, section, subject, and storage location.",
      bgColor: "bg-green-100",
      iconColor: "text-green-600",
      testId: "card-add-record",
      adminOnly: true,
    },
    {
      href: "/search",
      icon: Search,
      title: "Search Records",
      subtitle: "Find specific records",
      description: "Search through your file records using various filters like file number, subject, name, or storage location.",
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600",
      testId: "card-search-records",
      adminOnly: false,
    },
    {
      href: "/view-all",
      icon: Table,
      title: "View All",
      subtitle: "Browse all records",
      description: "View, edit, and manage all your file records in a comprehensive data table with sorting and filtering options.",
      bgColor: "bg-purple-100",
      iconColor: "text-purple-600",
      testId: "card-view-all",
      adminOnly: false,
    },
  ];

  // Filter cards based on user role
  const featureCards = allFeatureCards.filter(card => !card.adminOnly || isAdmin);


  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-2">Welcome to File Record Management</h2>
        <p className="text-muted-foreground">Manage your file records efficiently with offline storage capabilities.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featureCards.map(({ href, icon: Icon, title, subtitle, description, bgColor, iconColor, testId }) => (
          <Link key={testId} href={href}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer" data-testid={testId}>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className={`${bgColor} p-3 rounded-full`}>
                    <Icon className={`${iconColor} text-xl`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground">{title}</h3>
                    <p className="text-muted-foreground text-sm">{subtitle}</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm">{description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

  {/* Total Records stat card removed as requested */}
      {/* Total records section at the end of the Home page */}
      <div className="mt-8 flex justify-center">
        <span className="text-lg text-muted-foreground" data-testid="text-total-records">
          Total Records Saved: {records.length}
        </span>
      </div>
    </div>
  );
}
