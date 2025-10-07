'use client';
import { useState } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Button from '@/components/ui/Button';
import EditText from '@/components/ui/EditText';
import Link from 'next/link';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  return (
    <div className="relative w-full min-h-screen bg-[#F23434] font-poppins">
      <Header />
      <main className="flex items-center justify-center min-h-screen pt-24 sm:pt-32 pb-20">
        <div className="w-full max-w-sm sm:max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-black rounded-3xl p-6 sm:p-8 text-center">
            <h1 className="text-2xl sm:text-2xl font-black text-white leading-tight mb-6 sm:mb-8">
              SIGN UP
            </h1>
            <form className="space-y-4 sm:space-y-6">
              <EditText
                type="email"
                placeholder="E-MAIL"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white text-[#F23434] text-base sm:text-lg font-black rounded-full py-2.5 px-5 sm:py-3 sm:px-6 w-full text-left"
              />
              <EditText
                type="password"
                placeholder="PASSWORD"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-white text-[#F23434] text-base sm:text-lg font-black rounded-full py-2.5 px-5 sm:py-3 sm:px-6 w-full text-left"
              />
              <EditText
                type="password"
                placeholder="CONFIRM PASSWORD"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="bg-white text-[#F23434] text-base sm:text-lg font-black rounded-full py-2.5 px-5 sm:py-3 sm:px-6 w-full text-left"
              />
              <Button
                text="SIGN UP"
                type="submit"
                className="bg-[#F23434] text-white text-xl sm:text-2xl font-black rounded-full py-2.5 px-10 sm:py-3 sm:px-12 w-full"
              />
            </form>
            <p className="text-white mt-4 sm:mt-6 text-sm sm:text-base">
              Already have an account?{' '}
              <Link href="/login" className="font-bold underline">
                Log In
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}