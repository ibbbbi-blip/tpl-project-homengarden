import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PRODUCTS, Product } from '../../../products';
import { CartService } from '../../../cart.service';

@Component({
  selector: 'app-termite-control',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './termite-control.component.html',
  styleUrls: ['./termite-control.component.css'],
})
export class TermiteControlComponent {
  products: (Product & { showUse?: boolean; typedUse?: string })[] = [];

  constructor(private router: Router, private cartService: CartService) {
    this.products = PRODUCTS.filter(
      (p) => p.category === 'termite-control'
    ).map((p) => ({ ...p, showUse: false, typedUse: '' }));
  }

  goToProduct(product: Product) {
    this.router.navigate(['/product', product.slug]);
  }

  toggleUse(product: any) {
    product.showUse = !product.showUse;

    if (product.showUse) {
      product.typedUse = '';
      this.typeWriter(product, product.use, 0);
    }
  }

  typeWriter(product: any, text: string, index: number) {
    if (index < text.length) {
      product.typedUse += text.charAt(index);
      setTimeout(() => {
        this.typeWriter(product, text, index + 1);
      }, 15);
    }
  }

  addToCart(product: Product, event: Event) {
    event.stopPropagation();
    this.cartService.addToCart(product);
  }
}
