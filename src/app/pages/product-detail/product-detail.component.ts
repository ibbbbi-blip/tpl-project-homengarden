import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { PRODUCTS, Product } from '../../products';
import { CartService } from '../../cart.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent {

  product?: Product;

  constructor(
    private route: ActivatedRoute,
    private cartService: CartService
  ) {
    const slug = this.route.snapshot.paramMap.get('slug');
    this.product = PRODUCTS.find((p: Product) => p.slug === slug);
  }

  addToCart() {
    if (this.product) {
      this.cartService.addToCart(this.product);
      alert('Added to cart');
    }
  }
}