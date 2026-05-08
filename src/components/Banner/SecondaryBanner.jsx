import { Link } from 'react-router-dom';

const SecondaryBanner = ({ image, title, subtitle, buttonText, buttonLink }) => {
    return (
        <div className="relative w-full h-[40vh] md:h-[60vh] overflow-hidden">
            <img
                src={image}
                className="w-full h-full object-cover transition-transform duration-[10s] hover:scale-110"
                alt={title}
            />
            <div className="absolute inset-0 bg-black/40 backdrop-brightness-75 flex flex-col items-center justify-center text-center p-6">
                <div className="glass3d p-8 md:p-12 squircle max-w-4xl" data-aos="fade-up">
                    {subtitle && (
                        <h5 className="text-sm md:text-xl font-black tracking-[0.3em] text-white/80 mb-4 uppercase">
                            {subtitle}
                        </h5>
                    )}
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-none mb-8 uppercase">
                        {title}
                    </h1>
                    {buttonText && buttonLink && (
                        <Link
                            to={buttonLink}
                            className="px-10 py-4 rounded-full bg-brand text-white font-black hover:bg-brand-dark transition-all transform hover:scale-105 shadow-2xl shadow-brand/40"
                        >
                            {buttonText}
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SecondaryBanner;
