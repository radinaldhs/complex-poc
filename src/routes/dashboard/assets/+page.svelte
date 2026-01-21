<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Dialog, DialogContent, DialogHeader, DialogTitle } from '$lib/components/ui/dialog';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import { Textarea } from '$lib/components/ui/textarea';
	import * as Select from '$lib/components/ui/select';
	import { mockAssets } from '$lib/data/mock-data';
	import type { Asset } from '$lib/types';
	import { Package, Plus, AlertCircle, CheckCircle, Calendar, MapPin, Barcode, DollarSign, Hash } from 'lucide-svelte';

	const assets = mockAssets;

	let selectedAsset = $state<Asset | null>(null);
	let detailDialogOpen = $state(false);
	let addDialogOpen = $state(false);
	let mutationDialogOpen = $state(false);

	// Asset form state
	let assetForm = $state({
		name: '',
		category: '',
		barcode: '',
		quantity: '',
		unit: '',
		purchaseDate: '',
		purchasePrice: '',
		condition: '' as string,
		location: '',
		notes: '',
		lowStockThreshold: '',
		expiryDate: ''
	});

	// Mutation form state
	let mutationForm = $state({
		assetId: '' as string,
		type: '' as string,
		quantity: '',
		date: '',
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

	function getConditionConfig(condition: string) {
		const configs: Record<string, { label: string; class: string; icon: any }> = {
			good: { label: 'Baik', class: 'bg-green-100 text-green-700', icon: CheckCircle },
			fair: { label: 'Cukup', class: 'bg-blue-100 text-blue-700', icon: CheckCircle },
			damaged: { label: 'Rusak', class: 'bg-red-100 text-red-700', icon: AlertCircle },
			expired: { label: 'Kadaluarsa', class: 'bg-gray-100 text-gray-700', icon: AlertCircle }
		};
		return configs[condition] || configs.good;
	}

	function isLowStock(asset: any): boolean {
		return asset.lowStockThreshold && asset.quantity <= asset.lowStockThreshold;
	}

	function showDetail(asset: Asset) {
		selectedAsset = asset;
		detailDialogOpen = true;
	}

	function showAdd() {
		resetAssetForm();
		addDialogOpen = true;
	}

	function showMutation() {
		resetMutationForm();
		mutationDialogOpen = true;
	}

	function resetAssetForm() {
		assetForm = {
			name: '', category: '', barcode: '', quantity: '', unit: '',
			purchaseDate: '', purchasePrice: '', condition: '', location: '',
			notes: '', lowStockThreshold: '', expiryDate: ''
		};
	}

	function resetMutationForm() {
		mutationForm = { assetId: '', type: '', quantity: '', date: '', notes: '' };
	}

	function handleAssetSubmit(e: Event) {
		e.preventDefault();
		console.log('New asset:', assetForm);
		addDialogOpen = false;
		resetAssetForm();
	}

	function handleMutationSubmit(e: Event) {
		e.preventDefault();
		console.log('New mutation:', mutationForm);
		mutationDialogOpen = false;
		resetMutationForm();
	}

	const lowStockAssets = assets.filter(isLowStock);
	const totalValue = assets.reduce((sum, a) => sum + (a.purchasePrice || 0) * a.quantity, 0);
</script>

<div class="space-y-4 sm:space-y-6">
	<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<h1 class="text-2xl font-bold tracking-tight sm:text-3xl">Manajemen Aset</h1>
			<p class="text-sm text-muted-foreground sm:text-base">Inventaris dan tracking aset kompleks</p>
		</div>
		<div class="flex flex-col gap-2 sm:flex-row">
			<Button variant="outline" onclick={showMutation} class="w-full sm:w-auto">
				<Plus class="mr-2 h-4 w-4" />
				Mutasi Stok
			</Button>
			<Button onclick={showAdd} class="w-full sm:w-auto">
				<Plus class="mr-2 h-4 w-4" />
				Tambah Aset
			</Button>
		</div>
	</div>

	<!-- Summary Cards -->
	<div class="grid gap-3 grid-cols-2 sm:gap-4 lg:grid-cols-4">
		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Total Aset</CardTitle>
				<Package class="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold">{assets.length}</div>
				<p class="text-xs text-muted-foreground">Item berbeda</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Nilai Total</CardTitle>
				<Package class="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold">{formatCurrency(totalValue)}</div>
				<p class="text-xs text-muted-foreground">Estimasi nilai aset</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Stok Rendah</CardTitle>
				<AlertCircle class="h-4 w-4 text-destructive" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold text-destructive">{lowStockAssets.length}</div>
				<p class="text-xs text-muted-foreground">Perlu pengadaan</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Kondisi Baik</CardTitle>
				<CheckCircle class="h-4 w-4 text-green-600" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold text-green-600">
					{assets.filter((a) => a.condition === 'good').length}
				</div>
				<p class="text-xs text-muted-foreground">Aset dalam kondisi baik</p>
			</CardContent>
		</Card>
	</div>

	<!-- Asset List -->
	<div class="space-y-3 sm:space-y-4">
		{#each assets as asset}
			{@const conditionConfig = getConditionConfig(asset.condition)}
			{@const lowStock = isLowStock(asset)}
			<Card class={lowStock ? 'border-destructive' : ''}>
				<CardContent class="p-4 sm:pt-6">
					<div class="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-12">
						<!-- Asset Info -->
						<div class="col-span-2 sm:col-span-1 lg:col-span-3">
							<div class="flex items-start gap-2">
								{#if lowStock}
									<AlertCircle class="mt-1 h-4 w-4 text-destructive" />
								{/if}
								<div>
									<p class="text-sm sm:text-base font-semibold">{asset.name}</p>
									<p class="text-xs sm:text-sm text-muted-foreground">{asset.category}</p>
									{#if asset.barcode}
										<p class="mt-1 text-xs text-muted-foreground">{asset.barcode}</p>
									{/if}
								</div>
							</div>
						</div>

						<!-- Stock -->
						<div class="col-span-1 lg:col-span-2">
							<p class="text-xs sm:text-sm text-muted-foreground">Stok</p>
							<p class="text-sm sm:text-base font-semibold {lowStock ? 'text-destructive' : ''}">
								{asset.quantity} {asset.unit}
							</p>
							{#if asset.lowStockThreshold}
								<p class="text-xs text-muted-foreground">Min: {asset.lowStockThreshold}</p>
							{/if}
						</div>

						<!-- Location -->
						<div class="col-span-1 lg:col-span-2 hidden sm:block">
							{#if asset.location}
								<div class="flex items-center text-xs sm:text-sm text-muted-foreground">
									<MapPin class="mr-1 h-3 w-3 sm:h-4 sm:w-4" />
									{asset.location}
								</div>
							{/if}
							{#if asset.purchaseDate}
								<div class="mt-1 flex items-center text-xs sm:text-sm text-muted-foreground">
									<Calendar class="mr-1 h-3 w-3 sm:h-4 sm:w-4" />
									{formatDate(asset.purchaseDate)}
								</div>
							{/if}
						</div>

						<!-- Value -->
						<div class="col-span-1 lg:col-span-2 hidden lg:block">
							{#if asset.purchasePrice}
								<p class="text-sm text-muted-foreground">Harga Beli</p>
								<p class="font-semibold">{formatCurrency(asset.purchasePrice)}</p>
								<p class="text-xs text-muted-foreground">
									Total: {formatCurrency(asset.purchasePrice * asset.quantity)}
								</p>
							{/if}
						</div>

						<!-- Condition -->
						<div class="col-span-1 lg:col-span-2">
							<p class="text-xs text-muted-foreground sm:hidden mb-1">Kondisi</p>
							<span class="rounded-full px-2 py-0.5 sm:px-2.5 sm:py-1 text-xs font-medium {conditionConfig.class}">
								<svelte:component this={conditionConfig.icon} class="mr-1 inline h-3 w-3" />
								{conditionConfig.label}
							</span>
							{#if asset.expiryDate}
								<p class="mt-1 text-xs text-muted-foreground">
									Exp: {formatDate(asset.expiryDate)}
								</p>
							{/if}
						</div>

						<!-- Actions -->
						<div class="col-span-2 sm:col-span-3 lg:col-span-1 flex gap-2 mt-2 sm:mt-0">
							<Button variant="outline" size="sm" onclick={() => showDetail(asset)} class="flex-1 sm:flex-none">Detail</Button>
						</div>
					</div>

					<!-- Notes -->
					{#if asset.notes}
						<div class="mt-3 rounded-md bg-muted p-3">
							<p class="text-sm text-muted-foreground">{asset.notes}</p>
						</div>
					{/if}

					<!-- Low Stock Warning -->
					{#if lowStock}
						<div class="mt-3 rounded-md bg-destructive/10 p-3">
							<p class="text-sm font-medium text-destructive">
								⚠️ Stok rendah! Segera lakukan pengadaan.
							</p>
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
			<DialogTitle>Detail Aset</DialogTitle>
		</DialogHeader>
		{#if selectedAsset}
			{@const conditionConfig = getConditionConfig(selectedAsset.condition)}
			{@const lowStock = isLowStock(selectedAsset)}
			{@const totalValue = selectedAsset.purchasePrice ? selectedAsset.purchasePrice * selectedAsset.quantity : 0}
			<div class="space-y-4">
				<!-- Asset Info -->
				<div class="rounded-lg bg-muted p-4">
					<div class="flex items-start gap-3">
						{#if lowStock}
							<AlertCircle class="mt-1 h-6 w-6 text-destructive" />
						{:else}
							<Package class="mt-1 h-6 w-6 text-primary" />
						{/if}
						<div class="flex-1">
							<h3 class="text-xl font-bold">{selectedAsset.name}</h3>
							<p class="text-sm text-muted-foreground">{selectedAsset.category}</p>
							{#if lowStock}
								<p class="mt-1 text-sm font-medium text-destructive">
									⚠️ Stok rendah! Segera lakukan pengadaan.
								</p>
							{/if}
						</div>
						<span class="rounded-full px-3 py-1.5 text-sm font-medium {conditionConfig.class}">
							<svelte:component this={conditionConfig.icon} class="mr-1 inline h-4 w-4" />
							{conditionConfig.label}
						</span>
					</div>
				</div>

				<!-- Stock Info -->
				<div>
					<h3 class="mb-3 font-semibold">Informasi Stok</h3>
					<div class="grid gap-4 md:grid-cols-3">
						<div>
							<label class="text-sm font-medium text-muted-foreground">Jumlah Stok</label>
							<p class="text-2xl font-bold {lowStock ? 'text-destructive' : 'text-primary'}">
								{selectedAsset.quantity} {selectedAsset.unit}
							</p>
						</div>
						{#if selectedAsset.lowStockThreshold}
							<div>
								<label class="text-sm font-medium text-muted-foreground">Batas Minimum</label>
								<p class="text-2xl font-bold text-orange-600">
									{selectedAsset.lowStockThreshold} {selectedAsset.unit}
								</p>
							</div>
						{/if}
						<div>
							<label class="text-sm font-medium text-muted-foreground">Satuan</label>
							<p class="text-lg font-semibold capitalize">{selectedAsset.unit}</p>
						</div>
					</div>
				</div>

				<!-- Identification -->
				{#if selectedAsset.barcode || selectedAsset.serialNumber}
					<div class="border-t pt-4">
						<h3 class="mb-3 font-semibold">Identifikasi</h3>
						<div class="space-y-3">
							{#if selectedAsset.barcode}
								<div>
									<label class="text-sm font-medium text-muted-foreground">Barcode</label>
									<div class="flex items-center gap-2">
										<Barcode class="h-4 w-4 text-muted-foreground" />
										<p class="font-mono text-base">{selectedAsset.barcode}</p>
									</div>
								</div>
							{/if}
							{#if selectedAsset.serialNumber}
								<div>
									<label class="text-sm font-medium text-muted-foreground">Serial Number</label>
									<div class="flex items-center gap-2">
										<Hash class="h-4 w-4 text-muted-foreground" />
										<p class="font-mono text-base">{selectedAsset.serialNumber}</p>
									</div>
								</div>
							{/if}
						</div>
					</div>
				{/if}

				<!-- Financial Info -->
				{#if selectedAsset.purchasePrice}
					<div class="border-t pt-4">
						<h3 class="mb-3 font-semibold">Informasi Keuangan</h3>
						<div class="rounded-lg bg-muted p-4">
							<div class="grid gap-4 md:grid-cols-2">
								<div>
									<label class="text-sm font-medium text-muted-foreground">Harga Beli / Unit</label>
									<div class="flex items-center gap-2">
										<DollarSign class="h-4 w-4 text-muted-foreground" />
										<p class="text-lg font-bold text-primary">{formatCurrency(selectedAsset.purchasePrice)}</p>
									</div>
								</div>
								<div>
									<label class="text-sm font-medium text-muted-foreground">Nilai Total</label>
									<p class="text-lg font-bold text-green-600">{formatCurrency(totalValue)}</p>
									<p class="text-xs text-muted-foreground">
										{selectedAsset.quantity} {selectedAsset.unit} × {formatCurrency(selectedAsset.purchasePrice)}
									</p>
								</div>
							</div>
						</div>
					</div>
				{/if}

				<!-- Location & Dates -->
				<div class="border-t pt-4">
					<h3 class="mb-3 font-semibold">Lokasi & Tanggal</h3>
					<div class="space-y-3">
						{#if selectedAsset.location}
							<div>
								<label class="text-sm font-medium text-muted-foreground">Lokasi Penyimpanan</label>
								<div class="flex items-center gap-2">
									<MapPin class="h-4 w-4 text-muted-foreground" />
									<p class="text-base">{selectedAsset.location}</p>
								</div>
							</div>
						{/if}
						<div class="grid gap-3 md:grid-cols-2">
							{#if selectedAsset.purchaseDate}
								<div>
									<label class="text-sm font-medium text-muted-foreground">Tanggal Pembelian</label>
									<div class="flex items-center gap-2">
										<Calendar class="h-4 w-4 text-muted-foreground" />
										<p class="text-base">{formatDate(selectedAsset.purchaseDate)}</p>
									</div>
								</div>
							{/if}
							{#if selectedAsset.expiryDate}
								<div>
									<label class="text-sm font-medium text-muted-foreground">Tanggal Kadaluarsa</label>
									<div class="flex items-center gap-2">
										<Calendar class="h-4 w-4 text-muted-foreground" />
										<p class="text-base font-medium {new Date(selectedAsset.expiryDate) < new Date() ? 'text-destructive' : ''}">
											{formatDate(selectedAsset.expiryDate)}
										</p>
									</div>
									{#if new Date(selectedAsset.expiryDate) < new Date()}
										<p class="mt-1 text-sm text-destructive">⚠️ Sudah kadaluarsa</p>
									{/if}
								</div>
							{/if}
						</div>
					</div>
				</div>

				<!-- Notes -->
				{#if selectedAsset.notes}
					<div class="border-t pt-4">
						<h3 class="mb-2 font-semibold">Catatan</h3>
						<div class="rounded-lg bg-muted p-3">
							<p class="text-sm">{selectedAsset.notes}</p>
						</div>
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
			<DialogTitle>Tambah Aset Baru</DialogTitle>
		</DialogHeader>
		<form onsubmit={handleAssetSubmit} class="space-y-4">
			<div class="grid gap-4 sm:grid-cols-2">
				<div class="space-y-2">
					<Label for="assetName">Nama Aset <span class="text-destructive">*</span></Label>
					<Input id="assetName" bind:value={assetForm.name} placeholder="Nama aset" required />
				</div>

				<div class="space-y-2">
					<Label for="assetCategory">Kategori <span class="text-destructive">*</span></Label>
					<Input id="assetCategory" bind:value={assetForm.category} placeholder="Elektronik, ATK, dll" required />
				</div>

				<div class="space-y-2">
					<Label for="assetBarcode">Barcode</Label>
					<Input id="assetBarcode" bind:value={assetForm.barcode} placeholder="Kode barcode" />
				</div>

				<div class="space-y-2">
					<Label>Kondisi <span class="text-destructive">*</span></Label>
					<Select.Root type="single" bind:value={assetForm.condition}>
						<Select.Trigger class="w-full">
							{#if assetForm.condition === 'good'}
								Baik
							{:else if assetForm.condition === 'fair'}
								Cukup
							{:else if assetForm.condition === 'damaged'}
								Rusak
							{:else}
								<span class="text-muted-foreground">Pilih kondisi</span>
							{/if}
						</Select.Trigger>
						<Select.Content>
							<Select.Item value="good">Baik</Select.Item>
							<Select.Item value="fair">Cukup</Select.Item>
							<Select.Item value="damaged">Rusak</Select.Item>
						</Select.Content>
					</Select.Root>
				</div>

				<div class="space-y-2">
					<Label for="assetQty">Jumlah Stok <span class="text-destructive">*</span></Label>
					<Input id="assetQty" type="number" bind:value={assetForm.quantity} placeholder="10" required />
				</div>

				<div class="space-y-2">
					<Label for="assetUnit">Satuan <span class="text-destructive">*</span></Label>
					<Input id="assetUnit" bind:value={assetForm.unit} placeholder="pcs, unit, kg, dll" required />
				</div>

				<div class="space-y-2">
					<Label for="assetMinStock">Batas Stok Minimum</Label>
					<Input id="assetMinStock" type="number" bind:value={assetForm.lowStockThreshold} placeholder="5" />
				</div>

				<div class="space-y-2">
					<Label for="assetLocation">Lokasi Penyimpanan</Label>
					<Input id="assetLocation" bind:value={assetForm.location} placeholder="Gudang, Pos Satpam, dll" />
				</div>

				<div class="space-y-2">
					<Label for="assetPrice">Harga Beli</Label>
					<Input id="assetPrice" type="number" bind:value={assetForm.purchasePrice} placeholder="100000" />
				</div>

				<div class="space-y-2">
					<Label for="assetPurchaseDate">Tanggal Pembelian</Label>
					<Input id="assetPurchaseDate" type="date" bind:value={assetForm.purchaseDate} />
				</div>

				<div class="space-y-2">
					<Label for="assetExpiry">Tanggal Kadaluarsa</Label>
					<Input id="assetExpiry" type="date" bind:value={assetForm.expiryDate} />
				</div>
			</div>

			<div class="space-y-2">
				<Label for="assetNotes">Catatan</Label>
				<Textarea id="assetNotes" bind:value={assetForm.notes} placeholder="Catatan tambahan (opsional)" rows={3} />
			</div>

			<div class="flex flex-col-reverse gap-2 pt-4 sm:flex-row sm:justify-end">
				<Button type="button" variant="outline" onclick={() => (addDialogOpen = false)}>Batal</Button>
				<Button type="submit">Simpan</Button>
			</div>
		</form>
	</DialogContent>
</Dialog>

<!-- Mutation Dialog -->
<Dialog bind:open={mutationDialogOpen}>
	<DialogContent class="w-[95vw] max-w-2xl max-h-[85vh] sm:max-h-[90vh] overflow-y-auto">
		<DialogHeader>
			<DialogTitle>Mutasi Stok</DialogTitle>
		</DialogHeader>
		<form onsubmit={handleMutationSubmit} class="space-y-4">
			<div class="grid gap-4 sm:grid-cols-2">
				<div class="space-y-2 sm:col-span-2">
					<Label>Pilih Aset <span class="text-destructive">*</span></Label>
					<Select.Root type="single" bind:value={mutationForm.assetId}>
						<Select.Trigger class="w-full">
							{#if mutationForm.assetId}
								{assets.find(a => a.id === mutationForm.assetId)?.name || 'Pilih aset'}
							{:else}
								<span class="text-muted-foreground">Pilih aset</span>
							{/if}
						</Select.Trigger>
						<Select.Content>
							{#each assets as asset}
								<Select.Item value={asset.id}>{asset.name} ({asset.quantity} {asset.unit})</Select.Item>
							{/each}
						</Select.Content>
					</Select.Root>
				</div>

				<div class="space-y-2">
					<Label>Tipe Mutasi <span class="text-destructive">*</span></Label>
					<Select.Root type="single" bind:value={mutationForm.type}>
						<Select.Trigger class="w-full">
							{#if mutationForm.type === 'in'}
								Masuk
							{:else if mutationForm.type === 'out'}
								Keluar
							{:else if mutationForm.type === 'adjustment'}
								Penyesuaian
							{:else if mutationForm.type === 'damaged'}
								Rusak
							{:else}
								<span class="text-muted-foreground">Pilih tipe</span>
							{/if}
						</Select.Trigger>
						<Select.Content>
							<Select.Item value="in">Masuk</Select.Item>
							<Select.Item value="out">Keluar</Select.Item>
							<Select.Item value="adjustment">Penyesuaian</Select.Item>
							<Select.Item value="damaged">Rusak</Select.Item>
						</Select.Content>
					</Select.Root>
				</div>

				<div class="space-y-2">
					<Label for="mutationQty">Jumlah <span class="text-destructive">*</span></Label>
					<Input id="mutationQty" type="number" bind:value={mutationForm.quantity} placeholder="5" required />
				</div>

				<div class="space-y-2 sm:col-span-2">
					<Label for="mutationDate">Tanggal <span class="text-destructive">*</span></Label>
					<Input id="mutationDate" type="date" bind:value={mutationForm.date} required />
				</div>

				<div class="space-y-2 sm:col-span-2">
					<Label for="mutationNotes">Keterangan</Label>
					<Textarea id="mutationNotes" bind:value={mutationForm.notes} placeholder="Alasan mutasi (opsional)" rows={3} />
				</div>
			</div>

			<div class="flex flex-col-reverse gap-2 pt-4 sm:flex-row sm:justify-end">
				<Button type="button" variant="outline" onclick={() => (mutationDialogOpen = false)}>Batal</Button>
				<Button type="submit">Simpan</Button>
			</div>
		</form>
	</DialogContent>
</Dialog>
