'use client';
import { useState, useEffect } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';

// Removed custom Header and Footer components

const Button = ({ text, onClick, className }) => (
  <button onClick={onClick} className={className}>{text}</button>
);
const Switch = ({ checked, onChange, size }) => (
  <label className="relative inline-block w-14 h-8">
    <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="opacity-0 w-0 h-0" />
    <span className={`absolute cursor-pointer top-0 left-0 right-0 bottom-0 bg-gray-400 rounded-full transition-all ${checked ? 'bg-[#14AE5C]' : ''}`}>
      <span className={`absolute left-1 bottom-1 bg-white w-6 h-6 rounded-full transition-transform duration-200 ${checked ? 'translate-x-6' : ''}`} />
    </span>
  </label>
);
const EditText = ({ value, onChange, type = "text", className }) => (
  <input type={type} value={value} onChange={onChange} className={className} />
);

export default function ProfileSettings() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    pushNotifications: true,
    smsAlerts: true
  });
  const [formData, setFormData] = useState({
    fullName: 'MASSIMO CAPORELLI',
    email: 'massimo@gmail.com',
    phoneNumber: '+1 (510)684-9548',
    password: '********',
    confirmPassword: '********'
  });
  const [bettingHistory, setBettingHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBettingHistory = () => {
      const mockData = [
        {
          id: 1,
          team1: 'SHAM',
          team2: 'SHAM',
          score: '0:4',
          sport: 'RUGBY',
          date: '2025-11-03 16:00',
          status: 'completed'
        },
        {
          id: 2,
          team1: 'ATL FALCON',
          team2: 'ATL FALCON',
          score: '104:52',
          sport: 'AM. FOOTBALL',
          date: '2025-11-04 18:00',
          status: 'completed'
        },
        {
          id: 3,
          team1: 'HDJ',
          team2: 'HDJ',
          score: '0:74',
          sport: 'HOCKEY',
          date: '2025-12-03 12:00',
          status: 'completed'
        },
        {
          id: 4,
          team1: 'MST',
          team2: 'MST',
          score: '14:25',
          sport: 'NFL',
          date: '2025-10-25 15:00',
          status: 'completed'
        },
        {
          id: 5,
          team1: 'WGW',
          team2: 'WGW',
          score: '15:42',
          sport: 'HOCKEY',
          date: '2025-11-04 16:00',
          status: 'completed'
        },
        {
          id: 6,
          team1: 'KFC',
          team2: 'KFC',
          score: '15:42',
          sport: 'NFL',
          date: '2025-11-03 16:00',
          status: 'completed'
        },
        {
          id: 7,
          team1: 'MWS',
          team2: 'MWS',
          score: '15:42',
          sport: 'FOOTBALL',
          date: '2025-11-03 16:00',
          status: 'completed'
        },
        {
          id: 8,
          team1: 'HGD',
          team2: 'HGD',
          score: '15:42',
          sport: 'NFL',
          date: '2025-11-03 16:00',
          status: 'completed'
        },
        {
          id: 9,
          team1: 'FDS',
          team2: 'FDS',
          score: '15:42',
          sport: 'NFL',
          date: '2025-11-03 16:00',
          status: 'completed'
        }
      ];
      setBettingHistory(mockData);
      setLoading(false);
    };

    const timer = setTimeout(loadBettingHistory, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleNotificationChange = (type, value) => {
    setNotifications(prev => ({
      ...prev,
      [type]: value
    }));
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    console.log('Saving settings...');
  };

  const handleBuyNow = (plan) => {
    console.log('Buying plan:', plan);
  };

  const handleSeeDetails = (betId) => {
    console.log('Viewing details for bet:', betId);
  };

  const handleBuySubscription = () => {
    console.log('Buying subscription...');
  };

  const subscriptionPlans = [
    {
      id: 'basic',
      price: '$10',
      title: 'BASIC SUBSCRIPTION',
      notifications: '75',
      features: [
        { text: 'NEWSLETTER', included: true },
        { text: 'COMMUNITY', included: true },
        { text: 'VIP COMMUNITY', included: false }
      ]
    },
    {
      id: 'pro',
      price: '$100',
      title: 'PRO SUBSCRIPTION',
      notifications: '750',
      features: [
        { text: 'NEWSLETTER', included: true },
        { text: 'COMMUNITY', included: true },
        { text: 'VIP COMMUNITY', included: true }
      ]
    },
    {
      id: 'high-roller',
      price: '$1000',
      title: 'HIGH-ROLLER',
      notifications: '∞',
      features: [
        { text: 'NEWSLETTER', included: true },
        { text: 'COMMUNITY', included: true },
        { text: 'VIP COMMUNITY', included: true }
      ]
    }
  ]

  return (
    <div className="relative w-full min-h-screen flex flex-col bg-[#F23434]">
      <Header />
      <main className="flex-1 pt-32 sm:pt-48 pb-20">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-16">
          {/* Profile Title */}
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-5xl sm:text-7xl font-black text-white leading-tight">
              PROFILE
            </h1>
          </div>

          {/* Tab Navigation */}
          <div className="relative w-full max-w-2xl mx-auto h-14 sm:h-16 bg-white rounded-full flex items-center p-1 mb-8 sm:mb-12">
            <div
              className={`absolute top-1 left-1 w-1/3 h-12 sm:h-14 bg-black rounded-full transition-transform duration-300 ease-in-out ${
                activeTab === 'dashboard' ? '' : 
                activeTab === 'alerts' ? 'transform translate-x-full' :
                'transform translate-x-[200%]'
              }`}
            ></div>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-1/3 h-full text-lg sm:text-xl font-black rounded-full z-10 transition-colors duration-300 ${
                activeTab === 'dashboard' ? 'text-white' : 'text-[#F23434]'
              }`}
            >
              DASHBOARD
            </button>
            <button
              onClick={() => setActiveTab('alerts')}
              className={`w-1/3 h-full text-lg sm:text-xl font-black rounded-full z-10 transition-colors duration-300 ${
                activeTab === 'alerts' ? 'text-white' : 'text-black'
              }`}
            >
              ALERTS
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`w-1/3 h-full text-lg sm:text-xl font-black rounded-full z-10 transition-colors duration-300 ${
                activeTab === 'settings' ? 'text-white' : 'text-black'
              }`}
            >
              SETTINGS
            </button>
          </div>

          {activeTab === 'dashboard' ? (
            <div className="w-full">
              <div className="bg-black rounded-full p-3 sm:p-4 mb-6 sm:mb-8">
                <h2 className="text-xl sm:text-2xl font-black text-white text-center">YOUR HISTORY OF BETS</h2>
              </div>
              <div className="space-y-3 sm:space-y-4">
                {loading ? (
                  Array.from({ length: 9 }).map((_, index) => (
                    <div key={index} className="bg-gray-300 animate-pulse rounded-full h-14 sm:h-16"></div>
                  ))
                ) : (
                  bettingHistory.map((bet) => (
                    <div key={bet.id} className="bg-white rounded-full p-3 sm:p-4 flex flex-col sm:flex-row justify-between items-center text-sm sm:text-base">
                      <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto">
                        <span className="font-black w-16 sm:w-24 truncate">{bet.team1}</span>
                        <span className="font-black w-12 sm:w-20 text-center">{bet.score}</span>
                        <span className="font-black w-16 sm:w-24 truncate">{bet.team2}</span>
                      </div>
                      <div className="flex items-center gap-2 sm:gap-4 mt-2 sm:mt-0 w-full sm:w-auto">
                        <span className="font-black w-24 sm:w-32 truncate">{bet.sport}</span>
                        <span className="font-black w-28 sm:w-40 truncate">{bet.date}</span>
                        <Button
                          text="DETAILS"
                          onClick={() => handleSeeDetails(bet.id)}
                          className="bg-[#F23434] text-white text-xs sm:text-sm font-black rounded-full py-1.5 px-3 sm:py-2 sm:px-6 hover:bg-red-600 transition-colors"
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div className="bg-white rounded-3xl p-6 sm:p-8 mt-8 sm:mt-12 text-center max-w-4xl mx-auto">
                <h2 className="text-xl sm:text-2xl font-black text-[#F23434]">SET YOUR ALERT PREFERENCES</h2>
                <p className="font-black my-3 sm:my-4 text-sm sm:text-base">CHOOSE WHICH LEAGUES AND TEAMS YOU WANT TO FOLLOW. GET NOTIFIED THE MOMENT THEY HIT HALFTIME.</p>
                <Button
                  text="BUY SUBSCRIPTION"
                  onClick={handleBuySubscription}
                  className="bg-[#F23434] text-white text-base sm:text-lg font-black rounded-full py-2.5 px-6 sm:py-3 sm:px-8 hover:bg-red-600 transition-colors"
                />
              </div>
            </div>
          ) : activeTab === 'alerts' ? (
            <div className="w-full">
              <div className="bg-black rounded-full p-3 sm:p-4 mb-6 sm:mb-8">
                <h2 className="text-xl sm:text-2xl font-black text-white text-center">YOUR ALERTS</h2>
              </div>
              <div className="space-y-3 sm:space-y-4">
                {/* Alerts content goes here */}
                <div className="bg-white rounded-full p-3 sm:p-4 flex flex-col sm:flex-row justify-between items-center text-sm sm:text-base">
                  <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto">
                    <span className="font-black w-16 sm:w-24 truncate">ALERT 1</span>
                    <span className="font-black w-12 sm:w-20 text-center">ON</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-4 mt-2 sm:mt-0 w-full sm:w-auto">
                    <Button
                      text="EDIT"
                      onClick={() => {}}
                      className="bg-[#F23434] text-white text-xs sm:text-sm font-black rounded-full py-1.5 px-3 sm:py-2 sm:px-6 hover:bg-red-600 transition-colors"
                    />
                  </div>
                </div>
                <div className="bg-white rounded-full p-3 sm:p-4 flex flex-col sm:flex-row justify-between items-center text-sm sm:text-base">
                  <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto">
                    <span className="font-black w-16 sm:w-24 truncate">ALERT 2</span>
                    <span className="font-black w-12 sm:w-20 text-center">OFF</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-4 mt-2 sm:mt-0 w-full sm:w-auto">
                    <Button
                      text="EDIT"
                      onClick={() => {}}
                      className="bg-[#F23434] text-white text-xs sm:text-sm font-black rounded-full py-1.5 px-3 sm:py-2 sm:px-6 hover:bg-red-600 transition-colors"
                    />
                  </div>
                </div>
                <div className="bg-white rounded-full p-3 sm:p-4 flex flex-col sm:flex-row justify-between items-center text-sm sm:text-base">
                  <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto">
                    <span className="font-black w-16 sm:w-24 truncate">ALERT 3</span>
                    <span className="font-black w-12 sm:w-20 text-center">ON</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-4 mt-2 sm:mt-0 w-full sm:w-auto">
                    <Button
                      text="EDIT"
                      onClick={() => {}}
                      className="bg-[#F23434] text-white text-xs sm:text-sm font-black rounded-full py-1.5 px-3 sm:py-2 sm:px-6 hover:bg-red-600 transition-colors"
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full">
              <div className="space-y-6">
                {/* Notifications Section */}
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-white mb-4">NOTIFICATIONS</h2>
                  <div className="space-y-3">
                    <div className="bg-black rounded-full px-4 sm:px-6 py-2 sm:py-3 flex justify-between items-center">
                      <span className="text-sm sm:text-xl font-black text-white truncate">E-MAIL ALERTS</span>
                      <Switch checked={notifications.emailAlerts} onChange={value => handleNotificationChange('emailAlerts', value)} size="small" />
                    </div>
                    <div className="bg-black rounded-full px-4 sm:px-6 py-2 sm:py-3 flex justify-between items-center">
                      <span className="text-sm sm:text-xl font-black text-white truncate">PUSH NOTIFICATIONS</span>
                      <Switch checked={notifications.pushNotifications} onChange={value => handleNotificationChange('pushNotifications', value)} size="small" />
                    </div>
                    <div className="bg-black rounded-full px-4 sm:px-6 py-2 sm:py-3 flex justify-between items-center">
                      <span className="text-sm sm:text-xl font-black text-white truncate">SMS ALERTS</span>
                      <Switch checked={notifications.smsAlerts} onChange={value => handleNotificationChange('smsAlerts', value)} size="small" />
                    </div>
                  </div>
                </div>

                {/* Account Settings Section */}
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-white mb-4">ACCOUNT SETTINGS</h2>
                  <div className="space-y-3">
                    <div className="bg-black rounded-full px-4 sm:px-6 py-2 sm:py-3 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                      <span className="text-base sm:text-xl font-black text-white mb-2 sm:mb-0 truncate">FULL NAME</span>
                      <EditText value={formData.fullName} onChange={e => handleInputChange('fullName', e.target.value)} className="bg-white text-[#F23434] text-sm sm:text-lg font-black rounded-full py-1 px-3 sm:py-2 sm:px-4 w-full sm:w-auto text-left" />
                    </div>
                    <div className="bg-black rounded-full px-4 sm:px-6 py-2 sm:py-3 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                      <span className="text-base sm:text-xl font-black text-white mb-2 sm:mb-0 truncate">E-MAIL</span>
                      <EditText value={formData.email} onChange={e => handleInputChange('email', e.target.value)} className="bg-white text-[#F23434] text-sm sm:text-lg font-black rounded-full py-1 px-3 sm:py-2 sm:px-4 w-full sm:w-auto text-left" />
                    </div>
                    <div className="bg-black rounded-full px-4 sm:px-6 py-2 sm:py-3 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                      <span className="text-base sm:text-xl font-black text-white mb-2 sm:mb-0 truncate">PHONE NUMBER</span>
                      <EditText value={formData.phoneNumber} onChange={e => handleInputChange('phoneNumber', e.target.value)} className="bg-white text-[#F23434] text-sm sm:text-lg font-black rounded-full py-1 px-3 sm:py-2 sm:px-4 w-full sm:w-auto text-left" />
                    </div>
                    <div className="bg-black rounded-full px-4 sm:px-6 py-2 sm:py-3 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                      <span className="text-base sm:text-xl font-black text-white mb-2 sm:mb-0 truncate">PASSWORD</span>
                      <EditText type="password" value={formData.password} onChange={e => handleInputChange('password', e.target.value)} className="bg-white text-[#F23434] text-sm sm:text-lg font-black rounded-full py-1 px-3 sm:py-2 sm:px-4 w-full sm:w-auto text-left" />
                    </div>
                    <div className="bg-black rounded-full px-4 sm:px-6 py-2 sm:py-3 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                      <span className="text-base sm:text-xl font-black text-white mb-2 sm:mb-0 truncate">CONFIRM PASSWORD</span>
                      <EditText type="password" value={formData.confirmPassword} onChange={e => handleInputChange('confirmPassword', e.target.value)} className="bg-white text-[#F23434] text-sm sm:text-lg font-black rounded-full py-1 px-3 sm:py-2 sm:px-4 w-full sm:w-auto text-left" />
                    </div>
                  </div>
                </div>

                {/* Save Button */}
                <div className="mt-6 sm:mt-8 flex justify-end">
                  <Button
                    text="SAVE"
                    onClick={handleSave}
                    className="bg-black text-white text-lg sm:text-xl font-black rounded-full py-2 px-6 sm:py-2 sm:px-8 hover:bg-gray-800 transition-colors"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <div style={{ marginTop: 'auto' }}>
        <Footer />
      </div>
    </div>
  );
}