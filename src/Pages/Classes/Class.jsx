import { useEffect, useState } from "react";
import Aos from "aos";
import "aos/dist/aos.css";

import ClassCard from "../../components/ClassCard/ClassCard";
import { classes as CLASSES } from "../../data/classes";

export default function Class() {
  useEffect(() => {
    Aos.init({ duration: 1000 });
  }, []);

  const [classes] = useState(CLASSES);
  const [services, setServices] = useState([]);
  const [treatments, setTreatments] = useState([]);

  // States for Services Section
  const [selectedService, setSelectedService] = useState("");
  const [serviceDuration, setServiceDuration] = useState("Weekly");

  // States for Treatments Section
  const [selectedTreatment, setSelectedTreatment] = useState("");
  const [treatmentDuration, setTreatmentDuration] = useState("Monthly");

  useEffect(() => {
    fetch("/services.json")
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch((err) => console.error(err));

    fetch("/treatments.json")
      .then((res) => res.json())
      .then((data) => setTreatments(data))
      .catch((err) => console.error(err));
  }, []);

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
          <h2 className="text-3xl font-extrabold text-neutral-800 mb-6 border-b pb-2">Services</h2>

          <div className="form-control w-full mb-4">
            <label className="label">
              <span className="label-text font-semibold text-lg">Choose a Service</span>
            </label>
            <select
              className="select select-bordered w-full text-base"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
            >
              <option value="" disabled>Select a service...</option>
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
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
              </select>
            </div>
          )}
        </div>

        {/* Treatments Section */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          <h2 className="text-3xl font-extrabold text-neutral-800 mb-6 border-b pb-2">Treatments</h2>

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
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Existing classes grid */}
      <div
        data-aos="zoom-in"
        className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-10"
      >
        {classes.map((cls) => (
          <ClassCard key={cls.id} cls={cls} />
        ))}
      </div>
    </div>
  );
}
