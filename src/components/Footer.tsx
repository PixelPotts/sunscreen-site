import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company */}
          <div>
            <h3 className="text-lg font-bold mb-4">Desert Shield Sun Screens</h3>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Professional solar screen installation serving the greater Phoenix
              metro area. Licensed, bonded, and insured.
            </p>
            <p className="text-sm text-neutral-300 mt-3">
              ROC# 123456 | BBB A+ Rated
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-neutral-300">
              <li><Link href="/services#window" className="hover:text-white">Window Sun Screens</Link></li>
              <li><Link href="/services#patio" className="hover:text-white">Patio Shade Screens</Link></li>
              <li><Link href="/services#doors" className="hover:text-white">Screen Doors</Link></li>
              <li><Link href="/services#carport" className="hover:text-white">Carport Screens</Link></li>
              <li><Link href="/services#rescreen" className="hover:text-white">Re-Screening</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-neutral-300">
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/gallery" className="hover:text-white">Gallery</Link></li>
              <li><Link href="/reviews" className="hover:text-white">Reviews</Link></li>
              <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm text-neutral-300">
              <li>
                <a href="tel:+16025551234" className="hover:text-white">
                  (602) 555-1234
                </a>
              </li>
              <li>
                <a href="mailto:info@desertshieldscreens.com" className="hover:text-white">
                  info@desertshieldscreens.com
                </a>
              </li>
              <li>Phoenix, AZ 85001</li>
              <li className="pt-2">
                Mon-Fri: 7AM - 5PM<br />
                Sat: 8AM - 2PM
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-neutral-300">
            &copy; {new Date().getFullYear()} Desert Shield Sun Screens. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-neutral-300">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
