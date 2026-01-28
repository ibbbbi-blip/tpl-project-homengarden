import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { GardeningAccessoriesComponent } from './pages/gardening-accessories/gardening-accessories.component';
import { PotsPlantersComponent } from './pages/gardening-accessories/pots-planters/pots-planters.component';
import { GardeningToolsComponent } from './pages/gardening-accessories/gardening-tools/gardening-tools.component';
import { GrowBagsComponent } from './pages/gardening-accessories/grow-bags-water-bags/grow-bags-water-bags.component';
import { SeedlingTraysComponent } from './pages/gardening-accessories/seedling-trays/seedling-trays.component';
import { FertilizersAndSeedsComponent } from './pages/fertilizers-and-seeds/fertilizers-and-seeds.component';
import { PestControlComponent } from './pages/pest-control/pest-control.component';
import { InsecticidesComponent } from './pages/pest-control/insecticides/insecticides.component';
import { FungicidesComponent } from './pages/pest-control/fungicides/fungicides.component';
import { RodentControlComponent } from './pages/pest-control/rodent-control/rodent-control.component';
import { TermiteControlComponent } from './pages/pest-control/termite-control/termite-control.component';
import { BlogsComponent } from './pages/blogs/blogs.component';
import { DripIrrigationComponent } from './pages/drip-irrigation/drip-irrigation.component';
import { ContactComponent } from './pages/contact/contact.component';
import { AboutComponent } from './pages/about/about.component';
import { SearchComponent } from './pages/search/search.component';
import { CartComponent } from './pages/cart/cart.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'search', component: SearchComponent },
  { path: 'cart', component: CartComponent },

  // Gardening Accessories
  { path: 'gardening-accessories', component: GardeningAccessoriesComponent },
  {
    path: 'gardening-accessories/pots-planters',
    component: PotsPlantersComponent,
  },
  {
    path: 'gardening-accessories/gardening-tools',
    component: GardeningToolsComponent,
  },
  {
    path: 'gardening-accessories/grow-bags-water-bags',
    component: GrowBagsComponent,
  },
  {
    path: 'gardening-accessories/seedling-trays',
    component: SeedlingTraysComponent,
  },

  // Fertilizers & Seeds
  { path: 'fertilizers-and-seeds', component: FertilizersAndSeedsComponent },

  // Pest Control
  { path: 'garden-pest-control', component: PestControlComponent },
  { path: 'insecticides', component: InsecticidesComponent },
  { path: 'fungicides', component: FungicidesComponent },
  { path: 'rodent-control', component: RodentControlComponent },
  { path: 'termite-control', component: TermiteControlComponent },

  // Blogs
  { path: 'blogs', component: BlogsComponent },

  // Drip Irrigation
  { path: 'drip-irrigation', component: DripIrrigationComponent },

  // Contact Us
  { path: 'contact', component: ContactComponent },
  { path: 'about', component: AboutComponent },
  {
    path: 'product/:slug',
    loadComponent: () =>
      import('./pages/product-detail/product-detail.component').then(
        (m) => m.ProductDetailComponent
      ),
  },
];
