import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-drip-irrigation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './drip-irrigation.component.html',
  styleUrls: ['./drip-irrigation.component.css']
})
export class DripIrrigationComponent {

  kits = [
    {
      name: "Home Drip Irrigation Kit",
      image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=70',
      description: "Perfect for small home gardens. Easy installation with adjustable drippers.",
      price: "Rs. 1,200"
    },
    {
      name: "Automatic Timer Drip Kit",
      image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=70',
      description: "Automated watering system with timer for busy gardeners.",
      price: "Rs. 2,800"
    },
    {
      name: "Commercial Drip Line Roll",
      image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=70',
      description: "High-quality drip line suitable for farms and large gardens.",
      price: "Rs. 6,500"
    }
  ];

}