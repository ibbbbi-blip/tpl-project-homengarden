import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-gardening-accessories',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './gardening-accessories.component.html',
  styleUrls: ['./gardening-accessories.component.css'],
})
export class GardeningAccessoriesComponent {
  categories = [
    {
      title: 'Pots & Planters',
      link: '/gardening-accessories/pots-planters',
      image: 'assets/plantssmall.png',
      description:
        "Beautiful containers to showcase your plants and enhance your garden's aesthetic appeal.",
    },
    {
      title: 'Gardening Tools',
      link: '/gardening-accessories/gardening-tools',
      image: 'assets/tools2.png',
      description:
        'Premium tools to make gardening easier, faster, and more enjoyable.',
    },
    {
      title: 'Grow Bags / Water Bags',
      link: '/gardening-accessories/grow-bags-water-bags',
      image: 'assets/growbags.webp',
      description:
        'Breathable and durable grow bags for healthy plant roots and efficient water management.',
    },
    {
      title: 'Seedling Trays',
      link: '/gardening-accessories/seedling-trays',
      image: 'assets/seedtray.jpg',
      description:
        'Compact, organized spaces for healthy seedlings and efficient seed propagation.',
    },
  ];
}
