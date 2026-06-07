import React from 'react';

const Menu = () => {
  const menuCategories = [
    {
      name: 'Celebration Cakes',
      description: 'Custom designed cakes for weddings, birthdays, and special occasions',
      items: [
        { name: 'Classic Vanilla Layer', price: '$45', desc: 'Three layers of fluffy vanilla cake with vanilla buttercream' },
        { name: 'Chocolate Dreams', price: '$48', desc: 'Rich chocolate cake with ganache filling' },
        { name: 'Red Velvet Elegance', price: '$50', desc: 'Traditional red velvet with cream cheese frosting' },
        { name: 'Seasonal Fruit Tart', price: '$52', desc: 'Fresh fruit with pastry cream and puff pastry' },
      ]
    },
    {
      name: 'Artisan Breads',
      description: 'Hand-fermented sourdoughs using traditional methods',
      items: [
        { name: 'San Francisco Sourdough', price: '$8', desc: '24-hour fermented, crispy crust, tangy flavor' },
        { name: 'Whole Wheat Heritage', price: '$7', desc: 'Ancient grains blend with organic whole wheat' },
        { name: 'Rye & Caraway', price: '$9', desc: 'Dense, flavorful rye with aromatic caraway seeds' },
        { name: 'Focaccia Rosemary', price: '$6', desc: 'Olive oil topped with fresh rosemary and sea salt' },
      ]
    },
    {
      name: 'Fresh Pastries',
      description: 'Buttery laminated pastries baked fresh daily',
      items: [
        { name: 'Butter Croissant', price: '$5', desc: '144 layers of butter and pastry dough' },
        { name: 'Almond Croissant', price: '$7', desc: 'Croissant with almond paste and sliced almonds' },
        { name: 'Chocolate Croissant', price: '$6', desc: 'Two sticks of premium dark chocolate inside' },
        { name: 'Cream Cheese Danish', price: '$6', desc: 'Flaky pastry with sweetened cream cheese' },
      ]
    },
    {
      name: 'Cookies & Biscuits',
      description: 'Hand-shaped cookies using premium ingredients',
      items: [
        { name: 'Belgian Chocolate Chunk', price: '$3', desc: '70% cacao Belgian chocolate pieces' },
        { name: 'Salted Caramel', price: '$3', desc: 'Buttery cookie with salted caramel center' },
        { name: 'Pistachio Shortbread', price: '$4', desc: 'Ground pistachios in classic shortbread' },
        { name: 'Espresso Biscotti', price: '$4', desc: 'Twice-baked with premium espresso' },
      ]
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-cream to-cream py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h1 className="text-5xl md:text-heading-1 font-serif font-medium text-dark-brown mb-6">
            Our Full Menu
          </h1>
          <p className="text-lg text-text-light max-w-xl">
            Explore our complete collection of artisanal breads, pastries, cakes, and more. All items are made fresh daily using premium, organic ingredients.
          </p>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="max-w-7xl mx-auto px-8 py-20">
        <div className="space-y-20">
          {menuCategories.map((category, idx) => (
            <div key={idx} className="space-y-8">
              <div className="border-b-2 border-border-color pb-6">
                <h2 className="text-4xl font-serif font-medium text-dark-brown mb-2">
                  {category.name}
                </h2>
                <p className="text-text-light">
                  {category.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {category.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="pb-8 border-b border-border-color/50">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-serif font-medium text-dark-brown">
                        {item.name}
                      </h3>
                      <span className="text-tan font-bold text-lg ml-4">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-text-light text-sm">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-bg-light py-20">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h2 className="text-4xl font-serif font-medium text-dark-brown mb-6">
            Ready to Order?
          </h2>
          <p className="text-text-light mb-8 max-w-md mx-auto">
            Place your custom order or inquire about special requests.
          </p>
          <button className="bg-dark-brown text-white px-10 py-4 rounded-lg font-medium text-sm tracking-widest uppercase hover:bg-opacity-90 transition-all">
            START YOUR ORDER
          </button>
        </div>
      </section>
    </div>
  );
};

export default Menu;
