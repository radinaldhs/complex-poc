<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { Dialog, DialogContent, DialogHeader, DialogTitle } from '$lib/components/ui/dialog';
	import { mockListings } from '$lib/data/mock-data';
	import type { PropertyListing } from '$lib/types';
	import { Building, Phone, Mail, Home, Bed, Bath, Maximize, Plus, Calendar, User, MapPin, FileText } from 'lucide-svelte';

	const listings = mockListings;

	let selectedListing = $state<PropertyListing | null>(null);
	let detailDialogOpen = $state(false);
	let addDialogOpen = $state(false);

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

	function getStatusConfig(status: string) {
		const configs: Record<string, { label: string; class: string }> = {
			draft: { label: 'Draft', class: 'bg-gray-100 text-gray-700' },
			public: { label: 'Publik', class: 'bg-green-100 text-green-700' },
			private: { label: 'Private', class: 'bg-blue-100 text-blue-700' },
			sold: { label: 'Terjual', class: 'bg-red-100 text-red-700' },
			rented: { label: 'Tersewa', class: 'bg-orange-100 text-orange-700' }
		};
		return configs[status] || configs.draft;
	}

	function showDetail(listing: PropertyListing) {
		selectedListing = listing;
		detailDialogOpen = true;
	}

	function showAdd() {
		addDialogOpen = true;
	}
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<div>
			<h1 class="text-3xl font-bold tracking-tight">Jual & Sewa Rumah</h1>
			<p class="text-muted-foreground">Manajemen listing properti jual dan sewa</p>
		</div>
		<Button onclick={showAdd}>
			<Plus class="mr-2 h-4 w-4" />
			Tambah Listing
		</Button>
	</div>

	<!-- Summary Cards -->
	<div class="grid gap-4 md:grid-cols-4">
		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Total Listing</CardTitle>
				<Building class="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold">{listings.length}</div>
				<p class="text-xs text-muted-foreground">Listing aktif</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Dijual</CardTitle>
				<Home class="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold">
					{listings.filter((l) => l.type === 'sale').length}
				</div>
				<p class="text-xs text-muted-foreground">Properti dijual</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Disewakan</CardTitle>
				<Home class="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold">
					{listings.filter((l) => l.type === 'rent').length}
				</div>
				<p class="text-xs text-muted-foreground">Properti disewakan</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Publik</CardTitle>
				<Building class="h-4 w-4 text-green-600" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold">
					{listings.filter((l) => l.status === 'public').length}
				</div>
				<p class="text-xs text-muted-foreground">Tampil di publik</p>
			</CardContent>
		</Card>
	</div>

	<!-- Listings -->
	<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
		{#each listings as listing}
			{@const statusConfig = getStatusConfig(listing.status)}
			<Card>
				<CardHeader>
					<div class="flex items-start justify-between">
						<div class="flex-1">
							<div class="mb-1 flex items-center gap-2">
								<span class="rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
									{listing.houseNumber}
								</span>
								<span
									class="rounded-full px-2 py-0.5 text-xs font-medium capitalize {listing.type ===
									'sale'
										? 'bg-blue-100 text-blue-700'
										: 'bg-purple-100 text-purple-700'}"
								>
									{listing.type === 'sale' ? 'Dijual' : 'Disewakan'}
								</span>
							</div>
							<CardTitle class="text-lg">{listing.title}</CardTitle>
						</div>
					</div>
				</CardHeader>
				<CardContent class="space-y-3">
					<!-- Price -->
					<div>
						<p class="text-2xl font-bold text-primary">{formatCurrency(listing.price)}</p>
						{#if listing.type === 'rent'}
							<p class="text-xs text-muted-foreground">Per tahun</p>
						{/if}
					</div>

					<!-- Description -->
					{#if listing.description}
						<p class="text-sm text-muted-foreground line-clamp-2">{listing.description}</p>
					{/if}

					<!-- Property Details -->
					<div class="grid grid-cols-3 gap-2 text-sm">
						<div class="flex items-center text-muted-foreground">
							<Maximize class="mr-1 h-4 w-4" />
							<span>{listing.area}m²</span>
						</div>
						<div class="flex items-center text-muted-foreground">
							<Bed class="mr-1 h-4 w-4" />
							<span>{listing.bedrooms} KT</span>
						</div>
						<div class="flex items-center text-muted-foreground">
							<Bath class="mr-1 h-4 w-4" />
							<span>{listing.bathrooms} KM</span>
						</div>
					</div>

					<!-- Contact -->
					<div class="space-y-1 border-t pt-3 text-sm">
						<p class="font-medium">{listing.contactName}</p>
						<div class="flex items-center text-muted-foreground">
							<Phone class="mr-2 h-4 w-4" />
							{listing.contactPhone}
						</div>
						{#if listing.contactEmail}
							<div class="flex items-center text-muted-foreground">
								<Mail class="mr-2 h-4 w-4" />
								{listing.contactEmail}
							</div>
						{/if}
					</div>

					<!-- Status & Actions -->
					<div class="flex items-center justify-between border-t pt-3">
						<span class="rounded-full px-2.5 py-1 text-xs font-medium {statusConfig.class}">
							{statusConfig.label}
						</span>
						<div class="flex gap-1">
							<Button variant="outline" size="sm" onclick={() => showDetail(listing)}>Detail</Button>
							<Button variant="outline" size="sm" onclick={() => showDetail(listing)}>Edit</Button>
						</div>
					</div>
				</CardContent>
			</Card>
		{/each}
	</div>
</div>

<!-- Detail Dialog -->
<Dialog bind:open={detailDialogOpen}>
	<DialogContent class="max-w-3xl max-h-[90vh] overflow-y-auto">
		<DialogHeader>
			<DialogTitle>Detail Listing Properti</DialogTitle>
		</DialogHeader>
		{#if selectedListing}
			{@const statusConfig = getStatusConfig(selectedListing.status)}
			<div class="space-y-4">
				<!-- Header Info -->
				<div class="rounded-lg bg-muted p-4">
					<div class="flex items-start justify-between">
						<div class="flex-1">
							<div class="mb-2 flex items-center gap-2">
								<span class="rounded-full bg-primary px-2.5 py-1 text-sm font-medium text-primary-foreground">
									{selectedListing.houseNumber}
								</span>
								<span
									class="rounded-full px-2.5 py-1 text-xs font-medium capitalize {selectedListing.type === 'sale'
										? 'bg-blue-100 text-blue-700'
										: 'bg-purple-100 text-purple-700'}"
								>
									{selectedListing.type === 'sale' ? 'Dijual' : 'Disewakan'}
								</span>
								<span class="rounded-full px-2.5 py-1 text-xs font-medium {statusConfig.class}">
									{statusConfig.label}
								</span>
							</div>
							<h3 class="text-xl font-bold">{selectedListing.title}</h3>
						</div>
					</div>
				</div>

				<!-- Price -->
				<div>
					<label class="text-sm font-medium text-muted-foreground">Harga</label>
					<p class="text-3xl font-bold text-primary">{formatCurrency(selectedListing.price)}</p>
					{#if selectedListing.type === 'rent'}
						<p class="text-sm text-muted-foreground">Per tahun</p>
					{/if}
				</div>

				<!-- Description -->
				{#if selectedListing.description}
					<div>
						<label class="text-sm font-medium text-muted-foreground">Deskripsi</label>
						<p class="text-base">{selectedListing.description}</p>
					</div>
				{/if}

				<!-- Property Specifications -->
				<div class="border-t pt-4">
					<h3 class="mb-3 font-semibold">Spesifikasi Properti</h3>
					<div class="grid gap-4 md:grid-cols-3">
						<div>
							<label class="text-sm font-medium text-muted-foreground">Luas Tanah</label>
							<div class="flex items-center gap-2">
								<Maximize class="h-4 w-4 text-muted-foreground" />
								<p class="text-lg font-semibold">{selectedListing.area}m²</p>
							</div>
						</div>
						<div>
							<label class="text-sm font-medium text-muted-foreground">Kamar Tidur</label>
							<div class="flex items-center gap-2">
								<Bed class="h-4 w-4 text-muted-foreground" />
								<p class="text-lg font-semibold">{selectedListing.bedrooms} Kamar</p>
							</div>
						</div>
						<div>
							<label class="text-sm font-medium text-muted-foreground">Kamar Mandi</label>
							<div class="flex items-center gap-2">
								<Bath class="h-4 w-4 text-muted-foreground" />
								<p class="text-lg font-semibold">{selectedListing.bathrooms} Kamar</p>
							</div>
						</div>
					</div>
				</div>

				<!-- Facilities -->
				{#if selectedListing.facilities && selectedListing.facilities.length > 0}
					<div class="border-t pt-4">
						<h3 class="mb-3 font-semibold">Fasilitas</h3>
						<div class="flex flex-wrap gap-2">
							{#each selectedListing.facilities as facility}
								<span class="rounded-full bg-muted px-3 py-1 text-sm font-medium">
									{facility}
								</span>
							{/each}
						</div>
					</div>
				{/if}

				<!-- Contact Information -->
				<div class="border-t pt-4">
					<h3 class="mb-3 font-semibold">Informasi Kontak</h3>
					<div class="rounded-lg bg-muted p-4">
						<div class="space-y-3">
							<div>
								<label class="text-sm font-medium text-muted-foreground">Nama Kontak</label>
								<div class="flex items-center gap-2">
									<User class="h-4 w-4 text-muted-foreground" />
									<p class="text-base font-semibold">{selectedListing.contactName}</p>
								</div>
							</div>
							<div>
								<label class="text-sm font-medium text-muted-foreground">Nomor Telepon</label>
								<div class="flex items-center gap-2">
									<Phone class="h-4 w-4 text-muted-foreground" />
									<p class="text-base">{selectedListing.contactPhone}</p>
								</div>
							</div>
							{#if selectedListing.contactEmail}
								<div>
									<label class="text-sm font-medium text-muted-foreground">Email</label>
									<div class="flex items-center gap-2">
										<Mail class="h-4 w-4 text-muted-foreground" />
										<p class="text-base">{selectedListing.contactEmail}</p>
									</div>
								</div>
							{/if}
						</div>
					</div>
				</div>

				<!-- Photos -->
				{#if selectedListing.photos && selectedListing.photos.length > 0}
					<div class="border-t pt-4">
						<h3 class="mb-3 font-semibold">Foto Properti ({selectedListing.photos.length})</h3>
						<div class="grid grid-cols-2 gap-3 md:grid-cols-3">
							{#each selectedListing.photos as photo}
								<div class="aspect-video overflow-hidden rounded-lg border bg-muted">
									<div class="flex h-full items-center justify-center">
										<FileText class="h-8 w-8 text-muted-foreground" />
									</div>
								</div>
							{/each}
						</div>
					</div>
				{/if}

				<!-- Listing Info -->
				<div class="border-t pt-4">
					<h3 class="mb-3 font-semibold">Informasi Listing</h3>
					<div class="grid gap-3 md:grid-cols-2">
						<div>
							<label class="text-sm font-medium text-muted-foreground">Tanggal Dibuat</label>
							<div class="flex items-center gap-2">
								<Calendar class="h-4 w-4 text-muted-foreground" />
								<p class="text-base">{formatDate(selectedListing.createdAt)}</p>
							</div>
						</div>
						<div>
							<label class="text-sm font-medium text-muted-foreground">Terakhir Diupdate</label>
							<div class="flex items-center gap-2">
								<Calendar class="h-4 w-4 text-muted-foreground" />
								<p class="text-base">{formatDate(selectedListing.updatedAt)}</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		{/if}
	</DialogContent>
</Dialog>

<!-- Add Dialog -->
<Dialog bind:open={addDialogOpen}>
	<DialogContent>
		<DialogHeader>
			<DialogTitle>Tambah Listing Baru</DialogTitle>
		</DialogHeader>
		<div class="space-y-4">
			<p class="text-sm text-muted-foreground">
				Form pembuatan listing baru akan ditampilkan di sini. Pada implementasi penuh, form ini akan mencakup:
			</p>
			<ul class="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
				<li>Pilih nomor rumah</li>
				<li>Pilih tipe (Jual/Sewa)</li>
				<li>Input judul dan deskripsi</li>
				<li>Input harga</li>
				<li>Input spesifikasi (luas, kamar tidur, kamar mandi)</li>
				<li>Pilih fasilitas yang tersedia</li>
				<li>Upload foto properti</li>
				<li>Input informasi kontak</li>
				<li>Set status listing (Draft/Public/Private)</li>
			</ul>
			<div class="flex justify-end gap-2 pt-4">
				<Button variant="outline" onclick={() => (addDialogOpen = false)}>Batal</Button>
				<Button onclick={() => { addDialogOpen = false; }}>Simpan</Button>
			</div>
		</div>
	</DialogContent>
</Dialog>
