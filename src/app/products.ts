export interface Product {
  id: number;
  slug: string;
  name: string;
  image: string;
  use: string;
  category: string;
  price?: number;
productCode?:string;
  //fertilizers specs
  activeIng?: string;
  packing?:string;
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    slug: 'hand-trowel-transplanter',
    name: 'Hand Trowel / Transplanter',
    image: 'assets/trowel.jpg',
    use: 'Used for digging soil, mixing compost, and planting.',
    category: 'gardening-tools',
    price: 2200,
  },
  {
    id: 2,
    slug: 'hand-trowel',
    name: 'Hand Trowel',
    image: 'assets/HAND TROWEL.jpg',
    use: 'Helps transfer seedlings safely with minimal root damage.',
    category: 'gardening-tools',
    price: 2200,
  },
  {
    id: 3,
    slug: 'hand-weeder',
    name: 'Hand Weeder',
    image: 'assets/HAND WEEDER.jpg',
    use: 'Removes weeds efficiently by loosening soil around roots.',
    category: 'gardening-tools',
    price: 2200,
  },
  {
    id: 4,
    slug: 'hand-hoe-cultivator',
    name: 'Hand Hoe Cultivator',
    image: 'assets/HAND HOE CULTIVATOR.jpg',
    use: 'Loosens soil, removes weeds, and improves soil aeration.',
    category: 'gardening-tools',
    price: 2200,
  },
  {
    id: 5,
    slug: 'hand-rake',
    name: 'Hand Rake',
    image: 'assets/HAND RAKE.jpg',
    use: 'Gathers debris, levels soil, and loosens surface layers.',
    category: 'gardening-tools',
    price: 2200,
  },
  {
    id: 7,
    slug: 'pruning-cutter',
    name: 'Pruning Cutter',
    image: 'assets/PURNING CUTTER.jpg',
    use: 'Cuts stems and branches cleanly for healthy plant growth.',
    category: 'gardening-tools',
    price: 2200,
  },
  {
    id: 8,
    slug: 'pruning-shear',
    name: 'Pruning Shear',
    image: 'assets/PURNING SHEAR.jpg',
    use: 'Trims branches and shoots precisely to promote healthy growth.',
    category: 'gardening-tools',
    price: 2200,
  },
  {
    id: 9,
    slug: 'garden-leaf-rake',
    name: 'Garden Leaf Rake',
    image: 'assets/GARDEN LEAF RAKE.jpg',
    use: 'Collects fallen leaves and light garden debris efficiently.',
    category: 'gardening-tools',
    price: 2200,
  },
  {
    id: 10,
    slug: 'garden-tool-set',
    name: '3 PCS Garden Tool Set',
    image: 'assets/tools3.jpg',
    use: 'Essential tools for basic digging, planting, and weeding.',
    category: 'gardening-tools',
    price: 2200,
  },
  {
    id: 11,
    slug: 'tree-drip-water-bags',
    name: 'Tree Drip Watering Bags',
    image: 'assets/DRIP WATER BAGS.jpg',
    use: 'Provides slow, deep watering for healthy tree growth.',
    category: 'gardening-tools',
    price: 2200,
  },
  {
    id: 12,
    slug: 'seedling-tray-50',
    name: 'Seedling Tray (50 Holes)',
    image: 'assets/Seedling Tray (50 Holes).jpg',
    use: 'Ideal for starting medium quantity seedlings efficiently.',
    category: 'gardening-tools',
    price: 2200,
  },
  {
    id: 13,
    slug: 'seedling-tray-72',
    name: 'Seedling Tray (72 Holes)',
    image: 'assets/Seedling Tray (72 Holes).jpg',
    use: 'Supports organized seed germination with proper spacing.',
    category: 'gardening-tools',
    price: 2200,
  },
  {
    id: 14,
    slug: 'seedling-tray-128',
    name: 'Seedling Tray (128 Holes)',
    image: 'assets/Seedling Tray (128 Holes).jpg',
    use: 'Best for large scale nursery seed propagation.',
    category: 'gardening-tools',
    price: 2200,
  },
  {
    id: 15,
    slug: 'seedling-tray-200',
    name: 'Seedling Tray (200 Holes)',
    image: 'assets/Seedling Tray (200 Holes).jpg',
    use: 'Maximum seedling capacity for professional nursery use.',
    category: 'gardening-tools',
    price: 2200,
  },
  {
    id: 16,
    slug: 'slow-release-water-bags',
    name: 'Slow Release Water Bags',
    image: 'assets/SLOW RELEASE WATER BAGS.jpg',
    use: 'Delivers consistent moisture directly to plant roots.',
    category: 'gardening-tools',
    price: 2200,
  },
  {
    id: 17,
    slug: 'small-ramba',
    name: 'Small Ramba',
    image: 'assets/SMALL RAMBA.jpg',
    use: 'Used for cutting weeds and shaping soil edges.',
    category: 'gardening-tools',
    price: 2200,
  },
  {
    id: 18,
    slug: 'garden-tiller-cultivator',
    name: 'Garden Tiller & Hand Cultivator',
    image: 'assets/TILLER OR HAND CULTIVATOR.jpg',
    use: 'Loosens soil, removes weeds, and improves aeration.',
    category: 'gardening-tools',
    price: 2200,
  },
  {
    id: 19,
    slug: 'watering-can',
    name: 'Watering Can',
    image: 'assets/WATERING CAN.jpg',
    use: 'Allows controlled watering for plants and seedlings.',
    category: 'gardening-tools',
    price: 2200,
  },
  {
    id: 20,
    slug: 'garden-saw',
    name: 'Garden Saw',
    image: 'assets/GARDEN SAW.jpg',
    use: 'Cuts thick branches cleanly for pruning and trimming.',
    category: 'gardening-tools',
    price: 2200,
  },
  {
    id: 21,
    slug: 'gardening-gloves',
    name: 'Gardening Gloves',
    image: 'assets/GARDENING GLOVES.jpg',
    use: 'Protects hands during planting, pruning, and soil work.',
    category: 'gardening-tools',
    price: 2200,
  },
  // ================================
  // FERTILIZERS & SEEDS
  // ================================

  {
    id: 101,
    slug: 'lush-green',
    name: 'LUSH GREEN',
    image: 'assets/lush-green.png',
    activeIng: 'Zinc 25%',
    packing: '01 KG',
    use: 'Zinc fertilizers are used in agriculture to address zinc deficiencies in plants, which can lead to stunted growth, reduced yields, and other issues.',
    category: 'fertilizers-seeds',
  },
  {
    id: 102,
    slug: 'carbo-humic-fertilizer',
    name: 'CARBO HUMIC FERTILIZER',
    image: 'assets/carbohumic.png',
    activeIng: 'Humic acids',
    packing: '01 KG',
    use: 'Carbo humic fertilizers are used to improve soil health, enhance plant growth, and increase crop yields.',
    category: 'fertilizers-seeds'
  },
  {
    id: 103,
    slug: 'urea',
    name: 'UREA',
    image: 'assets/urea.png',
    activeIng: 'Nitrogen 46%',
    packing: '01 KG',
    use: 'Promote green leafy growth and make the plants look lush wide application range for all types of crops and soils natural pH and harmless to crops and soil.',
    category: 'fertilizers-seeds'
  },
  {
    id: 104,
    slug: 'dap',
    name: 'DAP',
    image: 'assets/DAP.png',
    activeIng: 'Nitrogen (N) and Phosphorus (P)',
    packing: '01 KG',
    use: 'DAP (Diammonium Phosphate) fertilizer is used in agriculture to provide plants with a balanced supply of nitrogen and phosphorus, essential nutrients for healthy growth.',
    category: 'fertilizers-seeds'
  },
  {
    id: 105,
    slug: 'sulphur',
    name: 'SULPHUR',
    image: 'assets/sulphur.png',
    activeIng: 'Sulphur 50%, Zinc 5%, Boron 1%, Iron 2%, Manganese 1%',
    packing: '500 grams',
    use: 'Improves plant health and growth, enhances resistance against diseases, promotes better flowering and fruit setting, and corrects sulphur and micronutrient deficiencies in crops.',
    category: 'fertilizers-seeds'
  },
  {
    id: 106,
    slug: 'zinc',
    name: 'ZINC',
    image: 'assets/zinc.png',
    activeIng: 'Zinc (as ZnSO4·7H2O) 21%',
    packing: '01 KG',
    use: 'Improves plant health and growth, helps prevent zinc deficiency, enhances enzyme activity, and improves overall crop productivity.',
    category: 'fertilizers-seeds'
  },
  
  /* ================================
     INSECTICIDES
  ================================ */

  {
    id: 201,
    slug: 'delt-ec-25',
    name: 'DELT EC 25',
    image: 'assets/Picture1.png',
    packing: '01 Liter',
    use: 'Non-residual insecticide for flies, mosquitoes, beetles, ants, cockroaches and other pests.',
    category: 'insecticides',
    price:9000
  },

  {
    id: 202,
    slug: 'premo-plus',
    name: 'PREMO +',
    image: 'assets/Picture2.png',
    packing: '01 Liter',
    use: 'Controls flies, mosquitoes, ticks, and various home and garden pests.',
    category: 'insecticides',
    price:9000
  },

  {
    id: 203,
    slug: 'cynocide-sc-10',
    name: 'CYNOCIDE SC-10',
    image: 'assets/Picture3.png',
    packing: '01 Liter',
    use: 'Effective against moths, cockroaches, wood borers, flies and bed bugs.',
    category: 'insecticides',
    price:9000
  },

  {
    id: 204,
    slug: 'diatomaceous-earth',
    name: 'DIATOMACEOUS EARTH',
    image: 'assets/Picture5.png',
    packing: '01 KG',
    use: 'Controls beetles, earwigs, fleas, bed bugs and cockroaches naturally.',
    category: 'insecticides',
    price:9000
  },

  {
    id: 205,
    slug: 'optigard-ant-gel',
    name: 'OPTIGARD ANT GEL',
    image: 'assets/Picture6.png',
    packing: 'Injection Tube',
    use: 'Effective control of different species of ants.',
    category: 'insecticides',
    price:9000
  },

  {
    id: 206,
    slug: 'avert-360-ant-gel',
    name: 'AVERT 360 ANT GEL',
    image: 'assets/Picture7.png',
    packing: '1.98g Station',
    use: 'Controls Pharaoh ants and household ants.',
    category: 'insecticides',
    price:9000
  },

  {
    id: 207,
    slug: 'boradust',
    name: 'BORADUST',
    image: 'assets/Picture8.png',
    packing: '500 GM',
    use: 'Controls wood borers, cockroaches, ants and crawling pests.',
    category: 'insecticides',
    price:9000
  },

  {
    id: 208,
    slug: 'boroin-dust',
    name: 'BOROIN DUST',
    image: 'assets/Picture9.png',
    packing: '500 GM',
    use: 'Effective against ants, fleas and crawling pests.',
    category: 'insecticides',
    price:9000
  },

  {
    id: 209,
    slug: 'imida-wp-75',
    name: 'IMIDA WP 75',
    image: 'assets/Picture10.png',
    packing: '500 GM',
    use: 'Controls flying and crawling insects.',
    category: 'insecticides',
    price:9000
  },

  {
    id: 210,
    slug: 'c-furon-3g',
    name: 'C-FURON 3G',
    image: 'assets/Picture12.png',
    packing: '500 GM',
    use: 'Controls cutworms, nematodes and mango mealy bugs.',
    category: 'insecticides',
    price:9000
  },
  {
    id: 301,
    slug: 'roz-x',
    name: 'ROZ X',
    image: 'assets/Picture13.png',
    price: 900,
    packing: '01 KG',
    use: 'Zinc fertilizers are used in agriculture to address zinc deficiencies in plants, which can lead to stunted growth, reduced yields, and other issues.',
    category: 'fungicides'
  },
  // ================================
