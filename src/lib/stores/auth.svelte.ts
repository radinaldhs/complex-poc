import type { User } from '$lib/types';
import { mockUsers } from '$lib/data/mock-data';

class AuthStore {
	currentUser = $state<User | null>(null);
	isAuthenticated = $derived(this.currentUser !== null);

	login(email: string, password: string): boolean {
		// Mock authentication
		const user = mockUsers.find((u) => u.email === email);
		if (user) {
			this.currentUser = user;
			if (typeof window !== 'undefined') {
				localStorage.setItem('user', JSON.stringify(user));
			}
			return true;
		}
		return false;
	}

	logout() {
		this.currentUser = null;
		if (typeof window !== 'undefined') {
			localStorage.removeItem('user');
		}
	}

	checkAuth() {
		if (typeof window !== 'undefined') {
			const userJson = localStorage.getItem('user');
			if (userJson) {
				this.currentUser = JSON.parse(userJson);
			}
		}
	}

	hasRole(...roles: string[]): boolean {
		if (!this.currentUser) return false;
		return roles.includes(this.currentUser.role);
	}
}

export const authStore = new AuthStore();
