/**
 * Types for the Fidelo E-Bike Store Inventory Management System.
 */

export type UserRole = 'Owner / Admin' | 'Branch Manager (Bulan)' | 'Branch Manager (Burabod)' | 'Warehouse Manager (Naga)' | 'Customer';

export type BranchLocation = 'Bulan' | 'Burabod' | 'Naga Warehouse';

export type RequestStatus = 'Pending' | 'Approved' | 'In-Transit' | 'Received' | 'Rejected';

export type EbikeCategory = 'Electric Scooter' | 'High Power' | 'City Rider' | 'Premium' | 'Battery' | 'Frame' | 'Brakes' | 'Cargo' | 'Mountain' | 'City' | 'Folding' | 'Spare Part';

export interface EbikeModel {
  id: string;
  name: string;
  category: EbikeCategory;
  price: number;
  specifications: string;
  description?: string;
  imageIcon?: string; // Identifier for which placeholder to show
  imageUrl?: string; // Real product photo URL
}

export interface InventoryItem {
  id: string;
  modelId: string;
  branch: 'Bulan' | 'Burabod' | 'Naga Warehouse';
  quantity: number;
  lowStockThreshold: number;
}

export interface UnitRequest {
  id: string;
  requestingBranch: string;
  targetBranch: string;
  modelId: string;
  quantity: number;
  status: RequestStatus;
  dateRequested: string;
  reason: string;
}

export interface Transaction {
  id: string;
  type: 'Stock-In' | 'Stock-Out' | 'Unit Request';
  modelId: string;
  branch: string;
  quantity: number;
  date: string;
  user: string;
  role: UserRole;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'alert';
  date: string;
  read: boolean;
  targetRole?: UserRole;
  targetBranch?: string;
}

export interface Application {
  id: string;
  referenceNumber: string;
  productId: string;
  productName: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  date: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}
