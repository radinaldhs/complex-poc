<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Dialog, DialogContent, DialogHeader, DialogTitle } from '$lib/components/ui/dialog';
	import { mockResidents } from '$lib/data/mock-data';
	import type { Resident } from '$lib/types';
	import { Home, Phone, Mail, Calendar, Users as UsersIcon, Plus, FileText, User } from 'lucide-svelte';

	const residents = mockResidents;

	let selectedResident = $state<Resident | null>(null);
	let detailDialogOpen = $state(false);
	let addDialogOpen = $state(false);

	function formatDate(date: Date): string {
		return new Intl.DateTimeFormat('id-ID', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		}).format(date);
	}

	function showDetail(resident: Resident) {
		selectedResident = resident;
		detailDialogOpen = true;
	}

	function showAddDialog() {
		addDialogOpen = true;
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<div>
			<h1 class="text-3xl font-bold tracking-tight">Data Penghuni</h1>
			<p class="text-muted-foreground">Manajemen data penghuni River Valley Residence</p>
		</div>
		<Button onclick={showAddDialog}>
			<Plus class="mr-2 h-4 w-4" />
			Tambah Penghuni
		</Button>
	</div>

	<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
		{#each residents as resident}
			<Card>
				<CardHeader>
					<div class="flex items-start justify-between">
						<div>
							<CardTitle class="text-lg">{resident.name}</CardTitle>
							<div class="mt-1 flex items-center text-sm text-muted-foreground">
								<Home class="mr-1 h-4 w-4" />
								{resident.houseNumber}
							</div>
						</div>
						<span
							class="rounded-full px-2 py-1 text-xs font-medium {resident.status === 'active'
								? 'bg-green-100 text-green-700'
								: 'bg-gray-100 text-gray-700'}"
						>
							{resident.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
						</span>
					</div>
				</CardHeader>
				<CardContent class="space-y-3">
					<div class="space-y-2 text-sm">
						{#if resident.phone}
							<div class="flex items-center text-muted-foreground">
								<Phone class="mr-2 h-4 w-4" />
								{resident.phone}
							</div>
						{/if}
						{#if resident.email}
							<div class="flex items-center text-muted-foreground">
								<Mail class="mr-2 h-4 w-4" />
								{resident.email}
							</div>
						{/if}
						<div class="flex items-center text-muted-foreground">
							<Calendar class="mr-2 h-4 w-4" />
							{formatDate(resident.moveInDate)}
						</div>
					</div>

					<div class="border-t pt-3">
						<div class="flex items-center justify-between text-sm">
							<span class="text-muted-foreground">Tipe:</span>
							<span class="font-medium capitalize">{resident.occupancyType === 'owner' ? 'Pemilik' : 'Penyewa'}</span>
						</div>
						{#if resident.workers.length > 0}
							<div class="mt-2 flex items-center justify-between text-sm">
								<span class="text-muted-foreground">Pekerja:</span>
								<div class="flex items-center font-medium">
									<UsersIcon class="mr-1 h-4 w-4" />
									{resident.workers.length}
								</div>
							</div>
						{/if}
					</div>

					<div class="flex gap-2">
						<Button variant="outline" size="sm" class="flex-1" onclick={() => showDetail(resident)}>Detail</Button>
						<Button variant="outline" size="sm" class="flex-1" onclick={() => showDetail(resident)}>Edit</Button>
					</div>
				</CardContent>
			</Card>
		{/each}
	</div>
</div>

<!-- Detail Dialog -->
<Dialog bind:open={detailDialogOpen}>
	<DialogContent class="max-w-2xl max-h-[90vh] overflow-y-auto">
		<DialogHeader>
			<DialogTitle>Detail Penghuni</DialogTitle>
		</DialogHeader>
		{#if selectedResident}
			<div class="space-y-4">
				<!-- Basic Info -->
				<div class="grid gap-4 md:grid-cols-2">
					<div>
						<label class="text-sm font-medium text-muted-foreground">Nama Lengkap</label>
						<p class="text-base font-semibold">{selectedResident.name}</p>
					</div>
					<div>
						<label class="text-sm font-medium text-muted-foreground">Nomor Rumah</label>
						<p class="text-base font-semibold">{selectedResident.houseNumber}</p>
					</div>
					<div>
						<label class="text-sm font-medium text-muted-foreground">No. Telepon</label>
						<p class="text-base">{selectedResident.phone}</p>
					</div>
					<div>
						<label class="text-sm font-medium text-muted-foreground">Email</label>
						<p class="text-base">{selectedResident.email || '-'}</p>
					</div>
					<div>
						<label class="text-sm font-medium text-muted-foreground">No. KTP</label>
						<p class="text-base">{selectedResident.ktpNumber}</p>
					</div>
					<div>
						<label class="text-sm font-medium text-muted-foreground">Tipe Hunian</label>
						<p class="text-base capitalize">{selectedResident.occupancyType === 'owner' ? 'Pemilik' : 'Penyewa'}</p>
					</div>
					<div>
						<label class="text-sm font-medium text-muted-foreground">Tanggal Masuk</label>
						<p class="text-base">{formatDate(selectedResident.moveInDate)}</p>
					</div>
					<div>
						<label class="text-sm font-medium text-muted-foreground">Status</label>
						<span class="inline-block rounded-full px-2 py-1 text-xs font-medium {selectedResident.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}">
							{selectedResident.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
						</span>
					</div>
				</div>

				<!-- Documents -->
				<div class="border-t pt-4">
					<h3 class="mb-3 font-semibold">Dokumen</h3>
					<div class="grid gap-2">
						<div class="flex items-center justify-between rounded-md border p-3">
							<div class="flex items-center gap-2">
								<FileText class="h-4 w-4 text-muted-foreground" />
								<span class="text-sm">KTP</span>
							</div>
							<span class="text-xs text-muted-foreground">{selectedResident.ktpFile || 'Belum diupload'}</span>
						</div>
						<div class="flex items-center justify-between rounded-md border p-3">
							<div class="flex items-center gap-2">
								<FileText class="h-4 w-4 text-muted-foreground" />
								<span class="text-sm">Kartu Keluarga</span>
							</div>
							<span class="text-xs text-muted-foreground">{selectedResident.kkFile || 'Belum diupload'}</span>
						</div>
					</div>
				</div>

				<!-- Workers -->
				{#if selectedResident.workers.length > 0}
					<div class="border-t pt-4">
						<h3 class="mb-3 font-semibold">Data Pekerja ({selectedResident.workers.length})</h3>
						<div class="space-y-2">
							{#each selectedResident.workers as worker}
								<div class="rounded-md border p-3">
									<div class="flex items-center justify-between">
										<div>
											<p class="font-medium">{worker.name}</p>
											<p class="text-sm text-muted-foreground capitalize">{worker.type} {worker.phone ? `• ${worker.phone}` : ''}</p>
										</div>
										<span class="rounded-full px-2 py-1 text-xs font-medium {worker.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}">
											{worker.status === 'active' ? 'Aktif' : 'Tidak Aktif'}
										</span>
									</div>
								</div>
							{/each}
						</div>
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
			<DialogTitle>Tambah Penghuni Baru</DialogTitle>
		</DialogHeader>
		<div class="space-y-4">
			<p class="text-sm text-muted-foreground">
				Form untuk menambah penghuni baru akan ditampilkan di sini. Pada implementasi penuh, form ini akan mencakup semua field yang diperlukan dan integrasi dengan backend untuk menyimpan data.
			</p>
			<div class="flex justify-end gap-2">
				<Button variant="outline" onclick={() => (addDialogOpen = false)}>Batal</Button>
				<Button onclick={() => { addDialogOpen = false; }}>Simpan</Button>
			</div>
		</div>
	</DialogContent>
</Dialog>
