<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Dialog, DialogContent, DialogHeader, DialogTitle } from '$lib/components/ui/dialog';
	import { mockBillings, mockResidents } from '$lib/data/mock-data';
	import type { Billing } from '$lib/types';
	import { Receipt, Plus, FileText, CheckCircle, Clock, AlertCircle, Calendar, Home, User } from 'lucide-svelte';

	const billings = mockBillings;

	let selectedBilling = $state<Billing | null>(null);
	let detailDialogOpen = $state(false);
	let addDialogOpen = $state(false);

	function formatCurrency(amount: number): string {
		return new Intl.NumberFormat('id-ID', {
			style: 'currency',
			currency: 'IDR',
			minimumFractionDigits: 0
		}).format(amount);
	}

	function formatPeriod(period: string): string {
		const [year, month] = period.split('-');
		const date = new Date(parseInt(year), parseInt(month) - 1);
		return new Intl.DateTimeFormat('id-ID', {
			year: 'numeric',
			month: 'long'
		}).format(date);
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
			draft: { label: 'Draft', class: 'bg-gray-100 text-gray-700', icon: FileText },
			published: { label: 'Terbit', class: 'bg-blue-100 text-blue-700', icon: AlertCircle },
			cicil: { label: 'Cicil', class: 'bg-yellow-100 text-yellow-700', icon: Clock },
			lunas: { label: 'Lunas', class: 'bg-green-100 text-green-700', icon: CheckCircle },
			dibatalkan: { label: 'Batal', class: 'bg-red-100 text-red-700', icon: AlertCircle }
		};
		return configs[status] || configs.draft;
	}

	function getTotalPaid(billing: any): number {
		return billing.payments.reduce((sum: number, p: any) => sum + p.amount, 0);
	}

	function showDetail(billing: Billing) {
		selectedBilling = billing;
		detailDialogOpen = true;
	}

	function showAddDialog() {
		addDialogOpen = true;
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<div>
			<h1 class="text-3xl font-bold tracking-tight">Tagihan IPL & Air</h1>
			<p class="text-muted-foreground">Manajemen tagihan dan pembayaran</p>
		</div>
		<Button onclick={showAddDialog}>
			<Plus class="mr-2 h-4 w-4" />
			Buat Tagihan
		</Button>
	</div>

	<!-- Summary Cards -->
	<div class="grid gap-4 md:grid-cols-3">
		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Total Tagihan</CardTitle>
				<Receipt class="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold">{billings.length}</div>
				<p class="text-xs text-muted-foreground">Periode Januari 2025</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Sudah Dibayar</CardTitle>
				<CheckCircle class="h-4 w-4 text-green-600" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold">{billings.filter((b) => b.status === 'lunas').length}</div>
				<p class="text-xs text-muted-foreground">Lunas penuh</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Belum Dibayar</CardTitle>
				<AlertCircle class="h-4 w-4 text-destructive" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold">
					{billings.filter((b) => b.status === 'published').length}
				</div>
				<p class="text-xs text-muted-foreground">Menunggu pembayaran</p>
			</CardContent>
		</Card>
	</div>

	<!-- Billing List -->
	<div class="space-y-4">
		{#each billings as billing}
			{@const statusConfig = getStatusConfig(billing.status)}
			{@const totalPaid = getTotalPaid(billing)}
			{@const remaining = billing.totalAmount - totalPaid}
			<Card>
				<CardContent class="pt-6">
					<div class="grid gap-4 md:grid-cols-12">
						<!-- Resident Info -->
						<div class="md:col-span-3">
							<p class="text-sm font-medium">{getResidentName(billing.residentId)}</p>
							<p class="text-sm text-muted-foreground">{getResidentHouse(billing.residentId)}</p>
						</div>

						<!-- Billing Details -->
						<div class="md:col-span-3">
							<p class="text-sm font-medium capitalize">{billing.category === 'ipl' ? 'IPL' : 'Air'}</p>
							<p class="text-sm text-muted-foreground">{formatPeriod(billing.period)}</p>
						</div>

						<!-- Amount -->
						<div class="md:col-span-3">
							<p class="text-sm text-muted-foreground">Total Tagihan</p>
							<p class="font-semibold">{formatCurrency(billing.totalAmount)}</p>
							{#if billing.fineAmount > 0}
								<p class="text-xs text-destructive">Denda: {formatCurrency(billing.fineAmount)}</p>
							{/if}
						</div>

						<!-- Payment Status -->
						<div class="md:col-span-2">
							<span class="rounded-full px-2.5 py-1 text-xs font-medium {statusConfig.class}">
								{statusConfig.label}
							</span>
							{#if billing.status === 'cicil'}
								<p class="mt-1 text-xs text-muted-foreground">
									Sisa: {formatCurrency(remaining)}
								</p>
							{/if}
						</div>

						<!-- Actions -->
						<div class="flex gap-2 md:col-span-1">
							<Button variant="outline" size="sm" onclick={() => showDetail(billing)}>Detail</Button>
						</div>
					</div>

					<!-- Payment Info -->
					{#if billing.payments.length > 0}
						<div class="mt-4 border-t pt-4">
							<p class="mb-2 text-sm font-medium">Riwayat Pembayaran:</p>
							<div class="space-y-1">
								{#each billing.payments as payment}
									<div class="flex items-center justify-between text-sm">
										<span class="text-muted-foreground">
											{new Date(payment.paymentDate).toLocaleDateString('id-ID')}
										</span>
										<span class="font-medium">{formatCurrency(payment.amount)}</span>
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
			<DialogTitle>Detail Tagihan</DialogTitle>
		</DialogHeader>
		{#if selectedBilling}
			{@const statusConfig = getStatusConfig(selectedBilling.status)}
			{@const totalPaid = getTotalPaid(selectedBilling)}
			{@const remaining = selectedBilling.totalAmount - totalPaid}
			<div class="space-y-4">
				<!-- Resident Info -->
				<div class="rounded-lg bg-muted p-4">
					<div class="grid gap-3 md:grid-cols-2">
						<div>
							<label class="text-sm font-medium text-muted-foreground">Penghuni</label>
							<p class="text-base font-semibold">{getResidentName(selectedBilling.residentId)}</p>
						</div>
						<div>
							<label class="text-sm font-medium text-muted-foreground">Nomor Rumah</label>
							<p class="text-base font-semibold">{getResidentHouse(selectedBilling.residentId)}</p>
						</div>
					</div>
				</div>

				<!-- Billing Info -->
				<div class="grid gap-4 md:grid-cols-2">
					<div>
						<label class="text-sm font-medium text-muted-foreground">Kategori</label>
						<p class="text-base font-semibold capitalize">{selectedBilling.category === 'ipl' ? 'IPL' : 'Air'}</p>
					</div>
					<div>
						<label class="text-sm font-medium text-muted-foreground">Periode</label>
						<p class="text-base font-semibold">{formatPeriod(selectedBilling.period)}</p>
					</div>
					<div>
						<label class="text-sm font-medium text-muted-foreground">Jatuh Tempo</label>
						<p class="text-base">{formatDate(selectedBilling.dueDate)}</p>
					</div>
					<div>
						<label class="text-sm font-medium text-muted-foreground">Status</label>
						<span class="inline-block rounded-full px-2.5 py-1 text-xs font-medium {statusConfig.class}">
							{statusConfig.label}
						</span>
					</div>
				</div>

				<!-- Amount Breakdown -->
				<div class="border-t pt-4">
					<h3 class="mb-3 font-semibold">Rincian Tagihan</h3>
					<div class="space-y-2 rounded-lg bg-muted p-4">
						<div class="flex justify-between text-sm">
							<span class="text-muted-foreground">Tagihan Pokok</span>
							<span class="font-medium">{formatCurrency(selectedBilling.amount)}</span>
						</div>
						{#if selectedBilling.fineAmount > 0}
							<div class="flex justify-between text-sm">
								<span class="text-muted-foreground">Denda</span>
								<span class="font-medium text-destructive">{formatCurrency(selectedBilling.fineAmount)}</span>
							</div>
						{/if}
						{#if selectedBilling.discount > 0}
							<div class="flex justify-between text-sm">
								<span class="text-muted-foreground">Diskon</span>
								<span class="font-medium text-green-600">-{formatCurrency(selectedBilling.discount)}</span>
							</div>
						{/if}
						<div class="border-t pt-2">
							<div class="flex justify-between">
								<span class="font-semibold">Total Tagihan</span>
								<span class="text-lg font-bold">{formatCurrency(selectedBilling.totalAmount)}</span>
							</div>
						</div>
						{#if totalPaid > 0}
							<div class="flex justify-between text-sm">
								<span class="text-muted-foreground">Sudah Dibayar</span>
								<span class="font-medium text-green-600">{formatCurrency(totalPaid)}</span>
							</div>
							{#if remaining > 0}
								<div class="flex justify-between">
									<span class="font-semibold">Sisa</span>
									<span class="text-lg font-bold text-destructive">{formatCurrency(remaining)}</span>
								</div>
							{/if}
						{/if}
					</div>
				</div>

				<!-- Payment History -->
				{#if selectedBilling.payments.length > 0}
					<div class="border-t pt-4">
						<h3 class="mb-3 font-semibold">Riwayat Pembayaran ({selectedBilling.payments.length})</h3>
						<div class="space-y-2">
							{#each selectedBilling.payments as payment}
								<div class="rounded-lg border p-3">
									<div class="flex items-start justify-between">
										<div class="flex-1">
											<div class="flex items-center gap-2">
												<Calendar class="h-4 w-4 text-muted-foreground" />
												<span class="font-medium">{formatDate(payment.paymentDate)}</span>
											</div>
											{#if payment.notes}
												<p class="mt-1 text-sm text-muted-foreground">{payment.notes}</p>
											{/if}
											{#if payment.validatedBy}
												<p class="mt-1 text-xs text-muted-foreground">
													Divalidasi: {formatDate(payment.validatedAt || payment.createdAt)}
												</p>
											{/if}
										</div>
										<div class="text-right">
											<p class="text-lg font-bold text-green-600">{formatCurrency(payment.amount)}</p>
											{#if payment.proofFile}
												<p class="text-xs text-muted-foreground">Bukti: ✓</p>
											{/if}
										</div>
									</div>
								</div>
							{/each}
						</div>
					</div>
				{:else}
					<div class="border-t pt-4">
						<p class="text-center text-sm text-muted-foreground">Belum ada pembayaran</p>
					</div>
				{/if}

				<!-- Notes -->
				{#if selectedBilling.notes}
					<div class="border-t pt-4">
						<label class="text-sm font-medium text-muted-foreground">Catatan</label>
						<p class="mt-1 text-sm">{selectedBilling.notes}</p>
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
			<DialogTitle>Buat Tagihan Baru</DialogTitle>
		</DialogHeader>
		<div class="space-y-4">
			<p class="text-sm text-muted-foreground">
				Form pembuatan tagihan baru akan ditampilkan di sini. Pada implementasi penuh, form ini akan mencakup:
			</p>
			<ul class="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
				<li>Pilih penghuni dari dropdown</li>
				<li>Pilih kategori (IPL/Air)</li>
				<li>Pilih periode tagihan</li>
				<li>Input nominal tagihan</li>
				<li>Tambah denda/diskon (optional)</li>
				<li>Set tanggal jatuh tempo</li>
				<li>Tambah catatan (optional)</li>
			</ul>
			<div class="flex justify-end gap-2 pt-4">
				<Button variant="outline" onclick={() => (addDialogOpen = false)}>Batal</Button>
				<Button onclick={() => { addDialogOpen = false; }}>Simpan</Button>
			</div>
		</div>
	</DialogContent>
</Dialog>
