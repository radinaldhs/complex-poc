import type {
	User,
	Resident,
	Billing,
	SecurityStaff,
	Employee,
	Attendance,
	PropertyListing,
	Asset,
	RenovationRequest,
	RepairRequest,
	Transaction,
	Budget,
	DashboardData
} from '$lib/types';

// Mock Users
export const mockUsers: User[] = [
	{
		id: '1',
		email: 'admin@rivervalley.com',
		name: 'Admin RVR',
		role: 'admin',
		createdAt: new Date('2024-01-01'),
		updatedAt: new Date('2024-01-01')
	},
	{
		id: '2',
		email: 'finance@rivervalley.com',
		name: 'Finance Manager',
		role: 'finance',
		createdAt: new Date('2024-01-01'),
		updatedAt: new Date('2024-01-01')
	},
	{
		id: '3',
		email: 'estate@rivervalley.com',
		name: 'Estate Manager',
		role: 'estate_manager',
		createdAt: new Date('2024-01-01'),
		updatedAt: new Date('2024-01-01')
	}
];

// Mock Residents
export const mockResidents: Resident[] = [
	{
		id: 'r1',
		houseNumber: 'A-01',
		name: 'Budi Santoso',
		email: 'budi@example.com',
		phone: '08123456789',
		ktpNumber: '3171234567890001',
		occupancyType: 'owner',
		moveInDate: new Date('2023-01-15'),
		status: 'active',
		workers: [
			{
				id: 'w1',
				residentId: 'r1',
				name: 'Siti Aminah',
				type: 'art',
				phone: '08198765432',
				ktpNumber: '3171234567890002',
				status: 'active',
				createdAt: new Date('2023-01-15'),
				updatedAt: new Date('2023-01-15')
			}
		],
		createdAt: new Date('2023-01-15'),
		updatedAt: new Date('2023-01-15')
	},
	{
		id: 'r2',
		houseNumber: 'A-02',
		name: 'Siti Rahma',
		email: 'siti@example.com',
		phone: '08123456790',
		ktpNumber: '3171234567890003',
		occupancyType: 'owner',
		moveInDate: new Date('2023-02-01'),
		status: 'active',
		workers: [],
		createdAt: new Date('2023-02-01'),
		updatedAt: new Date('2023-02-01')
	},
	{
		id: 'r3',
		houseNumber: 'B-05',
		name: 'Ahmad Wijaya',
		email: 'ahmad@example.com',
		phone: '08123456791',
		ktpNumber: '3171234567890004',
		occupancyType: 'tenant',
		moveInDate: new Date('2024-01-01'),
		status: 'active',
		workers: [],
		createdAt: new Date('2024-01-01'),
		updatedAt: new Date('2024-01-01')
	}
];

// Mock Billings
export const mockBillings: Billing[] = [
	{
		id: 'b1',
		residentId: 'r1',
		category: 'ipl',
		period: '2025-01',
		amount: 500000,
		fineAmount: 0,
		discount: 0,
		totalAmount: 500000,
		dueDate: new Date('2025-01-31'),
		status: 'lunas',
		payments: [
			{
				id: 'p1',
				billingId: 'b1',
				amount: 500000,
				paymentDate: new Date('2025-01-10'),
				proofFile: '/uploads/payment-proof-1.jpg',
				validatedBy: '2',
				validatedAt: new Date('2025-01-11'),
				createdAt: new Date('2025-01-10')
			}
		],
		createdBy: '1',
		createdAt: new Date('2024-12-28'),
		updatedAt: new Date('2025-01-11')
	},
	{
		id: 'b2',
		residentId: 'r2',
		category: 'water',
		period: '2025-01',
		amount: 150000,
		fineAmount: 0,
		discount: 0,
		totalAmount: 150000,
		dueDate: new Date('2025-01-31'),
		status: 'published',
		payments: [],
		createdBy: '1',
		createdAt: new Date('2024-12-28'),
		updatedAt: new Date('2024-12-28')
	},
	{
		id: 'b3',
		residentId: 'r3',
		category: 'ipl',
		period: '2025-01',
		amount: 500000,
		fineAmount: 50000,
		discount: 0,
		totalAmount: 550000,
		dueDate: new Date('2025-01-31'),
		status: 'cicil',
		payments: [
			{
				id: 'p2',
				billingId: 'b3',
				amount: 300000,
				paymentDate: new Date('2025-01-20'),
				proofFile: '/uploads/payment-proof-2.jpg',
				validatedBy: '2',
				validatedAt: new Date('2025-01-21'),
				createdAt: new Date('2025-01-20')
			}
		],
		createdBy: '1',
		createdAt: new Date('2024-12-28'),
		updatedAt: new Date('2025-01-21')
	}
];

