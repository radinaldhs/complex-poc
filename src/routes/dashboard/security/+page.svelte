<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Dialog, DialogContent, DialogHeader, DialogTitle } from '$lib/components/ui/dialog';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import * as Select from '$lib/components/ui/select';
	import { mockSecurityStaff } from '$lib/data/mock-data';
	import type { SecurityStaff } from '$lib/types';
	import { ShieldCheck, Phone, Mail, Clock, Plus, UserCheck, MapPin, IdCard } from 'lucide-svelte';

	const securityStaff = mockSecurityStaff;

	let selectedStaff = $state<SecurityStaff | null>(null);
	let detailDialogOpen = $state(false);
	let addDialogOpen = $state(false);

	// Form state
	let formData = $state({
		name: '',
		type: '' as string,
		position: '',
		phone: '',
		email: '',
		shiftSchedule: '',
		joinDate: '',
		status: 'active' as string
	});

	function formatDate(date: Date): string {
		return new Intl.DateTimeFormat('id-ID', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		}).format(date);
	}

	function showDetail(staff: SecurityStaff) {
		selectedStaff = staff;
		detailDialogOpen = true;
	}

	function showAdd() {
		resetForm();
		addDialogOpen = true;
	}

	function resetForm() {
		formData = {
			name: '',
			type: '',
			position: '',
			phone: '',
			email: '',
			shiftSchedule: '',
			joinDate: '',
			status: 'active'
		};
	}

	function handleSubmit(e: Event) {
		e.preventDefault();
		console.log('New staff:', formData);
		addDialogOpen = false;
		resetForm();
	}
</script>

