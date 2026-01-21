<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Dialog, DialogContent, DialogHeader, DialogTitle } from '$lib/components/ui/dialog';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import { Textarea } from '$lib/components/ui/textarea';
	import * as Select from '$lib/components/ui/select';
	import { mockEmployees, mockAttendance } from '$lib/data/mock-data';
	import type { Employee } from '$lib/types';
	import { Briefcase, Phone, Calendar, Plus, UserCheck, DollarSign, Mail, MapPin, IdCard, CheckCircle, XCircle } from 'lucide-svelte';

	const employees = mockEmployees;
	const attendanceRecords = mockAttendance;

	let selectedEmployee = $state<Employee | null>(null);
	let detailDialogOpen = $state(false);
	let addDialogOpen = $state(false);
	let attendanceDialogOpen = $state(false);

	// Employee form state
	let employeeForm = $state({
		name: '',
		category: '' as string,
		phone: '',
		email: '',
		baseSalary: '',
		joinDate: '',
		status: 'active' as string
	});

	// Attendance form state
	let attendanceForm = $state({
		date: '',
		employeeId: '' as string,
		status: '' as string,
		notes: ''
	});

	function formatCurrency(amount: number): string {
		return new Intl.NumberFormat('id-ID', {
			style: 'currency',
			currency: 'IDR',
			minimumFractionDigits: 0
		}).format(amount);
	}

	function formatDate(date: Date): string {
		return new Intl.DateTimeFormat('id-ID', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		}).format(date);
	}

	function getRecentAttendance(employeeId: string) {
		return attendanceRecords.filter((a) => a.employeeId === employeeId).slice(0, 5);
	}

	function getAllAttendance(employeeId: string) {
		return attendanceRecords.filter((a) => a.employeeId === employeeId);
	}

	function showDetail(employee: Employee) {
		selectedEmployee = employee;
		detailDialogOpen = true;
	}

	function showAdd() {
		resetEmployeeForm();
		addDialogOpen = true;
	}

	function showAttendance() {
		resetAttendanceForm();
		attendanceDialogOpen = true;
	}

	function resetEmployeeForm() {
		employeeForm = { name: '', category: '', phone: '', email: '', baseSalary: '', joinDate: '', status: 'active' };
	}

	function resetAttendanceForm() {
		attendanceForm = { date: '', employeeId: '', status: '', notes: '' };
	}

	function handleEmployeeSubmit(e: Event) {
		e.preventDefault();
		console.log('New employee:', employeeForm);
		addDialogOpen = false;
		resetEmployeeForm();
	}

	function handleAttendanceSubmit(e: Event) {
		e.preventDefault();
		console.log('New attendance:', attendanceForm);
		attendanceDialogOpen = false;
		resetAttendanceForm();
	}

	const totalSalary = employees.reduce((sum, e) => sum + e.baseSalary, 0);
	const presentToday = attendanceRecords.filter((a) => a.status === 'present').length;
</script>

