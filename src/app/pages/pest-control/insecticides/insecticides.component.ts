import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PRODUCTS, Product } from '../../../products';
import { CartService } from '../../../cart.service';

interface ProductUI extends Product {
  showUse: boolean;
  typedUse: string;
}

@Component({
  selector: 'app-insecticides',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './insecticides.component.html',
  styleUrls: ['./insecticides.component.css'],
})
export class InsecticidesComponent {
  items: ProductUI[] = PRODUCTS.filter(
    (p) => p.category === 'insecticides'
  ).map((p) => ({
    ...p,
    showUse: false,
    typedUse: '',
  }));

  constructor(private router: Router, private cartService: CartService) {}

  goToProduct(item: Product) {
    this.router.navigate(['/product', item.slug]);
  }

  toggleUse(item: ProductUI) {
    item.showUse = !item.showUse;

    if (item.showUse) {
      item.typedUse = '';
      this.typeWriter(item, item.use, 0);
    }
  }

  typeWriter(item: ProductUI, text: string, index: number) {
    if (index < text.length) {
      item.typedUse += text.charAt(index);
      setTimeout(() => {
        this.typeWriter(item, text, index + 1);
      }, 15);
    }
  }

  addToCart(item: Product, event: Event) {
    event.stopPropagation();
    this.cartService.addToCart(item);
  }
}
