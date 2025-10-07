'use client';

import { twMerge } from 'tailwind-merge';

const PageTitle = ({ children, className }) => {
  return (
    <h1 className={twMerge('text-white text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-center', className)}>
      {children}
    </h1>
  )
}

export default PageTitle



