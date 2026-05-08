import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Aos from "aos";
import "aos/dist/aos.css";

import ClassCard from "../../components/ClassCard/ClassCard";


export default function Class() {
  useEffect(() => {
    Aos.init({ duration: 1000 });
  }, []);


  const navigate = useNavigate();

  const [services, setServices] = useState([]);
  const [treatments, setTreatments] = useState([]);

  // States for Services Section
  const [selectedService, setSelectedService] = useState("");
  const [serviceDuration, setServiceDuration] = useState("Weekly");

  // States for Treatments Section
  const [selectedTreatment, setSelectedTreatment] = useState("");
  const [treatmentDuration, setTreatmentDuration] = useState("Monthly");

  useEffect(() => {
    fetch("/api/offerings?category=service")
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch((err) => console.error(err));

    fetch("/api/offerings?category=treatment")
      .then((res) => res.json())
      .then((data) => setTreatments(data))
      .catch((err) => console.error(err));
  }, []);

  const getPriceMultiplier = (duration) => {
    switch (duration) {
      case "Day": return 1;
      case "Weekly": return 7;
      case "Monthly": return 30;
      default: return 1;
    }
  };

  const calculatePrice = (basePrice, duration) => {
    if (!basePrice) return null;
    const multiplier = getPriceMultiplier(duration);
    return basePrice * multiplier;
  };

  return (
    <div className="max-w-7xl mx-auto my-8 px-4">
      <h1
        data-aos="flip-up"
        className="text-4xl font-extrabold text-center my-8 text-brand"
      >
        CLASSES
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {/* Services Section */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          <h2 className="text-3xl font-extrabold text-orange-400 mb-6 border-b pb-2">Services</h2>

          <div className="form-control w-full mb-4">
            <label className="label">
              <span className="label-text font-semibold text-lg">Choose a Service</span>
            </label>
            <select
              className="select select-bordered w-full text-base"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
            >
              <option value="" disabled >Select a service...</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>{s.title}</option>
              ))}
            </select>
          </div>

          {selectedService && (
            <div className="form-control w-full fade-in">
              <label className="label">
                <span className="label-text font-semibold text-lg">Duration</span>
              </label>
              <select
                className="select select-bordered w-full text-base"
                value={serviceDuration}
                onChange={(e) => setServiceDuration(e.target.value)}
              >
                <option value="Day">Day</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
              </select>

              {/* Selected Service Details */}
              {(() => {
                const service = services.find(s => s.id == selectedService);
                if (!service) return null;
                const finalPrice = calculatePrice(service.price, serviceDuration);

                return (
                  <div className="mt-6 p-4 border rounded-xl bg-gray-50">
                    <img
                      src={service.img}
                      alt={service.title}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                    <h3 className="font-bold text-xl text-brand">{service.title}</h3>
                    <p className="text-gray-600 mt-2 text-sm">{service.dsc}</p>
                    <div className="mt-4 flex justify-between items-center">
                      <span className="font-bold text-lg text-green-600">
                        {finalPrice ? `₹${finalPrice} (${serviceDuration})` : 'Price on Request'}
                      </span>
                      <button
                        onClick={() => navigate(`/booking?type=service&id=${selectedService}`)}
                        className="btn btn-primary bg-[#ED0B5A] border-none text-white hover:bg-pink-700"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </div>

        {/* Treatments Section */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          <h2 className="text-3xl font-extrabold text-orange-400 mb-6 border-b pb-2">Treatments</h2>

          <div className="form-control w-full mb-4">
            <label className="label">
              <span className="label-text font-semibold text-lg">Choose a Treatment</span>
            </label>
            <select
              className="select select-bordered w-full text-base"
              value={selectedTreatment}
              onChange={(e) => setSelectedTreatment(e.target.value)}
            >
              <option value="" disabled>Select a treatment...</option>
              {treatments.map((t) => (
                <option key={t.id} value={t.id}>{t.title}</option>
              ))}
            </select>
          </div>

          {selectedTreatment && (
            <div className="form-control w-full fade-in">
              <label className="label">
                <span className="label-text font-semibold text-lg">Duration</span>
              </label>
              <select
                className="select select-bordered w-full text-base"
                value={treatmentDuration}
                onChange={(e) => setTreatmentDuration(e.target.value)}
              >
                <option value="Day">Day</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
              </select>

              {/* Selected Treatment Details */}
              {(() => {
                const treatment = treatments.find(t => t.id == selectedTreatment);
                if (!treatment) return null;
                const finalPrice = calculatePrice(treatment.price, treatmentDuration);

                return (
                  <div className="mt-6 p-4 border rounded-xl bg-gray-50">
                    <img
                      src={treatment.img}
                      alt={treatment.title}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                    <h3 className="font-bold text-xl text-brand">{treatment.title}</h3>
                    <p className="text-gray-600 mt-2 text-sm">{treatment.dsc}</p>
                    <div className="mt-4 flex justify-between items-center">
                      <span className="font-bold text-lg text-green-600">
                        {finalPrice ? `₹${finalPrice} (${treatmentDuration})` : 'Price on Request'}
                      </span>
                      <button
                        onClick={() => navigate(`/booking?type=treatment&id=${selectedTreatment}`)}
                        className="btn btn-primary bg-[#ED0B5A] border-none text-white hover:bg-pink-700"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      </div>

      {/* Existing classes grid */}
      {/* Dynamic Classes Grid (2 Services + 2 Treatments) */}
      <div
        className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-10"
      >
        {/* First 2 Services */}
        {services.slice(0, 2).map((s) => (
          <ClassCard
            key={`service-${s.id}`}
            cls={{
              id: s.id,
              name: s.title,
              subtitle: s.dsc,
              image: s.img,
              price: s.price ? `₹${s.price}` : 'Price on Request',
              link: `/booking?type=service&id=${s.id}` // Link to booking calendar with service type
            }}
          />
        ))}

        {/* First 2 Treatments */}
        {treatments.slice(0, 2).map((t) => (
          <ClassCard
            key={`treatment-${t.id}`}
            cls={{
              id: t.id,
              name: t.title,
              subtitle: t.dsc,
              image: t.img,
              price: t.price ? `₹${t.price}` : 'Price on Request',
              link: `/booking?type=treatment&id=${t.id}` // Link to booking calendar with treatment type
            }}
          />
        ))}
      </div>
    </div>
  );
}
