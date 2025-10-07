'use client';
import Link from 'next/link';
import Image from 'next/image';

const Footer = ({ className = '' }) => {
  const quickLinks = [
    { text: 'Alerts', href: '/alerts' },
    { text: 'Pricing', href: '/pricing' },
    { text: 'Profile', href: '/profile' },
  ];

  const legalLinks = [
    { text: 'Privacy Policy', href: '/privacy' },
    { text: 'Terms of Service', href: '/terms' },
  ];

  const socialLinks = [
    { name: 'Facebook', href: 'https://facebook.com', icon: '/images/img_facebook_icon.svg' },
    { name: 'Twitter', href: 'https://twitter.com', icon: '/images/img_twitter_icon.svg' },
    { name: 'Instagram', href: 'https://instagram.com', icon: '/images/img_instagram_icon.svg' },
  ];

  return (
    <footer className={`w-full bg-[#130000] text-white font-poppins ${className}`}>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo and Description */}
          <div className="sm:col-span-2 lg:col-span-1 flex flex-col items-start">
            <Link href="/" className="mb-4">
              <Image
                src="/images/img_footer_logo.png"
                alt="SportsBet Alert Hub"
                width={200}
                height={55}
                className="h-auto"
              />
            </Link>
            <p className="text-gray-400 text-sm">
              Never miss halftime. Real-time sports alerts for the modern fan.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              {quickLinks.map((link, index) => (
                <Link 
                  key={index} 
                  href={link.href} 
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  {link.text}
                </Link>
              ))}
            </nav>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-bold mb-4">Legal</h3>
            <nav className="flex flex-col gap-2">
              {legalLinks.map((link, index) => (
                <Link 
                  key={index} 
                  href={link.href} 
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  {link.text}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-bold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a 
                  key={index} 
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  <Image 
                    src={social.icon} 
                    alt={social.name} 
                    width={24} 
                    height={24} 
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} SharkD. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;