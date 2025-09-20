import Image from "next/image";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Navigation Bar */}
      <Navbar />

      {/* Hero / Intro Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-50 to-stone-100 pt-16 lg:pt-20">
        <div className="container mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-light text-neutral-800 tracking-tight">
                Art by <span className="font-medium">Hasa</span>
              </h1>
              <p className="text-xl lg:text-2xl text-neutral-600 font-light">
                Originals & Prints
              </p>
            </div>
            <p className="text-lg text-neutral-600 max-w-md">
              Discover unique artworks that capture emotion and beauty. Each piece tells a story worth collecting.
            </p>
            <div className="flex gap-4">
              <button className="bg-neutral-900 text-white px-8 py-4 rounded-sm hover:bg-neutral-800 transition-colors font-medium tracking-wide">
                Shop Art
              </button>
              <button className="border-2 border-neutral-300 text-neutral-700 px-8 py-4 rounded-sm hover:border-neutral-400 transition-colors font-medium tracking-wide">
                View Gallery
              </button>
            </div>
          </div>
          
          {/* Right Featured Artwork */}
          <div className="relative">
            <div className="aspect-[4/5] bg-neutral-200 rounded-sm shadow-2xl overflow-hidden">
              {/* Placeholder for featured artwork - replace with actual image */}
              <div className="w-full h-full bg-gradient-to-br from-amber-100 via-rose-100 to-violet-100 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 bg-neutral-300 rounded-full mx-auto flex items-center justify-center">
                    <svg className="w-12 h-12 text-neutral-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-neutral-500 text-sm">Featured Artwork</p>
                </div>
              </div>
            </div>
            {/* Floating accent */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-neutral-900 rounded-sm opacity-10"></div>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-light text-neutral-800 mb-4">
              Featured Collection
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Explore our most beloved pieces, each carefully crafted to bring beauty and meaning to your space.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Artwork 1 */}
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] bg-neutral-100 rounded-sm overflow-hidden mb-4 relative">
                <div className="w-full h-full bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 transition-transform duration-300 group-hover:scale-105 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-neutral-300 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <svg className="w-8 h-8 text-neutral-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-neutral-500 text-sm">Artwork 1</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              </div>
              <h3 className="text-xl font-medium text-neutral-800 mb-2">Ocean Dreams</h3>
              <p className="text-lg text-neutral-600">$450</p>
            </div>

            {/* Artwork 2 */}
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] bg-neutral-100 rounded-sm overflow-hidden mb-4 relative">
                <div className="w-full h-full bg-gradient-to-br from-green-100 via-yellow-100 to-orange-100 transition-transform duration-300 group-hover:scale-105 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-neutral-300 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <svg className="w-8 h-8 text-neutral-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-neutral-500 text-sm">Artwork 2</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              </div>
              <h3 className="text-xl font-medium text-neutral-800 mb-2">Forest Whispers</h3>
              <p className="text-lg text-neutral-600">$320</p>
            </div>

            {/* Artwork 3 */}
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] bg-neutral-100 rounded-sm overflow-hidden mb-4 relative">
                <div className="w-full h-full bg-gradient-to-br from-red-100 via-pink-100 to-purple-100 transition-transform duration-300 group-hover:scale-105 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-neutral-300 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <svg className="w-8 h-8 text-neutral-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-neutral-500 text-sm">Artwork 3</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              </div>
              <h3 className="text-xl font-medium text-neutral-800 mb-2">City Lights</h3>
              <p className="text-lg text-neutral-600">$580</p>
            </div>

            {/* Artwork 4 */}
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] bg-neutral-100 rounded-sm overflow-hidden mb-4 relative">
                <div className="w-full h-full bg-gradient-to-br from-indigo-100 via-blue-100 to-cyan-100 transition-transform duration-300 group-hover:scale-105 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-neutral-300 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <svg className="w-8 h-8 text-neutral-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-neutral-500 text-sm">Artwork 4</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              </div>
              <h3 className="text-xl font-medium text-neutral-800 mb-2">Midnight Sky</h3>
              <p className="text-lg text-neutral-600">$385</p>
            </div>

            {/* Artwork 5 */}
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] bg-neutral-100 rounded-sm overflow-hidden mb-4 relative">
                <div className="w-full h-full bg-gradient-to-br from-yellow-100 via-orange-100 to-red-100 transition-transform duration-300 group-hover:scale-105 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-neutral-300 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <svg className="w-8 h-8 text-neutral-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-neutral-500 text-sm">Artwork 5</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              </div>
              <h3 className="text-xl font-medium text-neutral-800 mb-2">Golden Hour</h3>
              <p className="text-lg text-neutral-600">$425</p>
            </div>

            {/* Artwork 6 */}
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] bg-neutral-100 rounded-sm overflow-hidden mb-4 relative">
                <div className="w-full h-full bg-gradient-to-br from-purple-100 via-pink-100 to-rose-100 transition-transform duration-300 group-hover:scale-105 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-neutral-300 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <svg className="w-8 h-8 text-neutral-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-neutral-500 text-sm">Artwork 6</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              </div>
              <h3 className="text-xl font-medium text-neutral-800 mb-2">Blossom</h3>
              <p className="text-lg text-neutral-600">$295</p>
            </div>
          </div>
        </div>
      </section>

      {/* About the Artist */}
      <section className="py-20 bg-neutral-50">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-12 items-center">
              {/* Artist Portrait */}
              <div className="text-center md:text-left">
                <div className="w-40 h-40 bg-neutral-200 rounded-full mx-auto md:mx-0 mb-6 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-amber-100 to-rose-100 flex items-center justify-center">
                    <div className="w-20 h-20 bg-neutral-300 rounded-full flex items-center justify-center">
                      <svg className="w-10 h-10 text-neutral-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
                {/* Signature */}
                <div className="text-3xl font-light text-neutral-600 italic">
                  @hasa
                </div>
              </div>
              
              {/* Bio Content */}
              <div className="md:col-span-2 space-y-6">
                <h2 className="text-3xl lg:text-4xl font-light text-neutral-800 text-center md:text-left">
                  About the Artist
                </h2>
                <div className="space-y-4 text-lg text-neutral-600 leading-relaxed">
                  <p>
                    Hasa is a contemporary artist whose work explores the intersection of emotion and nature through vibrant colors and flowing forms.
                  </p>
                  <p>
                    With a distinctive style that blends abstract expressionism with modern techniques, each piece invites viewers into a world of contemplation and beauty.
                  </p>
                  <p>
                    Based in the heart of the creative community, Hasa draws inspiration from everyday moments and transforms them into extraordinary visual experiences.
                  </p>
                </div>
                <div className="pt-4">
                  <button className="text-neutral-800 border-b-2 border-neutral-300 hover:border-neutral-600 transition-colors pb-1 font-medium">
                    Read Full Story →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Updates / Blog */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-light text-neutral-800 mb-4">
              Latest Updates
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Stay connected with upcoming exhibitions, new series releases, and exclusive events.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Update 1 - Exhibition */}
            <div className="bg-neutral-50 rounded-sm p-8 hover:shadow-lg transition-shadow duration-300">
              <div className="mb-6">
                <div className="text-sm text-neutral-500 mb-2">March 15, 2025</div>
                <h3 className="text-xl font-medium text-neutral-800 mb-3">Spring Exhibition</h3>
                <p className="text-neutral-600 leading-relaxed">
                  Join us for the opening of "Seasons of Color" featuring 12 new pieces exploring the transition from winter to spring.
                </p>
              </div>
              <div className="text-neutral-700 font-medium hover:text-neutral-900 cursor-pointer">
                Learn More →
              </div>
            </div>

            {/* Update 2 - New Series */}
            <div className="bg-neutral-50 rounded-sm p-8 hover:shadow-lg transition-shadow duration-300">
              <div className="mb-6">
                <div className="text-sm text-neutral-500 mb-2">February 28, 2025</div>
                <h3 className="text-xl font-medium text-neutral-800 mb-3">New Series: Urban Dreams</h3>
                <p className="text-neutral-600 leading-relaxed">
                  Introducing a new collection inspired by city life and the dreams that flourish in urban landscapes.
                </p>
              </div>
              <div className="text-neutral-700 font-medium hover:text-neutral-900 cursor-pointer">
                View Collection →
              </div>
            </div>

            {/* Update 3 - Event */}
            <div className="bg-neutral-50 rounded-sm p-8 hover:shadow-lg transition-shadow duration-300">
              <div className="mb-6">
                <div className="text-sm text-neutral-500 mb-2">April 10, 2025</div>
                <h3 className="text-xl font-medium text-neutral-800 mb-3">Artist Talk & Workshop</h3>
                <p className="text-neutral-600 leading-relaxed">
                  An intimate evening discussing creative process and techniques, followed by a hands-on painting workshop.
                </p>
              </div>
              <div className="text-neutral-700 font-medium hover:text-neutral-900 cursor-pointer">
                Register →
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / Contact Strip */}
      <section className="py-16 bg-neutral-900">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-light text-white mb-4">
              Stay Connected
            </h2>
            <p className="text-lg text-neutral-300 mb-8">
              Get updates on new artwork & offers. Be the first to know about exhibitions and exclusive pieces.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-sm border-0 focus:outline-none focus:ring-2 focus:ring-neutral-300 text-neutral-800"
              />
              <button className="bg-white text-neutral-900 px-8 py-4 rounded-sm hover:bg-neutral-100 transition-colors font-medium whitespace-nowrap">
                Subscribe
              </button>
            </div>
            
            <p className="text-sm text-neutral-400 mt-4">
              No spam, ever. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-50 border-t border-neutral-200">
        <div className="container mx-auto px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-light text-neutral-800 mb-4">Art by Hasa</h3>
              <p className="text-neutral-600 max-w-md leading-relaxed">
                Contemporary artworks that capture the beauty of emotion and nature. 
                Each piece is carefully crafted to bring meaning and inspiration to your space.
              </p>
            </div>
            
            {/* Navigation Links */}
            <div>
              <h4 className="font-medium text-neutral-800 mb-4">Explore</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-neutral-600 hover:text-neutral-800 transition-colors">Shop</a></li>
                <li><a href="#" className="text-neutral-600 hover:text-neutral-800 transition-colors">Gallery</a></li>
                <li><a href="#" className="text-neutral-600 hover:text-neutral-800 transition-colors">About</a></li>
                <li><a href="#" className="text-neutral-600 hover:text-neutral-800 transition-colors">Contact</a></li>
                <li><a href="#" className="text-neutral-600 hover:text-neutral-800 transition-colors">Exhibitions</a></li>
              </ul>
            </div>
            
            {/* Social Links */}
            <div>
              <h4 className="font-medium text-neutral-800 mb-4">Follow</h4>
              <div className="flex space-x-4">
                {/* Instagram */}
                <a href="#" className="w-10 h-10 bg-neutral-200 rounded-full flex items-center justify-center hover:bg-neutral-300 transition-colors">
                  <svg className="w-5 h-5 text-neutral-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                
                {/* TikTok */}
                <a href="#" className="w-10 h-10 bg-neutral-200 rounded-full flex items-center justify-center hover:bg-neutral-300 transition-colors">
                  <svg className="w-5 h-5 text-neutral-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </a>
                
                {/* Pinterest */}
                <a href="#" className="w-10 h-10 bg-neutral-200 rounded-full flex items-center justify-center hover:bg-neutral-300 transition-colors">
                  <svg className="w-5 h-5 text-neutral-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.374 0 0 5.372 0 12s5.374 12 12 12c6.628 0 12-5.372 12-12S18.628 0 12 0zm0 19c-.721 0-1.418-.1-2.073-.285.286-.461.713-1.227.87-1.854l.569-2.207c.285.522 1.121.955 2.008.955 2.647 0 4.444-2.421 4.444-5.659 0-2.449-2.056-4.738-5.175-4.738-3.884 0-5.849 2.792-5.849 5.119 0 1.41.533 2.664 1.676 3.135.188.078.355.002.41-.21.04-.16.137-.546.18-.708.059-.22.036-.295-.127-.487-.355-.418-.584-1.077-.584-1.933 0-2.488 1.853-4.715 4.826-4.715 2.632 0 4.083 1.613 4.083 3.77 0 2.838-1.255 5.232-3.118 5.232-.1 0-.191-.004-.28-.012.302-.497.615-1.031.772-1.572l.514-1.999c.234.451.919.828 1.648.828 2.171 0 3.645-1.99 3.645-4.647 0-2.014-1.689-3.888-4.25-3.888-3.189 0-4.801 2.29-4.801 4.201 0 1.156.435 2.184 1.376 2.568.154.063.291.002.336-.172.033-.13.112-.448.148-.581.048-.181.03-.243-.104-.4-.291-.343-.479-.884-.479-1.589 0-2.044 1.522-3.873 3.965-3.873 2.164 0 3.354 1.328 3.354 3.102 0 2.335-1.033 4.299-2.563 4.299-.823 0-1.438-.682-1.241-1.519.234-.997.688-2.073.688-2.794 0-.644-.345-1.181-1.06-1.181-.841 0-1.516.87-1.516 2.034 0 .742.251 1.244.251 1.244l-1.02 4.325C8.566 18.798 8 15.51 8 12c0-2.21 1.79-4 4-4s4 1.79 4 4c0 2.21-1.79 4-4 4z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          {/* Bottom Footer */}
          <div className="border-t border-neutral-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-neutral-600 text-sm">
              © 2025 @hasa. All rights reserved.
            </div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-neutral-600 hover:text-neutral-800 text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-neutral-600 hover:text-neutral-800 text-sm transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
