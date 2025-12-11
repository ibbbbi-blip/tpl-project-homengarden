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
      tradeName: 'LUSH GREEN',
      image: 'assets/lush-green.png',
      packing: '01 KG',
      use: 'Zinc fertilizers are used in agriculture to address zinc deficiencies in plants, which can lead to stunted growth, reduced yields, and other issues.',
      showUse: false,
      typedUse: ''
    },
    {
      tradeName: 'CARBO HUMIC FERTILIZER',
      image: 'assets/carbohumic.png',
      productCode: '8751004',
      activeIngredients: 'Humic acids',
      packing: '01 KG',
      use: 'Carbo humic fertilizers are used to improve soil health, enhance plant growth, and increase crop yields.'
    },
    {
      tradeName: 'UREA',
      image: 'assets/urea.png',
      productCode: '8751001',
      activeIngredients: 'Nitrogen 46%',
      packing: '01 KG',
      use: 'Promote green leafy growth and make the plants look lush wide application range for all types of crops and soils natural pH and harmless to crops and soil.'
    },
    {
      tradeName: 'DAP',
      image: 'assets/DAP.png',
      productCode: '8751002',
      activeIngredients: 'Nitrogen (N) and Phosphorus (P)',
      packing: '01 KG',
      use: 'DAP (Diammonium Phosphate) fertilizer is used in agriculture to provide plants with a balanced supply of nitrogen and phosphorus, essential nutrients for healthy growth.'
    },    
    {
      tradeName: 'SULPHUR',
      image: 'assets/sulphur.png',
      productCode: '875115',
      activeIngredients: 'Sulphur 50%, Zinc 5%, Boron 1%, Iron 2%, Manganese 1%',
      packing: '500 grams',
      use: 'Improves plant health and growth, enhances resistance against diseases, promotes better flowering and fruit setting, and corrects sulphur and micronutrient deficiencies in crops.'
    },
    {
      tradeName: 'ZINC',
      image: 'assets/zinc.png',
      productCode: '875116',
      activeIngredients: 'Zinc (as ZnSO4·7H2O) 21%',
      packing: '01 KG',
      use: 'Improves plant health and growth, helps prevent zinc deficiency, enhances enzyme activity, and improves overall crop productivity.'
    }
        
  ];
  toggleUse(item: any) {
    item.showUse = !item.showUse;
  
    if (item.showUse) {
      item.typedUse = '';
      this.typeWriter(item, item.use, 0);
    }
  }
  
  typeWriter(item: any, text: string, index: number) {
    if (index < text.length) {
      item.typedUse += text.charAt(index);
      setTimeout(() => {
        this.typeWriter(item, text, index + 1);
      }, 15); // typing speed
    }
}
}