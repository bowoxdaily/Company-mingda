export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About MINGDA Footwear</h1>
            <p className="text-xl text-blue-100">
              Three decades of excellence in footwear manufacturing
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-gray-700 mb-4">
                Founded in 1995, MINGDA Footwear has grown from a small workshop into one of 
                Indonesia&apos;s leading footwear manufacturers. Our journey has been driven by an 
                unwavering commitment to quality, innovation, and customer satisfaction.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Today, we employ over 500 skilled workers and produce more than 50,000 pairs of 
                shoes daily, serving customers in 25+ countries worldwide.
              </p>
              <p className="text-lg text-gray-700">
                Our state-of-the-art facilities combine traditional craftsmanship with modern 
                manufacturing technology, ensuring every pair of shoes meets the highest standards.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-blue-50 p-8 rounded-2xl">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">1995</div>
                  <div className="text-gray-600">Year Founded</div>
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
                  <div className="text-gray-600">Export Countries</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="text-4xl mb-4">🎯</div>
              <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
              <p className="text-gray-700 text-lg">
                To be the most trusted and innovative footwear manufacturer in Southeast Asia, 
                known for exceptional quality, sustainable practices, and customer excellence.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="text-4xl mb-4">🚀</div>
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  <span>Deliver high-quality footwear that exceeds customer expectations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  <span>Innovate continuously in design and manufacturing processes</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  <span>Maintain sustainable and ethical business practices</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  <span>Create a positive and inclusive work environment</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600">The principles that guide everything we do</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center p-6">
              <div className="text-5xl mb-4">🏆</div>
              <h3 className="font-bold text-xl mb-2">Quality</h3>
              <p className="text-gray-600">
                Excellence in every stitch, every material, and every product we create.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl mb-4">💡</div>
              <h3 className="font-bold text-xl mb-2">Innovation</h3>
              <p className="text-gray-600">
                Continuously evolving our designs and processes to stay ahead.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="font-bold text-xl mb-2">Integrity</h3>
              <p className="text-gray-600">
                Honest, transparent, and ethical in all our business dealings.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl mb-4">♻️</div>
              <h3 className="font-bold text-xl mb-2">Sustainability</h3>
              <p className="text-gray-600">
                Committed to environmental responsibility and sustainable production.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Certifications & Standards</h2>
            <p className="text-lg text-gray-600">
              Meeting international quality and safety standards
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">📜</div>
              <h3 className="font-bold text-lg mb-2">ISO 9001:2015</h3>
              <p className="text-gray-600">Quality Management Systems</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="font-bold text-lg mb-2">ISO 14001:2015</h3>
              <p className="text-gray-600">Environmental Management</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="font-bold text-lg mb-2">OHSAS 18001</h3>
              <p className="text-gray-600">Occupational Health & Safety</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Team</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Be part of a company that values excellence, innovation, and people
          </p>
          <a
            href="/careers"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition"
          >
            View Career Opportunities
          </a>
        </div>
      </section>
    </div>
  );
}
