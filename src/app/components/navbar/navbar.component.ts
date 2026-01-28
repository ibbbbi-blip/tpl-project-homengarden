import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SearchService } from '../../search.service';
import { CartService } from '../../cart.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements OnInit, OnDestroy {
  menuOpen = false;
  searchQuery = '';
  cartCount = 0;
  private cartSubscription?: Subscription;

  constructor(
    private router: Router,
    private searchService: SearchService,
    private cartService: CartService
  ) {}

  ngOnInit() {
    // Subscribe to cart updates
    this.cartSubscription = this.cartService.items$.subscribe((items) => {
      this.cartCount = this.cartService.getTotalCount();
    });
    // Get initial count
    this.cartCount = this.cartService.getTotalCount();
  }

  ngOnDestroy() {
    if (this.cartSubscription) {
      this.cartSubscription.unsubscribe();
    }
  }

  onSearch() {
    if (this.searchQuery.trim()) {
      this.searchService.search(this.searchQuery);
      this.router.navigate(['/search'], {
        queryParams: { q: this.searchQuery },
      });
      this.searchQuery = '';
    }
  }

  goToCart() {
    this.router.navigate(['/cart']);
  }
}
