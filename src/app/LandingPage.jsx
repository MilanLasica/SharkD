'use client';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';

export default function LandingPage() {
  const features = [
    {
      number: "1",
      icon: "/images/img_frame.svg",
      title: "UNIVERSAL ALERTS",
      description: "NBA, NFL, Soccer, WNBA, NCAA Football, NCAA Basketball - never miss a halftime moment"
    },
    {
      number: "2",
      icon: "/images/img_frame_red_a400.svg",
      title: "SMART DATA",
      description: "Real-time odds, momentum stats, and AI-powered betting edge recommendations"
    },
    {
      number: "3",
      icon: "/images/img_frame_red_a400_52x52.svg",
      title: "COMMUNITY PICKS",
      description: "See how the community is betting and join halftime chat rooms for each game"
    }
  ];

  return (
    <div
      className="relative flex flex-col min-h-screen w-full bg-gradient-to-br from-[#ff3b3f] via-[#ff4a4d] to-[#ff5558] font-poppins overflow-x-hidden"
    >
      <Header />

      {/* Enhanced Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-gradient-radial from-white/20 to-transparent rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-gradient-radial from-black/10 to-transparent rounded-full translate-y-1/3 -translate-x-1/4 pointer-events-none blur-2xl" />
      <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-yellow-400/5 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none blur-3xl" />

      {/* Hero Section */}
      <section className="relative w-full min-h-[75vh] flex items-center pt-20 sm:pt-24 lg:pt-28 pb-10 sm:pb-12 lg:pb-14 z-10">
        <div className="w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-20 items-center">
            {/* Hero Text Content */}
            <div className="w-full text-center lg:text-left order-2 lg:order-1">
              <div className="inline-block mb-4 px-4 py-2 bg-black/20 backdrop-blur-sm rounded-full">
                <span className="text-white text-sm font-bold tracking-wider">🔥 LIVE SPORTS ALERTS</span>
              </div>
              <h1 className="font-black leading-[0.9] tracking-tight">
                <span className="block text-[clamp(3.5rem,8vw,7rem)] text-black drop-shadow-[0_4px_20px_rgba(0,0,0,0.15)]">
                  NEVER MISS
                </span>
                <span className="block text-[clamp(3.5rem,8vw,7rem)] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
                  HALFTIME!
                </span>
              </h1>
              <p className="text-[clamp(1.25rem,2.5vw,1.75rem)] font-semibold text-black/90 mt-6 sm:mt-8 lg:mt-10 max-w-[700px] mx-auto lg:mx-0 leading-relaxed drop-shadow-sm">
                Get instant alerts when any major game hits halftime! See the data that matters. Make smarter bets with our community insights!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-6 sm:mt-8 lg:mt-10 justify-center lg:justify-start">
                <Button
                  text="START GETTING ALERTS →"
                  className="bg-black text-white text-lg sm:text-xl lg:text-2xl font-bold rounded-full px-10 py-5 hover:bg-gray-900 hover:scale-105 hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)] transition-all duration-300 whitespace-nowrap uppercase tracking-wide"
                />
                <Button
                  text="SEE LIVE DASHBOARD"
                  className="bg-white text-black text-lg sm:text-xl lg:text-2xl font-bold rounded-full px-10 py-5 hover:bg-gray-50 hover:scale-105 hover:shadow-[0_20px_50px_rgba(0,0,0,0.2)] transition-all duration-300 whitespace-nowrap uppercase tracking-wide border-2 border-black/10"
                />
              </div>
              </div> 
            {/* Hero Image */}
            <div className="w-full flex justify-center lg:justify-end order-1 lg:order-2">
              <div className="relative animate-float">
                <Image
                  src="/images/img_player_1.png"
                  alt="Football player in action"
                  width={600}
                  height={800}
                  className="relative z-10 w-full h-auto max-w-[500px] lg:max-w-[600px] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative w-full py-16 sm:py-20 lg:py-24 xl:py-32 z-10">
        <div className="w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-2">
              POWERFUL FEATURES
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 xl:gap-16">
            {features.map((feature, index) => (
              <div
                key={index}
                className="relative text-center px-2 sm:px-3 group cursor-pointer"
              >
                {/* Animated Background Card */}
                <div className="absolute inset-0 bg-white/5 backdrop-blur-sm rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"></div>
                {/* Background Number */}
                <span className="absolute -top-6 sm:-top-8 lg:-top-10 right-0 text-5xl sm:text-6xl lg:text-7xl font-black text-white/20 z-0 select-none transition-all duration-500 group-hover:text-white/40 group-hover:scale-125 group-hover:rotate-12">
                  {feature.number}
                </span>
                {/* Feature Content */}
                <div className="relative z-10">
                  {/* Icon with pulsing effect */}
                  <div className="relative inline-block mb-4">
                    <div className="absolute inset-0 bg-white rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-300 animate-pulse-slow"></div>
                    <div className="relative bg-white rounded-2xl p-3 shadow-[0_6px_24px_rgba(0,0,0,0.12)] transition-all duration-500 group-hover:shadow-[0_12px_32px_rgba(0,0,0,0.18)] group-hover:-translate-y-1 group-hover:rotate-2">
                      <Image
                        src={feature.icon}
                        alt={`${feature.title} icon`}
                        width={40}
                        height={40}
                        className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12"
                      />
                    </div>
                  </div>
                  <h3 className="text-base sm:text-lg lg:text-xl font-black text-black mt-2 sm:mt-3 lg:mt-4 transition-all duration-300 group-hover:text-gray-900 group-hover:scale-105 drop-shadow-sm">
                    {feature.title}
                  </h3>
                  <p className="text-[10px] sm:text-xs lg:text-sm font-semibold text-white mt-1 sm:mt-2 lg:mt-3 leading-snug transition-all duration-300 group-hover:text-white/90 max-w-full break-words">
                    {feature.description}
                  </p>
                  {/* Animated underline */}
                  <div className="mt-2 h-0.5 w-0 bg-white rounded-full mx-auto transition-all duration-500 group-hover:w-10"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced custom styles for animations */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-30px) rotate(-2deg);
          }
        }
        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 1;
          }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
      `}</style>

      <div style={{ marginTop: 'auto' }}>
        <Footer />
      </div>
    </div>
  );
}