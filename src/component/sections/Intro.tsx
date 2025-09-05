import React from 'react';

const Intro: React.FC = () => {
    return (
        <section className='bg-black text-white px-6 py-20 text-center space-y-6'>
            <div className='[&>h1]:text-4xl  md:[&>h1]:text-5xl  lg:[&>h1]:text-6xl [&>h1]:font-bold'>
                <h1>Take Control of Your Money in 2025!</h1>
                <h1>MoneyMap is built for people</h1>
                <h1>by the people</h1>
            </div>
            <p className='text-gray-400 md:text-lg text-xl'>Map your money. Master your future.</p>
            <button className='py-4 px-8 bg-green-600 font-bold text-white text-center rounded-4xl mt-4'>Get started today</button>
        </section>
    );
};

export default Intro;