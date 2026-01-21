<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import { authStore } from '$lib/stores/auth.svelte';
	import { Button } from '$lib/components/ui/button';
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
	import {
		Home,
		Users,
		Receipt,
		ShieldCheck,
		Briefcase,
		Building,
		Package,
		Wrench,
		DollarSign,
		Menu,
		LogOut,
		X,
		User,
		MoreHorizontal
	} from 'lucide-svelte';

	let sidebarOpen = $state(false);

	onMount(() => {
		authStore.checkAuth();
		if (!authStore.isAuthenticated) {
			goto('/login');
		}
	});

	function handleLogout() {
		authStore.logout();
		goto('/login');
	}

	function goToProfile() {
		// POC: Just log for now
		console.log('Navigate to profile');
	}

	const navigation = [
		{ name: 'Dashboard', href: '/dashboard', icon: Home, roles: ['admin', 'finance', 'estate_manager'] },
		{ name: 'Penghuni', href: '/dashboard/residents', icon: Users, roles: ['admin', 'estate_manager'] },
		{ name: 'Tagihan', href: '/dashboard/billing', icon: Receipt, roles: ['admin', 'finance'] },
		{ name: 'Satpam & Pengurus', href: '/dashboard/security', icon: ShieldCheck, roles: ['admin', 'estate_manager'] },
		{ name: 'Karyawan', href: '/dashboard/employees', icon: Briefcase, roles: ['admin', 'estate_manager'] },
		{ name: 'Jual & Sewa', href: '/dashboard/listings', icon: Building, roles: ['admin', 'estate_manager'] },
		{ name: 'Aset', href: '/dashboard/assets', icon: Package, roles: ['admin', 'estate_manager'] },
		{ name: 'Pengajuan', href: '/dashboard/requests', icon: Wrench, roles: ['admin', 'estate_manager'] },
		{ name: 'Cashflow', href: '/dashboard/cashflow', icon: DollarSign, roles: ['admin', 'finance'] }
	];

	// Mobile bottom nav - only important items
	const mobileNavItems = [
		{ name: 'Home', href: '/dashboard', icon: Home },
		{ name: 'Penghuni', href: '/dashboard/residents', icon: Users },
		{ name: 'Tagihan', href: '/dashboard/billing', icon: Receipt },
		{ name: 'Aset', href: '/dashboard/assets', icon: Package }
	];

	function getInitials(name: string): string {
		return name
			.split(' ')
			.map((n) => n[0])
			.join('')
			.toUpperCase()
			.slice(0, 2);
	}
</script>

<svelte:head>
	<title>Dashboard - River Valley Residence</title>
</svelte:head>

