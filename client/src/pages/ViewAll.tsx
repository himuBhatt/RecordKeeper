import { useState } from "react";
import { Search, Plus, Edit, Trash, Archive, ArrowUpDown, FolderOpen } from "lucide-react";
import { Link } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { type Record } from "@shared/schema";
import { RecordService } from "@/lib/db";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import DeleteModal from "@/components/DeleteModal";
import EditModal from "@/components/EditModal";

export default function ViewAll() {
  const [quickSearch, setQuickSearch] = useState("");
  const [sortField, setSortField] = useState("file_no");
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<Record | undefined>();

  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { isAdmin } = useAuth();

  const { data: records = [], isLoading } = useQuery({
    queryKey: ['records'],
    queryFn: RecordService.getAllRecords,
  });

  const deleteRecordMutation = useMutation({
    mutationFn: RecordService.deleteRecord,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['records'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      setDeleteModalOpen(false);
      setSelectedRecord(undefined);
      toast({
        title: "Success",
        description: "Record deleted successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete record. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateRecordMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Record> }) =>
      RecordService.updateRecord(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['records'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      setEditModalOpen(false);
      setSelectedRecord(undefined);
      toast({
        title: "Success",
        description: "Record updated successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update record. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Filter and sort records
  const filteredRecords = records
    .filter((record) => {
      if (!quickSearch) return true;
      const searchLower = quickSearch.toLowerCase();
      return (
        String(record.file_no).toLowerCase().includes(searchLower) ||
        String(record.sec_no).toLowerCase().includes(searchLower) ||
        String(record.subject).toLowerCase().includes(searchLower) ||
        String(record.name).toLowerCase().includes(searchLower) ||
        String(record.drawer).toLowerCase().includes(searchLower) ||
        String(record.shelf).toLowerCase().includes(searchLower) ||
        (record.sequence && String(record.sequence).toLowerCase().includes(searchLower))
      );
    })
    .sort((a, b) => {
      let aValue = a[sortField as keyof Record];
      let bValue = b[sortField as keyof Record];
      // Try to compare as numbers if both are numeric
      const aNum = Number(aValue);
      const bNum = Number(bValue);
      if (!isNaN(aNum) && !isNaN(bNum)) {
        return aNum - bNum;
      }
      // Otherwise compare as strings
      aValue = aValue === undefined || aValue === null ? '' : String(aValue);
      bValue = bValue === undefined || bValue === null ? '' : String(bValue);
      return aValue.localeCompare(bValue, undefined, { numeric: true, sensitivity: 'base' });
    });

  const handleEdit = (record: Record) => {
    setSelectedRecord(record);
    setEditModalOpen(true);
  };

  const handleDelete = (record: Record) => {
    setSelectedRecord(record);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (selectedRecord) {
      deleteRecordMutation.mutate(selectedRecord.id);
    }
  };

  const handleUpdate = (updates: Partial<Record>) => {
    if (selectedRecord) {
      updateRecordMutation.mutate({ id: selectedRecord.id, updates });
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-2">All Records</h2>
        <p className="text-muted-foreground">View and manage all file records in the system.</p>
      </div>

      <Card className="p-4 mb-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <Link href="/search">
              <Button variant="outline" className="flex items-center" data-testid="button-go-to-search">
                <Search className="w-4 h-4 mr-2" />
                Search
              </Button>
            </Link>
            <Select value={sortField} onValueChange={setSortField}>
              <SelectTrigger className="w-40" data-testid="select-sort-field">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="file_no">Sort by File No</SelectItem>
                <SelectItem value="sec_no">Sort by Section</SelectItem>
                <SelectItem value="s_key">Sort by S.Key</SelectItem>
                <SelectItem value="n_key">Sort by N.Key</SelectItem>
                <SelectItem value="est_f_no">Sort by EST.F.NO</SelectItem>
                <SelectItem value="year">Sort by Year</SelectItem>
                <SelectItem value="subject">Sort by Subject</SelectItem>
                <SelectItem value="name">Sort by Name</SelectItem>
                <SelectItem value="drawer">Sort by Drawer</SelectItem>
                <SelectItem value="shelf">Sort by Shelf</SelectItem>
                <SelectItem value="sequence">Sort by Sequence</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-sm text-muted-foreground" data-testid="text-total-records">
              Showing {filteredRecords.length} records
            </span>
            {isAdmin && (
              <Link href="/add">
                <Button data-testid="button-add-new">
                  <Plus className="w-4 h-4 mr-2" />
                  Add New
                </Button>
              </Link>
            )}
          </div>
        </div>
      </Card>

      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 text-center text-muted-foreground">Loading...</div>
          ) : filteredRecords.length === 0 ? (
            <div className="p-12 text-center" data-testid="empty-state">
              <FolderOpen className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-30" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No Records Found</h3>
              <p className="text-muted-foreground mb-6">
                {records.length === 0 
                  ? "Start by adding your first file record to the system." 
                  : "No records match your search criteria."}
              </p>
              {isAdmin && (
                <Link href="/add">
                  <Button data-testid="button-add-first-record">
                    <Plus className="w-4 h-4 mr-2" />
                    {records.length === 0 ? "Add First Record" : "Add New Record"}
                  </Button>
                </Link>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="cursor-pointer hover:bg-accent/50 transition-colors">
                      File Number <ArrowUpDown className="w-3 h-3 ml-1 inline" />
                    </TableHead>
                    <TableHead className="cursor-pointer hover:bg-accent/50 transition-colors">
                      Section <ArrowUpDown className="w-3 h-3 ml-1 inline" />
                    </TableHead>
                    <TableHead>S.Key</TableHead>
                    <TableHead>N.Key</TableHead>
                    <TableHead>EST.F.NO</TableHead>
                    <TableHead>Year</TableHead>
                    <TableHead className="cursor-pointer hover:bg-accent/50 transition-colors">
                      Subject <ArrowUpDown className="w-3 h-3 ml-1 inline" />
                    </TableHead>
                    <TableHead className="cursor-pointer hover:bg-accent/50 transition-colors">
                      Name <ArrowUpDown className="w-3 h-3 ml-1 inline" />
                    </TableHead>
                    <TableHead>Drawer</TableHead>
                    <TableHead>Shelf</TableHead>
                    <TableHead>Sequence</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRecords.map((record) => (
                    <TableRow key={record.id} data-testid={`row-record-${record.id}`}>
                      <TableCell className="font-medium">{record.file_no}</TableCell>
                      <TableCell>{record.sec_no}</TableCell>
                      <TableCell>{record.s_key}</TableCell>
                      <TableCell>{record.n_key}</TableCell>
                      <TableCell>{record.est_f_no}</TableCell>
                      <TableCell>{record.year}</TableCell>
                      <TableCell className="max-w-xs truncate">{record.subject}</TableCell>
                      <TableCell>{record.name}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Archive className="w-3 h-3" />
                          <span className="font-semibold">{record.drawer}</span>
                        </div>
                      </TableCell>
                      <TableCell>{record.shelf}</TableCell>
                      <TableCell>{record.sequence || "-"}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end space-x-2">
                          {isAdmin ? (
                            <>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleEdit(record)}
                                className="text-blue-600 hover:text-blue-900 hover:bg-blue-50"
                                data-testid={`button-edit-${record.id}`}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDelete(record)}
                                className="text-red-600 hover:text-red-900 hover:bg-red-50"
                                data-testid={`button-delete-${record.id}`}
                              >
                                <Trash className="w-4 h-4" />
                              </Button>
                            </>
                          ) : (
                            <span className="text-sm text-muted-foreground px-2 py-1">
                              View Only
                            </span>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <DeleteModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        recordInfo={selectedRecord?.file_no}
      />

      <EditModal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        onSubmit={handleUpdate}
        record={selectedRecord}
      />
    </div>
  );
}
