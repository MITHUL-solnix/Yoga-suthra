import { useEffect } from 'react';

const ProductDetailsModal = ({ product, onClose, onBuyNow }) => {
    if (!product) return null;

    const { title, dsc, price, img, discount, category } = product;
    // ... rest of the code ...
    // Note: I will use the actual file content for matching to ensure correctness


    // Calculate discounted price if applicable
    const originalPrice = Number(price);
    const discountValue = Number(discount) || 0;
    const finalPrice = Math.round(originalPrice - (originalPrice * discountValue / 100));

    // Close on escape key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm transition-opacity duration-300"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row transform transition-all scale-100 animate-fadeIn"
                onClick={e => e.stopPropagation()}
            >
                {/* Close Button Mobile */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 text-gray-500 bg-white/80 rounded-full hover:bg-gray-100 md:hidden"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Image Section */}
                <div className="w-full md:w-1/2 h-64 md:h-96 lg:h-auto bg-gray-100 relative">
                    {img ? (
                        <img
                            src={img}
                            alt={title}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-400">No Image Available</div>
                    )}
                    {discountValue > 0 && (
                        <div className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                            {discountValue}% OFF
                        </div>
                    )}
                </div>

                {/* Content Section */}
                <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col h-full overflow-y-auto">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wide text-indigo-500 uppercase bg-indigo-50 rounded-full mb-2">
                                {category || 'Product'}
                            </span>
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">{title}</h2>
                        </div>
                        {/* Close Button Desktop */}
                        <button
                            onClick={onClose}
                            className="hidden md:block p-2 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Price */}
                    <div className="flex items-end gap-3 mb-6">
                        {discountValue > 0 ? (
                            <>
                                <span className="text-3xl font-bold text-brand">₹{finalPrice}</span>
                                <span className="text-lg text-gray-400 line-through mb-1">₹{originalPrice}</span>
                            </>
                        ) : (
                            <span className="text-3xl font-bold text-brand">₹{originalPrice}</span>
                        )}
                    </div>

                    {/* Description */}
                    <div className="prose prose-sm text-gray-600 mb-8 flex-grow overflow-y-auto pr-2 custom-scrollbar">
                        <p className="whitespace-pre-line">{dsc}</p>
                    </div>

                    {/* Actions */}
                    <div className="mt-auto pt-4 border-t border-gray-100 flex gap-4">
                        <button
                            onClick={() => {
                                onBuyNow();
                                onClose();
                            }}
                            className="flex-1 bg-brand hover:bg-brand/90 text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand"
                        >
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsModal;
