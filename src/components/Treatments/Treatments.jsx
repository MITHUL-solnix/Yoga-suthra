import { useEffect, useState } from "react";
import ServiceCard from "../serviceCrad/ServiceCard";
import Aos from "aos";
import 'aos/dist/aos.css';

const Treatments = () => {
    useEffect(() => {
        Aos.init({ duration: 2000 });
    }, []);

    const [treatmentsData, setTreatmentsData] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const visibleCount = 3;

    useEffect(() => {
        fetch('/api/offerings?category=treatment')
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setTreatmentsData(data);
                } else {
                    console.error('API did not return an array:', data);
                    setTreatmentsData([]);
                }
            })
            .catch(err => {
                console.error('Error fetching treatments:', err);
                setTreatmentsData([]);
            });
    }, []);

    const handlePrev = () => {
        setCurrentIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : 0));
    };

    const handleNext = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex + visibleCount < treatmentsData.length ? prevIndex + 1 : prevIndex
        );
    };

    const isPrevDisabled = currentIndex === 0;
    const isNextDisabled = currentIndex + visibleCount >= treatmentsData.length;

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

                <h1 className="text-4xl font-bold">OUR TREATMENTS</h1>
                <p className="text-lg text-gray-500 mt-5">
                    Discover our range of natural and holistic treatments designed to <br />
                    restore balance and harmony.
                </p>
            </div>

            <div className="relative">
                {/* Carousel Content */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 overflow-hidden transition-all duration-500 ease-in-out">
                    {treatmentsData.slice(currentIndex, currentIndex + visibleCount).map(treatment => (
                        <ServiceCard key={treatment.id} service={treatment} customLink={`/treatmentDetail/${treatment.id}`} />
                    ))}
                </div>

                {/* Navigation Buttons */}
                <div className="absolute flex justify-between transform -translate-y-1/2 left-0 right-0 top-1/2 pointer-events-none">
                    <button
                        onClick={handlePrev}
                        disabled={isPrevDisabled}
                        className={`btn btn-circle btn-sm md:btn-md bg-white shadow-lg pointer-events-auto ${isPrevDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-200'}`}
                        style={{ transform: 'translateX(-50%)' }}
                    >
                        ❮
                    </button>
                    <button
                        onClick={handleNext}
                        disabled={isNextDisabled}
                        className={`btn btn-circle btn-sm md:btn-md bg-white shadow-lg pointer-events-auto ${isNextDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-200'}`}
                        style={{ transform: 'translateX(50%)' }}
                    >
                        ❯
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Treatments;
