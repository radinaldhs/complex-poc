<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Dialog, DialogContent, DialogHeader, DialogTitle } from '$lib/components/ui/dialog';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import { Textarea } from '$lib/components/ui/textarea';
	import * as Select from '$lib/components/ui/select';
	import { mockBillings, mockResidents } from '$lib/data/mock-data';
	import type { Billing } from '$lib/types';
	import { Receipt, Plus, FileText, CheckCircle, Clock, AlertCircle, Calendar, Home, User } from 'lucide-svelte';

	const billings = mockBillings;

	let selectedBilling = $state<Billing | null>(null);
	let detailDialogOpen = $state(false);
	let addDialogOpen = $state(false);

	// Form state for new billing
	let formData = $state({
		residentId: '' as string,
		category: '' as string,
		period: '',
		amount: '',
		fineAmount: '',
		discount: '',
		dueDate: '',
		status: 'draft' as string,
		notes: ''
	});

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
		resetForm();
		addDialogOpen = true;
	}

	function resetForm() {
		formData = {
			residentId: '',
			category: '',
			period: '',
			amount: '',
			fineAmount: '',
			discount: '',
			dueDate: '',
			status: 'draft',
			notes: ''
		};
	}

	function handleSubmit(e: Event) {
		e.preventDefault();
		console.log('New billing:', formData);
		addDialogOpen = false;
		resetForm();
	}
</script>

