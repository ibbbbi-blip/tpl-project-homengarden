import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterLink } from '@angular/router';

@Component({
  selector: 'app-garden-pest-control',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterLink],
  templateUrl: './pest-control.component.html',
  styleUrls: ['./pest-control.component.css']
})
export class PestControlComponent {
  categories = [
    {
      title: 'Insecticides',
      desc: 'Kill harmful insects and keep your plants safe.',
      link: '/insecticides',
      img: 'assets/insecticides.webp',
    },
    {
      title: 'Fungicides',
      desc: 'Protect plants from fungal diseases.',
      link: '/fungicides',
      img: 'assets/fungo.jpg',
    },
    {
      title: 'Rodent Control',
      desc: 'Keep rats and mice away from your garden.',
      link: '/rodent-control',
      img: 'assets/rodento.jpg',
    },
    {
      title: 'Termite Control',
      desc: 'Protect wood and plants from termite damage.',
      link: '/termite-control',
      img: 'assets/termite.webp',
    }
  ];
}