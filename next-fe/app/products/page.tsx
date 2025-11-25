export default function ProductsPage() {
  const products = [
    {
      category: "Sports Shoes",
      emoji: "👟",
      description: "High-performance athletic footwear",
      items: [
        "Running Shoes",
        "Training Shoes",
        "Basketball Shoes",
        "Soccer Cleats",
        "Tennis Shoes"
      ],
      color: "from-blue-400 to-blue-600"
    },
    {
      category: "Casual Footwear",
      emoji: "👞",
      description: "Comfortable everyday shoes",
      items: [
        "Sneakers",
        "Loafers",
        "Slip-Ons",
        "Canvas Shoes",
        "Boat Shoes"
      ],
      color: "from-purple-400 to-purple-600"
    },
    {
      category: "Formal Shoes",
      emoji: "👔",
      description: "Elegant professional footwear",
      items: [
        "Oxford Shoes",
        "Derby Shoes",
        "Monk Straps",
        "Dress Boots",
        "Brogue Shoes"
      ],
      color: "from-gray-700 to-gray-900"
    },
    {
      category: "Safety Boots",
      emoji: "🥾",
      description: "Industrial protective footwear",
      items: [
        "Steel Toe Boots",
        "Composite Toe Boots",
        "Electrical Hazard Boots",
        "Slip-Resistant Boots",
        "Waterproof Work Boots"
      ],
      color: "from-orange-400 to-orange-600"
    },
    {
      category: "Women's Collection",
      emoji: "👠",
      description: "Stylish women's footwear",
      items: [
        "Heels",
        "Flats",
        "Wedges",
        "Sandals",
        "Boots"
      ],
      color: "from-pink-400 to-pink-600"
    },
    {
      category: "Kids Collection",
      emoji: "👟",
      description: "Durable and comfortable kids shoes",
      items: [
        "School Shoes",
        "Sport Shoes",
        "Casual Shoes",
        "Sandals",
        "Boots"
      ],
      color: "from-green-400 to-green-600"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Products</h1>
            <p className="text-xl text-blue-100">
              Premium footwear for every occasion, crafted with precision and care
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
              >
                <div className={`h-48 bg-gradient-to-br ${product.color} flex items-center justify-center text-7xl`}>
                  {product.emoji}
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{product.category}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm text-gray-700 uppercase">Product Types:</h4>
                    <ul className="space-y-1">
                      {product.items.map((item, i) => (
                        <li key={i} className="flex items-center text-gray-600">
                          <span className="text-blue-600 mr-2">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Product Features</h2>
            <p className="text-lg text-gray-600">
              What makes our footwear stand out
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="font-bold text-xl mb-2">Premium Materials</h3>
              <p className="text-gray-600">
                Only the finest leather, fabrics, and synthetic materials
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🔧</div>
              <h3 className="font-bold text-xl mb-2">Expert Craftsmanship</h3>
              <p className="text-gray-600">
                Decades of experience in every pair we make
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">💪</div>
              <h3 className="font-bold text-xl mb-2">Durability</h3>
              <p className="text-gray-600">
                Built to last with rigorous quality testing
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">😊</div>
              <h3 className="font-bold text-xl mb-2">Comfort</h3>
              <p className="text-gray-600">
                Ergonomic design for all-day comfort
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Orders */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 md:p-12 text-white">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Custom Orders & OEM</h2>
              <p className="text-xl text-blue-100 mb-8">
                We specialize in custom manufacturing and OEM partnerships. Whether you need 
                private label products or custom designs, we can help bring your vision to life.
              </p>
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                  <div className="text-3xl mb-2">🎨</div>
                  <h3 className="font-bold mb-2">Custom Designs</h3>
                  <p className="text-blue-100 text-sm">Tailored to your specifications</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                  <div className="text-3xl mb-2">🏷️</div>
                  <h3 className="font-bold mb-2">Private Label</h3>
                  <p className="text-blue-100 text-sm">Your brand, our expertise</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                  <div className="text-3xl mb-2">📦</div>
                  <h3 className="font-bold mb-2">Bulk Orders</h3>
                  <p className="text-blue-100 text-sm">Competitive pricing for volume</p>
                </div>
              </div>
              <a
                href="/contact"
                className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition"
              >
                Request a Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Quality Assurance</h2>
              <p className="text-lg text-gray-600">
                Every product goes through rigorous quality control
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-start">
                  <div className="text-3xl mr-4">✓</div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Material Inspection</h3>
                    <p className="text-gray-600">
                      All materials are thoroughly inspected before production
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-start">
                  <div className="text-3xl mr-4">✓</div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">In-Process Checks</h3>
                    <p className="text-gray-600">
                      Quality monitoring at every stage of production
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-start">
                  <div className="text-3xl mr-4">✓</div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Final Inspection</h3>
                    <p className="text-gray-600">
                      Comprehensive final quality check before packaging
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-start">
                  <div className="text-3xl mr-4">✓</div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Testing & Certification</h3>
                    <p className="text-gray-600">
                      Products tested to meet international standards
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
