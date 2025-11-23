'use client'

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 pt-16 pb-8 relative overflow-hidden gap-10 flex justify-center items-center flex-col">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h3 className="text-white font-bold text-xl mb-4">TRIPLY</h3>
          <p className="text-sm leading-relaxed text-gray-400">
            Explore the world’s hidden treasures, waiting to be discovered with us.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white transition">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Packages
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Plan Your Trip
              </a>
            </li>
          </ul>
        </div>

        {/* Destinations */}
        <div>
          <h4 className="text-white font-semibold mb-4">Destinations</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white transition">
                Exotic Beaches
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Cultural Capitals
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Adventure Escapes
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Family Vacations
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Luxury Travel
              </a>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-white font-semibold mb-4">Support</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white transition">
                Help Center
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Anti-discrimination
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Disability Support
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Cancellation Options
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Report Neighborhood Concern
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl w-full bg-white/40 h-[0.3px] block"></div>

      {/* Bottom */}
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6 sm:flex-row justify-between items-center text-sm text-gray-500">
        <p>© 2024 Triply. All Rights Reserved</p>
        <div className="flex flex-wrap gap-4 mt-3 sm:mt-0 items-center justify-center">
          <a href="#" className="hover:text-white transition">
            Privacy Policy
          </a>
          <span className="text-gray-600">|</span>
          <a href="#" className="hover:text-white transition">
            Terms of Service
          </a>
          <span className="text-gray-600">|</span>
          <a href="#" className="hover:text-white transition">
            Manage Cookies
          </a>
        </div>
      </div>
    </footer>
  )
}