// Mock Security Staff
export const mockSecurityStaff: SecurityStaff[] = [
	{
		id: 's1',
		name: 'Joko Susilo',
		type: 'satpam',
		phone: '08121111111',
		shiftSchedule: 'Pagi (06:00-14:00)',
		status: 'active',
		joinDate: new Date('2023-01-01'),
		createdAt: new Date('2023-01-01'),
		updatedAt: new Date('2023-01-01')
	},
	{
		id: 's2',
		name: 'Andi Prasetyo',
		type: 'pengurus',
		position: 'Ketua RT',
		phone: '08122222222',
		email: 'andi@example.com',
		status: 'active',
		joinDate: new Date('2023-01-01'),
		createdAt: new Date('2023-01-01'),
		updatedAt: new Date('2023-01-01')
	}
];

// Mock Employees
export const mockEmployees: Employee[] = [
	{
		id: 'e1',
		employeeNumber: 'EMP001',
		name: 'Ibu Aminah',
		category: 'cleaning',
		phone: '08131111111',
		baseSalary: 3000000,
		joinDate: new Date('2023-06-01'),
		status: 'active',
		createdAt: new Date('2023-06-01'),
		updatedAt: new Date('2023-06-01')
	},
	{
		id: 'e2',
		employeeNumber: 'EMP002',
		name: 'Pak Budi',
		category: 'maintenance',
		phone: '08132222222',
		baseSalary: 3500000,
		joinDate: new Date('2023-06-01'),
		status: 'active',
		createdAt: new Date('2023-06-01'),
		updatedAt: new Date('2023-06-01')
	}
];

// Mock Attendance
export const mockAttendance: Attendance[] = [
	{
		id: 'a1',
		employeeId: 'e1',
		date: new Date('2025-01-10'),
		checkIn: new Date('2025-01-10T08:00:00'),
		checkOut: new Date('2025-01-10T16:00:00'),
		status: 'present',
		createdBy: '1',
		createdAt: new Date('2025-01-10')
	},
	{
		id: 'a2',
		employeeId: 'e2',
		date: new Date('2025-01-10'),
		checkIn: new Date('2025-01-10T08:15:00'),
		checkOut: new Date('2025-01-10T16:00:00'),
		status: 'present',
		createdBy: '1',
		createdAt: new Date('2025-01-10')
	}
];

// Mock Property Listings
export const mockListings: PropertyListing[] = [
	{
		id: 'l1',
		houseNumber: 'C-10',
		type: 'sale',
		title: 'Rumah Dijual - Type 120',
		description: 'Rumah bagus, siap huni, lokasi strategis',
		price: 2500000000,
		area: 120,
		bedrooms: 3,
		bathrooms: 2,
		contactName: 'Ibu Linda',
		contactPhone: '08141111111',
		contactEmail: 'linda@example.com',
		photos: ['/uploads/house-1.jpg', '/uploads/house-2.jpg'],
		status: 'public',
		publishedAt: new Date('2025-01-05'),
		createdBy: '1',
		createdAt: new Date('2025-01-05'),
		updatedAt: new Date('2025-01-05')
	},
	{
		id: 'l2',
		houseNumber: 'D-15',
		type: 'rent',
		title: 'Rumah Disewakan - Type 90',
		description: 'Rumah nyaman untuk keluarga kecil',
		price: 25000000,
		area: 90,
		bedrooms: 2,
		bathrooms: 1,
		contactName: 'Pak Hendra',
		contactPhone: '08142222222',
		photos: ['/uploads/house-3.jpg'],
		status: 'public',
		publishedAt: new Date('2025-01-08'),
		createdBy: '1',
		createdAt: new Date('2025-01-08'),
		updatedAt: new Date('2025-01-08')
	}
];

