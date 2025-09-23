import { Save, RotateCcw, ShieldX } from "lucide-react";
import React, { useState } from "react";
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
import * as XLSX from "xlsx";



export default function AddRecord() {
  // Refs for moving focus between fields
  // Handler for Excel upload and bulk import
  const handleExcelUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const json: any[] = XLSX.utils.sheet_to_json(worksheet, { defval: "" });
      // For each row, add record using RecordService
      let successCount = 0;
      let failCount = 0;
      for (const row of json) {
        // Map Excel columns to InsertRecord fields
        const record = {
          year: row["year"] || row["Year"],
          est_f_no: row["est_f_no"] || row["EST.F.NO."] || row["EST F NO"],
          file_no: row["file_no"] || row["File Number"] || row["file number"],
          sec_no:
            row["sec_no"] ||
            row["Section Number"] ||
            row["section number"] ||
            row["Section number"] ||
            row["section_number"] ||
            row["Section_Number"] ||
            row["sec no"] ||
            row["Sec No"] ||
            row["SecNo"] ||
            row["secno"],
          n_key: row["n_key"] || row["N.Key"] || row["n key"],
          s_key: row["s_key"] || row["S.Key"] || row["s key"],
          subject: row["subject"] || row["Subject"],
          name: row["name"] || row["Name"],
          drawer: row["drawer"] || row["Drawer"],
          shelf: row["shelf"] || row["Shelf"],
          sequence: row["sequence"] || row["Sequence"],
        };
        try {
          await RecordService.addRecord(record);
          successCount++;
        } catch (e) {
          failCount++;
        }
      }
      queryClient.invalidateQueries({ queryKey: ['records'] });
      toast({
        title: "Bulk Upload Complete",
        description: `${successCount} records added successfully.${failCount ? ` ${failCount} failed.` : ""}`,
        variant: failCount ? "destructive" : "default",
      });
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to process Excel file.",
        variant: "destructive",
      });
    }
  };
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
      n_key: "",
      s_key: "",
      year: "",
      est_f_no: "",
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
        {/* Excel Upload Section */}
        <Card className="mb-6">
          <CardContent className="p-6 flex flex-col items-center">
            <h3 className="text-lg font-semibold mb-2">Bulk Upload Records</h3>
            <p className="text-sm text-muted-foreground mb-4 text-center">Upload an Excel (.xlsx) file containing all fields to add multiple records at once.</p>
            <label htmlFor="excel-upload" className="mb-2">
              <Button asChild variant="outline">
                <span>Upload Excel Sheet</span>
              </Button>
              <input
                id="excel-upload"
                type="file"
                accept=".xlsx"
                onChange={handleExcelUpload}
                style={{ display: 'none' }}
              />
            </label>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  <FormField
                    control={form.control}
                    name="year"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Year *</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            type="number"
                            placeholder="Enter Year"
                            data-testid="input-year"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="est_f_no"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>EST.F.NO. *</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            placeholder="Enter EST.F.NO."
                            data-testid="input-est-f-no"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="file_no"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>File Number *</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            type="number"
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
                            type="number"
                            placeholder="Enter section number"
                            data-testid="input-sec-no"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Name, Subject, S.Key, N.Key fields inline with other fields */}
                  {/* Add refs and onKeyDown to move focus on Enter */}
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject *</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Enter subject in English"
                            data-testid="input-subject"
                            style={{ fontFamily: 'inherit' }}
                            // ...existing code...
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="s_key"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>S.Key *</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Enter S.Key"
                            data-testid="input-s-key"
                            // ...existing code...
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
                      <FormItem>
                        <FormLabel>Name *</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Enter name in English"
                            data-testid="input-name"
                            style={{ fontFamily: 'inherit' }}
                            // ...existing code...
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="n_key"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>N.Key *</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Enter N.Key"
                            data-testid="input-n-key"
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
                            type="number"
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
                            type="number"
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

