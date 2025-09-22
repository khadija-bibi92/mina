import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-purple-50 text-gray-800">
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold italic text-purple-600">💄 Beauty Parlor</h1>
          <ul className="flex gap-6 text-lg italic">
            <li><a href="#home" className="hover:text-purple-600">Home</a></li>
            <li><a href="#services" className="hover:text-purple-600">Services</a></li>
            <li><a href="#about" className="hover:text-purple-600">About</a></li>
            <li><a href="#contact" className="hover:text-purple-600">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-[80vh] flex items-center justify-center text-center bg-gradient-to-r from-purple-200 to-purple-100">
        <div>
          <h2 className="text-5xl font-extrabold italic text-purple-700 mb-4">Glow Like Never Before</h2>
          <p className="text-lg italic mb-6 text-gray-700">Experience luxury facials, modern hair styling, and bridal makeup.</p>
          <a href="#services" className="bg-purple-600 text-white px-6 py-3 rounded-full shadow-md hover:bg-purple-700 transition italic">
            Explore Services
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="container mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold italic text-purple-600 mb-12">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Service 1 */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <Image src="/img.jpg" alt="Facial" width={300} height={200} className="rounded-xl mx-auto" />
            <h3 className="text-xl font-semibold italic text-purple-600 mt-4">Facials</h3>
            <p className="text-gray-600 italic mt-2">Rejuvenating facials that bring out your natural glow.</p>
          </div>
          {/* Service 2 */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <Image src="/gg.jpg" alt="Makeup" width={300} height={200} className="rounded-xl mx-auto" />
            <h3 className="text-xl font-semibold italic text-purple-600 mt-4">Makeup</h3>
            <p className="text-gray-600 italic mt-2">Professional makeup services for weddings and special occasions.</p>
          </div>
          {/* Service 3 */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <Image src="/bc.jpg" alt="Hair Styling" width={300} height={200} className="rounded-xl mx-auto" />
            <h3 className="text-xl font-semibold italic text-purple-600 mt-4">Hair Styling</h3>
            <p className="text-gray-600 italic mt-2">Trendy cuts, blow-dry, and coloring services by experts.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold italic text-purple-600 mb-6">About Us</h2>
        <p className="text-lg italic max-w-2xl mx-auto">
          At Beauty Parlor, we combine luxury with expertise. Our trained staff
          offers world-class beauty treatments to make you look stunning and feel confident.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold italic text-purple-600 mb-6">Contact Us</h2>
        <p className="text-lg italic">📍 Address: Main Market, Lahore</p>
        <p className="text-lg italic">📞 Phone: 0300-1234567</p>
        <p className="text-lg italic">✉️ Email: parlor@example.com</p>
      </section>

      {/* Footer */}
      <footer className="bg-gray-200 py-6 text-center">
        <p className="text-gray-700 italic">© 2025 Beauty Parlor. All rights reserved.</p>
      </footer>
    </main>
  );
}
