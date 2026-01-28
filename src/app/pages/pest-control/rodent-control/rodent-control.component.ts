import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PRODUCTS, Product } from '../../../products';
import { CartService } from '../../../cart.service';

@Component({
  selector: 'app-rodent-control',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './rodent-control.component.html',
  styleUrls: ['./rodent-control.component.css'],
})
export class RodentControlComponent {
  products: (Product & { showUse?: boolean; typedUse?: string })[] = [];

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.products = PRODUCTS.filter((p) => p.category === 'rodent-control').map(
      (p) => ({
        ...p,
        showUse: false,
        typedUse: '',
      })
    );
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

  goToProduct(product: Product) {
    // keeps routing behavior consistent with other categories
    window.location.href = `/product/${product.slug}`;
  }

  addToCart(product: Product, event: Event) {
    event.stopPropagation();
    this.cartService.addToCart(product);
  }
}
