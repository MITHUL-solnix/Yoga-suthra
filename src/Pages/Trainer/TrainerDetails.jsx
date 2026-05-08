import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const TrainerDetails = () => {
    const { id } = useParams();
    const [trainer, setTrainer] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTrainer = async () => {
            try {
                const response = await fetch(`/api/trainers/${id}`);
                if (response.ok) {
                    const data = await response.json();
                    setTrainer(data);
                }
            } catch (error) {
                console.error("Error fetching trainer:", error);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchTrainer();
        }
    }, [id]);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[400px]">
                <span className="loading loading-spinner loading-lg text-brand"></span>
            </div>
        );
    }

    if (!trainer) {
        return (
            <div className="flex flex-col justify-center items-center min-h-[400px]">
                <h2 className="text-2xl font-bold text-gray-800">Trainer Not Found</h2>
                <Link to="/trainer" className="btn btn-outline btn-primary mt-4">Back to Trainers</Link>
            </div>
        );
    }

    // Format price
    const formattedPrice = trainer.price ? `₹${trainer.price} / session` : 'Contact for price';

    return (
        <div className="max-w-7xl mx-auto px-4 py-12 md:px-8">
            <Link to="/trainer" className="text-gray-500 hover:text-brand mb-8 inline-block flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
                Back to Trainers
            </Link>

            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-neutral-100 flex flex-col md:flex-row">
                {/* Image Section */}
                <div className="md:w-1/2 h-[400px] md:h-auto relative">
                    {trainer.img ? (
                        <img
                            src={trainer.img}
                            alt={trainer.name}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                            No Image Available
                        </div>
                    )}
                </div>

                {/* Details Section */}
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <div className="mb-6">
                        <span className="inline-block px-3 py-1 rounded-full bg-brand/10 text-brand font-semibold text-sm mb-2">
                            {trainer.role}
                        </span>
                        <h1 className="text-4xl font-bold text-gray-900 mb-2">{trainer.name}</h1>
                        <div className="text-2xl font-bold text-gray-700">{formattedPrice}</div>
                    </div>

                    <div className="divider"></div>

                    <div className="mb-8">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">About {trainer.name}</h3>
                        <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                            {trainer.description || "No description available for this trainer."}
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                            to="/booking"
                            className="flex-1 btn bg-brand text-white border-none hover:bg-brand-dark normal-case text-lg h-12 rounded-xl"
                        >
                            Book a Session
                        </Link>
                        {trainer.phone && (
                            <a
                                href={`tel:${trainer.phone}`}
                                className="flex-1 btn btn-outline border-brand text-brand hover:bg-brand hover:text-white normal-case text-lg h-12 rounded-xl"
                            >
                                Contact: {trainer.phone}
                            </a>
                        )}
                    </div>

                    {trainer.email && (
                        <div className="mt-4 text-center sm:text-left text-sm text-gray-500">
                            Email: <a href={`mailto:${trainer.email}`} className="text-brand hover:underline">{trainer.email}</a>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TrainerDetails;