// RODENT CONTROL
// ================================

{
    id: 401,
    slug: 'detia-rodenticide',
    name: 'DETIA RODENTICIDE',
    image: 'assets/detia.png',
    packing: '500 GM & 10 KG',
    productCode: '10kg bucket 875201 / 500 gram 875202',
    use: 'For effective control of rodents.',
    category: 'rodent-control'
  },
  {
    id: 402,
    slug: 'trapper-tunnel',
    name: 'TRAPPER TUNNEL',
    image: 'assets/traptun.png',
    packing: 'N/A',
    productCode: '875503',
    use: 'The tunnel shields glue boards from dust, dirt, and debris, preserving adhesive effectiveness.',
    category: 'rodent-control'
  },
  {
    id: 403,
    slug: 'catchmaster-rodent-glue-trap',
    name: 'CATCHMASTER RODENT GLUE TRAP',
    image: 'assets/rodtrap.jpeg',
    packing: 'N/A',
    productCode: 'N/A',
    use: 'Highly effective glue trap for catching rats and mice in indoor environments.',
    category: 'rodent-control'
  },
  {
    id: 401,
    slug: 'termonil',
    name: 'TERMONIL',
    image: 'assets/Picture4.png',
    productCode: '875102',
    activeIng: 'Fipronil',
    packing: '500 ml',
    use: 'For effective control of termites and wood boring insects etc.',
    category: 'termite-control'
  }
];
