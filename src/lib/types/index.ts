// User Roles
export type UserRole = 'admin' | 'finance' | 'estate_manager' | 'karyawan' | 'penghuni';

// User & Authentication
export interface User {
	id: string;
	email: string;
	name: string;
	role: UserRole;
	avatar?: string;
	createdAt: Date;
	updatedAt: Date;
}

// Resident (Penghuni)
export interface Resident {
	id: string;
	houseNumber: string;
	name: string;
	email?: string;
	phone: string;
	ktpNumber: string;
	ktpFile?: string;
	kkFile?: string;
	occupancyType: 'owner' | 'tenant';
	moveInDate: Date;
	status: 'active' | 'inactive';
	workers: Worker[];
	createdAt: Date;
	updatedAt: Date;
}

// Worker (ART/Supir)
export interface Worker {
	id: string;
	residentId: string;
	name: string;
	type: 'art' | 'supir' | 'other';
	phone?: string;
	ktpNumber?: string;
	status: 'active' | 'inactive';
	createdAt: Date;
	updatedAt: Date;
}

// Billing Types
export type BillingCategory = 'ipl' | 'water';
export type BillingStatus = 'draft' | 'published' | 'cicil' | 'lunas' | 'dibatalkan';

export interface Billing {
	id: string;
	residentId: string;
	category: BillingCategory;
	period: string; // YYYY-MM
	amount: number;
	fineAmount: number;
	discount: number;
	totalAmount: number;
	dueDate: Date;
	status: BillingStatus;
	payments: Payment[];
	notes?: string;
	createdBy: string;
	createdAt: Date;
	updatedAt: Date;
}

export interface Payment {
	id: string;
	billingId: string;
	amount: number;
	paymentDate: Date;
	proofFile?: string;
	notes?: string;
	validatedBy?: string;
	validatedAt?: Date;
	createdAt: Date;
}

// Security & Staff (Satpam & Pengurus)
export interface SecurityStaff {
	id: string;
	name: string;
	type: 'satpam' | 'pengurus';
	position?: string; // For pengurus: Ketua, Sekretaris, etc.
	phone: string;
	email?: string;
	shiftSchedule?: string; // For satpam
	status: 'active' | 'inactive';
	joinDate: Date;
	createdAt: Date;
	updatedAt: Date;
}

// Employee & Attendance (Karyawan)
export interface Employee {
	id: string;
	employeeNumber: string;
	name: string;
	category: 'cleaning' | 'maintenance' | 'admin' | 'other';
	phone: string;
	email?: string;
	baseSalary: number;
	joinDate: Date;
	status: 'active' | 'inactive';
	createdAt: Date;
	updatedAt: Date;
}

export interface Attendance {
	id: string;
	employeeId: string;
	date: Date;
	checkIn?: Date;
	checkOut?: Date;
	status: 'present' | 'absent' | 'leave' | 'sick';
	notes?: string;
	createdBy: string;
	createdAt: Date;
}

// Property Listing (Jual & Sewa)
export type ListingType = 'sale' | 'rent';
export type ListingStatus = 'draft' | 'public' | 'private' | 'sold' | 'rented';

export interface PropertyListing {
	id: string;
	houseNumber: string;
	type: ListingType;
	title: string;
	description?: string;
	price: number;
	area: number; // m²
	bedrooms: number;
	bathrooms: number;
	contactName: string;
	contactPhone: string;
	contactEmail?: string;
	photos: string[];
	status: ListingStatus;
	publishedAt?: Date;
	createdBy: string;
	createdAt: Date;
	updatedAt: Date;
}

// Asset Management
export type AssetCondition = 'good' | 'fair' | 'damaged' | 'expired';

export interface Asset {
	id: string;
	name: string;
	category: string;
	barcode?: string;
	quantity: number;
	unit: string;
	purchaseDate?: Date;
	purchasePrice?: number;
	condition: AssetCondition;
	location?: string;
	notes?: string;
	lowStockThreshold?: number;
	expiryDate?: Date;
	createdAt: Date;
	updatedAt: Date;
}

export interface AssetMutation {
	id: string;
	assetId: string;
	type: 'in' | 'out' | 'adjustment';
	quantity: number;
	notes?: string;
	createdBy: string;
	createdAt: Date;
}

// Renovation Request
export type RequestStatus = 'pending' | 'validated' | 'approved' | 'rejected' | 'completed';

export interface RenovationRequest {
	id: string;
	residentId: string;
	title: string;
	description: string;
	startDate: Date;
	endDate: Date;
	documents: string[];
	status: RequestStatus;
	estimatedCost?: number;
	notes?: string;
	submittedAt: Date;
	validatedBy?: string;
	validatedAt?: Date;
	validationNotes?: string;
	createdAt: Date;
	updatedAt: Date;
}

// Repair Request (Pengajuan Perbaikan)
export interface RepairRequest {
	id: string;
	residentId: string;
	category: 'electrical' | 'plumbing' | 'structural' | 'other';
	title: string;
	description: string;
	priority: 'low' | 'medium' | 'high' | 'urgent';
	estimatedCost?: number;
	photos: string[];
	status: RequestStatus;
	assignedTo?: string;
	submittedAt: Date;
	reviewedBy?: string;
	reviewedAt?: Date;
	reviewNotes?: string;
	completedAt?: Date;
	createdAt: Date;
	updatedAt: Date;
}

// Cashflow & Reporting
export type TransactionType = 'income' | 'expense';
export type TransactionCategory =
	| 'ipl'
	| 'water'
	| 'salary'
	| 'maintenance'
	| 'utility'
	| 'security'
	| 'other';

export interface Transaction {
	id: string;
	type: TransactionType;
	category: TransactionCategory;
	amount: number;
	date: Date;
	description: string;
	reference?: string; // Link to billing/payment/etc
	receiptFile?: string;
	budgetId?: string;
	createdBy: string;
	createdAt: Date;
	updatedAt: Date;
}

export interface Budget {
	id: string;
	category: TransactionCategory;
	period: string; // YYYY-MM
	plannedAmount: number;
	actualAmount: number;
	notes?: string;
	createdAt: Date;
	updatedAt: Date;
}

// Audit Trail
export interface AuditLog {
	id: string;
	userId: string;
	userName: string;
	action: 'create' | 'update' | 'delete' | 'login' | 'logout';
	module: string;
	recordId?: string;
	oldData?: any;
	newData?: any;
	ipAddress?: string;
	userAgent?: string;
	createdAt: Date;
}

// Dashboard KPIs
export interface DashboardData {
	residents: {
		total: number;
		active: number;
		inactive: number;
	};
	billing: {
		totalOutstanding: number;
		paidThisMonth: number;
		overdueCount: number;
		collectionRate: number; // percentage
	};
	requests: {
		renovation: {
			pending: number;
			approved: number;
			completed: number;
		};
		repair: {
			pending: number;
			inProgress: number;
			completed: number;
		};
	};
	cashflow: {
		currentMonthIncome: number;
		currentMonthExpense: number;
		balance: number;
		budgetUtilization: number; // percentage
	};
	employees: {
		total: number;
		presentToday: number;
		absentToday: number;
	};
}
