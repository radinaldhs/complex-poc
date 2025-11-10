// Simple toast notification utility for POC
export function showToast(message: string, type: 'info' | 'success' | 'error' = 'info') {
	if (typeof window === 'undefined') return;

	// Create toast element
	const toast = document.createElement('div');
	toast.className = `fixed bottom-4 right-4 z-50 rounded-lg px-4 py-3 shadow-lg transition-all duration-300 ${
		type === 'success' ? 'bg-green-600 text-white' :
		type === 'error' ? 'bg-red-600 text-white' :
		'bg-gray-900 text-white'
	}`;
	toast.textContent = message;
	toast.style.opacity = '0';

	document.body.appendChild(toast);

	// Animate in
	setTimeout(() => {
		toast.style.opacity = '1';
	}, 10);

	// Remove after 3 seconds
	setTimeout(() => {
		toast.style.opacity = '0';
		setTimeout(() => {
			document.body.removeChild(toast);
		}, 300);
	}, 3000);
}