<div class="flex min-h-screen bg-muted/30">
	<!-- Desktop Sidebar -->
	<aside
		class="fixed inset-y-0 left-0 z-50 w-64 transform bg-card transition-transform duration-200 lg:relative lg:translate-x-0 {sidebarOpen
			? 'translate-x-0'
			: '-translate-x-full'}"
	>
		<div class="flex h-full flex-col">
			<!-- Header -->
			<div class="flex h-16 items-center justify-between border-b px-6">
				<h1 class="text-lg font-semibold">RVR Admin</h1>
				<button onclick={() => (sidebarOpen = false)} class="lg:hidden">
					<X class="h-5 w-5" />
				</button>
			</div>

			<!-- Navigation -->
			<nav class="flex-1 space-y-1 overflow-y-auto p-4">
				{#each navigation as item}
					{#if authStore.currentUser && item.roles.includes(authStore.currentUser.role)}
						<a
							href={item.href}
							onclick={() => (sidebarOpen = false)}
							class="flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors {$page.url.pathname ===
							item.href
								? 'bg-primary text-primary-foreground'
								: 'text-muted-foreground hover:bg-muted hover:text-foreground'}"
						>
							<svelte:component this={item.icon} class="h-5 w-5" />
							<span>{item.name}</span>
						</a>
					{/if}
				{/each}
			</nav>

			<!-- User Profile in Sidebar (Desktop only) -->
			<div class="border-t p-4 hidden lg:block">
				{#if authStore.currentUser}
					<div class="mb-3 rounded-lg bg-muted p-3">
						<p class="font-medium text-sm">{authStore.currentUser.name}</p>
						<p class="text-xs text-muted-foreground">{authStore.currentUser.email}</p>
						<p class="mt-1 text-xs font-medium capitalize text-primary">
							{authStore.currentUser.role.replace('_', ' ')}
						</p>
					</div>
				{/if}
				<Button variant="outline" class="w-full" onclick={handleLogout}>
					<LogOut class="mr-2 h-4 w-4" />
					Logout
				</Button>
			</div>
		</div>
	</aside>

	<!-- Mobile sidebar overlay -->
	{#if sidebarOpen}
		<div class="fixed inset-0 z-40 bg-black/50 lg:hidden" onclick={() => (sidebarOpen = false)}></div>
	{/if}

	<!-- Main content -->
	<main class="flex-1 pb-20 lg:pb-0">
		<!-- Top bar -->
		<header class="sticky top-0 z-30 border-b bg-card">
			<div class="flex h-14 items-center justify-between px-3 sm:h-16 sm:px-4 lg:px-8">
				<div class="flex items-center">
					<button onclick={() => (sidebarOpen = true)} class="mr-3 hidden sm:block lg:hidden">
						<Menu class="h-5 w-5 sm:h-6 sm:w-6" />
					</button>
					<h2 class="text-base font-semibold sm:text-lg lg:text-xl">River Valley Residence</h2>
				</div>

				<!-- Profile Dropdown -->
				{#if authStore.currentUser}
					<DropdownMenu.Root>
						<DropdownMenu.Trigger
							class="flex items-center gap-2 rounded-full bg-primary p-1 pr-3 text-primary-foreground hover:bg-primary/90 transition-colors"
						>
							<div class="flex h-8 w-8 items-center justify-center rounded-full bg-primary-foreground/20 text-sm font-medium">
								{getInitials(authStore.currentUser.name)}
							</div>
							<span class="hidden text-sm font-medium sm:block">{authStore.currentUser.name.split(' ')[0]}</span>
						</DropdownMenu.Trigger>
						<DropdownMenu.Content align="end" class="w-56">
							<DropdownMenu.Label>
								<div class="flex flex-col space-y-1">
									<p class="text-sm font-medium">{authStore.currentUser.name}</p>
									<p class="text-xs text-muted-foreground">{authStore.currentUser.email}</p>
									<p class="text-xs font-medium capitalize text-primary">{authStore.currentUser.role.replace('_', ' ')}</p>
								</div>
							</DropdownMenu.Label>
							<DropdownMenu.Separator />
							<DropdownMenu.Item onclick={goToProfile}>
								<User class="mr-2 h-4 w-4" />
								<span>Profil</span>
							</DropdownMenu.Item>
							<DropdownMenu.Separator />
							<DropdownMenu.Item onclick={handleLogout} class="text-destructive focus:text-destructive">
								<LogOut class="mr-2 h-4 w-4" />
								<span>Logout</span>
							</DropdownMenu.Item>
						</DropdownMenu.Content>
					</DropdownMenu.Root>
				{/if}
			</div>
		</header>

		<!-- Page content -->
		<div class="p-3 sm:p-4 lg:p-8">
			<slot />
		</div>
	</main>

	<!-- Mobile Bottom Navigation (Snack Bar) -->
	<nav class="fixed bottom-0 left-0 right-0 z-50 border-t bg-card lg:hidden">
		<div class="flex h-16 items-center justify-around px-2">
			{#each mobileNavItems as item}
				<a
					href={item.href}
					class="flex flex-1 flex-col items-center justify-center gap-1 py-2 {$page.url.pathname === item.href
						? 'text-primary'
						: 'text-muted-foreground'}"
				>
					<svelte:component this={item.icon} class="h-5 w-5" />
					<span class="text-[10px] font-medium">{item.name}</span>
				</a>
			{/each}
			<button
				onclick={() => (sidebarOpen = true)}
				class="flex flex-1 flex-col items-center justify-center gap-1 py-2 text-muted-foreground"
			>
				<MoreHorizontal class="h-5 w-5" />
				<span class="text-[10px] font-medium">Lainnya</span>
			</button>
		</div>
	</nav>
</div>
