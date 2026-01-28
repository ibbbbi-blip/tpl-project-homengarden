import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PRODUCTS, Product } from '../../products';
import { Router } from '@angular/router';
import { CartService } from '../../cart.service';
interface FertilizerView extends Product {
  showUse: boolean;
  typedUse: string;
}

@Component({
  selector: 'app-fertilizers-and-seeds',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fertilizers-and-seeds.component.html',
  styleUrls: ['./fertilizers-and-seeds.component.css'],
})
export class FertilizersAndSeedsComponent {
  items: FertilizerView[] = PRODUCTS.filter(
    (p) => p.category === 'fertilizers-seeds'
  ).map((p) => ({
    ...p,
    showUse: false,
    typedUse: '',
  }));

  toggleUse(item: FertilizerView) {
    item.showUse = !item.showUse;

    if (item.showUse) {
      item.typedUse = '';
      this.typeWriter(item, item.use, 0);
    }
  }

  private typeWriter(item: FertilizerView, text: string, index: number) {
    if (index < text.length) {
      item.typedUse += text.charAt(index);
      setTimeout(() => {
        this.typeWriter(item, text, index + 1);
      }, 15);
    }
  }
  constructor(private router: Router, private cartService: CartService) {}

  goToProduct(product: any) {
    this.router.navigate(['/product', product.slug]);
  }

  addToCart(product: Product, event: Event) {
    event.stopPropagation();
    this.cartService.addToCart(product);
  }
}
