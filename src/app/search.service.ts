import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product, PRODUCTS } from './products';

@Injectable({
  providedIn: 'root',
})
export class SearchService {
  private searchResults = new BehaviorSubject<Product[]>([]);
  public searchResults$: Observable<Product[]> =
    this.searchResults.asObservable();

  search(query: string): Product[] {
    if (!query || query.trim().length === 0) {
      this.searchResults.next([]);
      return [];
    }

    const searchTerm = query.toLowerCase().trim();
    const results = PRODUCTS.filter((product) => {
      const nameMatch = product.name.toLowerCase().includes(searchTerm);
      const categoryMatch = product.category
        ?.toLowerCase()
        .includes(searchTerm);
      const useMatch = product.use?.toLowerCase().includes(searchTerm);
      const activeIngMatch = product.activeIng
        ?.toLowerCase()
        .includes(searchTerm);

      return nameMatch || categoryMatch || useMatch || activeIngMatch;
    });

    this.searchResults.next(results);
    return results;
  }

  getResults(): Product[] {
    return this.searchResults.value;
  }

  clearResults() {
    this.searchResults.next([]);
  }
}
