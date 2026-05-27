'use client'
import React from 'react';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="h-full sm:bg-[url('/images/auth/bg-auth.png')] bg-cover bg-center">
      
      <div className="grid grid-cols-1 sm:grid-cols-2 h-screen">
        

        {/* left */}
        
        <div className='hidden h-full w-full sm:block' >
          <div className='h-full flex justify-center items-center'>
            <div className="bg-[url('/images/auth/logo.png')] absolute bg-no-repeat bg-center w-[40%] max-w-[480px] min-w-[300px] aspect-[17/9] bg-cover "></div>
          </div>
        </div>  
        
        {/* right */}
        <div className="h-full w-full">
          {children}
        </div>
      </div>
      
    </div>
  );
}