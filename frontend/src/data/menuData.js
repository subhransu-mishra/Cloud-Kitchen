/**
 * Signature menu catalog.
 * Prices are intentionally marked as configurable placeholders — replace `priceInr`
 * with verified menu pricing before publishing.
 */
export const menuCategories = ['All', 'Veg', 'Non-Veg', 'Bestseller', 'Specials']

export const menuItems = [
  {
    id: 'awadhi-dum-biryani',
    name: 'Awadhi Saffron Dum Biryani',
    description:
      'Long-grain aged basmati slow-sealed in a clay handi with saffron milk, caramelized shallots, whole spices, and fragrant mint.',
    priceLabel: '₹ —',
    priceNote: 'Set INR price',
    dietary: 'non-veg',
    badges: ['Bestseller', 'Chef Signature'],
    categories: ['Non-Veg', 'Bestseller', 'Specials'],
    image: '/images/dish-biryani.jpg',
    prepNote: 'Slow-cooked in small batches',
    spiceLevel: 'Medium',
  },
  {
    id: 'smoked-butter-chicken',
    name: 'Smoked Makhani Butter Chicken',
    description:
      'Char-grilled morsels folded into a velvety heirloom tomato-cashew gravy, finished with cultured butter and toasted kasuri methi.',
    priceLabel: '₹ —',
    priceNote: 'Set INR price',
    dietary: 'non-veg',
    badges: ['Bestseller'],
    categories: ['Non-Veg', 'Bestseller'],
    image: '/images/dish-butter-chicken.jpg',
    prepNote: 'Signature charcoal finish',
    spiceLevel: 'Mild – Rich',
  },
  {
    id: 'truffle-malai-paneer',
    name: 'Saffron Malai Paneer Tikka',
    description:
      'Artisanal soft paneer medallions charred gently over embers, paired with mint-pistachio emulsion, pickled shallots, and pomegranate.',
    priceLabel: '₹ —',
    priceNote: 'Set INR price',
    dietary: 'veg',
    badges: ['Bestseller', 'Special'],
    categories: ['Veg', 'Bestseller', 'Specials'],
    image: '/images/dish-paneer.jpg',
    prepNote: 'House-churned paneer',
    spiceLevel: 'Mild',
  },
  {
    id: 'royal-galouti-kebab',
    name: 'Royal Galouti & Seekh Platter',
    description:
      'Melt-in-the-mouth spiced kebabs served beside flaky saffron warqi paratha, charred onions, and vibrant coriander-mint chutney.',
    priceLabel: '₹ —',
    priceNote: 'Set INR price',
    dietary: 'non-veg',
    badges: ['Special'],
    categories: ['Non-Veg', 'Specials'],
    image: '/images/dish-kebab.jpg',
    prepNote: 'Hand-ground heirloom spice blend',
    spiceLevel: 'Medium – Bold',
  },
  {
    id: 'black-dal-makhani',
    name: '24-Hour Hearth Dal Makhani',
    description:
      'Whole black lentils simmered overnight over gentle warmth, crowned with slow-churned butter cream and crisp golden garlic slivers.',
    priceLabel: '₹ —',
    priceNote: 'Set INR price',
    dietary: 'veg',
    badges: ['Bestseller'],
    categories: ['Veg', 'Bestseller'],
    image: '/images/dish-dal.jpg',
    prepNote: '24-hour slow simmer',
    spiceLevel: 'Mild',
  },
  {
    id: 'saffron-shahi-tukda',
    name: 'Pistachio Saffron Shahi Tukda',
    description:
      'Cardamom-infused rabri layered over crisp saffron brioche, finished with roasted green pistachios, dried rose petals, and edible gold.',
    priceLabel: '₹ —',
    priceNote: 'Set INR price',
    dietary: 'veg',
    badges: ['Special'],
    categories: ['Veg', 'Specials'],
    image: '/images/dish-dessert.jpg',
    prepNote: 'Freshly plated dessert',
    spiceLevel: 'Sweet',
  },
]
