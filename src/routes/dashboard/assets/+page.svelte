<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Dialog, DialogContent, DialogHeader, DialogTitle } from '$lib/components/ui/dialog';
	import { mockAssets } from '$lib/data/mock-data';
	import type { Asset } from '$lib/types';
	import { Package, Plus, AlertCircle, CheckCircle, Calendar, MapPin, Barcode, DollarSign, Hash } from 'lucide-svelte';

	const assets = mockAssets;

	let selectedAsset = $state<Asset | null>(null);
	let detailDialogOpen = $state(false);
	let addDialogOpen = $state(false);
	let mutationDialogOpen = $state(false);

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
		addDialogOpen = true;
	}

	function showMutation() {
		mutationDialogOpen = true;
	}

	const lowStockAssets = assets.filter(isLowStock);
	const totalValue = assets.reduce((sum, a) => sum + (a.purchasePrice || 0) * a.quantity, 0);
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<div>
			<h1 class="text-3xl font-bold tracking-tight">Manajemen Aset</h1>
			<p class="text-muted-foreground">Inventaris dan tracking aset kompleks</p>
		</div>
		<div class="flex gap-2">
			<Button variant="outline" onclick={showMutation}>
				<Plus class="mr-2 h-4 w-4" />
				Mutasi Stok
			</Button>
			<Button onclick={showAdd}>
				<Plus class="mr-2 h-4 w-4" />
				Tambah Aset
			</Button>
		</div>
	</div>

	<!-- Summary Cards -->
	<div class="grid gap-4 md:grid-cols-4">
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
	<div class="space-y-4">
		{#each assets as asset}
			{@const conditionConfig = getConditionConfig(asset.condition)}
			{@const lowStock = isLowStock(asset)}
			<Card class={lowStock ? 'border-destructive' : ''}>
				<CardContent class="pt-6">
					<div class="grid gap-4 md:grid-cols-12">
						<!-- Asset Info -->
						<div class="md:col-span-3">
							<div class="flex items-start gap-2">
								{#if lowStock}
									<AlertCircle class="mt-1 h-4 w-4 text-destructive" />
								{/if}
								<div>
									<p class="font-semibold">{asset.name}</p>
									<p class="text-sm text-muted-foreground">{asset.category}</p>
									{#if asset.barcode}
										<p class="mt-1 text-xs text-muted-foreground">{asset.barcode}</p>
									{/if}
								</div>
							</div>
						</div>

						<!-- Stock -->
						<div class="md:col-span-2">
							<p class="text-sm text-muted-foreground">Stok</p>
							<p class="font-semibold {lowStock ? 'text-destructive' : ''}">
								{asset.quantity} {asset.unit}
							</p>
							{#if asset.lowStockThreshold}
								<p class="text-xs text-muted-foreground">Min: {asset.lowStockThreshold}</p>
							{/if}
						</div>

						<!-- Location -->
						<div class="md:col-span-2">
							{#if asset.location}
								<div class="flex items-center text-sm text-muted-foreground">
									<MapPin class="mr-1 h-4 w-4" />
									{asset.location}
								</div>
							{/if}
							{#if asset.purchaseDate}
								<div class="mt-1 flex items-center text-sm text-muted-foreground">
									<Calendar class="mr-1 h-4 w-4" />
									{formatDate(asset.purchaseDate)}
								</div>
							{/if}
						</div>

						<!-- Value -->
						<div class="md:col-span-2">
							{#if asset.purchasePrice}
								<p class="text-sm text-muted-foreground">Harga Beli</p>
								<p class="font-semibold">{formatCurrency(asset.purchasePrice)}</p>
								<p class="text-xs text-muted-foreground">
									Total: {formatCurrency(asset.purchasePrice * asset.quantity)}
								</p>
							{/if}
						</div>

						<!-- Condition -->
						<div class="md:col-span-2">
							<span class="rounded-full px-2.5 py-1 text-xs font-medium {conditionConfig.class}">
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
						<div class="flex gap-2 md:col-span-1">
							<Button variant="outline" size="sm" onclick={() => showDetail(asset)}>Detail</Button>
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
	<DialogContent class="max-w-3xl max-h-[90vh] overflow-y-auto">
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
	<DialogContent>
		<DialogHeader>
			<DialogTitle>Tambah Aset Baru</DialogTitle>
		</DialogHeader>
		<div class="space-y-4">
			<p class="text-sm text-muted-foreground">
				Form penambahan aset baru akan ditampilkan di sini. Pada implementasi penuh, form ini akan mencakup:
			</p>
			<ul class="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
				<li>Input nama aset</li>
				<li>Pilih kategori</li>
				<li>Generate/input barcode dan serial number</li>
				<li>Input jumlah stok dan satuan</li>
				<li>Set batas stok minimum</li>
				<li>Input harga beli dan tanggal pembelian</li>
				<li>Set lokasi penyimpanan</li>
				<li>Set tanggal kadaluarsa (jika applicable)</li>
				<li>Pilih kondisi aset</li>
				<li>Tambah catatan tambahan</li>
			</ul>
			<div class="flex justify-end gap-2 pt-4">
				<Button variant="outline" onclick={() => (addDialogOpen = false)}>Batal</Button>
				<Button onclick={() => { addDialogOpen = false; }}>Simpan</Button>
			</div>
		</div>
	</DialogContent>
</Dialog>

<!-- Mutation Dialog -->
<Dialog bind:open={mutationDialogOpen}>
	<DialogContent>
		<DialogHeader>
			<DialogTitle>Mutasi Stok</DialogTitle>
		</DialogHeader>
		<div class="space-y-4">
			<p class="text-sm text-muted-foreground">
				Form mutasi stok akan ditampilkan di sini. Pada implementasi penuh, form ini akan mencakup:
			</p>
			<ul class="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
				<li>Pilih aset dari dropdown</li>
				<li>Pilih tipe mutasi: Masuk / Keluar / Penyesuaian / Rusak</li>
				<li>Input jumlah mutasi</li>
				<li>Input tanggal mutasi</li>
				<li>Input keterangan/alasan mutasi</li>
				<li>Preview stok sebelum dan sesudah mutasi</li>
			</ul>
			<div class="flex justify-end gap-2 pt-4">
				<Button variant="outline" onclick={() => (mutationDialogOpen = false)}>Batal</Button>
				<Button onclick={() => { mutationDialogOpen = false; }}>Simpan</Button>
			</div>
		</div>
	</DialogContent>
</Dialog>
