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

<div class="space-y-4 sm:space-y-6">
	<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<h1 class="text-2xl font-bold tracking-tight sm:text-3xl">Cashflow & Laporan</h1>
			<p class="text-sm text-muted-foreground sm:text-base">Manajemen arus kas dan pelaporan keuangan</p>
		</div>
		<div class="flex flex-col gap-2 sm:flex-row">
			<Button variant="outline" class="w-full sm:w-auto">Export PDF</Button>
			<Button variant="outline" class="w-full sm:w-auto">Export Excel</Button>
		</div>
	</div>

	<!-- Summary Cards -->
	<div class="grid gap-3 grid-cols-2 sm:gap-4 lg:grid-cols-4">
		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-xs sm:text-sm font-medium">Total Pemasukan</CardTitle>
				<ArrowUpCircle class="h-4 w-4 shrink-0 text-green-600" />
			</CardHeader>
			<CardContent>
				<div class="text-lg sm:text-2xl font-bold text-green-600 truncate">{formatCurrency(totalIncome)}</div>
				<p class="text-xs text-muted-foreground">{transactions.filter((t) => t.type === 'income').length} transaksi</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-xs sm:text-sm font-medium">Total Pengeluaran</CardTitle>
				<ArrowDownCircle class="h-4 w-4 shrink-0 text-destructive" />
			</CardHeader>
			<CardContent>
				<div class="text-lg sm:text-2xl font-bold text-destructive truncate">{formatCurrency(totalExpense)}</div>
				<p class="text-xs text-muted-foreground">{transactions.filter((t) => t.type === 'expense').length} transaksi</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-xs sm:text-sm font-medium">Saldo</CardTitle>
				{#if balance >= 0}
					<TrendingUp class="h-4 w-4 shrink-0 text-green-600" />
				{:else}
					<TrendingDown class="h-4 w-4 shrink-0 text-destructive" />
				{/if}
			</CardHeader>
			<CardContent>
				<div class="text-lg sm:text-2xl font-bold truncate {balance >= 0 ? 'text-green-600' : 'text-destructive'}">
					{formatCurrency(balance)}
				</div>
				<p class="text-xs text-muted-foreground">Saldo bersih periode ini</p>
			</CardContent>
		</Card>

		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-xs sm:text-sm font-medium">Utilisasi Budget</CardTitle>
				<DollarSign class="h-4 w-4 shrink-0 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div class="text-lg sm:text-2xl font-bold">{budgetUtilization.toFixed(1)}%</div>
				<p class="text-xs text-muted-foreground truncate">{formatCurrency(totalActual)} dari {formatCurrency(totalBudget)}</p>
			</CardContent>
		</Card>
	</div>

	<!-- Budget Overview -->
	<Card>
		<CardHeader>
			<CardTitle class="text-base sm:text-lg">Budget Overview - Januari 2025</CardTitle>
		</CardHeader>
		<CardContent>
			<div class="space-y-4">
				{#each budgets as budget}
					{@const utilization = budget.plannedAmount > 0 ? (budget.actualAmount / budget.plannedAmount) * 100 : 0}
					{@const remaining = budget.plannedAmount - budget.actualAmount}
					<div>
						<div class="mb-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
							<div class="min-w-0">
								<p class="font-medium capitalize truncate">{budget.category.replace('_', ' ')}</p>
								<p class="text-xs sm:text-sm text-muted-foreground truncate">{budget.notes}</p>
							</div>
							<div class="text-left sm:text-right shrink-0">
								<p class="text-sm sm:text-base font-semibold">{formatCurrency(budget.actualAmount)}</p>
								<p class="text-xs sm:text-sm text-muted-foreground">dari {formatCurrency(budget.plannedAmount)}</p>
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
							<span class="truncate ml-2">Sisa: {formatCurrency(remaining)}</span>
						</div>
					</div>
				{/each}
			</div>
		</CardContent>
	</Card>

	<!-- Recent Transactions -->
	<Card>
		<CardHeader>
			<CardTitle class="text-base sm:text-lg">Transaksi Terkini</CardTitle>
		</CardHeader>
		<CardContent>
			<div class="space-y-3">
				{#each transactions as transaction}
					<div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b pb-3 last:border-0">
						<div class="flex items-center gap-3 min-w-0">
							<div
								class="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full {transaction.type ===
								'income'
									? 'bg-green-100'
									: 'bg-red-100'}"
							>
								{#if transaction.type === 'income'}
									<ArrowUpCircle class="h-4 w-4 sm:h-5 sm:w-5 text-green-600" />
								{:else}
									<ArrowDownCircle class="h-4 w-4 sm:h-5 sm:w-5 text-destructive" />
								{/if}
							</div>
							<div class="min-w-0">
								<p class="font-medium text-sm sm:text-base truncate">{transaction.description}</p>
								<div class="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
									<span class="capitalize truncate">{transaction.category.replace('_', ' ')}</span>
									<span>•</span>
									<span class="shrink-0">{new Date(transaction.date).toLocaleDateString('id-ID')}</span>
								</div>
							</div>
						</div>
						<div class="text-left sm:text-right pl-11 sm:pl-0 shrink-0">
							<p class="text-sm sm:text-base font-semibold {transaction.type === 'income' ? 'text-green-600' : 'text-destructive'}">
								{transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
							</p>
						</div>
					</div>
				{/each}
			</div>
		</CardContent>
	</Card>
</div>
