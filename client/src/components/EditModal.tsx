import React from "react";
import { X, Save } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { updateRecordSchema, type Record, type UpdateRecord } from "@shared/schema";

interface EditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: UpdateRecord) => void;
  record?: Record;
}

export default function EditModal({ isOpen, onClose, onSubmit, record }: EditModalProps) {
  const form = useForm<UpdateRecord>({
    resolver: zodResolver(updateRecordSchema),
    defaultValues: record || {
      id: "",
      file_no: "",
      sec_no: "",
      subject: "",
      name: "",
      drawer: "",
      shelf: "",
      sequence: "",
    },
  });

  const handleSubmit = (data: UpdateRecord) => {
    onSubmit(data);
    onClose();
  };

  // Reset form when record changes
  React.useEffect(() => {
    if (record) {
      form.reset(record);
    }
  }, [record, form]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Record</DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                        data-testid="input-edit-file-no"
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
                        data-testid="input-edit-sec-no"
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
                        data-testid="input-edit-subject"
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
                        data-testid="input-edit-name"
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
                        data-testid="input-edit-drawer"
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
                        data-testid="input-edit-shelf"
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
                        data-testid="input-edit-sequence"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <Button 
                type="button" 
                variant="secondary" 
                onClick={onClose}
                data-testid="button-cancel-edit"
              >
                Cancel
              </Button>
              <Button 
                type="submit"
                data-testid="button-save-edit"
              >
                <Save className="w-4 h-4 mr-2" />
                Update Record
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
