<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Dialog, DialogContent, DialogHeader, DialogTitle } from '$lib/components/ui/dialog';
	import { mockEmployees, mockAttendance } from '$lib/data/mock-data';
	import type { Employee } from '$lib/types';
	import { Briefcase, Phone, Calendar, Plus, UserCheck, DollarSign, Mail, MapPin, IdCard, CheckCircle, XCircle } from 'lucide-svelte';

	const employees = mockEmployees;
	const attendanceRecords = mockAttendance;

	let selectedEmployee = $state<Employee | null>(null);
	let detailDialogOpen = $state(false);
	let addDialogOpen = $state(false);
	let attendanceDialogOpen = $state(false);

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
		addDialogOpen = true;
	}

	function showAttendance() {
		attendanceDialogOpen = true;
	}

	const totalSalary = employees.reduce((sum, e) => sum + e.baseSalary, 0);
	const presentToday = attendanceRecords.filter((a) => a.status === 'present').length;
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<div>
			<h1 class="text-3xl font-bold tracking-tight">Data Karyawan & Absensi</h1>
			<p class="text-muted-foreground">Manajemen data karyawan dan input absensi manual</p>
		</div>
		<div class="flex gap-2">
			<Button variant="outline" onclick={showAttendance}>
				<Plus class="mr-2 h-4 w-4" />
				Input Absensi
			</Button>
			<Button onclick={showAdd}>
				<Plus class="mr-2 h-4 w-4" />
				Tambah Karyawan
			</Button>
		</div>
	</div>

	<!-- Summary Cards -->
	<div class="grid gap-4 md:grid-cols-4">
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
	<div class="space-y-4">
		{#each employees as employee}
			{@const attendance = getRecentAttendance(employee.id)}
			<Card>
				<CardContent class="pt-6">
					<div class="grid gap-4 md:grid-cols-12">
						<!-- Employee Info -->
						<div class="md:col-span-3">
							<p class="text-sm font-medium text-muted-foreground">#{employee.employeeNumber}</p>
							<p class="font-semibold">{employee.name}</p>
							<p class="text-sm capitalize text-muted-foreground">{employee.category}</p>
						</div>

						<!-- Contact -->
						<div class="md:col-span-3">
							<div class="space-y-1 text-sm">
								<div class="flex items-center text-muted-foreground">
									<Phone class="mr-2 h-4 w-4" />
									{employee.phone}
								</div>
								<div class="flex items-center text-muted-foreground">
									<Calendar class="mr-2 h-4 w-4" />
									{formatDate(employee.joinDate)}
								</div>
							</div>
						</div>

						<!-- Salary -->
						<div class="md:col-span-2">
							<p class="text-sm text-muted-foreground">Gaji Pokok</p>
							<p class="font-semibold">{formatCurrency(employee.baseSalary)}</p>
						</div>

						<!-- Status -->
						<div class="md:col-span-2">
							<span
								class="rounded-full px-2.5 py-1 text-xs font-medium {employee.status === 'active'
									? 'bg-green-100 text-green-700'
									: 'bg-gray-100 text-gray-700'}"
							>
								{employee.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
							</span>
						</div>

						<!-- Actions -->
						<div class="flex gap-2 md:col-span-2">
							<Button variant="outline" size="sm" onclick={() => showDetail(employee)}>Detail</Button>
							<Button variant="outline" size="sm" onclick={() => showDetail(employee)}>Edit</Button>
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
	<DialogContent class="max-w-3xl max-h-[90vh] overflow-y-auto">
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
	<DialogContent>
		<DialogHeader>
			<DialogTitle>Tambah Karyawan Baru</DialogTitle>
		</DialogHeader>
		<div class="space-y-4">
			<p class="text-sm text-muted-foreground">
				Form penambahan karyawan baru akan ditampilkan di sini. Pada implementasi penuh, form ini akan mencakup:
			</p>
			<ul class="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
				<li>Generate nomor karyawan otomatis</li>
				<li>Input nama lengkap</li>
				<li>Pilih kategori (Cleaning Service, Maintenance, Administrative, dll)</li>
				<li>Input nomor telepon dan email</li>
				<li>Input alamat lengkap</li>
				<li>Upload dokumen KTP</li>
				<li>Set gaji pokok dan tunjangan</li>
				<li>Set tanggal bergabung</li>
			</ul>
			<div class="flex justify-end gap-2 pt-4">
				<Button variant="outline" onclick={() => (addDialogOpen = false)}>Batal</Button>
				<Button onclick={() => { addDialogOpen = false; }}>Simpan</Button>
			</div>
		</div>
	</DialogContent>
</Dialog>

<!-- Attendance Dialog -->
<Dialog bind:open={attendanceDialogOpen}>
	<DialogContent>
		<DialogHeader>
			<DialogTitle>Input Absensi Manual</DialogTitle>
		</DialogHeader>
		<div class="space-y-4">
			<p class="text-sm text-muted-foreground">
				Form input absensi manual akan ditampilkan di sini. Pada implementasi penuh, form ini akan mencakup:
			</p>
			<ul class="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
				<li>Pilih tanggal absensi</li>
				<li>Pilih karyawan dari dropdown (atau multiple select untuk bulk input)</li>
				<li>Pilih status: Hadir / Tidak Hadir</li>
				<li>Input catatan (optional)</li>
				<li>Preview sebelum menyimpan</li>
			</ul>
			<div class="flex justify-end gap-2 pt-4">
				<Button variant="outline" onclick={() => (attendanceDialogOpen = false)}>Batal</Button>
				<Button onclick={() => { attendanceDialogOpen = false; }}>Simpan</Button>
			</div>
		</div>
	</DialogContent>
</Dialog>
