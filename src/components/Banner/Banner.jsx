

const Banner = () => {
    return (
        <div>
            <div className="carousel w-full h-[60vh] md:h-[80vh] overflow-hidden">
                <div id="slide1" className="carousel-item relative w-full group">
                    <img src={'https://i.ibb.co/znZWYMP/slider3.webp'} className="w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/30 backdrop-brightness-75 flex flex-col items-center justify-center text-center p-6">
                        <div className="glass3d p-8 md:p-12 squircle max-w-4xl">
                            <h5 className="text-sm md:text-xl font-black tracking-[0.3em] text-white/80 mb-4" data-aos="fade-down">8 EXCLUSIVE COLORS INTRODUCED</h5>
                            <h1 className="text-4xl md:text-7xl lg:text-8xl font-black text-white leading-none mb-8" data-aos="zoom-in">YOGA STRETCH <br /> <span className="text-brand">BANDS</span></h1>
                            <button className="px-10 py-4 rounded-full bg-brand text-white font-black hover:bg-brand-dark transition-all transform hover:scale-105 shadow-2xl shadow-brand/40">EXPLORE COLLECTION</button>
                        </div>
                    </div>
                    <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                        <a href="#slide3" className="btn btn-circle bg-white/20 border-none backdrop-blur-md text-white hover:bg-white/40">❮</a>
                        <a href="#slide2" className="btn btn-circle bg-white/20 border-none backdrop-blur-md text-white hover:bg-white/40">❯</a>
                    </div>
                </div>
                <div id="slide2" className="carousel-item relative w-full group">
                    <img src={'https://i.ibb.co/pXcWsRy/slider.webp'} className="w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/30 backdrop-brightness-75 flex flex-col items-center justify-center text-center p-6">
                        <div className="glass3d p-8 md:p-12 squircle max-w-4xl">
                            <h5 className="text-sm md:text-xl font-black tracking-[0.3em] text-white/80 mb-4">BUY TWO AND GET ONE FREE</h5>
                            <h1 className="text-4xl md:text-7xl lg:text-8xl font-black text-white leading-none mb-8">PREMIUM <br /> <span className="text-brand">YOGA MATS</span></h1>
                            <button className="px-10 py-4 rounded-full bg-brand text-white font-black hover:bg-brand-dark transition-all transform hover:scale-105 shadow-2xl shadow-brand/40">SHOP NOW</button>
                        </div>
                    </div>
                    <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                        <a href="#slide1" className="btn btn-circle bg-white/20 border-none backdrop-blur-md text-white hover:bg-white/40">❮</a>
                        <a href="#slide3" className="btn btn-circle bg-white/20 border-none backdrop-blur-md text-white hover:bg-white/40">❯</a>
                    </div>
                </div>
                <div id="slide3" className="carousel-item relative w-full group">
                    <img src={'https://i.ibb.co/pz4Y4Pd/slider2.webp'} className="w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/30 backdrop-brightness-75 flex flex-col items-center justify-center text-center p-6">
                        <div className="glass3d p-8 md:p-12 squircle max-w-4xl">
                            <h5 className="text-sm md:text-xl font-black tracking-[0.3em] text-white/80 mb-4">YOGA PRESENTS</h5>
                            <h1 className="text-4xl md:text-7xl lg:text-8xl font-black text-white leading-none mb-8">FITNESS <br /> <span className="text-brand">ACCESSORIES</span></h1>
                            <button className="px-10 py-4 rounded-full bg-brand text-white font-black hover:bg-brand-dark transition-all transform hover:scale-105 shadow-2xl shadow-brand/40">VIEW ACCESSORIES</button>
                        </div>
                    </div>
                    <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                        <a href="#slide2" className="btn btn-circle bg-white/20 border-none backdrop-blur-md text-white hover:bg-white/40">❮</a>
                        <a href="#slide1" className="btn btn-circle bg-white/20 border-none backdrop-blur-md text-white hover:bg-white/40">❯</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;