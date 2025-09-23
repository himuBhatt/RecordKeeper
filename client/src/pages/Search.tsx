import { useState } from "react";
import { Search as SearchIcon, Edit, Trash } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { searchFields, type Record, type SearchField } from "@shared/schema";
import { RecordService } from "@/lib/db";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import DeleteModal from "@/components/DeleteModal";
import EditModal from "@/components/EditModal";

export default function Search() {
  const [searchField, setSearchField] = useState<SearchField>("file_no");
  const [searchText, setSearchText] = useState("");
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<Record | undefined>();

  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { isAdmin } = useAuth();

  const { data: searchResults = [], isLoading } = useQuery({
    queryKey: ['search', searchField, searchText],
    queryFn: () => RecordService.searchRecords(searchField, searchText),
  });

  const deleteRecordMutation = useMutation({
    mutationFn: RecordService.deleteRecord,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['search'] });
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
      queryClient.invalidateQueries({ queryKey: ['search'] });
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

  const handleSearch = () => {
    // The query will automatically refetch when searchField or searchText changes
  };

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
        <h2 className="text-2xl font-semibold text-foreground mb-2">Search Records</h2>
        <p className="text-muted-foreground">Find specific records using various search criteria.</p>
      </div>

      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Search Field</label>
              <Select value={searchField} onValueChange={(value: SearchField) => setSearchField(value)}>
                <SelectTrigger data-testid="select-search-field">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {searchFields.map(({ value, label }) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-foreground">Search Text</label>
              <div className="flex space-x-2">
                <Input
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Enter search text..."
                  data-testid="input-search-text"
                />
                <Button onClick={handleSearch} data-testid="button-search">
                  <SearchIcon className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Search Results</CardTitle>
          <p className="text-sm text-muted-foreground" data-testid="text-search-result-count">
            {searchResults.length} records found
          </p>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 text-center text-muted-foreground">Loading...</div>
          ) : searchResults.length === 0 ? (
            <div className="p-12 text-center" data-testid="empty-search-results">
              <SearchIcon className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No records found</h3>
              <p className="text-muted-foreground">Try adjusting your search criteria</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>File No</TableHead>
                    <TableHead>Sec No</TableHead>
                    <TableHead>S.Key</TableHead>
                    <TableHead>N.Key</TableHead>
                    <TableHead>EST.F.NO</TableHead>
                    <TableHead>Year</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Drawer</TableHead>
                    <TableHead>Shelf</TableHead>
                    <TableHead>Sequence</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {searchResults.map((record) => (
                    <TableRow key={record.id} data-testid={`row-search-result-${record.id}`}>
                      <TableCell className="font-medium">{record.file_no}</TableCell>
                      <TableCell>{record.sec_no}</TableCell>
                      <TableCell>{record.s_key}</TableCell>
                      <TableCell>{record.n_key}</TableCell>
                      <TableCell>{record.est_f_no}</TableCell>
                      <TableCell>{record.year}</TableCell>
                      <TableCell>{record.subject}</TableCell>
                      <TableCell>{record.name}</TableCell>
                      <TableCell>{record.drawer}</TableCell>
                      <TableCell>{record.shelf}</TableCell>
                      <TableCell>{record.sequence || "-"}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          {isAdmin && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEdit(record)}
                              data-testid={`button-edit-${record.id}`}
                            >
                              <Edit className="w-4 h-4 text-blue-600" />
                            </Button>
                          )}
                          {isAdmin && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(record)}
                              data-testid={`button-delete-${record.id}`}
                            >
                              <Trash className="w-4 h-4 text-red-600" />
                            </Button>
                          )}
                          {!isAdmin && (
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