<div class="space-y-4 sm:space-y-6">
	<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<h1 class="text-2xl font-bold tracking-tight sm:text-3xl">Tagihan IPL & Air</h1>
			<p class="text-sm text-muted-foreground sm:text-base">Manajemen tagihan dan pembayaran</p>
		</div>
		<Button onclick={showAddDialog} class="w-full sm:w-auto">
			<Plus class="mr-2 h-4 w-4" />
			Buat Tagihan
		</Button>
	</div>

	<!-- Summary Cards -->
	<div class="grid gap-3 grid-cols-1 sm:gap-4 sm:grid-cols-3">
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
	<div class="space-y-3 sm:space-y-4">
		{#each billings as billing}
			{@const statusConfig = getStatusConfig(billing.status)}
			{@const totalPaid = getTotalPaid(billing)}
			{@const remaining = billing.totalAmount - totalPaid}
			<Card>
				<CardContent class="p-4 sm:pt-6">
					<div class="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-4 lg:grid-cols-12">
						<!-- Resident Info -->
						<div class="col-span-1 sm:col-span-2 lg:col-span-3">
							<p class="text-xs text-muted-foreground sm:hidden">Penghuni</p>
							<p class="text-sm font-medium">{getResidentName(billing.residentId)}</p>
							<p class="text-xs sm:text-sm text-muted-foreground">{getResidentHouse(billing.residentId)}</p>
						</div>

						<!-- Billing Details -->
						<div class="col-span-1 sm:col-span-1 lg:col-span-2">
							<p class="text-xs text-muted-foreground sm:hidden">Kategori</p>
							<p class="text-sm font-medium capitalize">{billing.category === 'ipl' ? 'IPL' : 'Air'}</p>
							<p class="text-xs sm:text-sm text-muted-foreground">{formatPeriod(billing.period)}</p>
						</div>

						<!-- Amount -->
						<div class="col-span-1 sm:col-span-1 lg:col-span-3">
							<p class="text-xs text-muted-foreground">Total Tagihan</p>
							<p class="text-sm sm:text-base font-semibold">{formatCurrency(billing.totalAmount)}</p>
							{#if billing.fineAmount > 0}
								<p class="text-xs text-destructive">Denda: {formatCurrency(billing.fineAmount)}</p>
							{/if}
						</div>

						<!-- Payment Status -->
						<div class="col-span-1 lg:col-span-2">
							<p class="text-xs text-muted-foreground sm:hidden mb-1">Status</p>
							<span class="rounded-full px-2 py-0.5 sm:px-2.5 sm:py-1 text-xs font-medium {statusConfig.class}">
								{statusConfig.label}
							</span>
							{#if billing.status === 'cicil'}
								<p class="mt-1 text-xs text-muted-foreground">
									Sisa: {formatCurrency(remaining)}
								</p>
							{/if}
						</div>

						<!-- Actions -->
						<div class="col-span-2 sm:col-span-4 lg:col-span-2 flex gap-2 mt-2 sm:mt-0 lg:justify-end">
							<Button variant="outline" size="sm" onclick={() => showDetail(billing)} class="flex-1 sm:flex-none">Detail</Button>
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
	<DialogContent class="w-[95vw] max-w-3xl max-h-[85vh] sm:max-h-[90vh] overflow-y-auto">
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
	<DialogContent class="w-[95vw] max-w-2xl max-h-[85vh] sm:max-h-[90vh] overflow-y-auto">
		<DialogHeader>
			<DialogTitle>Buat Tagihan Baru</DialogTitle>
		</DialogHeader>
		<form onsubmit={handleSubmit} class="space-y-4">
			<div class="grid gap-4 sm:grid-cols-2">
				<div class="space-y-2 sm:col-span-2">
					<Label>Penghuni <span class="text-destructive">*</span></Label>
					<Select.Root type="single" bind:value={formData.residentId}>
						<Select.Trigger class="w-full">
							{#if formData.residentId}
								{@const resident = mockResidents.find(r => r.id === formData.residentId)}
								{resident?.name} - {resident?.houseNumber}
							{:else}
								<span class="text-muted-foreground">Pilih penghuni</span>
							{/if}
						</Select.Trigger>
						<Select.Content>
							{#each mockResidents as resident}
								<Select.Item value={resident.id}>{resident.name} - {resident.houseNumber}</Select.Item>
							{/each}
						</Select.Content>
					</Select.Root>
				</div>

				<div class="space-y-2">
					<Label>Kategori <span class="text-destructive">*</span></Label>
					<Select.Root type="single" bind:value={formData.category}>
						<Select.Trigger class="w-full">
							{#if formData.category === 'ipl'}
								IPL
							{:else if formData.category === 'water'}
								Air
							{:else}
								<span class="text-muted-foreground">Pilih kategori</span>
							{/if}
						</Select.Trigger>
						<Select.Content>
							<Select.Item value="ipl">IPL</Select.Item>
							<Select.Item value="water">Air</Select.Item>
						</Select.Content>
					</Select.Root>
				</div>

				<div class="space-y-2">
					<Label for="period">Periode <span class="text-destructive">*</span></Label>
					<Input id="period" type="month" bind:value={formData.period} required />
				</div>

				<div class="space-y-2">
					<Label for="amount">Nominal Tagihan <span class="text-destructive">*</span></Label>
					<Input id="amount" type="number" bind:value={formData.amount} placeholder="0" required />
				</div>

				<div class="space-y-2">
					<Label for="dueDate">Tanggal Jatuh Tempo <span class="text-destructive">*</span></Label>
					<Input id="dueDate" type="date" bind:value={formData.dueDate} required />
				</div>

				<div class="space-y-2">
					<Label for="fineAmount">Denda</Label>
					<Input id="fineAmount" type="number" bind:value={formData.fineAmount} placeholder="0" />
				</div>

				<div class="space-y-2">
					<Label for="discount">Diskon</Label>
					<Input id="discount" type="number" bind:value={formData.discount} placeholder="0" />
				</div>

				<div class="space-y-2 sm:col-span-2">
					<Label>Status <span class="text-destructive">*</span></Label>
					<Select.Root type="single" bind:value={formData.status}>
						<Select.Trigger class="w-full">
							{#if formData.status === 'draft'}
								Draft
							{:else if formData.status === 'published'}
								Terbit
							{:else}
								<span class="text-muted-foreground">Pilih status</span>
							{/if}
						</Select.Trigger>
						<Select.Content>
							<Select.Item value="draft">Draft</Select.Item>
							<Select.Item value="published">Terbit</Select.Item>
						</Select.Content>
					</Select.Root>
				</div>

				<div class="space-y-2 sm:col-span-2">
					<Label for="notes">Catatan</Label>
					<Textarea id="notes" bind:value={formData.notes} placeholder="Catatan tambahan..." rows={3} />
				</div>
			</div>

			<div class="flex flex-col-reverse gap-2 pt-4 sm:flex-row sm:justify-end">
				<Button type="button" variant="outline" onclick={() => (addDialogOpen = false)}>Batal</Button>
				<Button type="submit">Simpan</Button>
			</div>
		</form>
	</DialogContent>
</Dialog>
