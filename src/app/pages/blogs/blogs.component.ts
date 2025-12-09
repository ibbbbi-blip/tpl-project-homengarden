import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-blogs',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './blogs.component.html',
  styleUrls: ['./blogs.component.css']
})
export class BlogsComponent {

  blogs = [
    {
      title: '5 Tips to Keep Your Plants Healthy',
      image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=70',
      snippet: 'A healthy plant begins with proper watering, sunlight, and the right soil mix...',
      link: '#'
    },
    {
      title: 'How to Start a Home Vegetable Garden',
      image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=70',
      snippet: 'Growing vegetables at home is easier than you think. Here’s a simple guide...',
      link: '#'
    },
    {
      title: 'Understanding Fertilizers: NPK Explained',
      image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=70',
      snippet: 'Not all fertilizers are the same. Learn how NPK affects plant growth...',
      link: '#'
    },
    {
      title: 'Top 10 Indoor Plants for Clean Air',
      image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=70',
      snippet: 'Indoor plants not only look great but also improve air quality. Here are the best ones...',
      link: '#'
    }
  ];

}