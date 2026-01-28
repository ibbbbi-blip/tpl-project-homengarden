import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CartService, CartItem } from '../../cart.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
})
export class CartComponent implements OnInit, OnDestroy {
  items: CartItem[] = [];
  totalPrice = 0;
  private subscription?: Subscription;

  constructor(private cartService: CartService, private router: Router) {}

  ngOnInit() {
    this.subscription = this.cartService.items$.subscribe((items) => {
      this.items = items;
      this.totalPrice = this.cartService.getTotalPrice();
    });
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  updateQuantity(item: CartItem, change: number) {
    const newQuantity = item.quantity + change;
    this.cartService.updateQuantity(item.product.id, newQuantity);
  }

  removeItem(productId: number) {
    this.cartService.removeFromCart(productId);
  }

  clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
      this.cartService.clearCart();
    }
  }


  getTotalQuantity(): number {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  checkout() {
    if (this.items.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    // Navigate to checkout or show checkout form
    alert(
      'Checkout functionality would be implemented here. Total: Rs. ' +
        this.totalPrice
    );
    // You can create a checkout component and route to it
    // this.router.navigate(['/checkout']);
  }
}
