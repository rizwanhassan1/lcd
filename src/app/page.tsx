import React from "react";

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center h-[85vh] flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1582719478250-c89cae4dc85b')",
        }}
      >
        <div className="bg-black bg-opacity-60 p-10 rounded-lg text-center text-white">
          <h1 className="text-5xl font-bold mb-4">BrightLED Online</h1>
          <p className="text-lg mb-6">
            Premium LED Lights for Home, Office & Commercial Use
          </p>
          <button className="bg-yellow-400 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500">
            Shop Now
          </button>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-10 bg-gray-100">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          About Us
        </h2>
        <div className="max-w-3xl mx-auto text-center text-gray-700 text-lg">
          <p>
            At <span className="font-semibold">BrightLED</span>, we specialize in
            high-quality LED lighting solutions. From decorative LEDs to
            commercial lighting, our mission is to provide energy-efficient and
            stylish products that brighten every space.
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 px-10">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Product 1 */}
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <img
              src="https://images.unsplash.com/photo-1577412647305-991150c7d163"
              alt="LED Bulb"
              className="rounded-md mb-4 h-40 w-full object-cover"
            />
            <h3 className="text-xl font-semibold">LED Bulbs</h3>
            <p className="text-gray-600 mt-2">Energy-efficient and long-lasting.</p>
          </div>

          {/* Product 2 */}
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <img
              src="https://images.unsplash.com/photo-1505691938895-1758d7feb511"
              alt="LED Strip"
              className="rounded-md mb-4 h-40 w-full object-cover"
            />
            <h3 className="text-xl font-semibold">LED Strips</h3>
            <p className="text-gray-600 mt-2">
              Perfect for decoration & ambience.
            </p>
          </div>

          {/* Product 3 */}
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <img
              src="https://images.unsplash.com/photo-1616628188511-92aecd582469"
              alt="LED Panel"
              className="rounded-md mb-4 h-40 w-full object-cover"
            />
            <h3 className="text-xl font-semibold">LED Panels</h3>
            <p className="text-gray-600 mt-2">
              Bright lighting for offices & halls.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-10 bg-gray-100">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Contact Us
        </h2>
        <form className="max-w-lg mx-auto space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-3 rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border p-3 rounded"
          />
          <textarea
            placeholder="Your Message"
            className="w-full border p-3 rounded h-32"
          />
          <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 w-full">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-6">
        <p>
          &copy; {new Date().getFullYear()} BrightLED Online. All rights
          reserved.
        </p>
      </footer>
    </div>
  );
};

export default Home;
