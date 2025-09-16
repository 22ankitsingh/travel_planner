import React from 'react';
import { Button } from '../ui/button';
import { Link } from 'react-router-dom';

function Hero() {
  return (
    <div className='flex flex-col items-center mx-4 md:mx-16 lg:mx-56 gap-6 md:gap-9'>
      <h1 className='text-3xl md:text-4xl lg:text-[50px] font-extrabold text-center mt-8 md:mt-16'>
        <span className='text-[#f56551]'>Discover Your Next Adventure with AI</span>: Personalized at Your Fingertips
      </h1>
      <p className='text-base md:text-lg lg:text-xl text-gray-500 text-center'>
        Your Personalized trip planner and travel curator, creating custom itineraries tailored to your interests and budget
      </p>
      <Link to={'/create-trip'}>
        <Button className='mt-4 md:mt-5 mb-4 md:mb-5'>Get Started, It's Free</Button>
      </Link>
      <img src="/landing.png" alt="Landing" className='w-full max-w-[400px] mt-8 md:mt-20 mb-8 md:mb-20' />
    </div>
  );
}

export default Hero;
