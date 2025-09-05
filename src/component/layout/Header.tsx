'use client';

import React, { useState } from 'react';
import Logo from '../Logo';
import { Menu, X } from 'lucide-react'

const Header: React.FC = () => {
    const [menuVisible, setMenuVisible] = useState(false);

    return (
        <div>
            {/* Header Top */}
            <header className='flex justify-between items-center bg-black px-6 py-4 text-white font-extrabold'>
                <section className='flex items-center gap-6'>
                    <Logo />
                    <span className='hidden lg:flex items-center gap-6'>
                        <a href="#">Pricing</a>
                        <a href="#">Enterprise</a>
                        <a href="#">Contact Sales</a>
                    </span>
                </section>
                <section className='flex items-center gap-6'>
                    <span className='hidden lg:flex items-center gap-6'>
                        <a href='#' className='text-gray-400'>Log in</a>
                        <a href='#'>Contact Sales</a>
                    </span>
                    <a href='#' className='inline lg:hidden py-2 px-4 border border-white rounded-2xl'>Start free trial</a>
                    <a href='#' className='hidden lg:inline py-2 px-4 bg-green-600 rounded-2xl'>Start free trial</a>
                    <button className='lg:hidden cursor-pointer' onClick={() => setMenuVisible(!menuVisible)}>

                        {menuVisible ? <X /> : <Menu />}
                    </button>
                </section>
            </header>

            {/* Mobile Menu */}
            {menuVisible && (
                <div
                    className={`
                            fixed left-0 right-0 top-[72px] bottom-0 bg-white text-black font-extrabold 
                            p-4 lg:hidden flex flex-col gap-4 z-50 transition-all ease-in-out
                            [&>a]:border-b-2 [&>a]:pb-6 [&>a]:border-gray-200  
                             ${menuVisible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-8 pointer-events-none'
                        }`}
                    style={{
                        transitionProperty: 'opacity, transform',
                        transitionDuration: '10000ms', // 3 seconds
                        transitionDelay: '2000ms', // 2 seconds
                    }}
                >
                    <a href="#" className='block py-2'>Pricing</a>
                    <a href="#" className='block py-2'>Enterprise</a>
                    <a href="#" className='block py-2'>Log in</a>
                    <a href="#" className='block py-2'>Resources</a>
                    <div className='flex flex-col items-center gap-6 mt-22 border-t-2 pt-8 border-gray-200 w-full'>
                        <div className='flex flex-row justify-between w-full'>
                            <a href="#" className='block py-4 px-8 text-black border border-black text-center rounded-4xl'>Contact Sales</a>
                            <a href="#" className='block py-4 px-8 bg-green-600 text-white text-center rounded-4xl'>Start free trial</a>
                        </div>
                        <a href="#" className='text-gray-500'>Log in</a>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Header;