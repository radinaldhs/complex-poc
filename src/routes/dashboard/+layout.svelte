<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import { authStore } from '$lib/stores/auth.svelte';
	import { Button } from '$lib/components/ui/button';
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
		X
	} from 'lucide-svelte';

	let sidebarOpen = $state(true);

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

	$effect(() => {
		if (typeof window !== 'undefined' && window.innerWidth < 1024) {
			sidebarOpen = false;
		}
	});
</script>

<svelte:head>
	<title>Dashboard - River Valley Residence</title>
</svelte:head>

<div class="flex min-h-screen bg-muted/30">
	<!-- Sidebar -->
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

			<!-- User Profile -->
			<div class="border-t p-4">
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
	<main class="flex-1">
		<!-- Top bar -->
		<header class="sticky top-0 z-30 border-b bg-card">
			<div class="flex h-16 items-center px-4 lg:px-8">
				<button onclick={() => (sidebarOpen = true)} class="mr-4 lg:hidden">
					<Menu class="h-6 w-6" />
				</button>
				<div class="flex-1">
					<h2 class="text-xl font-semibold">River Valley Residence</h2>
				</div>
			</div>
		</header>

		<!-- Page content -->
		<div class="p-4 lg:p-8">
			<slot />
		</div>
	</main>
</div>
