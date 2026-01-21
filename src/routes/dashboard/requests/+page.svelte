<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Dialog, DialogContent, DialogHeader, DialogTitle } from '$lib/components/ui/dialog';
	import { mockRenovationRequests, mockRepairRequests, mockResidents } from '$lib/data/mock-data';
	import type { RenovationRequest, RepairRequest } from '$lib/types';
	import { Wrench, Hammer, Plus, Clock, CheckCircle, XCircle, AlertCircle, Calendar, FileText, User } from 'lucide-svelte';

	const renovationRequests = mockRenovationRequests;
	const repairRequests = mockRepairRequests;

	let activeTab = $state<'renovation' | 'repair'>('renovation');
	let selectedRenovation = $state<RenovationRequest | null>(null);
	let selectedRepair = $state<RepairRequest | null>(null);
	let renovationDetailOpen = $state(false);
	let repairDetailOpen = $state(false);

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

	function getResidentName(residentId: string): string {
		return mockResidents.find((r) => r.id === residentId)?.name || 'Unknown';
	}

	function getResidentHouse(residentId: string): string {
		return mockResidents.find((r) => r.id === residentId)?.houseNumber || '-';
	}

	function getStatusConfig(status: string) {
		const configs: Record<string, { label: string; class: string; icon: any }> = {
			pending: { label: 'Pending', class: 'bg-yellow-100 text-yellow-700', icon: Clock },
			validated: { label: 'Divalidasi', class: 'bg-blue-100 text-blue-700', icon: CheckCircle },
			approved: { label: 'Disetujui', class: 'bg-green-100 text-green-700', icon: CheckCircle },
			rejected: { label: 'Ditolak', class: 'bg-red-100 text-red-700', icon: XCircle },
			completed: { label: 'Selesai', class: 'bg-gray-100 text-gray-700', icon: CheckCircle }
		};
		return configs[status] || configs.pending;
	}

	function getPriorityConfig(priority: string) {
		const configs: Record<string, { label: string; class: string }> = {
			low: { label: 'Rendah', class: 'bg-gray-100 text-gray-700' },
			medium: { label: 'Sedang', class: 'bg-blue-100 text-blue-700' },
			high: { label: 'Tinggi', class: 'bg-orange-100 text-orange-700' },
			urgent: { label: 'Mendesak', class: 'bg-red-100 text-red-700' }
		};
		return configs[priority] || configs.medium;
	}

	function showRenovationDetail(request: RenovationRequest) {
		selectedRenovation = request;
		renovationDetailOpen = true;
	}

	function showRepairDetail(request: RepairRequest) {
		selectedRepair = request;
		repairDetailOpen = true;
	}
</script>

