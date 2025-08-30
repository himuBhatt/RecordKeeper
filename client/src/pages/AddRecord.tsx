import { Save, RotateCcw, ShieldX } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { insertRecordSchema, type InsertRecord } from "@shared/schema";
import { RecordService } from "@/lib/db";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "wouter";

export default function AddRecord() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { isAdmin } = useAuth();

  // Redirect non-admin users
  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <ShieldX className="w-16 h-16 mx-auto mb-4 text-red-500" />
            <h2 className="text-xl font-semibold text-foreground mb-2">Access Denied</h2>
            <p className="text-muted-foreground mb-6">
              You need admin privileges to add new records.
            </p>
            <Link href="/">
              <Button>
                Return to Home
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const form = useForm<InsertRecord>({
    resolver: zodResolver(insertRecordSchema),
    defaultValues: {
      file_no: "",
      sec_no: "",
      subject: "",
      name: "",
      drawer: "",
      shelf: "",
      sequence: "",
    },
  });

  const addRecordMutation = useMutation({
    mutationFn: RecordService.addRecord,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['records'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      form.reset();
      toast({
        title: "Success",
        description: "Record added successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add record. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertRecord) => {
    addRecordMutation.mutate(data);
  };

  const clearForm = () => {
    form.reset();
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-2">Add New Record</h2>
        <p className="text-muted-foreground">Fill in all the required information for the new file record.</p>
      </div>

      <div className="max-w-2xl">
        <Card>
          <CardContent className="p-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="file_no"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>File Number *</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="Enter file number"
                            data-testid="input-file-no"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="sec_no"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Section Number *</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="Enter section number"
                            data-testid="input-sec-no"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel>Subject *</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="Enter subject/description"
                            data-testid="input-subject"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel>Name *</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="Enter person/entity name"
                            data-testid="input-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="drawer"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Drawer *</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="Enter drawer location"
                            data-testid="input-drawer"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="shelf"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Shelf *</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="Enter shelf location"
                            data-testid="input-shelf"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="sequence"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel>Sequence</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="Enter sequence number (optional)"
                            data-testid="input-sequence"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex justify-end space-x-3">
                  <Button 
                    type="button" 
                    variant="secondary" 
                    onClick={clearForm}
                    data-testid="button-clear-form"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Clear
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={addRecordMutation.isPending}
                    data-testid="button-save-record"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {addRecordMutation.isPending ? "Saving..." : "Save Record"}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
