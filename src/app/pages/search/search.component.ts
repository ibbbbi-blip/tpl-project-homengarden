import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { SearchService } from '../../search.service';
import { Product } from '../../products';
import { CartService } from '../../cart.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css'],
})
export class SearchComponent implements OnInit {
  query = '';
  results: Product[] = [];
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private searchService: SearchService,
    private cartService: CartService
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.query = params['q'] || '';
      if (this.query) {
        this.performSearch();
      } else {
        this.results = [];
      }
    });
  }

  performSearch() {
    if (this.query.trim()) {
      this.loading = true;
      this.results = this.searchService.search(this.query);
      this.loading = false;
    } else {
      this.results = [];
    }
  }

  addToCart(product: Product, event: Event) {
    event.stopPropagation();
    this.cartService.addToCart(product);
    // You could add a toast notification here
  }

  goToProduct(product: Product) {
    this.router.navigate(['/product', product.slug]);
  }
}
