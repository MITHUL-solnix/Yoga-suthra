import { useEffect, useState } from "react";
import ServiceCard from "../serviceCrad/ServiceCard";
import Aos from "aos";
import 'aos/dist/aos.css';

const Services = () => {
  useEffect(() => {
    Aos.init({ duration: 2000 });
  }, []);

  const [servicesData, setServiceData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleCount = 3;

  useEffect(() => {
    fetch('/api/offerings?category=service')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setServiceData(data);
        } else {
          console.error('API did not return an array:', data);
          setServiceData([]);
        }
      })
      .catch(err => {
        console.error('Error fetching services:', err);
        setServiceData([]);
      });
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : 0));
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex + visibleCount < servicesData.length ? prevIndex + 1 : prevIndex
    );
  };

  const isPrevDisabled = currentIndex === 0;
  const isNextDisabled = currentIndex + visibleCount >= servicesData.length;

  return (
    <div className="max-w-7xl mx-auto px-4 relative">
      <div className="my-10 text-center">
        <div className="flex justify-center">
          <img
            src="/images/newyogasuthralogo.jpeg"
            alt="decor"
            className="w-40 h-auto"
          />
        </div>

        <h1 className="text-4xl font-bold">OUR SERVICES</h1>
        <p className="text-lg text-gray-500 mt-5">
          Talk to people you know who attend yoga classes regularly. They’ll probably have a <br />
          recommendation for a good instructor. If you don’t know anyone- call a local yoga studio and talk to the owner.
        </p>
      </div>

      <div className="relative">
        {/* Carousel Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 overflow-hidden transition-all duration-500 ease-in-out">
          {servicesData.slice(currentIndex, currentIndex + visibleCount).map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="absolute flex justify-between transform -translate-y-1/2 left-0 right-0 top-1/2 pointer-events-none"> {/* pointer-events-none to let clicks pass through center */}
          <button
            onClick={handlePrev}
            disabled={isPrevDisabled}
            className={`btn btn-circle btn-sm md:btn-md bg-white shadow-lg pointer-events-auto ${isPrevDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-200'}`}
            style={{ transform: 'translateX(-50%)' }} // Push slighty out
          >
            ❮
          </button>
          <button
            onClick={handleNext}
            disabled={isNextDisabled}
            className={`btn btn-circle btn-sm md:btn-md bg-white shadow-lg pointer-events-auto ${isNextDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-200'}`}
            style={{ transform: 'translateX(50%)' }} // Push slightly out
          >
            ❯
          </button>
        </div>
      </div>
    </div>
  );
};

export default Services;