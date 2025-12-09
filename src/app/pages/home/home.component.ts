import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { BlogsComponent } from '../blogs/blogs.component';
import { ContactComponent } from '../contact/contact.component';
import { DripIrrigationComponent } from '../drip-irrigation/drip-irrigation.component';
import { FertilizersAndSeedsComponent } from '../fertilizers-and-seeds/fertilizers-and-seeds.component';
import { GardeningAccessoriesComponent } from '../gardening-accessories/gardening-accessories.component';
import { PestControlComponent } from '../pest-control/pest-control.component';
import { AboutComponent } from '../about/about.component';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    BlogsComponent,
    ContactComponent,
    DripIrrigationComponent,
    FertilizersAndSeedsComponent,
    GardeningAccessoriesComponent,
    PestControlComponent,
    AboutComponent,
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  constructor(private router: Router) {
    // If URL has a fragment and we navigated here, scroll to it after navigation completes.
    this.router.events.subscribe((evt) => {
      if (evt instanceof NavigationEnd) {
        const tree = this.router.parseUrl(this.router.url);
        if (tree.fragment) {
          // small delay to ensure DOM ready
          setTimeout(() => this.scrollTo(tree.fragment!), 50);
        }
      }
    });
  }

  // Scroll helper (can be called from navbar using (click)="homeComp.scrollTo('section-id')"
  scrollTo(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
