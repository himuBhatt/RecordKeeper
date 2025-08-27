import Dexie, { Table } from 'dexie';
import { Record, InsertRecord, UpdateRecord } from '@shared/schema';

export class FileRecordDB extends Dexie {
  records!: Table<Record>;

  constructor() {
    super('FileRecordDB');
    this.version(1).stores({
      records: '++id, file_no, sec_no, subject, name, drawer, shelf, sequence, created_at'
    });
  }
}

export const db = new FileRecordDB();

export class RecordService {
  static async getAllRecords(): Promise<Record[]> {
    return await db.records.orderBy('created_at').reverse().toArray();
  }

  static async addRecord(record: InsertRecord): Promise<Record> {
    const newRecord: Record = {
      ...record,
      id: crypto.randomUUID(),
      created_at: new Date(),
    };
    await db.records.add(newRecord);
    return newRecord;
  }

  static async updateRecord(id: string, updates: Partial<UpdateRecord>): Promise<void> {
    await db.records.update(id, updates);
  }

  static async deleteRecord(id: string): Promise<void> {
    await db.records.delete(id);
  }

  static async searchRecords(field: string, query: string): Promise<Record[]> {
    if (!query.trim()) {
      return await this.getAllRecords();
    }

    const queryLower = query.toLowerCase();
    
    return await db.records
      .filter(record => {
        const fieldValue = record[field as keyof Record];
        if (typeof fieldValue === 'string') {
          return fieldValue.toLowerCase().includes(queryLower);
        }
        return false;
      })
      .toArray();
  }

  static async getStats() {
    const records = await this.getAllRecords();
    const now = new Date();
    const thisMonth = records.filter(record => {
      const recordDate = new Date(record.created_at);
      return recordDate.getMonth() === now.getMonth() && recordDate.getFullYear() === now.getFullYear();
    });

    const uniqueDrawers = new Set(records.map(r => r.drawer)).size;
    const uniqueShelves = new Set(records.map(r => r.shelf)).size;

    return {
      totalRecords: records.length,
      recentlyAdded: thisMonth.length,
      uniqueDrawers,
      uniqueShelves,
    };
  }
}
