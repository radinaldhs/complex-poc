<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import { authStore } from '$lib/stores/auth.svelte';
	import { goto } from '$app/navigation';

	let email = $state('');
	let password = $state('');
	let error = $state('');

	function handleLogin() {
		error = '';
		const success = authStore.login(email, password);
		if (success) {
			goto('/dashboard');
		} else {
			error = 'Invalid email or password';
		}
	}
</script>

<svelte:head>
	<title>Login - River Valley Residence Admin</title>
</svelte:head>

<div class="flex min-h-screen items-center justify-center bg-muted p-4">
	<Card class="w-full max-w-md">
		<CardHeader class="space-y-2 text-center">
			<CardTitle class="text-3xl">River Valley Residence</CardTitle>
			<p class="text-sm text-muted-foreground">Admin Backoffice System</p>
		</CardHeader>
		<CardContent>
			<form onsubmit={(e) => { e.preventDefault(); handleLogin(); }} class="space-y-4">
				<div class="space-y-2">
					<Label for="email">Email</Label>
					<Input id="email" type="email" placeholder="admin@rivervalley.com" bind:value={email} required />
				</div>
				<div class="space-y-2">
					<Label for="password">Password</Label>
					<Input id="password" type="password" placeholder="••••••••" bind:value={password} required />
				</div>

				{#if error}
					<div class="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
						{error}
					</div>
				{/if}

				<Button type="submit" class="w-full">Login</Button>

				<div class="space-y-2 rounded-md bg-muted p-4 text-sm">
					<p class="font-semibold">Demo Accounts:</p>
					<ul class="space-y-1 text-muted-foreground">
						<li>• Admin: admin@rivervalley.com</li>
						<li>• Finance: finance@rivervalley.com</li>
						<li>• Estate Manager: estate@rivervalley.com</li>
					</ul>
					<p class="text-xs text-muted-foreground">Password: any password</p>
				</div>
			</form>
		</CardContent>
	</Card>
</div>
