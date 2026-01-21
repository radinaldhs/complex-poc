<script lang="ts">
	import { onMount } from 'svelte';
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import {
		mockDashboardData,
		monthlyIncomeExpenseData,
		billingCategoryData,
		requestStatusData,
		attendanceTrendData,
		assetConditionData,
		cashflowMonthlyData
	} from '$lib/data/mock-data';
	import { Users, Receipt, Wrench, TrendingUp, TrendingDown, AlertCircle } from 'lucide-svelte';
	import {
		Chart as ChartJS,
		Title,
		Tooltip,
		Legend,
		BarElement,
		LineElement,
		PointElement,
		ArcElement,
		CategoryScale,
		LinearScale,
		LineController,
		BarController,
		PieController,
		DoughnutController,
		Filler
	} from 'chart.js';

	// Register Chart.js components and controllers
	ChartJS.register(
		Title,
		Tooltip,
		Legend,
		BarElement,
		LineElement,
		PointElement,
		ArcElement,
		CategoryScale,
		LinearScale,
		LineController,
		BarController,
		PieController,
		DoughnutController,
		Filler
	);

	const data = mockDashboardData;

	let lineChartCanvas: HTMLCanvasElement;
	let pieChartCanvas: HTMLCanvasElement;
	let barChartCanvas: HTMLCanvasElement;
	let doughnutChartCanvas: HTMLCanvasElement;
	let areaChartCanvas: HTMLCanvasElement;
	let mixedChartCanvas: HTMLCanvasElement;

	let lineChart: ChartJS | null = null;
	let pieChart: ChartJS | null = null;
	let barChart: ChartJS | null = null;
	let doughnutChart: ChartJS | null = null;
	let areaChart: ChartJS | null = null;
	let mixedChart: ChartJS | null = null;

	function formatCurrency(amount: number): string {
		return new Intl.NumberFormat('id-ID', {
			style: 'currency',
			currency: 'IDR',
			minimumFractionDigits: 0
		}).format(amount);
	}

	function formatCurrencyShort(amount: number): string {
		if (amount >= 1000000) {
			return (amount / 1000000).toFixed(1) + 'M';
		}
		if (amount >= 1000) {
			return (amount / 1000).toFixed(0) + 'K';
		}
		return amount.toString();
	}

	onMount(() => {
		// Income vs Expense Line Chart
		if (lineChartCanvas) {
			const ctx = lineChartCanvas.getContext('2d');
			if (ctx) {
				lineChart = new ChartJS(ctx, {
					type: 'line',
					data: {
						labels: monthlyIncomeExpenseData.labels,
						datasets: [
							{
								label: 'Pemasukan',
								data: monthlyIncomeExpenseData.income,
								borderColor: '#10b981',
								backgroundColor: 'rgba(16, 185, 129, 0.1)',
								tension: 0.4,
								fill: true
							},
							{
								label: 'Pengeluaran',
								data: monthlyIncomeExpenseData.expense,
								borderColor: '#ef4444',
								backgroundColor: 'rgba(239, 68, 68, 0.1)',
								tension: 0.4,
								fill: true
							}
						]
					},
					options: {
						responsive: true,
						maintainAspectRatio: false,
						plugins: {
							legend: {
								position: 'top',
							},
							title: {
								display: false
							},
							tooltip: {
								callbacks: {
									label: function(context) {
										let label = context.dataset.label || '';
										if (label) {
											label += ': ';
										}
										label += formatCurrency(context.parsed.y);
										return label;
									}
								}
							}
						},
						scales: {
							y: {
								beginAtZero: true,
								ticks: {
									callback: function(value) {
										return formatCurrencyShort(value as number);
									}
								}
							}
						}
					}
				});
			}
		}

		// Billing Category Pie Chart
		if (pieChartCanvas) {
			const ctx = pieChartCanvas.getContext('2d');
			if (ctx) {
				pieChart = new ChartJS(ctx, {
					type: 'pie',
					data: {
						labels: billingCategoryData.labels,
						datasets: [{
							data: billingCategoryData.data,
							backgroundColor: billingCategoryData.colors,
							borderWidth: 2,
							borderColor: '#ffffff'
						}]
					},
					options: {
						responsive: true,
						maintainAspectRatio: false,
						plugins: {
							legend: {
								position: 'right',
							},
							tooltip: {
								callbacks: {
									label: function(context) {
										const label = context.label || '';
										const value = context.parsed;
										const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
										const percentage = ((value / total) * 100).toFixed(1);
										return `${label}: ${value} (${percentage}%)`;
									}
								}
							}
						}
					}
				});
			}
		}

		// Request Status Bar Chart
		if (barChartCanvas) {
			const ctx = barChartCanvas.getContext('2d');
			if (ctx) {
				barChart = new ChartJS(ctx, {
					type: 'bar',
					data: {
						labels: requestStatusData.labels,
						datasets: [
							{
								label: 'Renovasi',
								data: requestStatusData.renovation,
								backgroundColor: '#3b82f6',
								borderRadius: 4
							},
							{
								label: 'Perbaikan',
								data: requestStatusData.repair,
								backgroundColor: '#8b5cf6',
								borderRadius: 4
							}
						]
					},
					options: {
						responsive: true,
						maintainAspectRatio: false,
						plugins: {
							legend: {
								position: 'top',
							}
						},
						scales: {
							y: {
								beginAtZero: true,
								ticks: {
									stepSize: 5
								}
							}
						}
					}
				});
			}
		}

		// Asset Condition Doughnut Chart
		if (doughnutChartCanvas) {
			const ctx = doughnutChartCanvas.getContext('2d');
			if (ctx) {
				doughnutChart = new ChartJS(ctx, {
					type: 'doughnut',
					data: {
						labels: assetConditionData.labels,
						datasets: [{
							data: assetConditionData.data,
							backgroundColor: assetConditionData.colors,
							borderWidth: 2,
							borderColor: '#ffffff'
						}]
					},
					options: {
						responsive: true,
						maintainAspectRatio: false,
						plugins: {
							legend: {
								position: 'right',
							},
							tooltip: {
								callbacks: {
									label: function(context) {
										const label = context.label || '';
										const value = context.parsed;
										const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
										const percentage = ((value / total) * 100).toFixed(1);
										return `${label}: ${value}% (${percentage}%)`;
									}
								}
							}
						}
					}
				});
			}
		}

		// Attendance Trend Area Chart
		if (areaChartCanvas) {
			const ctx = areaChartCanvas.getContext('2d');
			if (ctx) {
				areaChart = new ChartJS(ctx, {
					type: 'line',
					data: {
						labels: attendanceTrendData.labels,
						datasets: [
							{
								label: 'Hadir (%)',
								data: attendanceTrendData.present,
								borderColor: '#10b981',
								backgroundColor: 'rgba(16, 185, 129, 0.2)',
								fill: true,
								tension: 0.4
							},
							{
								label: 'Tidak Hadir (%)',
								data: attendanceTrendData.absent,
								borderColor: '#ef4444',
								backgroundColor: 'rgba(239, 68, 68, 0.2)',
								fill: true,
								tension: 0.4
							}
						]
					},
					options: {
						responsive: true,
						maintainAspectRatio: false,
						plugins: {
							legend: {
								position: 'top',
							}
						},
						scales: {
							y: {
								beginAtZero: true,
								max: 100,
								ticks: {
									callback: function(value) {
										return value + '%';
									}
								}
							}
						}
					}
				});
			}
		}

		// Cashflow Mixed Chart (Bar + Line)
		if (mixedChartCanvas) {
			const ctx = mixedChartCanvas.getContext('2d');
			if (ctx) {
				mixedChart = new ChartJS(ctx, {
					type: 'bar',
					data: {
						labels: cashflowMonthlyData.labels,
						datasets: [
							{
								type: 'bar',
								label: 'Saldo Bulanan',
								data: cashflowMonthlyData.data,
								backgroundColor: cashflowMonthlyData.data.map(v => v >= 0 ? 'rgba(16, 185, 129, 0.6)' : 'rgba(239, 68, 68, 0.6)'),
								borderColor: cashflowMonthlyData.data.map(v => v >= 0 ? '#10b981' : '#ef4444'),
								borderWidth: 1,
								borderRadius: 4
							},
							{
								type: 'line',
								label: 'Trend',
								data: cashflowMonthlyData.data,
								borderColor: '#3b82f6',
								borderWidth: 2,
								fill: false,
								tension: 0.4,
								pointRadius: 3,
								pointBackgroundColor: '#3b82f6'
							}
						]
					},
					options: {
						responsive: true,
						maintainAspectRatio: false,
						plugins: {
							legend: {
								position: 'top',
							},
							tooltip: {
								callbacks: {
									label: function(context) {
										let label = context.dataset.label || '';
										if (label) {
											label += ': ';
										}
										label += formatCurrency(context.parsed.y);
										return label;
									}
								}
							}
						},
						scales: {
							y: {
								ticks: {
									callback: function(value) {
										return formatCurrencyShort(value as number);
									}
								}
							}
						}
					}
				});
			}
		}

		// Cleanup
		return () => {
			lineChart?.destroy();
			pieChart?.destroy();
			barChart?.destroy();
			doughnutChart?.destroy();
			areaChart?.destroy();
			mixedChart?.destroy();
		};
	});
