import React from 'react';

const Provenance = () => {
  const sources = [
    {
      name: 'Heritage Grains',
      supplier: 'Sunrise Organic Farm, Vermont',
      details: 'We partner with local farmers who specialize in ancient grain varieties including Emmer, Einkorn, and Spelt. These grains are grown without synthetic pesticides and harvested at peak maturity for optimal flavor and nutrition.'
    },
    {
      name: 'Organic Butter',
      supplier: 'Meadowbrook Creamery, Vermont',
      details: 'Our butter comes from pasture-raised cows that graze on pesticide-free grass. The creamy golden color comes from the cows\' natural diet, and the flavor is unparalleled in pastry applications.'
    },
    {
      name: 'Free-Range Eggs',
      supplier: 'Happy Hens Farm, Massachusetts',
      details: 'All eggs are sourced from chickens that roam freely on open pastures. We can trace every dozen back to the specific farm and harvest date.'
    },
    {
      name: 'Dark Chocolate',
      supplier: 'Artisan Cacao Works, Ecuador',
      details: 'Single-origin cacao from Ecuador\'s Manabí Province. We work directly with the cooperatives to ensure fair wages and sustainable farming practices.'
    },
  ];

  const values = [
    {
      title: 'Sustainability',
      description: 'We commit to sourcing from farms that practice regenerative agriculture and minimize environmental impact.'
    },
    {
      title: 'Traceability',
      description: 'Every ingredient can be traced back to its source. We believe in transparency about what goes into our products.'
    },
    {
      title: 'Fair Trade',
      description: 'We partner only with suppliers who pay fair wages and support community development in their regions.'
    },
    {
      title: 'Quality First',
      description: 'We never compromise on quality. If an ingredient doesn\'t meet our standards, we find a new source.'
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-cream to-cream py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h1 className="text-5xl md:text-heading-1 font-serif font-medium text-dark-brown mb-6">
            Where It Comes From
          </h1>
          <p className="text-lg text-text-light max-w-2xl">
            Every ingredient in our bakery tells a story of dedication, quality, and partnership with farmers and suppliers who share our values.
          </p>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="max-w-7xl mx-auto px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-serif font-medium text-dark-brown">
              Our Philosophy
            </h2>
            <p className="text-text-light leading-relaxed">
              Since our founding in 1984, we've believed that great baking starts with great ingredients. We don't just source; we partner. We know the farmers, understand their practices, and visit their farms regularly.
            </p>
            <p className="text-text-light leading-relaxed">
              Our commitment to provenance goes beyond marketing. It's baked into everything we do. When you buy from L'Artisan Boutique, you're supporting a network of small farms, ethical producers, and artisanal makers.
            </p>
          </div>

          <div className="bg-bg-light rounded-2xl p-8 space-y-6">
            <div className="flex gap-4">
              <span className="text-4xl">🌱</span>
              <div>
                <h3 className="font-bold text-dark-brown mb-1">100% Organic</h3>
                <p className="text-sm text-text-light">All primary ingredients are certified organic</p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-4xl">🤝</span>
              <div>
                <h3 className="font-bold text-dark-brown mb-1">Direct Partnerships</h3>
                <p className="text-sm text-text-light">Long-term relationships with suppliers</p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-4xl">📍</span>
              <div>
                <h3 className="font-bold text-dark-brown mb-1">Local Focus</h3>
                <p className="text-sm text-text-light">75% of suppliers within 200 miles</p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-4xl">🔍</span>
              <div>
                <h3 className="font-bold text-dark-brown mb-1">Full Traceability</h3>
                <p className="text-sm text-text-light">Know exactly where every ingredient comes from</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ingredient Sources */}
      <section className="bg-bg-light py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-4xl font-serif font-medium text-dark-brown mb-12">
            Our Trusted Sources
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sources.map((source, idx) => (
              <div key={idx} className="bg-cream rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
                <h3 className="text-2xl font-serif font-medium text-dark-brown mb-2">
                  {source.name}
                </h3>
                <p className="text-tan font-bold text-sm mb-4">
                  {source.supplier}
                </p>
                <p className="text-text-light leading-relaxed">
                  {source.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="max-w-7xl mx-auto px-8 py-20">
        <h2 className="text-4xl font-serif font-medium text-dark-brown mb-12">
          Our Values
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {values.map((value, idx) => (
            <div key={idx} className="border-l-4 border-tan pl-6 py-4">
              <h3 className="text-2xl font-serif font-medium text-dark-brown mb-3">
                {value.title}
              </h3>
              <p className="text-text-light leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-dark-brown text-white py-20">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h2 className="text-4xl font-serif font-medium mb-6">
            Want to Know More?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Visit our boutique for farm talks and ingredient tastings. We host monthly events where you can meet our suppliers and learn about our sourcing process.
          </p>
          <button className="bg-white text-dark-brown px-10 py-4 rounded-lg font-medium text-sm tracking-widest uppercase hover:bg-opacity-90 transition-all">
            SCHEDULE A VISIT
          </button>
        </div>
      </section>
    </div>
  );
};

export default Provenance;
