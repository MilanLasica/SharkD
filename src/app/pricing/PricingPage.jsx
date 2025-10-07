'use client';
import { useState } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Button from '@/components/ui/Button';
import Image from 'next/image';
import PageTitle from '@/components/ui/PageTitle';

export default function PricingPage() {
  const subscriptionPlans = [
    {
      id: 'basic',
      price: '$10',
      period: '/month',
      title: 'Basic',
      subtitle: 'Perfect for casual fans',
      notifications: '75',
      features: [
        { text: 'Email & SMS alerts', included: true },
        { text: 'Up to 75 notifications/month', included: true },
        { text: 'Weekly newsletter', included: true },
        { text: 'Basic game statistics', included: true },
        { text: 'VIP community access', included: false },
        { text: 'Priority support', included: false }
      ]
    },
    {
      id: 'pro',
      price: '$100',
      period: '/month',
      title: 'Pro',
      subtitle: 'For dedicated sports enthusiasts',
      notifications: '750',
      popular: true,
      features: [
        { text: 'Email & SMS alerts', included: true },
        { text: 'Up to 750 notifications/month', included: true },
        { text: 'Daily newsletter', included: true },
        { text: 'Advanced game analytics', included: true },
        { text: 'VIP community access', included: true },
        { text: 'Priority support', included: true }
      ]
    },
    {
      id: 'high-roller',
      price: '$1,000',
      period: '/month',
      title: 'High Roller',
      subtitle: 'Ultimate sports experience',
      notifications: '∞',
      features: [
        { text: 'Email & SMS alerts', included: true },
        { text: 'Unlimited notifications', included: true },
        { text: 'Exclusive insider newsletter', included: true },
        { text: 'Premium analytics & insights', included: true },
        { text: 'VIP community access', included: true },
        { text: '24/7 dedicated support', included: true }
      ]
    }
  ];

  const handleBuyNow = (plan) => {
    console.log('Purchasing plan:', plan);
    // Handle subscription purchase
  };

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-[#F23434] to-[#d62d2d] font-poppins overflow-x-hidden">
      <Header />
      
      <main className="min-h-screen pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 lg:pb-24">
        {/* Make the pricing area full width by removing the max-w constraint */}
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-16">
          {/* Page Header */}
          <div className="mb-12 sm:mb-16 lg:mb-20 text-center">
            <PageTitle className="text-white mb-4">Choose Your Plan</PageTitle>
            <p className="text-white/90 text-lg sm:text-xl lg:text-2xl font-medium max-w-3xl mx-auto">
              Never miss a halftime alert. Select the perfect plan for your sports betting needs.
            </p>
          </div>

          {/* Pricing Cards - stretch full width, ensure equal heights */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-16">
            {subscriptionPlans.map((plan, index) => (
              <div 
                key={plan.id} 
                className={`relative bg-white rounded-2xl p-8 flex flex-col shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden ${
                  plan.popular ? 'lg:-mt-8 lg:z-10 border-4 border-[#14AE5C]' : ''
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#14AE5C] text-white px-6 py-2 rounded-full text-sm font-bold uppercase shadow-lg">
                    Most Popular
                  </div>
                )}

                {/* Plan Header */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                    {plan.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-6">
                    {plan.subtitle}
                  </p>
                  
                  {/* Price - constrain size to avoid huge overflow on very large screens */}
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl font-black text-gray-900 leading-none truncate">
                      {plan.price}
                    </span>
                    <span className="text-xl text-gray-600 ml-2">
                      {plan.period}
                    </span>
                  </div>
                </div>

                {/* Notification Count Badge */}
                <div className="bg-[#F23434]/10 rounded-xl p-4 mb-6 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-4xl font-black text-[#14AE5C]">
                      {plan.notifications}
                    </span>
                    <span className="text-lg font-bold text-gray-700">
                      Alerts
                    </span>
                  </div>
                </div>
                
                {/* Features List */}
                <div className="space-y-4 mb-8 flex-grow">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-1">
                        {feature.included ? (
                          <div className="w-5 h-5 rounded-full bg-[#14AE5C] flex items-center justify-center">
                            <svg className="w-3 h-3 text-white" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" viewBox="0 0 24 24" stroke="currentColor">
                              <path d="M5 13l4 4L19 7"></path>
                            </svg>
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center">
                            <svg className="w-3 h-3 text-gray-400" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                              <path d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                          </div>
                        )}
                      </div>
                      <span className={`text-base ${feature.included ? 'text-gray-700' : 'text-gray-400'}`}>
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>
                
                {/* Buy Button */}
                <Button
                  text="Get Started"
                  onClick={() => handleBuyNow(plan.id)}
                  className={`w-full text-lg font-bold rounded-xl py-4 transition-all duration-200 ${
                    plan.popular 
                      ? 'bg-[#F23434] text-white hover:bg-[#d62d2d] shadow-lg hover:shadow-xl' 
                      : 'bg-gray-900 text-white hover:bg-gray-800'
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}