// Mock Assets
export const mockAssets: Asset[] = [
	{
		id: 'as1',
		name: 'Sapu',
		category: 'Cleaning Supplies',
		barcode: 'CLN001',
		quantity: 10,
		unit: 'pcs',
		purchaseDate: new Date('2024-06-01'),
		purchasePrice: 50000,
		condition: 'good',
		location: 'Gudang Utama',
		lowStockThreshold: 5,
		createdAt: new Date('2024-06-01'),
		updatedAt: new Date('2024-06-01')
	},
	{
		id: 'as2',
		name: 'Obat Nyamuk',
		category: 'Pest Control',
		barcode: 'PST001',
		quantity: 3,
		unit: 'box',
		purchaseDate: new Date('2024-12-01'),
		purchasePrice: 150000,
		condition: 'good',
		location: 'Gudang Utama',
		lowStockThreshold: 5,
		expiryDate: new Date('2025-12-01'),
		createdAt: new Date('2024-12-01'),
		updatedAt: new Date('2025-01-10')
	}
];

// Mock Renovation Requests
export const mockRenovationRequests: RenovationRequest[] = [
	{
		id: 'rn1',
		residentId: 'r1',
		title: 'Renovasi Taman Depan',
		description: 'Ingin merenovasi taman depan rumah dengan menambah tanaman hias',
		startDate: new Date('2025-02-01'),
		endDate: new Date('2025-02-15'),
		documents: ['/uploads/renovation-plan-1.pdf'],
		status: 'validated',
		estimatedCost: 5000000,
		submittedAt: new Date('2025-01-08'),
		validatedBy: '3',
		validatedAt: new Date('2025-01-09'),
		validationNotes: 'Disetujui, pastikan tidak mengganggu jalan umum',
		createdAt: new Date('2025-01-08'),
		updatedAt: new Date('2025-01-09')
	},
	{
		id: 'rn2',
		residentId: 'r2',
		title: 'Renovasi Garasi',
		description: 'Perluasan garasi untuk 2 mobil',
		startDate: new Date('2025-02-10'),
		endDate: new Date('2025-03-10'),
		documents: ['/uploads/renovation-plan-2.pdf'],
		status: 'pending',
		estimatedCost: 15000000,
		submittedAt: new Date('2025-01-10'),
		createdAt: new Date('2025-01-10'),
		updatedAt: new Date('2025-01-10')
	}
];

// Mock Repair Requests
export const mockRepairRequests: RepairRequest[] = [
	{
		id: 'rp1',
		residentId: 'r3',
		category: 'electrical',
		title: 'Lampu Jalan Mati',
		description: 'Lampu jalan di depan rumah B-05 mati sejak 3 hari yang lalu',
		priority: 'high',
		estimatedCost: 500000,
		photos: ['/uploads/repair-1.jpg'],
		status: 'pending',
		submittedAt: new Date('2025-01-09'),
		createdAt: new Date('2025-01-09'),
		updatedAt: new Date('2025-01-09')
	},
	{
		id: 'rp2',
		residentId: 'r1',
		category: 'plumbing',
		title: 'Pipa Air Bocor',
		description: 'Pipa air di area taman bocor',
		priority: 'urgent',
		estimatedCost: 1000000,
		photos: ['/uploads/repair-2.jpg'],
		status: 'approved',
		assignedTo: 'e2',
		submittedAt: new Date('2025-01-08'),
		reviewedBy: '3',
		reviewedAt: new Date('2025-01-08'),
		reviewNotes: 'Segera ditangani, sudah di-assign ke Pak Budi',
		createdAt: new Date('2025-01-08'),
		updatedAt: new Date('2025-01-08')
	}
];

