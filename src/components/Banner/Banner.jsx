import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const Banner = () => {
    const [currentSlide, setCurrentSlide] = useState(1);
    const totalSlides = 5;
    const carouselRef = useRef(null);

    const goToSlide = (slideNum) => {
        setCurrentSlide(slideNum);
        const carousel = carouselRef.current;
        if (carousel) {
            const slideEl = carousel.querySelector(`#slide${slideNum}`);
            if (slideEl) {
                carousel.scrollTo({ left: slideEl.offsetLeft, behavior: 'smooth' });
            }
        }
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => {
                const next = prev === totalSlides ? 1 : prev + 1;
                const carousel = carouselRef.current;
                if (carousel) {
                    const slideEl = carousel.querySelector(`#slide${next}`);
                    if (slideEl) {
                        carousel.scrollTo({ left: slideEl.offsetLeft, behavior: 'smooth' });
                    }
                }
                return next;
            });
        }, 5000);

        return () => clearInterval(interval);
    }, [currentSlide]); // DEPENDENCY ADDED: restarting the timer when a user clicks

    return (
        <div>
            <div ref={carouselRef} className="carousel w-full h-[60vh] md:h-[80vh] overflow-hidden">
                <div id="slide1" className="carousel-item relative w-full h-full group">
                    <img src={'https://i.ibb.co/znZWYMP/slider3.webp'} className="w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/30 backdrop-brightness-75 flex flex-col items-center justify-center text-center p-6">
                        <div className="glass3d p-8 md:p-12 squircle max-w-4xl">
                            <h5 className="text-sm md:text-xl font-black tracking-[0.3em] text-white/80 mb-4" data-aos="fade-down">8 EXCLUSIVE COLORS INTRODUCED</h5>
                            <h1 className="text-4xl md:text-7xl lg:text-8xl font-black text-white leading-none mb-8" data-aos="zoom-in">YOGA STRETCH <br /> <span className="text-brand">BANDS</span></h1>
                            <Link to="/shop#accessories" className="px-10 py-4 rounded-full bg-brand text-white font-black hover:bg-brand-dark transition-all transform hover:scale-105 shadow-2xl shadow-brand/40">EXPLORE COLLECTION</Link>
                        </div>
                    </div>
                    <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => goToSlide(5)} className="btn btn-circle bg-white/20 border-none backdrop-blur-md text-white hover:bg-white/40">❮</button>
                        <button onClick={() => goToSlide(2)} className="btn btn-circle bg-white/20 border-none backdrop-blur-md text-white hover:bg-white/40">❯</button>
                    </div>
                </div>
                <div id="slide2" className="carousel-item relative w-full h-full group">
                    <img src={'https://i.ibb.co/pXcWsRy/slider.webp'} className="w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/30 backdrop-brightness-75 flex flex-col items-center justify-center text-center p-6">
                        <div className="glass3d p-8 md:p-12 squircle max-w-4xl">
                            <h5 className="text-sm md:text-xl font-black tracking-[0.3em] text-white/80 mb-4">BUY TWO AND GET ONE FREE</h5>
                            <h1 className="text-4xl md:text-7xl lg:text-8xl font-black text-white leading-none mb-8">PREMIUM <br /> <span className="text-brand">YOGA MATS</span></h1>
                            <Link to="/shop#accessories" className="px-10 py-4 rounded-full bg-brand text-white font-black hover:bg-brand-dark transition-all transform hover:scale-105 shadow-2xl shadow-brand/40">SHOP NOW</Link>
                        </div>
                    </div>
                    <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => goToSlide(1)} className="btn btn-circle bg-white/20 border-none backdrop-blur-md text-white hover:bg-white/40">❮</button>
                        <button onClick={() => goToSlide(3)} className="btn btn-circle bg-white/20 border-none backdrop-blur-md text-white hover:bg-white/40">❯</button>
                    </div>
                </div>
                <div id="slide3" className="carousel-item relative w-full h-full group">
                    <img src={'https://i.ibb.co/pz4Y4Pd/slider2.webp'} className="w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/30 backdrop-brightness-75 flex flex-col items-center justify-center text-center p-6">
                        <div className="glass3d p-8 md:p-12 squircle max-w-4xl">
                            <h5 className="text-sm md:text-xl font-black tracking-[0.3em] text-white/80 mb-4">YOGA PRESENTS</h5>
                            <h1 className="text-4xl md:text-7xl lg:text-8xl font-black text-white leading-none mb-8">FITNESS <br /> <span className="text-brand">ACCESSORIES</span></h1>
                            <Link to="/shop#accessories" className="px-10 py-4 rounded-full bg-brand text-white font-black hover:bg-brand-dark transition-all transform hover:scale-105 shadow-2xl shadow-brand/40">VIEW ACCESSORIES</Link>
                        </div>
                    </div>
                    <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => goToSlide(2)} className="btn btn-circle bg-white/20 border-none backdrop-blur-md text-white hover:bg-white/40">❮</button>
                        <button onClick={() => goToSlide(4)} className="btn btn-circle bg-white/20 border-none backdrop-blur-md text-white hover:bg-white/40">❯</button>
                    </div>
                </div>
                <div id="slide4" className="carousel-item relative w-full h-full group">
                    <img src={'/images/International yoga day vector illustration.jpg'} className="w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/30 backdrop-brightness-75 flex flex-col items-center justify-center text-center p-6">
                        <div className="glass3d shadow-[inset_0px_0px_15px_rgba(237,11,90,0.4),_0px_0px_30px_rgba(237,11,90,0.2)] p-8 md:p-12 squircle max-w-4xl">
                            <h5 className="text-sm md:text-xl font-black tracking-[0.3em] text-white/80 mb-4">JOIN OUR SESSIONS</h5>
                            <h1 className="text-4xl md:text-7xl lg:text-8xl font-black text-white leading-none mb-8">YOGA <br /> <span className="text-brand">CLASSES</span></h1>
                            <Link to="/services" className="px-10 py-4 rounded-full bg-brand text-white font-black hover:bg-brand-dark transition-all transform hover:scale-105 shadow-2xl shadow-brand/40">VIEW CLASSES</Link>
                        </div>
                    </div>
                    <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => goToSlide(3)} className="btn btn-circle bg-white/20 border-none backdrop-blur-md text-white hover:bg-white/40">❮</button>
                        <button onClick={() => goToSlide(5)} className="btn btn-circle bg-white/20 border-none backdrop-blur-md text-white hover:bg-white/40">❯</button>
                    </div>
                </div>
                <div id="slide5" className="carousel-item relative w-full h-full group">
                    <img src={'/images/download (1).jpg'} className="w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/30 backdrop-brightness-75 flex flex-col items-center justify-center text-center p-6">
                        <div className="glass3d shadow-[inset_0px_0px_15px_rgba(237,11,90,0.4),_0px_0px_30px_rgba(237,11,90,0.2)] p-8 md:p-12 squircle max-w-4xl">
                            <h5 className="text-sm md:text-xl font-black tracking-[0.3em] text-white/80 mb-4" data-aos="fade-down">RESTORE BALANCE</h5>
                            <h1 className="text-4xl md:text-7xl lg:text-8xl font-black text-white leading-none mb-8" data-aos="zoom-in">HOLISTIC <br /> <span className="text-brand">TREATMENTS</span></h1>
                            <Link to="/treatments" className="px-10 py-4 rounded-full bg-brand text-white font-black hover:bg-brand-dark transition-all transform hover:scale-105 shadow-2xl shadow-brand/40">EXPLORE TREATMENTS</Link>
                        </div>
                    </div>
                    <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => goToSlide(4)} className="btn btn-circle bg-white/20 border-none backdrop-blur-md text-white hover:bg-white/40">❮</button>
                        <button onClick={() => goToSlide(1)} className="btn btn-circle bg-white/20 border-none backdrop-blur-md text-white hover:bg-white/40">❯</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;