</script>

<div class="space-y-6 sm:space-y-8">
	<div>
		<h1 class="text-2xl font-bold tracking-tight sm:text-3xl">Dashboard</h1>
		<p class="text-sm text-muted-foreground sm:text-base">Overview sistem manajemen River Valley Residence</p>
	</div>

	<!-- KPI Cards Grid -->
	<div class="grid gap-3 grid-cols-2 sm:gap-4 lg:grid-cols-4">
		<!-- Residents Card -->
		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Total Penghuni</CardTitle>
				<Users class="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div class="text-2xl font-bold">{data.residents.total}</div>
				<p class="text-xs text-muted-foreground">
					{data.residents.active} aktif, {data.residents.inactive} tidak aktif
				</p>
			</CardContent>
		</Card>

		<!-- Billing Collection Card -->
		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Tagihan Bulan Ini</CardTitle>
				<Receipt class="h-4 w-4 text-muted-foreground" />
			</CardHeader>
			<CardContent>
				<div class="text-lg font-bold truncate sm:text-2xl">{formatCurrency(data.billing.paidThisMonth)}</div>
				<p class="text-xs text-muted-foreground">
					Rate: {data.billing.collectionRate.toFixed(1)}%
				</p>
			</CardContent>
		</Card>

		<!-- Outstanding Billing Card -->
		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Tagihan Tertunda</CardTitle>
				<AlertCircle class="h-4 w-4 text-destructive" />
			</CardHeader>
			<CardContent>
				<div class="text-lg font-bold truncate sm:text-2xl">{formatCurrency(data.billing.totalOutstanding)}</div>
				<p class="text-xs text-muted-foreground">{data.billing.overdueCount} jatuh tempo</p>
			</CardContent>
		</Card>

		<!-- Cashflow Balance Card -->
		<Card>
			<CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
				<CardTitle class="text-sm font-medium">Saldo Bulan Ini</CardTitle>
				{#if data.cashflow.balance >= 0}
					<TrendingUp class="h-4 w-4 text-green-600" />
				{:else}
					<TrendingDown class="h-4 w-4 text-destructive" />
				{/if}
			</CardHeader>
			<CardContent>
				<div class="text-lg font-bold truncate sm:text-2xl">{formatCurrency(data.cashflow.balance)}</div>
				<p class="text-xs text-muted-foreground">
					Budget: {data.cashflow.budgetUtilization.toFixed(1)}%
				</p>
			</CardContent>
		</Card>
	</div>

	<!-- Charts Grid - First Row -->
	<div class="grid gap-3 sm:gap-4 md:grid-cols-2">
		<!-- Income vs Expense Line Chart -->
		<Card>
			<CardHeader>
				<CardTitle>Pemasukan vs Pengeluaran (7 Bulan Terakhir)</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="h-80">
					<canvas bind:this={lineChartCanvas}></canvas>
				</div>
			</CardContent>
		</Card>

		<!-- Request Status Bar Chart -->
		<Card>
			<CardHeader>
				<CardTitle>Status Pengajuan (Renovasi & Perbaikan)</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="h-80">
					<canvas bind:this={barChartCanvas}></canvas>
				</div>
			</CardContent>
		</Card>
	</div>

	<!-- Charts Grid - Second Row -->
	<div class="grid gap-3 sm:gap-4 sm:grid-cols-2 md:grid-cols-3">
		<!-- Billing Category Pie Chart -->
		<Card>
			<CardHeader>
				<CardTitle>Distribusi Kategori Tagihan</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="h-64">
					<canvas bind:this={pieChartCanvas}></canvas>
				</div>
			</CardContent>
		</Card>

		<!-- Asset Condition Doughnut Chart -->
		<Card>
			<CardHeader>
				<CardTitle>Kondisi Aset</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="h-64">
					<canvas bind:this={doughnutChartCanvas}></canvas>
				</div>
			</CardContent>
		</Card>

		<!-- Attendance Trend Area Chart -->
		<Card>
			<CardHeader>
				<CardTitle>Trend Kehadiran Karyawan</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="h-64">
					<canvas bind:this={areaChartCanvas}></canvas>
				</div>
			</CardContent>
		</Card>
	</div>

	<!-- Charts Grid - Third Row (Full Width) -->
	<div class="grid gap-3 sm:gap-4">
		<!-- Cashflow Mixed Chart -->
		<Card>
			<CardHeader>
				<CardTitle>Cashflow Tahunan (Saldo Bulanan)</CardTitle>
			</CardHeader>
			<CardContent>
				<div class="h-80">
					<canvas bind:this={mixedChartCanvas}></canvas>
				</div>
			</CardContent>
		</Card>
	</div>

	<!-- Details Grid -->
	<div class="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
		<!-- Requests Summary -->
		<Card>
			<CardHeader>
				<CardTitle class="flex items-center">
					<Wrench class="mr-2 h-5 w-5" />
					Pengajuan
				</CardTitle>
			</CardHeader>
			<CardContent class="space-y-4">
				<div>
					<p class="text-sm font-medium">Renovasi</p>
					<div class="mt-1 grid grid-cols-3 gap-2 text-sm">
						<div>
							<span class="text-muted-foreground">Pending:</span>
							<span class="ml-1 font-bold">{data.requests.renovation.pending}</span>
						</div>
						<div>
							<span class="text-muted-foreground">Approved:</span>
							<span class="ml-1 font-bold">{data.requests.renovation.approved}</span>
						</div>
						<div>
							<span class="text-muted-foreground">Done:</span>
							<span class="ml-1 font-bold">{data.requests.renovation.completed}</span>
						</div>
					</div>
				</div>
				<div>
					<p class="text-sm font-medium">Perbaikan</p>
					<div class="mt-1 grid grid-cols-3 gap-2 text-sm">
						<div>
							<span class="text-muted-foreground">Pending:</span>
							<span class="ml-1 font-bold">{data.requests.repair.pending}</span>
						</div>
						<div>
							<span class="text-muted-foreground">Progress:</span>
							<span class="ml-1 font-bold">{data.requests.repair.inProgress}</span>
						</div>
						<div>
							<span class="text-muted-foreground">Done:</span>
							<span class="ml-1 font-bold">{data.requests.repair.completed}</span>
						</div>
					</div>
				</div>
			</CardContent>
		</Card>

		<!-- Cashflow Detail -->
		<Card>
			<CardHeader>
				<CardTitle>Cashflow Bulan Ini</CardTitle>
			</CardHeader>
			<CardContent class="space-y-3">
				<div class="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
					<span class="text-sm text-muted-foreground">Pemasukan</span>
					<span class="text-sm font-bold text-green-600 truncate"
						>{formatCurrency(data.cashflow.currentMonthIncome)}</span
					>
				</div>
				<div class="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
					<span class="text-sm text-muted-foreground">Pengeluaran</span>
					<span class="text-sm font-bold text-destructive truncate"
						>{formatCurrency(data.cashflow.currentMonthExpense)}</span
					>
				</div>
				<div class="border-t pt-3">
					<div class="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
						<span class="text-sm font-medium">Saldo</span>
						<span class="text-sm font-bold truncate {data.cashflow.balance >= 0 ? 'text-green-600' : 'text-destructive'}"
							>{formatCurrency(data.cashflow.balance)}</span
						>
					</div>
				</div>
			</CardContent>
		</Card>

		<!-- Employees Summary -->
		<Card>
			<CardHeader>
				<CardTitle>Kehadiran Karyawan</CardTitle>
			</CardHeader>
			<CardContent class="space-y-3">
				<div class="flex items-center justify-between">
					<span class="text-sm text-muted-foreground">Total Karyawan</span>
					<span class="text-sm font-bold">{data.employees.total}</span>
				</div>
				<div class="flex items-center justify-between">
					<span class="text-sm text-muted-foreground">Hadir Hari Ini</span>
					<span class="text-sm font-bold text-green-600">{data.employees.presentToday}</span>
				</div>
				<div class="flex items-center justify-between">
					<span class="text-sm text-muted-foreground">Tidak Hadir</span>
					<span class="text-sm font-bold {data.employees.absentToday > 0 ? 'text-destructive' : ''}"
						>{data.employees.absentToday}</span
					>
				</div>
			</CardContent>
		</Card>
	</div>
</div>
