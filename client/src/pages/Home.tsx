import { Plus, Search, Table, FolderOpen, Archive } from "lucide-react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { RecordService } from "@/lib/db";

export default function Home() {
  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: RecordService.getStats,
  });

  const featureCards = [
    {
      href: "/add",
      icon: Plus,
      title: "Add Record",
      subtitle: "Create new file records",
      description: "Add new file records with all necessary information including file number, section, subject, and storage location.",
      bgColor: "bg-green-100",
      iconColor: "text-green-600",
      testId: "card-add-record",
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
    },
  ];

  const statCards = [
    {
      value: stats?.totalRecords || 0,
      label: "Total Records",
      color: "text-primary",
      testId: "stat-total-records",
    },
    {
      value: stats?.recentlyAdded || 0,
      label: "This Month",
      color: "text-green-600",
      testId: "stat-recent-added",
    },
    {
      value: stats?.uniqueDrawers || 0,
      label: "Unique Drawers",
      color: "text-blue-600",
      testId: "stat-unique-drawers",
    },
    {
      value: stats?.uniqueShelves || 0,
      label: "Unique Shelves",
      color: "text-purple-600",
      testId: "stat-unique-shelves",
    },
  ];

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

      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map(({ value, label, color, testId }) => (
          <Card key={testId}>
            <CardContent className="p-4 text-center">
              <div className={`text-2xl font-bold ${color}`} data-testid={testId}>
                {value}
              </div>
              <div className="text-sm text-muted-foreground">{label}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
