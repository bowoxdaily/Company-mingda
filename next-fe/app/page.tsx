export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Quality Footwear Manufacturing Excellence
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-blue-100">
                Crafting premium shoes with precision and passion since 1995. 
                Your trusted partner in footwear innovation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="/products"
                  className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition text-center"
                >
                  View Our Products
                </a>
                <a
                  href="/careers"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition text-center"
                >
                  Join Our Team
                </a>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl">
                <div className="text-6xl mb-4">👟</div>
                <h3 className="text-2xl font-bold mb-2">30+ Years</h3>
                <p className="text-blue-100">Of Manufacturing Excellence</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">30+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-600">Employees</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">50K+</div>
              <div className="text-gray-600">Daily Production</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">25+</div>
              <div className="text-gray-600">Countries Export</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Leading Footwear Manufacturer in Indonesia
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                MINGDA Footwear has been at the forefront of quality shoe manufacturing 
                for over three decades. We combine traditional craftsmanship with modern 
                technology to deliver exceptional footwear to customers worldwide.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                Our commitment to quality, sustainability, and innovation has made us 
                a trusted partner for major brands across the globe.
              </p>
              <a
                href="/about"
                className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Learn More About Us
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-100 p-6 rounded-lg">
                <div className="text-3xl mb-2">🏆</div>
                <h3 className="font-semibold mb-2">ISO Certified</h3>
                <p className="text-sm text-gray-600">Quality management systems</p>
              </div>
              <div className="bg-green-100 p-6 rounded-lg">
                <div className="text-3xl mb-2">♻️</div>
                <h3 className="font-semibold mb-2">Eco-Friendly</h3>
                <p className="text-sm text-gray-600">Sustainable production</p>
              </div>
              <div className="bg-purple-100 p-6 rounded-lg">
                <div className="text-3xl mb-2">⚡</div>
                <h3 className="font-semibold mb-2">Fast Production</h3>
                <p className="text-sm text-gray-600">Quick turnaround time</p>
              </div>
              <div className="bg-orange-100 p-6 rounded-lg">
                <div className="text-3xl mb-2">✨</div>
                <h3 className="font-semibold mb-2">Quality First</h3>
                <p className="text-sm text-gray-600">Rigorous quality control</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Product Range</h2>
            <p className="text-lg text-gray-600">Premium footwear for every occasion</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
              <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-6xl">
                👟
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Sports Shoes</h3>
                <p className="text-gray-600 mb-4">
                  High-performance athletic footwear designed for comfort and durability.
                </p>
                <a href="/products" className="text-blue-600 font-semibold hover:underline">
                  View Collection →
                </a>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
              <div className="h-48 bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-6xl">
                👞
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Casual & Formal</h3>
                <p className="text-gray-600 mb-4">
                  Elegant designs for everyday wear and special occasions.
                </p>
                <a href="/products" className="text-blue-600 font-semibold hover:underline">
                  View Collection →
                </a>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
              <div className="h-48 bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-6xl">
                🥾
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Safety Boots</h3>
                <p className="text-gray-600 mb-4">
                  Industrial-grade protective footwear meeting international standards.
                </p>
                <a href="/products" className="text-blue-600 font-semibold hover:underline">
                  View Collection →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Careers CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Growing Team</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            We&apos;re always looking for talented individuals to join our team. 
            Be part of a company that values innovation, quality, and people.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/careers"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              View Open Positions
            </a>
            <a
              href="/about"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition"
            >
              Why Work With Us
            </a>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gray-100 rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Let&apos;s Work Together</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Interested in partnering with us or learning more about our products? 
              Get in touch with our team today.
            </p>
            <a
              href="/contact"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
