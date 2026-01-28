import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PRODUCTS, Product } from '../../../products';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-gardening-tools',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './gardening-tools.component.html',
  styleUrls: ['./gardening-tools.component.css']
})
export class GardeningToolsComponent {

  tools: Product[] = [];

  constructor() {
    this.tools = PRODUCTS.filter(
      (product: Product) => product.category === 'gardening-tools'
    );
  }

}