<div class="space-y-4 sm:space-y-6">
	<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<h1 class="text-2xl font-bold tracking-tight sm:text-3xl">Data Satpam & Pengurus</h1>
			<p class="text-sm text-muted-foreground sm:text-base">Manajemen data satpam dan pengurus paguyuban</p>
		</div>
		<Button onclick={showAdd} class="w-full sm:w-auto">
			<Plus class="mr-2 h-4 w-4" />
			Tambah Staff
		</Button>
	</div>

	<!-- Summary Cards -->
	<div class="grid gap-3 grid-cols-1 sm:gap-4 sm:grid-cols-3">
		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Total Staff</CardTitle>
				<UserCheck class="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold">{securityStaff.length}</div>
				<p class="text-xs text-muted-foreground">Staff aktif</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Satpam</CardTitle>
				<ShieldCheck class="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold">
					{securityStaff.filter((s) => s.type === 'satpam').length}
				</div>
				<p class="text-xs text-muted-foreground">Petugas keamanan</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Pengurus</CardTitle>
				<UserCheck class="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold">
					{securityStaff.filter((s) => s.type === 'pengurus').length}
				</div>
				<p class="text-xs text-muted-foreground">Pengurus paguyuban</p>
			</CardContent>
		</Card>
	</div>

	<!-- Staff List -->
	<div class="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
		{#each securityStaff as staff}
			<Card>
				<CardHeader>
					<div class="flex items-start justify-between">
						<div>
							<CardTitle class="text-lg">{staff.name}</CardTitle>
							<div class="mt-1 flex items-center text-sm text-muted-foreground">
								<ShieldCheck class="mr-1 h-4 w-4" />
								{staff.type === 'satpam' ? 'Satpam' : 'Pengurus'}
							</div>
						</div>
						<span
							class="rounded-full px-2 py-1 text-xs font-medium {staff.status === 'active'
								? 'bg-green-100 text-green-700'
								: 'bg-gray-100 text-gray-700'}"
						>
							{staff.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
						</span>
					</div>
				</CardHeader>
				<CardContent class="space-y-3">
					<div class="space-y-2 text-sm">
						{#if staff.position}
							<div class="flex items-center text-muted-foreground">
								<UserCheck class="mr-2 h-4 w-4" />
								<span class="font-medium">{staff.position}</span>
							</div>
						{/if}
						{#if staff.shiftSchedule}
							<div class="flex items-center text-muted-foreground">
								<Clock class="mr-2 h-4 w-4" />
								{staff.shiftSchedule}
							</div>
						{/if}
						<div class="flex items-center text-muted-foreground">
							<Phone class="mr-2 h-4 w-4" />
							{staff.phone}
						</div>
						{#if staff.email}
							<div class="flex items-center text-muted-foreground">
								<Mail class="mr-2 h-4 w-4" />
								{staff.email}
							</div>
						{/if}
					</div>

					<div class="border-t pt-3">
						<div class="flex items-center justify-between text-sm">
							<span class="text-muted-foreground">Bergabung:</span>
							<span class="font-medium">{formatDate(staff.joinDate)}</span>
						</div>
					</div>

					<div class="flex gap-2">
						<Button variant="outline" size="sm" class="flex-1" onclick={() => showDetail(staff)}>Detail</Button>
						<Button variant="outline" size="sm" class="flex-1" onclick={() => showDetail(staff)}>Edit</Button>
					</div>
				</CardContent>
			</Card>
		{/each}
	</div>
</div>

<!-- Detail Dialog -->
<Dialog bind:open={detailDialogOpen}>
	<DialogContent class="w-[95vw] max-w-2xl max-h-[85vh] sm:max-h-[90vh] overflow-y-auto">
		<DialogHeader>
			<DialogTitle>Detail {selectedStaff?.type === 'satpam' ? 'Satpam' : 'Pengurus'}</DialogTitle>
		</DialogHeader>
		{#if selectedStaff}
			<div class="space-y-4">
				<!-- Personal Info -->
				<div class="rounded-lg bg-muted p-4">
					<h3 class="mb-3 font-semibold">Informasi Pribadi</h3>
					<div class="grid gap-3 md:grid-cols-2">
						<div>
							<label class="text-sm font-medium text-muted-foreground">Nama Lengkap</label>
							<p class="text-base font-semibold">{selectedStaff.name}</p>
						</div>
						<div>
							<label class="text-sm font-medium text-muted-foreground">Status</label>
							<span
								class="inline-block rounded-full px-2.5 py-1 text-xs font-medium {selectedStaff.status === 'active'
									? 'bg-green-100 text-green-700'
									: 'bg-gray-100 text-gray-700'}"
							>
								{selectedStaff.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
							</span>
						</div>
					</div>
				</div>

				<!-- Position Info -->
				<div>
					<h3 class="mb-3 font-semibold">Jabatan</h3>
					<div class="grid gap-3 md:grid-cols-2">
						<div>
							<label class="text-sm font-medium text-muted-foreground">Tipe</label>
							<div class="flex items-center gap-2">
								<ShieldCheck class="h-4 w-4 text-muted-foreground" />
								<p class="text-base font-medium">{selectedStaff.type === 'satpam' ? 'Satpam' : 'Pengurus Paguyuban'}</p>
							</div>
						</div>
						{#if selectedStaff.position}
							<div>
								<label class="text-sm font-medium text-muted-foreground">Posisi</label>
								<div class="flex items-center gap-2">
									<UserCheck class="h-4 w-4 text-muted-foreground" />
									<p class="text-base font-medium">{selectedStaff.position}</p>
								</div>
							</div>
						{/if}
					</div>
				</div>

				<!-- Contact Info -->
				<div class="border-t pt-4">
					<h3 class="mb-3 font-semibold">Informasi Kontak</h3>
					<div class="space-y-3">
						<div>
							<label class="text-sm font-medium text-muted-foreground">Nomor Telepon</label>
							<div class="flex items-center gap-2">
								<Phone class="h-4 w-4 text-muted-foreground" />
								<p class="text-base">{selectedStaff.phone}</p>
							</div>
						</div>
						{#if selectedStaff.email}
							<div>
								<label class="text-sm font-medium text-muted-foreground">Email</label>
								<div class="flex items-center gap-2">
									<Mail class="h-4 w-4 text-muted-foreground" />
									<p class="text-base">{selectedStaff.email}</p>
								</div>
							</div>
						{/if}
						{#if selectedStaff.address}
							<div>
								<label class="text-sm font-medium text-muted-foreground">Alamat</label>
								<div class="flex items-start gap-2">
									<MapPin class="mt-1 h-4 w-4 text-muted-foreground" />
									<p class="text-base">{selectedStaff.address}</p>
								</div>
							</div>
						{/if}
					</div>
				</div>

				<!-- Schedule Info -->
				{#if selectedStaff.shiftSchedule}
					<div class="border-t pt-4">
						<h3 class="mb-3 font-semibold">Jadwal Kerja</h3>
						<div class="rounded-lg bg-muted p-3">
							<div class="flex items-center gap-2">
								<Clock class="h-4 w-4 text-muted-foreground" />
								<p class="text-base font-medium">{selectedStaff.shiftSchedule}</p>
							</div>
						</div>
					</div>
				{/if}

				<!-- Documents -->
				{#if selectedStaff.idNumber}
					<div class="border-t pt-4">
						<h3 class="mb-3 font-semibold">Dokumen</h3>
						<div>
							<label class="text-sm font-medium text-muted-foreground">Nomor KTP</label>
							<div class="flex items-center gap-2">
								<IdCard class="h-4 w-4 text-muted-foreground" />
								<p class="text-base font-mono">{selectedStaff.idNumber}</p>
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
							<p class="text-base">{formatDate(selectedStaff.joinDate)}</p>
						</div>
						{#if selectedStaff.endDate}
							<div>
								<label class="text-sm font-medium text-muted-foreground">Tanggal Berakhir</label>
								<p class="text-base">{formatDate(selectedStaff.endDate)}</p>
							</div>
						{/if}
					</div>
				</div>
			</div>
		{/if}
	</DialogContent>
</Dialog>

<!-- Add Dialog -->
<Dialog bind:open={addDialogOpen}>
	<DialogContent class="w-[95vw] max-w-2xl max-h-[85vh] sm:max-h-[90vh] overflow-y-auto">
		<DialogHeader>
			<DialogTitle>Tambah Staff Baru</DialogTitle>
		</DialogHeader>
		<form onsubmit={handleSubmit} class="space-y-4">
			<div class="grid gap-4 sm:grid-cols-2">
				<div class="space-y-2">
					<Label for="staffName">Nama Lengkap <span class="text-destructive">*</span></Label>
					<Input id="staffName" bind:value={formData.name} placeholder="Nama lengkap" required />
				</div>

				<div class="space-y-2">
					<Label>Tipe <span class="text-destructive">*</span></Label>
					<Select.Root type="single" bind:value={formData.type}>
						<Select.Trigger class="w-full">
							{#if formData.type === 'satpam'}
								Satpam
							{:else if formData.type === 'pengurus'}
								Pengurus
							{:else}
								<span class="text-muted-foreground">Pilih tipe</span>
							{/if}
						</Select.Trigger>
						<Select.Content>
							<Select.Item value="satpam">Satpam</Select.Item>
							<Select.Item value="pengurus">Pengurus</Select.Item>
						</Select.Content>
					</Select.Root>
				</div>

				{#if formData.type === 'pengurus'}
					<div class="space-y-2">
						<Label for="staffPosition">Posisi <span class="text-destructive">*</span></Label>
						<Input id="staffPosition" bind:value={formData.position} placeholder="Ketua RT, Sekretaris, dll" required />
					</div>
				{/if}

				{#if formData.type === 'satpam'}
					<div class="space-y-2">
						<Label for="staffShift">Jadwal Shift <span class="text-destructive">*</span></Label>
						<Input id="staffShift" bind:value={formData.shiftSchedule} placeholder="Shift Pagi (06:00 - 14:00)" required />
					</div>
				{/if}

				<div class="space-y-2">
					<Label for="staffPhone">No. Telepon <span class="text-destructive">*</span></Label>
					<Input id="staffPhone" bind:value={formData.phone} placeholder="08xxxxxxxxxx" required />
				</div>

				<div class="space-y-2">
					<Label for="staffEmail">Email</Label>
					<Input id="staffEmail" type="email" bind:value={formData.email} placeholder="email@example.com" />
				</div>

				<div class="space-y-2">
					<Label for="staffJoinDate">Tanggal Bergabung <span class="text-destructive">*</span></Label>
					<Input id="staffJoinDate" type="date" bind:value={formData.joinDate} required />
				</div>

				<div class="space-y-2">
					<Label>Status <span class="text-destructive">*</span></Label>
					<Select.Root type="single" bind:value={formData.status}>
						<Select.Trigger class="w-full">
							{#if formData.status === 'active'}
								Aktif
							{:else if formData.status === 'inactive'}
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
