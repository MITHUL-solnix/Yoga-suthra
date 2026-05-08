import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const TreatmentDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [treatment, setTreatment] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`/api/offerings/${id}`)
            .then(res => res.json())
            .then(data => {
                setTreatment(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <div className="text-center my-20">Loading...</div>;
    }

    const { img, title, dsc, long_dsc } = treatment || {};

    return (
        <div className='max-w-7xl mx-auto my-5 px-4'>
            <h1 className="text-4xl font-extrabold text-center my-8 text-[#FF8B4B]">TREATMENT DETAILS</h1>
            <div className="card lg:card-side bg-base-100 shadow-xl md:my-32 ">
                <figure className="w-full md:w-1/2 overflow-hidden">
                    <img className='w-full h-full object-cover' src={img} alt={title || "Treatment"} />
                </figure>
                <div className="card-body w-full md:w-1/2">
                    <h2 className="card-title text-3xl font-bold text-gray-500 mb-2">{title}</h2>
                    {dsc && <p className="text-gray-600 italic mb-4">{dsc}</p>}
                    <p className='text-lg font-semibold text-orange-400 text-justify mb-4'>{long_dsc || dsc}</p>

                    <div className="card-actions justify-end mt-6">
                        <button
                            onClick={() => navigate(`/booking?type=treatment&id=${id}`)}
                            className="btn border text-white bg-[#ED0B5A] hover:bg-pink-700 px-8 py-3 text-lg font-bold"
                        >
                            Book Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TreatmentDetail;