<div class="space-y-4 sm:space-y-6">
	<div>
		<h1 class="text-2xl font-bold tracking-tight sm:text-3xl">Pengajuan</h1>
		<p class="text-sm text-muted-foreground sm:text-base">Manajemen pengajuan renovasi dan perbaikan</p>
	</div>

	<!-- Tabs -->
	<div class="flex space-x-2 border-b">
		<button
			onclick={() => (activeTab = 'renovation')}
			class="flex items-center space-x-2 border-b-2 px-4 py-2 font-medium transition-colors {activeTab ===
			'renovation'
				? 'border-primary text-primary'
				: 'border-transparent text-muted-foreground hover:text-foreground'}"
		>
			<Hammer class="h-4 w-4" />
			<span>Renovasi ({renovationRequests.length})</span>
		</button>
		<button
			onclick={() => (activeTab = 'repair')}
			class="flex items-center space-x-2 border-b-2 px-4 py-2 font-medium transition-colors {activeTab ===
			'repair'
				? 'border-primary text-primary'
				: 'border-transparent text-muted-foreground hover:text-foreground'}"
		>
			<Wrench class="h-4 w-4" />
			<span>Perbaikan ({repairRequests.length})</span>
		</button>
	</div>

	<!-- Renovation Requests -->
	{#if activeTab === 'renovation'}
		<div class="space-y-3 sm:space-y-4">
			{#each renovationRequests as request}
				{@const statusConfig = getStatusConfig(request.status)}
				<Card>
					<CardContent class="p-4 sm:pt-6">
						<div class="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-4 lg:grid-cols-12">
							<div class="col-span-1 sm:col-span-2 lg:col-span-3">
								<p class="text-xs text-muted-foreground sm:hidden">Penghuni</p>
								<p class="text-sm font-medium">{getResidentName(request.residentId)}</p>
								<p class="text-xs sm:text-sm text-muted-foreground">{getResidentHouse(request.residentId)}</p>
							</div>

							<div class="col-span-2 sm:col-span-2 lg:col-span-4">
								<p class="text-sm sm:text-base font-semibold">{request.title}</p>
								<p class="text-xs sm:text-sm text-muted-foreground line-clamp-2">{request.description}</p>
								<div class="mt-1 sm:mt-2 text-xs text-muted-foreground">
									{new Date(request.startDate).toLocaleDateString('id-ID')} - {new Date(
										request.endDate
									).toLocaleDateString('id-ID')}
								</div>
							</div>

							<div class="col-span-1 lg:col-span-2 hidden sm:block">
								{#if request.estimatedCost}
									<p class="text-xs sm:text-sm text-muted-foreground">Estimasi Biaya</p>
									<p class="text-sm sm:text-base font-semibold">{formatCurrency(request.estimatedCost)}</p>
								{/if}
							</div>

							<div class="col-span-1 lg:col-span-2">
								<p class="text-xs text-muted-foreground sm:hidden mb-1">Status</p>
								<span class="rounded-full px-2 py-0.5 sm:px-2.5 sm:py-1 text-xs font-medium {statusConfig.class}">
									{statusConfig.label}
								</span>
								<p class="mt-1 text-xs text-muted-foreground">
									{new Date(request.submittedAt).toLocaleDateString('id-ID')}
								</p>
							</div>

							<div class="col-span-2 sm:col-span-4 lg:col-span-1 flex gap-2 mt-2 sm:mt-0">
								<Button variant="outline" size="sm" onclick={() => showRenovationDetail(request)} class="flex-1 sm:flex-none">Detail</Button>
							</div>
						</div>

						{#if request.validationNotes}
							<div class="mt-4 rounded-md bg-muted p-3">
								<p class="text-sm font-medium">Catatan Validasi:</p>
								<p class="text-sm text-muted-foreground">{request.validationNotes}</p>
							</div>
						{/if}
					</CardContent>
				</Card>
			{/each}
		</div>
	{/if}

	<!-- Repair Requests -->
	{#if activeTab === 'repair'}
		<div class="space-y-3 sm:space-y-4">
			{#each repairRequests as request}
				{@const statusConfig = getStatusConfig(request.status)}
				{@const priorityConfig = getPriorityConfig(request.priority)}
				<Card>
					<CardContent class="p-4 sm:pt-6">
						<div class="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-4 lg:grid-cols-12">
							<div class="col-span-1 sm:col-span-2 lg:col-span-3">
								<p class="text-xs text-muted-foreground sm:hidden">Penghuni</p>
								<p class="text-sm font-medium">{getResidentName(request.residentId)}</p>
								<p class="text-xs sm:text-sm text-muted-foreground">{getResidentHouse(request.residentId)}</p>
							</div>

							<div class="col-span-2 sm:col-span-2 lg:col-span-4">
								<p class="text-sm sm:text-base font-semibold">{request.title}</p>
								<p class="text-xs sm:text-sm text-muted-foreground line-clamp-2">{request.description}</p>
								<div class="mt-1 sm:mt-2 flex flex-wrap items-center gap-1 sm:gap-2">
									<span class="rounded-full px-2 py-0.5 text-xs font-medium capitalize {priorityConfig.class}">
										{priorityConfig.label}
									</span>
									<span class="rounded-full bg-muted px-2 py-0.5 text-xs font-medium capitalize">
										{request.category}
									</span>
								</div>
							</div>

							<div class="col-span-1 lg:col-span-2 hidden sm:block">
								{#if request.estimatedCost}
									<p class="text-xs sm:text-sm text-muted-foreground">Estimasi Biaya</p>
									<p class="text-sm sm:text-base font-semibold">{formatCurrency(request.estimatedCost)}</p>
								{/if}
							</div>

							<div class="col-span-1 lg:col-span-2">
								<p class="text-xs text-muted-foreground sm:hidden mb-1">Status</p>
								<span class="rounded-full px-2 py-0.5 sm:px-2.5 sm:py-1 text-xs font-medium {statusConfig.class}">
									{statusConfig.label}
								</span>
								<p class="mt-1 text-xs text-muted-foreground">
									{new Date(request.submittedAt).toLocaleDateString('id-ID')}
								</p>
							</div>

							<div class="col-span-2 sm:col-span-4 lg:col-span-1 flex gap-2 mt-2 sm:mt-0">
								<Button variant="outline" size="sm" onclick={() => showRepairDetail(request)} class="flex-1 sm:flex-none">Detail</Button>
							</div>
						</div>

						{#if request.reviewNotes}
							<div class="mt-4 rounded-md bg-muted p-3">
								<p class="text-sm font-medium">Catatan Review:</p>
								<p class="text-sm text-muted-foreground">{request.reviewNotes}</p>
							</div>
						{/if}
					</CardContent>
				</Card>
			{/each}
		</div>
	{/if}
</div>

<!-- Renovation Detail Dialog -->
<Dialog bind:open={renovationDetailOpen}>
	<DialogContent class="w-[95vw] max-w-3xl max-h-[85vh] sm:max-h-[90vh] overflow-y-auto">
		<DialogHeader>
			<DialogTitle>Detail Pengajuan Renovasi</DialogTitle>
		</DialogHeader>
		{#if selectedRenovation}
			{@const statusConfig = getStatusConfig(selectedRenovation.status)}
			<div class="space-y-4">
				<!-- Resident Info -->
				<div class="rounded-lg bg-muted p-4">
					<div class="grid gap-3 md:grid-cols-2">
						<div>
							<label class="text-sm font-medium text-muted-foreground">Penghuni</label>
							<p class="text-base font-semibold">{getResidentName(selectedRenovation.residentId)}</p>
						</div>
						<div>
							<label class="text-sm font-medium text-muted-foreground">Nomor Rumah</label>
							<p class="text-base font-semibold">{getResidentHouse(selectedRenovation.residentId)}</p>
						</div>
					</div>
				</div>

				<!-- Request Info -->
				<div>
					<label class="text-sm font-medium text-muted-foreground">Judul Pengajuan</label>
					<p class="text-lg font-semibold">{selectedRenovation.title}</p>
				</div>

				<div>
					<label class="text-sm font-medium text-muted-foreground">Deskripsi</label>
					<p class="text-base">{selectedRenovation.description}</p>
				</div>

				<!-- Timeline & Cost -->
				<div class="grid gap-4 md:grid-cols-2">
					<div>
						<label class="text-sm font-medium text-muted-foreground">Tanggal Mulai</label>
						<p class="text-base">{formatDate(selectedRenovation.startDate)}</p>
					</div>
					<div>
						<label class="text-sm font-medium text-muted-foreground">Tanggal Selesai</label>
						<p class="text-base">{formatDate(selectedRenovation.endDate)}</p>
					</div>
					{#if selectedRenovation.estimatedCost}
						<div>
							<label class="text-sm font-medium text-muted-foreground">Estimasi Biaya</label>
							<p class="text-lg font-bold text-primary">{formatCurrency(selectedRenovation.estimatedCost)}</p>
						</div>
					{/if}
					<div>
						<label class="text-sm font-medium text-muted-foreground">Status</label>
						<span class="inline-block rounded-full px-2.5 py-1 text-xs font-medium {statusConfig.class}">
							{statusConfig.label}
						</span>
					</div>
				</div>

				<!-- Documents -->
				{#if selectedRenovation.documents && selectedRenovation.documents.length > 0}
					<div class="border-t pt-4">
						<h3 class="mb-3 font-semibold">Dokumen Pendukung ({selectedRenovation.documents.length})</h3>
						<div class="space-y-2">
							{#each selectedRenovation.documents as doc}
								<div class="flex items-center justify-between rounded-lg border p-3">
									<div class="flex items-center gap-3">
										<FileText class="h-5 w-5 text-muted-foreground" />
										<div>
											<p class="font-medium">{doc.name}</p>
											<p class="text-xs text-muted-foreground capitalize">{doc.type}</p>
										</div>
									</div>
									<Button variant="outline" size="sm">Lihat</Button>
								</div>
							{/each}
						</div>
					</div>
				{/if}

				<!-- Validation Notes -->
				{#if selectedRenovation.validationNotes}
					<div class="border-t pt-4">
						<h3 class="mb-2 font-semibold">Catatan Validasi</h3>
						<div class="rounded-lg bg-muted p-3">
							<p class="text-sm">{selectedRenovation.validationNotes}</p>
							{#if selectedRenovation.validatedBy}
								<p class="mt-2 text-xs text-muted-foreground">
									Divalidasi pada: {formatDate(selectedRenovation.validatedAt || selectedRenovation.submittedAt)}
								</p>
							{/if}
						</div>
					</div>
				{/if}

				<!-- Submission Info -->
				<div class="border-t pt-4">
					<div class="grid gap-3 md:grid-cols-2">
						<div>
							<label class="text-sm font-medium text-muted-foreground">Tanggal Pengajuan</label>
							<p class="text-sm">{formatDate(selectedRenovation.submittedAt)}</p>
						</div>
						{#if selectedRenovation.completedAt}
							<div>
								<label class="text-sm font-medium text-muted-foreground">Tanggal Selesai</label>
								<p class="text-sm">{formatDate(selectedRenovation.completedAt)}</p>
							</div>
						{/if}
					</div>
				</div>
			</div>
		{/if}
	</DialogContent>
</Dialog>

<!-- Repair Detail Dialog -->
<Dialog bind:open={repairDetailOpen}>
	<DialogContent class="w-[95vw] max-w-3xl max-h-[85vh] sm:max-h-[90vh] overflow-y-auto">
		<DialogHeader>
			<DialogTitle>Detail Pengajuan Perbaikan</DialogTitle>
		</DialogHeader>
		{#if selectedRepair}
			{@const statusConfig = getStatusConfig(selectedRepair.status)}
			{@const priorityConfig = getPriorityConfig(selectedRepair.priority)}
			<div class="space-y-4">
				<!-- Resident Info -->
				<div class="rounded-lg bg-muted p-4">
					<div class="grid gap-3 md:grid-cols-2">
						<div>
							<label class="text-sm font-medium text-muted-foreground">Penghuni</label>
							<p class="text-base font-semibold">{getResidentName(selectedRepair.residentId)}</p>
						</div>
						<div>
							<label class="text-sm font-medium text-muted-foreground">Nomor Rumah</label>
							<p class="text-base font-semibold">{getResidentHouse(selectedRepair.residentId)}</p>
						</div>
					</div>
				</div>

				<!-- Request Info -->
				<div>
					<label class="text-sm font-medium text-muted-foreground">Judul Pengajuan</label>
					<p class="text-lg font-semibold">{selectedRepair.title}</p>
				</div>

				<div>
					<label class="text-sm font-medium text-muted-foreground">Deskripsi Masalah</label>
					<p class="text-base">{selectedRepair.description}</p>
				</div>

				<!-- Category & Priority -->
				<div class="grid gap-4 md:grid-cols-3">
					<div>
						<label class="text-sm font-medium text-muted-foreground">Kategori</label>
						<p class="text-base font-medium capitalize">{selectedRepair.category}</p>
					</div>
					<div>
						<label class="text-sm font-medium text-muted-foreground">Prioritas</label>
						<span class="inline-block rounded-full px-2.5 py-1 text-xs font-medium {priorityConfig.class}">
							{priorityConfig.label}
						</span>
					</div>
					<div>
						<label class="text-sm font-medium text-muted-foreground">Status</label>
						<span class="inline-block rounded-full px-2.5 py-1 text-xs font-medium {statusConfig.class}">
							{statusConfig.label}
						</span>
					</div>
				</div>

				<!-- Cost -->
				{#if selectedRepair.estimatedCost}
					<div>
						<label class="text-sm font-medium text-muted-foreground">Estimasi Biaya</label>
						<p class="text-lg font-bold text-primary">{formatCurrency(selectedRepair.estimatedCost)}</p>
					</div>
				{/if}

				<!-- Photos -->
				{#if selectedRepair.photos && selectedRepair.photos.length > 0}
					<div class="border-t pt-4">
						<h3 class="mb-3 font-semibold">Foto Dokumentasi ({selectedRepair.photos.length})</h3>
						<div class="grid grid-cols-2 gap-3 md:grid-cols-3">
							{#each selectedRepair.photos as photo}
								<div class="aspect-square overflow-hidden rounded-lg border bg-muted">
									<div class="flex h-full items-center justify-center">
										<FileText class="h-8 w-8 text-muted-foreground" />
									</div>
								</div>
							{/each}
						</div>
					</div>
				{/if}

				<!-- Assignment -->
				{#if selectedRepair.assignedTo}
					<div class="border-t pt-4">
						<h3 class="mb-2 font-semibold">Penugasan</h3>
						<div class="rounded-lg bg-muted p-3">
							<div class="flex items-center gap-2">
								<User class="h-4 w-4 text-muted-foreground" />
								<span class="font-medium">Ditugaskan kepada petugas</span>
							</div>
							{#if selectedRepair.assignedAt}
								<p class="mt-1 text-xs text-muted-foreground">
									Ditugaskan pada: {formatDate(selectedRepair.assignedAt)}
								</p>
							{/if}
						</div>
					</div>
				{/if}

				<!-- Review Notes -->
				{#if selectedRepair.reviewNotes}
					<div class="border-t pt-4">
						<h3 class="mb-2 font-semibold">Catatan Review</h3>
						<div class="rounded-lg bg-muted p-3">
							<p class="text-sm">{selectedRepair.reviewNotes}</p>
							{#if selectedRepair.reviewedBy}
								<p class="mt-2 text-xs text-muted-foreground">
									Direview pada: {formatDate(selectedRepair.reviewedAt || selectedRepair.submittedAt)}
								</p>
							{/if}
						</div>
					</div>
				{/if}

				<!-- Timeline -->
				<div class="border-t pt-4">
					<h3 class="mb-3 font-semibold">Timeline</h3>
					<div class="space-y-2">
						<div class="flex items-center gap-2">
							<Calendar class="h-4 w-4 text-muted-foreground" />
							<div>
								<p class="text-sm font-medium">Diajukan</p>
								<p class="text-xs text-muted-foreground">{formatDate(selectedRepair.submittedAt)}</p>
							</div>
						</div>
						{#if selectedRepair.completedAt}
							<div class="flex items-center gap-2">
								<CheckCircle class="h-4 w-4 text-green-600" />
								<div>
									<p class="text-sm font-medium">Selesai</p>
									<p class="text-xs text-muted-foreground">{formatDate(selectedRepair.completedAt)}</p>
								</div>
							</div>
						{/if}
					</div>
				</div>
			</div>
		{/if}
	</DialogContent>
</Dialog>