// Mock Transactions
export const mockTransactions: Transaction[] = [
	{
		id: 't1',
		type: 'income',
		category: 'ipl',
		amount: 500000,
		date: new Date('2025-01-10'),
		description: 'Pembayaran IPL A-01 - Januari 2025',
		reference: 'b1',
		createdBy: '2',
		createdAt: new Date('2025-01-11'),
		updatedAt: new Date('2025-01-11')
	},
	{
		id: 't2',
		type: 'expense',
		category: 'salary',
		amount: 3000000,
		date: new Date('2025-01-05'),
		description: 'Gaji Ibu Aminah - Januari 2025',
		createdBy: '2',
		createdAt: new Date('2025-01-05'),
		updatedAt: new Date('2025-01-05')
	},
	{
		id: 't3',
		type: 'expense',
		category: 'maintenance',
		amount: 1000000,
		date: new Date('2025-01-08'),
		description: 'Perbaikan pipa air bocor',
		reference: 'rp2',
		createdBy: '2',
		createdAt: new Date('2025-01-08'),
		updatedAt: new Date('2025-01-08')
	}
];

// Mock Budgets
export const mockBudgets: Budget[] = [
	{
		id: 'bg1',
		category: 'salary',
		period: '2025-01',
		plannedAmount: 10000000,
		actualAmount: 3000000,
		notes: 'Budget untuk gaji karyawan bulanan',
		createdAt: new Date('2024-12-01'),
		updatedAt: new Date('2025-01-05')
	},
	{
		id: 'bg2',
		category: 'maintenance',
		period: '2025-01',
		plannedAmount: 5000000,
		actualAmount: 1000000,
		notes: 'Budget untuk pemeliharaan rutin',
		createdAt: new Date('2024-12-01'),
		updatedAt: new Date('2025-01-08')
	}
];

// Mock Dashboard Data
export const mockDashboardData: DashboardData = {
	residents: {
		total: 3,
		active: 3,
		inactive: 0
	},
	billing: {
		totalOutstanding: 200000,
		paidThisMonth: 500000,
		overdueCount: 0,
		collectionRate: 66.67
	},
	requests: {
		renovation: {
			pending: 1,
			approved: 1,
			completed: 0
		},
		repair: {
			pending: 1,
			inProgress: 1,
			completed: 0
		}
	},
	cashflow: {
		currentMonthIncome: 500000,
		currentMonthExpense: 4000000,
		balance: -3500000,
		budgetUtilization: 26.67
	},
	employees: {
		total: 2,
		presentToday: 2,
		absentToday: 0
	}
};

// Chart Data for Dashboard
export const monthlyIncomeExpenseData = {
	labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'],
	income: [4500000, 4800000, 5200000, 4900000, 5100000, 5300000, 5000000],
	expense: [3200000, 3500000, 3800000, 3600000, 3900000, 4100000, 4000000]
};

export const billingCategoryData = {
	labels: ['IPL', 'Air', 'Iuran Keamanan', 'Maintenance', 'Lain-lain'],
	data: [45, 25, 15, 10, 5],
	colors: ['#3b82f6', '#06b6d4', '#8b5cf6', '#10b981', '#f59e0b']
};

export const requestStatusData = {
	labels: ['Pending', 'Approved', 'In Progress', 'Completed', 'Rejected'],
	renovation: [8, 5, 3, 15, 2],
	repair: [12, 8, 6, 20, 3]
};

export const attendanceTrendData = {
	labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
	present: [95, 92, 97, 94],
	absent: [5, 8, 3, 6]
};

export const assetConditionData = {
	labels: ['Baik', 'Cukup', 'Rusak', 'Kadaluarsa'],
	data: [65, 20, 10, 5],
	colors: ['#10b981', '#3b82f6', '#ef4444', '#6b7280']
};

export const cashflowMonthlyData = {
	labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
	data: [
		-3500000, 1200000, 2300000, -500000, 1800000, 2500000,
		1500000, 3200000, 2800000, -800000, 2100000, 3500000
	]
};
