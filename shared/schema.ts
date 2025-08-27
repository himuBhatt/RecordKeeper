import { z } from "zod";

export const recordSchema = z.object({
  id: z.string(),
  file_no: z.string().min(1, "File number is required"),
  sec_no: z.string().min(1, "Section number is required"),
  subject: z.string().min(1, "Subject is required"),
  name: z.string().min(1, "Name is required"),
  drawer: z.string().min(1, "Drawer is required"),
  shelf: z.string().min(1, "Shelf is required"),
  sequence: z.string().optional(),
  created_at: z.date(),
});

export const insertRecordSchema = recordSchema.omit({
  id: true,
  created_at: true,
});

export const updateRecordSchema = recordSchema.omit({
  created_at: true,
});

export type Record = z.infer<typeof recordSchema>;
export type InsertRecord = z.infer<typeof insertRecordSchema>;
export type UpdateRecord = z.infer<typeof updateRecordSchema>;

export const searchFields = [
  { value: "file_no", label: "File Number" },
  { value: "sec_no", label: "Section Number" },
  { value: "subject", label: "Subject" },
  { value: "name", label: "Name" },
  { value: "drawer", label: "Drawer" },
  { value: "shelf", label: "Shelf" },
  { value: "sequence", label: "Sequence" },
] as const;

export type SearchField = typeof searchFields[number]["value"];
