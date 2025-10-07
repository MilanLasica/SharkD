'use client';
import { useState, useEffect } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Button from '@/components/ui/Button';
import PageTitle from '@/components/ui/PageTitle';

export default function AlertsDashboard() {
  const [liveHalftimes, setLiveHalftimes] = useState([]);
  const [upcomingHalftimes, setUpcomingHalftimes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAlertsData();
  }, []);

  const loadAlertsData = async () => {
    try {
      // Simulate API call
      setTimeout(() => {
        setLiveHalftimes([
          {
            id: 1,
            team1: 'SHAM',
            team2: 'SHAM',
            score: '0:4',
            sport: 'RUGBY',
            datetime: '2025-11-03 16:00',
            status: 'live'
          },
          {
            id: 2,
            team1: 'ATL FALCON',
            team2: 'ATL FALCON',
            score: '104:52',
            sport: 'AM. FOOTBALL',
            datetime: '2025-11-04 18:00',
            status: 'live'
          },
          {
            id: 3,
            team1: 'HDJ',
            team2: 'HDJ',
            score: '0:74',
            sport: 'HOCKEY',
            datetime: '2025-12-03 12:00',
            status: 'live'
          }
        ]);

        setUpcomingHalftimes([
          {
            id: 4,
            team1: 'SHAM',
            team2: 'SHAM',
            score: '0:4',
            sport: 'RUGBY',
            datetime: '2025-11-03 16:00'
          },
          {
            id: 5,
            team1: 'HGJ',
            team2: 'ATL FALCON',
            score: '104:52',
            sport: 'AM. FOOTBALL',
            datetime: '2025-11-04 18:00'
          },
          {
            id: 6,
            team1: 'HDJ',
            team2: 'HDJ',
            score: '0:74',
            sport: 'HOCKEY',
            datetime: '2025-12-03 12:00'
          },
          {
            id: 7,
            team1: 'MST',
            team2: 'MST',
            score: '14:25',
            sport: 'NFL',
            datetime: '2025-10-25 15:00'
          },
          {
            id: 8,
            team1: 'WGW',
            team2: 'WGW',
            score: '15:42',
            sport: 'HOCKEY',
            datetime: '2025-11-04 16:00'
          },
          {
            id: 9,
            team1: 'KFC',
            team2: 'KFC',
            score: '15:42',
            sport: 'NFL',
            datetime: '2025-11-03 16:00'
          },
          {
            id: 10,
            team1: 'MWS',
            team2: 'MWS',
            score: '15:42',
            sport: 'FOOTBALL',
            datetime: '2025-11-03 16:00'
          }
        ]);
        setLoading(false);
      }, 1000);
    } catch (error) {
      setLoading(false);
    }
  };

  const handleBuyTicket = (matchId) => {
    console.log('Buying ticket for match:', matchId);
  };

  const handleSetNotification = (matchId) => {
    console.log('Setting notification for match:', matchId);
  };

  const handleBuySubscription = () => {
    console.log('Buying subscription');
  };

  const renderMatchCard = (match, isLive = false) => (
    <div key={match.id} className="w-full bg-white rounded-full p-4 sm:p-5 lg:p-6 flex flex-col lg:flex-row items-center justify-between gap-3 lg:gap-6 shadow-md hover:shadow-lg transition-shadow duration-200">
      {/* Teams and Score */}
      <div className="flex items-center gap-3 sm:gap-4 lg:gap-6 w-full lg:w-auto justify-center lg:justify-start">
        <span className="font-black text-sm sm:text-base lg:text-lg w-20 sm:w-28 lg:w-32 truncate text-center lg:text-left">
          {match.team1}
        </span>
        <span className="font-black text-base sm:text-lg lg:text-xl text-[#F23434] w-16 sm:w-20 text-center">
          {match.score}
        </span>
        <span className="font-black text-sm sm:text-base lg:text-lg w-20 sm:w-28 lg:w-32 truncate text-center lg:text-left">
          {match.team2}
        </span>
      </div>

      {/* Sport and DateTime */}
      <div className="flex items-center gap-3 sm:gap-4 lg:gap-6 w-full lg:w-auto justify-center lg:justify-start">
        <span className="font-black text-sm sm:text-base lg:text-lg w-28 sm:w-36 lg:w-40 truncate text-center lg:text-left">
          {match.sport}
        </span>
        <span className="font-black text-xs sm:text-sm lg:text-base w-32 sm:w-40 lg:w-44 truncate text-center lg:text-left">
          {match.datetime}
        </span>
      </div>

      {/* Action Button */}
      <Button
        text={isLive ? 'BUY TICKET' : 'SET NOTIFICATION'}
        onClick={() => (isLive ? handleBuyTicket(match.id) : handleSetNotification(match.id))}
        className="bg-[#F23434] text-white text-xs sm:text-sm lg:text-base font-black rounded-full py-2 px-6 sm:py-2.5 sm:px-8 lg:py-3 lg:px-10 hover:bg-[#d62d2d] transition-colors duration-200 whitespace-nowrap w-full sm:w-auto lg:w-auto"
      />
    </div>
  );

  return (
    <div className="relative w-full min-h-screen bg-[#F23434] font-poppins overflow-x-hidden">
      <Header />
      
      <main className="min-h-screen pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 lg:pb-24">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-16 2xl:px-20">
          {/* Page Title */}
          <div className="mb-8 sm:mb-10 lg:mb-12 xl:mb-16">
            <PageTitle className="text-center">ALERTS</PageTitle>
          </div>

          <div className="space-y-10 sm:space-y-12 lg:space-y-16">
            {/* Live Halftimes Section */}
            <section>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-4 sm:mb-6 lg:mb-8">
                LIVE HALFTIMES
              </h2>
              <div className="space-y-3 sm:space-y-4 lg:space-y-5">
                {loading ? (
                  Array.from({ length: 3 }).map((_, index) => (
                    <div key={index} className="bg-white bg-opacity-30 animate-pulse rounded-full h-16 sm:h-20 lg:h-24"></div>
                  ))
                ) : (
                  liveHalftimes.map(match => renderMatchCard(match, true))
                )}
              </div>
            </section>

            {/* Upcoming Halftimes Section */}
            <section>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-4 sm:mb-6 lg:mb-8">
                UPCOMING HALFTIMES
              </h2>
              <div className="space-y-3 sm:space-y-4 lg:space-y-5">
                {loading ? (
                  Array.from({ length: 7 }).map((_, index) => (
                    <div key={index} className="bg-white bg-opacity-30 animate-pulse rounded-full h-16 sm:h-20 lg:h-24"></div>
                  ))
                ) : (
                  upcomingHalftimes.map(match => renderMatchCard(match, false))
                )}
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}