'use client';

import { useState } from 'react';

interface Job {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  requirements: string[];
}

export default function CareersPage() {
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    education: '',
    coverLetter: '',
    resume: null as File | null
  });

  const openPositions = [
    {
      id: 1,
      title: "Production Supervisor",
      department: "Manufacturing",
      location: "Tangerang, Banten",
      type: "Full-time",
      experience: "3-5 years",
      description: "Oversee daily production operations and manage production team",
      requirements: [
        "Bachelor's degree in Industrial Engineering or related field",
        "Minimum 3 years experience in manufacturing",
        "Strong leadership and communication skills",
        "Knowledge of lean manufacturing principles"
      ]
    },
    {
      id: 2,
      title: "Quality Control Inspector",
      department: "Quality Assurance",
      location: "Tangerang, Banten",
      type: "Full-time",
      experience: "2-4 years",
      description: "Inspect products and ensure quality standards are met",
      requirements: [
        "Diploma or Bachelor's degree in relevant field",
        "Experience in quality control in manufacturing",
        "Attention to detail and analytical skills",
        "Knowledge of ISO standards"
      ]
    },
    {
      id: 3,
      title: "Machine Operator",
      department: "Production",
      location: "Tangerang, Banten",
      type: "Full-time",
      experience: "1-2 years",
      description: "Operate and maintain production machinery",
      requirements: [
        "High school diploma or equivalent",
        "Experience operating manufacturing equipment",
        "Mechanical aptitude and problem-solving skills",
        "Willingness to work in shifts"
      ]
    },
    {
      id: 4,
      title: "Product Designer",
      department: "Design & Development",
      location: "Tangerang, Banten",
      type: "Full-time",
      experience: "2-4 years",
      description: "Design innovative footwear products",
      requirements: [
        "Bachelor's degree in Product Design or related field",
        "Portfolio of footwear designs",
        "Proficiency in CAD software",
        "Knowledge of materials and manufacturing processes"
      ]
    },
    {
      id: 5,
      title: "HR Recruiter",
      department: "Human Resources",
      location: "Tangerang, Banten",
      type: "Full-time",
      experience: "2-3 years",
      description: "Manage recruitment and talent acquisition",
      requirements: [
        "Bachelor's degree in HR or related field",
        "Experience in recruitment",
        "Excellent communication and interpersonal skills",
        "Knowledge of HR best practices"
      ]
    },
    {
      id: 6,
      title: "Warehouse Manager",
      department: "Logistics",
      location: "Tangerang, Banten",
      type: "Full-time",
      experience: "4-6 years",
      description: "Manage warehouse operations and inventory",
      requirements: [
        "Bachelor's degree in Logistics or related field",
        "Experience in warehouse management",
        "Leadership and organizational skills",
        "Knowledge of inventory management systems"
      ]
    }
  ];

  const handleApply = (job: Job) => {
    setSelectedJob(job);
    setFormData({ ...formData, position: job.title });
    setShowApplicationForm(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, resume: e.target.files[0] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Application submitted:', formData);
    alert('Application submitted successfully! We will contact you soon.');
    setShowApplicationForm(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      position: '',
      experience: '',
      education: '',
      coverLetter: '',
      resume: null
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Join Our Team</h1>
            <p className="text-xl text-blue-100">
              Build your career with Indonesia&apos;s leading footwear manufacturer
            </p>
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Work at MINGDA?</h2>
            <p className="text-lg text-gray-600">
              We offer more than just a job - we offer a career
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="font-bold text-xl mb-2">Competitive Salary</h3>
              <p className="text-gray-600">
                Industry-leading compensation packages
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="text-5xl mb-4">🏥</div>
              <h3 className="font-bold text-xl mb-2">Health Benefits</h3>
              <p className="text-gray-600">
                Comprehensive health insurance coverage
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="text-5xl mb-4">📈</div>
              <h3 className="font-bold text-xl mb-2">Career Growth</h3>
              <p className="text-gray-600">
                Training and development opportunities
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="text-5xl mb-4">⚖️</div>
              <h3 className="font-bold text-xl mb-2">Work-Life Balance</h3>
              <p className="text-gray-600">
                Flexible hours and paid time off
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Open Positions</h2>
            <p className="text-lg text-gray-600">
              Find the perfect role for your skills and ambitions
            </p>
          </div>
          <div className="max-w-5xl mx-auto space-y-6">
            {openPositions.map((job) => (
              <div key={job.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{job.title}</h3>
                    <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                      <span className="flex items-center">
                        <span className="mr-1">🏢</span> {job.department}
                      </span>
                      <span className="flex items-center">
                        <span className="mr-1">📍</span> {job.location}
                      </span>
                      <span className="flex items-center">
                        <span className="mr-1">⏰</span> {job.type}
                      </span>
                      <span className="flex items-center">
                        <span className="mr-1">💼</span> {job.experience}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleApply(job)}
                    className="mt-4 md:mt-0 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                  >
                    Apply Now
                  </button>
                </div>
                <p className="text-gray-700 mb-4">{job.description}</p>
                <div>
                  <h4 className="font-semibold mb-2">Requirements:</h4>
                  <ul className="space-y-1">
                    {job.requirements.map((req, index) => (
                      <li key={index} className="flex items-start text-gray-600">
                        <span className="text-blue-600 mr-2">•</span>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form Modal */}
      {showApplicationForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-lg max-w-2xl w-full my-8">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-2xl font-bold">Apply for {selectedJob?.title}</h2>
              <button
                onClick={() => setShowApplicationForm(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Position *</label>
                <input
                  type="text"
                  name="position"
                  value={formData.position}
                  onChange={handleInputChange}
                  required
                  readOnly
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Years of Experience *</label>
                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select...</option>
                    <option value="0-1">0-1 years</option>
                    <option value="1-2">1-2 years</option>
                    <option value="2-5">2-5 years</option>
                    <option value="5-10">5-10 years</option>
                    <option value="10+">10+ years</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Education *</label>
                  <select
                    name="education"
                    value={formData.education}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select...</option>
                    <option value="high-school">High School</option>
                    <option value="diploma">Diploma</option>
                    <option value="bachelor">Bachelor&apos;s Degree</option>
                    <option value="master">Master&apos;s Degree</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Cover Letter *</label>
                <textarea
                  name="coverLetter"
                  value={formData.coverLetter}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Tell us why you're a great fit for this position..."
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Upload Resume (PDF) *</label>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Submit Application
                </button>
                <button
                  type="button"
                  onClick={() => setShowApplicationForm(false)}
                  className="px-6 py-3 border-2 border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Employee Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Employees Say</h2>
            <p className="text-lg text-gray-600">
              Hear from the people who make MINGDA great
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
              <p className="text-gray-700 mb-4">
                &quot;Great working environment with supportive management. I&apos;ve grown so much 
                professionally during my time here.&quot;
              </p>
              <div className="font-semibold">Sarah L.</div>
              <div className="text-sm text-gray-600">Production Supervisor</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
              <p className="text-gray-700 mb-4">
                &quot;The company really values work-life balance. Benefits are excellent and the 
                team is like family.&quot;
              </p>
              <div className="font-semibold">Ahmad R.</div>
              <div className="text-sm text-gray-600">Quality Control Inspector</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
              <p className="text-gray-700 mb-4">
                &quot;Amazing opportunities for learning and development. Management is always 
                open to new ideas and innovations.&quot;
              </p>
              <div className="font-semibold">Linda W.</div>
              <div className="text-sm text-gray-600">Product Designer</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Don&apos;t See the Right Position?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Send us your resume anyway! We&apos;re always looking for talented individuals 
            to join our growing team.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition"
          >
            Contact HR Department
          </a>
        </div>
      </section>
    </div>
  );
}
