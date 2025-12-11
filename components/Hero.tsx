import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <div className="relative bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
          <svg
            className="hidden lg:block absolute right-0 inset-y-0 h-full w-48 text-white transform translate-x-1/2"
            fill="currentColor"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon points="50,0 100,0 50,100 0,100" />
          </svg>

          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="sm:text-center lg:text-left">
              <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                <span className="block xl:inline">Elevate your</span>{' '}
                <span className="block text-primary xl:inline">everyday Emotions</span>
              </h1>
              <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                Discover a curated collection of memes designed to bring joy and functionality to your daily routine. From tech to Political, all types of memes we have what you need.
              </p>
              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <button
                    onClick={onGetStarted}
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-indigo-700 md:py-4 md:text-lg transition-all"
                  >
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </button>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <button
                    onClick={onGetStarted} // Simplified for demo to also go to catalog
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary bg-indigo-100 hover:bg-indigo-200 md:py-4 md:text-lg transition-all"
                  >
                    View Meme Catalog
                  </button>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <img
          className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full"
          src="data:image/jpeg;base64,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"
          alt="Workspace setup with laptop and coffee"
        />
      </div>
    </div>
  );
};

export default Hero;
