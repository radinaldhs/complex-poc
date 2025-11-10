<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';
	import { mockTransactions, mockBudgets } from '$lib/data/mock-data';
	import { TrendingUp, TrendingDown, DollarSign, ArrowUpCircle, ArrowDownCircle } from 'lucide-svelte';

	const transactions = mockTransactions;
	const budgets = mockBudgets;

	function formatCurrency(amount: number): string {
		return new Intl.NumberFormat('id-ID', {
			style: 'currency',
			currency: 'IDR',
			minimumFractionDigits: 0
		}).format(amount);
	}

	const totalIncome = transactions
		.filter((t) => t.type === 'income')
		.reduce((sum, t) => sum + t.amount, 0);

	const totalExpense = transactions
		.filter((t) => t.type === 'expense')
		.reduce((sum, t) => sum + t.amount, 0);

	const balance = totalIncome - totalExpense;

	const totalBudget = budgets.reduce((sum, b) => sum + b.plannedAmount, 0);
	const totalActual = budgets.reduce((sum, b) => sum + b.actualAmount, 0);
	const budgetUtilization = totalBudget > 0 ? (totalActual / totalBudget) * 100 : 0;
</script>

<div class="space-y-6">
	<div class="flex items-center justify-between">
		<div>
			<h1 class="text-3xl font-bold tracking-tight">Cashflow & Laporan</h1>
			<p class="text-muted-foreground">Manajemen arus kas dan pelaporan keuangan</p>
		</div>
		<div class="flex gap-2">
			<Button variant="outline">Export PDF</Button>
			<Button variant="outline">Export Excel</Button>
		</div>
	</div>

	<!-- Summary Cards -->
	<div class="grid gap-4 md:grid-cols-4">
		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Total Pemasukan</CardTitle>
				<ArrowUpCircle class="h-4 w-4 text-green-600" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold text-green-600">{formatCurrency(totalIncome)}</div>
				<p class="text-xs text-muted-foreground">{transactions.filter((t) => t.type === 'income').length} transaksi</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Total Pengeluaran</CardTitle>
				<ArrowDownCircle class="h-4 w-4 text-destructive" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold text-destructive">{formatCurrency(totalExpense)}</div>
				<p class="text-xs text-muted-foreground">{transactions.filter((t) => t.type === 'expense').length} transaksi</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Saldo</CardTitle>
				{#if balance >= 0}
					<TrendingUp class="h-4 w-4 text-green-600" />
				{:else}
					<TrendingDown class="h-4 w-4 text-destructive" />
				{/if}
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold {balance >= 0 ? 'text-green-600' : 'text-destructive'}">
					{formatCurrency(balance)}
				</div>
				<p class="text-xs text-muted-foreground">Saldo bersih periode ini</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Utilisasi Budget</CardTitle>
				<DollarSign class="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold">{budgetUtilization.toFixed(1)}%</div>
				<p class="text-xs text-muted-foreground">{formatCurrency(totalActual)} dari {formatCurrency(totalBudget)}</p>
			</CardContent>
		</Card>
	</div>

	<!-- Budget Overview -->
	<Card>
		<CardHeader>
			<CardTitle>Budget Overview - Januari 2025</CardTitle>
		</CardHeader>
		<CardContent>
			<div class="space-y-4">
				{#each budgets as budget}
					{@const utilization = budget.plannedAmount > 0 ? (budget.actualAmount / budget.plannedAmount) * 100 : 0}
					{@const remaining = budget.plannedAmount - budget.actualAmount}
					<div>
						<div class="mb-2 flex items-center justify-between">
							<div>
								<p class="font-medium capitalize">{budget.category.replace('_', ' ')}</p>
								<p class="text-sm text-muted-foreground">{budget.notes}</p>
							</div>
							<div class="text-right">
								<p class="font-semibold">{formatCurrency(budget.actualAmount)}</p>
								<p class="text-sm text-muted-foreground">dari {formatCurrency(budget.plannedAmount)}</p>
							</div>
						</div>
						<div class="h-2 w-full rounded-full bg-muted">
							<div
								class="h-2 rounded-full transition-all {utilization > 90
									? 'bg-destructive'
									: utilization > 75
										? 'bg-yellow-500'
										: 'bg-green-600'}"
								style="width: {Math.min(utilization, 100)}%"
							></div>
						</div>
						<div class="mt-1 flex items-center justify-between text-xs text-muted-foreground">
							<span>{utilization.toFixed(1)}% terpakai</span>
							<span>Sisa: {formatCurrency(remaining)}</span>
						</div>
					</div>
				{/each}
			</div>
		</CardContent>
	</Card>

	<!-- Recent Transactions -->
	<Card>
		<CardHeader>
			<CardTitle>Transaksi Terkini</CardTitle>
		</CardHeader>
		<CardContent>
			<div class="space-y-3">
				{#each transactions as transaction}
					<div class="flex items-center justify-between border-b pb-3 last:border-0">
						<div class="flex items-center space-x-4">
							<div
								class="flex h-10 w-10 items-center justify-center rounded-full {transaction.type ===
								'income'
									? 'bg-green-100'
									: 'bg-red-100'}"
							>
								{#if transaction.type === 'income'}
									<ArrowUpCircle class="h-5 w-5 text-green-600" />
								{:else}
									<ArrowDownCircle class="h-5 w-5 text-destructive" />
								{/if}
							</div>
							<div>
								<p class="font-medium">{transaction.description}</p>
								<div class="flex items-center gap-2 text-sm text-muted-foreground">
									<span capitalize>{transaction.category.replace('_', ' ')}</span>
									<span>•</span>
									<span>{new Date(transaction.date).toLocaleDateString('id-ID')}</span>
								</div>
							</div>
						</div>
						<div class="text-right">
							<p class="font-semibold {transaction.type === 'income' ? 'text-green-600' : 'text-destructive'}">
								{transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
							</p>
						</div>
					</div>
				{/each}
			</div>
		</CardContent>
	</Card>
</div>
