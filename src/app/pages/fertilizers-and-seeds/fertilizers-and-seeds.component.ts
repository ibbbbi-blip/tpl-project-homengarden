import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-fertilizers-and-seeds',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './fertilizers-and-seeds.component.html',
  styleUrls: ['./fertilizers-and-seeds.component.css']
})
export class FertilizersAndSeedsComponent {

  items = [
    {
      title: 'Organic Fertilizer',
      image: 'assets/organicfert.jpg',
      description: 'Premium organic fertilizer for strong plant growth.'
    },
    {
      title: 'Garden Compost',
      image: 'assets/compost.jpg',
      description: 'Nutrient-rich compost perfect for all soil types.'
    },
    {
      title: 'Vegetable Seeds',
      image: 'assets/vegseeds.jpeg',
      description: 'High-quality vegetable seeds with excellent germination.'
    },
    {
      title: 'Flower Seeds',
      image: 'assets/flowerseeds.webp',
      description: 'Beautiful flower seeds to brighten up your garden.'
    }
  ];

}