<div class="space-y-4 sm:space-y-6">
	<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<h1 class="text-2xl font-bold tracking-tight sm:text-3xl">Data Karyawan & Absensi</h1>
			<p class="text-sm text-muted-foreground sm:text-base">Manajemen data karyawan dan input absensi manual</p>
		</div>
		<div class="flex flex-col gap-2 sm:flex-row">
			<Button variant="outline" onclick={showAttendance} class="w-full sm:w-auto">
				<Plus class="mr-2 h-4 w-4" />
				Input Absensi
			</Button>
			<Button onclick={showAdd} class="w-full sm:w-auto">
				<Plus class="mr-2 h-4 w-4" />
				Tambah Karyawan
			</Button>
		</div>
	</div>

	<!-- Summary Cards -->
	<div class="grid gap-3 grid-cols-2 sm:gap-4 lg:grid-cols-4">
		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Total Karyawan</CardTitle>
				<Briefcase class="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold">{employees.length}</div>
				<p class="text-xs text-muted-foreground">Karyawan aktif</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Hadir Hari Ini</CardTitle>
				<UserCheck class="h-4 w-4 text-green-600" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold text-green-600">{presentToday}</div>
				<p class="text-xs text-muted-foreground">dari {employees.length} karyawan</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Total Gaji</CardTitle>
				<DollarSign class="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold">{formatCurrency(totalSalary)}</div>
				<p class="text-xs text-muted-foreground">Gaji bulanan</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Rata-rata Gaji</CardTitle>
				<DollarSign class="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold">{formatCurrency(totalSalary / employees.length)}</div>
				<p class="text-xs text-muted-foreground">Per karyawan</p>
			</CardContent>
		</Card>
	</div>

	<!-- Employee List -->
	<div class="space-y-3 sm:space-y-4">
		{#each employees as employee}
			{@const attendance = getRecentAttendance(employee.id)}
			<Card>
				<CardContent class="p-4 sm:pt-6">
					<div class="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-4 lg:grid-cols-12">
						<!-- Employee Info -->
						<div class="col-span-1 sm:col-span-2 lg:col-span-3">
							<p class="text-xs sm:text-sm font-medium text-muted-foreground">#{employee.employeeNumber}</p>
							<p class="text-sm sm:text-base font-semibold">{employee.name}</p>
							<p class="text-xs sm:text-sm capitalize text-muted-foreground">{employee.category}</p>
						</div>

						<!-- Contact -->
						<div class="col-span-1 sm:col-span-2 lg:col-span-3">
							<div class="space-y-1 text-xs sm:text-sm">
								<div class="flex items-center text-muted-foreground">
									<Phone class="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
									{employee.phone}
								</div>
								<div class="flex items-center text-muted-foreground">
									<Calendar class="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
									{formatDate(employee.joinDate)}
								</div>
							</div>
						</div>

						<!-- Salary -->
						<div class="col-span-1 lg:col-span-2">
							<p class="text-xs sm:text-sm text-muted-foreground">Gaji Pokok</p>
							<p class="text-sm sm:text-base font-semibold">{formatCurrency(employee.baseSalary)}</p>
						</div>

						<!-- Status -->
						<div class="col-span-1 lg:col-span-2">
							<p class="text-xs text-muted-foreground sm:hidden mb-1">Status</p>
							<span
								class="rounded-full px-2 py-0.5 sm:px-2.5 sm:py-1 text-xs font-medium {employee.status === 'active'
									? 'bg-green-100 text-green-700'
									: 'bg-gray-100 text-gray-700'}"
							>
								{employee.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
							</span>
						</div>

						<!-- Actions -->
						<div class="col-span-2 sm:col-span-4 lg:col-span-2 flex gap-2 mt-2 sm:mt-0">
							<Button variant="outline" size="sm" onclick={() => showDetail(employee)} class="flex-1 sm:flex-none">Detail</Button>
							<Button variant="outline" size="sm" onclick={() => showDetail(employee)} class="flex-1 sm:flex-none">Edit</Button>
						</div>
					</div>

					<!-- Recent Attendance -->
					{#if attendance.length > 0}
						<div class="mt-4 border-t pt-4">
							<p class="mb-2 text-sm font-medium">Absensi Terkini:</p>
							<div class="grid grid-cols-2 gap-2 text-sm md:grid-cols-5">
								{#each attendance as record}
									<div class="rounded-md bg-muted p-2">
										<p class="text-xs text-muted-foreground">
											{new Date(record.date).toLocaleDateString('id-ID', {
												day: 'numeric',
												month: 'short'
											})}
										</p>
										<p
											class="font-medium {record.status === 'present'
												? 'text-green-600'
												: 'text-destructive'}"
										>
											{record.status === 'present' ? 'Hadir' : 'Tidak Hadir'}
										</p>
									</div>
								{/each}
							</div>
						</div>
					{/if}
				</CardContent>
			</Card>
		{/each}
	</div>
</div>

<!-- Detail Dialog -->
<Dialog bind:open={detailDialogOpen}>
	<DialogContent class="w-[95vw] max-w-3xl max-h-[85vh] sm:max-h-[90vh] overflow-y-auto">
		<DialogHeader>
			<DialogTitle>Detail Karyawan</DialogTitle>
		</DialogHeader>
		{#if selectedEmployee}
			{@const attendance = getAllAttendance(selectedEmployee.id)}
			{@const presentCount = attendance.filter(a => a.status === 'present').length}
			{@const attendanceRate = attendance.length > 0 ? (presentCount / attendance.length * 100).toFixed(1) : 0}
			<div class="space-y-4">
				<!-- Personal Info -->
				<div class="rounded-lg bg-muted p-4">
					<h3 class="mb-3 font-semibold">Informasi Pribadi</h3>
					<div class="grid gap-3 md:grid-cols-2">
						<div>
							<label class="text-sm font-medium text-muted-foreground">Nomor Karyawan</label>
							<p class="text-base font-mono font-semibold">#{selectedEmployee.employeeNumber}</p>
						</div>
						<div>
							<label class="text-sm font-medium text-muted-foreground">Status</label>
							<span
								class="inline-block rounded-full px-2.5 py-1 text-xs font-medium {selectedEmployee.status === 'active'
									? 'bg-green-100 text-green-700'
									: 'bg-gray-100 text-gray-700'}"
							>
								{selectedEmployee.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
							</span>
						</div>
						<div>
							<label class="text-sm font-medium text-muted-foreground">Nama Lengkap</label>
							<p class="text-base font-semibold">{selectedEmployee.name}</p>
						</div>
						<div>
							<label class="text-sm font-medium text-muted-foreground">Kategori</label>
							<p class="text-base font-medium capitalize">{selectedEmployee.category}</p>
						</div>
					</div>
				</div>

				<!-- Contact Info -->
				<div>
					<h3 class="mb-3 font-semibold">Informasi Kontak</h3>
					<div class="space-y-3">
						<div>
							<label class="text-sm font-medium text-muted-foreground">Nomor Telepon</label>
							<div class="flex items-center gap-2">
								<Phone class="h-4 w-4 text-muted-foreground" />
								<p class="text-base">{selectedEmployee.phone}</p>
							</div>
						</div>
						{#if selectedEmployee.email}
							<div>
								<label class="text-sm font-medium text-muted-foreground">Email</label>
								<div class="flex items-center gap-2">
									<Mail class="h-4 w-4 text-muted-foreground" />
									<p class="text-base">{selectedEmployee.email}</p>
								</div>
							</div>
						{/if}
						{#if selectedEmployee.address}
							<div>
								<label class="text-sm font-medium text-muted-foreground">Alamat</label>
								<div class="flex items-start gap-2">
									<MapPin class="mt-1 h-4 w-4 text-muted-foreground" />
									<p class="text-base">{selectedEmployee.address}</p>
								</div>
							</div>
						{/if}
					</div>
				</div>

				<!-- Salary Info -->
				<div class="border-t pt-4">
					<h3 class="mb-3 font-semibold">Informasi Gaji</h3>
					<div class="rounded-lg bg-muted p-4">
						<div class="grid gap-3 md:grid-cols-2">
							<div>
								<label class="text-sm font-medium text-muted-foreground">Gaji Pokok</label>
								<p class="text-lg font-bold text-primary">{formatCurrency(selectedEmployee.baseSalary)}</p>
							</div>
							{#if selectedEmployee.allowance}
								<div>
									<label class="text-sm font-medium text-muted-foreground">Tunjangan</label>
									<p class="text-lg font-bold text-green-600">{formatCurrency(selectedEmployee.allowance)}</p>
								</div>
							{/if}
						</div>
					</div>
				</div>

				<!-- Documents -->
				{#if selectedEmployee.idNumber}
					<div class="border-t pt-4">
						<h3 class="mb-3 font-semibold">Dokumen</h3>
						<div>
							<label class="text-sm font-medium text-muted-foreground">Nomor KTP</label>
							<div class="flex items-center gap-2">
								<IdCard class="h-4 w-4 text-muted-foreground" />
								<p class="text-base font-mono">{selectedEmployee.idNumber}</p>
							</div>
						</div>
					</div>
				{/if}

				<!-- Employment Info -->
				<div class="border-t pt-4">
					<h3 class="mb-3 font-semibold">Riwayat Pekerjaan</h3>
					<div class="grid gap-3 md:grid-cols-2">
						<div>
							<label class="text-sm font-medium text-muted-foreground">Tanggal Bergabung</label>
							<div class="flex items-center gap-2">
								<Calendar class="h-4 w-4 text-muted-foreground" />
								<p class="text-base">{formatDate(selectedEmployee.joinDate)}</p>
							</div>
						</div>
						{#if selectedEmployee.endDate}
							<div>
								<label class="text-sm font-medium text-muted-foreground">Tanggal Berakhir</label>
								<p class="text-base">{formatDate(selectedEmployee.endDate)}</p>
							</div>
						{/if}
					</div>
				</div>

				<!-- Attendance Summary -->
				<div class="border-t pt-4">
					<h3 class="mb-3 font-semibold">Ringkasan Absensi</h3>
					<div class="rounded-lg bg-muted p-4">
						<div class="grid gap-4 md:grid-cols-3">
							<div>
								<label class="text-sm font-medium text-muted-foreground">Total Absensi</label>
								<p class="text-2xl font-bold">{attendance.length}</p>
							</div>
							<div>
								<label class="text-sm font-medium text-muted-foreground">Hadir</label>
								<p class="text-2xl font-bold text-green-600">{presentCount}</p>
							</div>
							<div>
								<label class="text-sm font-medium text-muted-foreground">Tingkat Kehadiran</label>
								<p class="text-2xl font-bold text-primary">{attendanceRate}%</p>
							</div>
						</div>
					</div>
				</div>

				<!-- Attendance History -->
				{#if attendance.length > 0}
					<div class="border-t pt-4">
						<h3 class="mb-3 font-semibold">Riwayat Absensi ({attendance.length})</h3>
						<div class="max-h-60 space-y-2 overflow-y-auto">
							{#each attendance as record}
								<div class="flex items-center justify-between rounded-lg border p-3">
									<div class="flex items-center gap-3">
										{#if record.status === 'present'}
											<CheckCircle class="h-5 w-5 text-green-600" />
										{:else}
											<XCircle class="h-5 w-5 text-destructive" />
										{/if}
										<div>
											<p class="font-medium">{formatDate(record.date)}</p>
											{#if record.notes}
												<p class="text-sm text-muted-foreground">{record.notes}</p>
											{/if}
										</div>
									</div>
									<span
										class="rounded-full px-2.5 py-1 text-xs font-medium {record.status === 'present'
											? 'bg-green-100 text-green-700'
											: 'bg-red-100 text-red-700'}"
									>
										{record.status === 'present' ? 'Hadir' : 'Tidak Hadir'}
									</span>
								</div>
							{/each}
						</div>
					</div>
				{:else}
					<div class="border-t pt-4">
						<p class="text-center text-sm text-muted-foreground">Belum ada data absensi</p>
					</div>
				{/if}
			</div>
		{/if}
	</DialogContent>
</Dialog>

<!-- Add Dialog -->
<Dialog bind:open={addDialogOpen}>
	<DialogContent class="w-[95vw] max-w-2xl max-h-[85vh] sm:max-h-[90vh] overflow-y-auto">
		<DialogHeader>
			<DialogTitle>Tambah Karyawan Baru</DialogTitle>
		</DialogHeader>
		<form onsubmit={handleEmployeeSubmit} class="space-y-4">
			<div class="grid gap-4 sm:grid-cols-2">
				<div class="space-y-2">
					<Label for="empName">Nama Lengkap <span class="text-destructive">*</span></Label>
					<Input id="empName" bind:value={employeeForm.name} placeholder="Nama lengkap" required />
				</div>

				<div class="space-y-2">
					<Label>Kategori <span class="text-destructive">*</span></Label>
					<Select.Root type="single" bind:value={employeeForm.category}>
						<Select.Trigger class="w-full">
							{#if employeeForm.category === 'cleaning'}
								Cleaning Service
							{:else if employeeForm.category === 'maintenance'}
								Maintenance
							{:else if employeeForm.category === 'security'}
								Security
							{:else if employeeForm.category === 'administrative'}
								Administrative
							{:else}
								<span class="text-muted-foreground">Pilih kategori</span>
							{/if}
						</Select.Trigger>
						<Select.Content>
							<Select.Item value="cleaning">Cleaning Service</Select.Item>
							<Select.Item value="maintenance">Maintenance</Select.Item>
							<Select.Item value="security">Security</Select.Item>
							<Select.Item value="administrative">Administrative</Select.Item>
						</Select.Content>
					</Select.Root>
				</div>

				<div class="space-y-2">
					<Label for="empPhone">No. Telepon <span class="text-destructive">*</span></Label>
					<Input id="empPhone" bind:value={employeeForm.phone} placeholder="08xxxxxxxxxx" required />
				</div>

				<div class="space-y-2">
					<Label for="empEmail">Email</Label>
					<Input id="empEmail" type="email" bind:value={employeeForm.email} placeholder="email@example.com" />
				</div>

				<div class="space-y-2">
					<Label for="empSalary">Gaji Pokok <span class="text-destructive">*</span></Label>
					<Input id="empSalary" type="number" bind:value={employeeForm.baseSalary} placeholder="3000000" required />
				</div>

				<div class="space-y-2">
					<Label for="empJoinDate">Tanggal Bergabung <span class="text-destructive">*</span></Label>
					<Input id="empJoinDate" type="date" bind:value={employeeForm.joinDate} required />
				</div>

				<div class="space-y-2">
					<Label>Status <span class="text-destructive">*</span></Label>
					<Select.Root type="single" bind:value={employeeForm.status}>
						<Select.Trigger class="w-full">
							{#if employeeForm.status === 'active'}
								Aktif
							{:else if employeeForm.status === 'inactive'}
								Tidak Aktif
							{:else}
								<span class="text-muted-foreground">Pilih status</span>
							{/if}
						</Select.Trigger>
						<Select.Content>
							<Select.Item value="active">Aktif</Select.Item>
							<Select.Item value="inactive">Tidak Aktif</Select.Item>
						</Select.Content>
					</Select.Root>
				</div>
			</div>

			<div class="flex flex-col-reverse gap-2 pt-4 sm:flex-row sm:justify-end">
				<Button type="button" variant="outline" onclick={() => (addDialogOpen = false)}>Batal</Button>
				<Button type="submit">Simpan</Button>
			</div>
		</form>
	</DialogContent>
</Dialog>

<!-- Attendance Dialog -->
<Dialog bind:open={attendanceDialogOpen}>
	<DialogContent class="w-[95vw] max-w-2xl max-h-[85vh] sm:max-h-[90vh] overflow-y-auto">
		<DialogHeader>
			<DialogTitle>Input Absensi Manual</DialogTitle>
		</DialogHeader>
		<form onsubmit={handleAttendanceSubmit} class="space-y-4">
			<div class="grid gap-4 sm:grid-cols-2">
				<div class="space-y-2">
					<Label for="attDate">Tanggal <span class="text-destructive">*</span></Label>
					<Input id="attDate" type="date" bind:value={attendanceForm.date} required />
				</div>

				<div class="space-y-2">
					<Label>Karyawan <span class="text-destructive">*</span></Label>
					<Select.Root type="single" bind:value={attendanceForm.employeeId}>
						<Select.Trigger class="w-full">
							{#if attendanceForm.employeeId}
								{employees.find(e => e.id === attendanceForm.employeeId)?.name || 'Pilih karyawan'}
							{:else}
								<span class="text-muted-foreground">Pilih karyawan</span>
							{/if}
						</Select.Trigger>
						<Select.Content>
							{#each employees as emp}
								<Select.Item value={emp.id}>{emp.name} - {emp.category}</Select.Item>
							{/each}
						</Select.Content>
					</Select.Root>
				</div>

				<div class="space-y-2 sm:col-span-2">
					<Label>Status Kehadiran <span class="text-destructive">*</span></Label>
					<Select.Root type="single" bind:value={attendanceForm.status}>
						<Select.Trigger class="w-full">
							{#if attendanceForm.status === 'present'}
								Hadir
							{:else if attendanceForm.status === 'absent'}
								Tidak Hadir
							{:else if attendanceForm.status === 'leave'}
								Cuti
							{:else if attendanceForm.status === 'sick'}
								Sakit
							{:else}
								<span class="text-muted-foreground">Pilih status</span>
							{/if}
						</Select.Trigger>
						<Select.Content>
							<Select.Item value="present">Hadir</Select.Item>
							<Select.Item value="absent">Tidak Hadir</Select.Item>
							<Select.Item value="leave">Cuti</Select.Item>
							<Select.Item value="sick">Sakit</Select.Item>
						</Select.Content>
					</Select.Root>
				</div>

				<div class="space-y-2 sm:col-span-2">
					<Label for="attNotes">Catatan</Label>
					<Textarea id="attNotes" bind:value={attendanceForm.notes} placeholder="Catatan tambahan (opsional)" rows={3} />
				</div>
			</div>

			<div class="flex flex-col-reverse gap-2 pt-4 sm:flex-row sm:justify-end">
				<Button type="button" variant="outline" onclick={() => (attendanceDialogOpen = false)}>Batal</Button>
				<Button type="submit">Simpan</Button>
			</div>
		</form>
	</DialogContent>
</Dialog>
