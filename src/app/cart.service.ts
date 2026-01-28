import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from './products';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private items: CartItem[] = [];
  private itemsSubject = new BehaviorSubject<CartItem[]>([]);
  public items$: Observable<CartItem[]> = this.itemsSubject.asObservable();

  constructor() {
    // Load cart from localStorage if available
    this.loadCartFromStorage();
  }

  addToCart(product: Product) {
    const existing = this.items.find((i) => i.product.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.push({ product, quantity: 1 });
    }
    this.updateCart();
  }

  removeFromCart(productId: number) {
    this.items = this.items.filter((item) => item.product.id !== productId);
    this.updateCart();
  }

  updateQuantity(productId: number, quantity: number) {
    const item = this.items.find((i) => i.product.id === productId);
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        item.quantity = quantity;
        this.updateCart();
      }
    }
  }

  getItems(): CartItem[] {
    return this.items;
  }

  getTotalCount(): number {
    return this.items.reduce((sum, i) => sum + i.quantity, 0);
  }

  getTotalPrice(): number {
    return this.items.reduce((sum, item) => {
      const price = item.product.price || 0;
      return sum + price * item.quantity;
    }, 0);
  }

  clearCart() {
    this.items = [];
    this.updateCart();
  }

  private updateCart() {
    this.itemsSubject.next([...this.items]);
    this.saveCartToStorage();
  }

  private saveCartToStorage() {
    try {
      localStorage.setItem('cart', JSON.stringify(this.items));
    } catch (e) {
      console.error('Error saving cart to localStorage', e);
    }
  }

  private loadCartFromStorage() {
    try {
      const saved = localStorage.getItem('cart');
      if (saved) {
        this.items = JSON.parse(saved);
        this.updateCart();
      }
    } catch (e) {
      console.error('Error loading cart from localStorage', e);
    }
  }
}
