import { useEffect, useState } from "react";
import Aos from "aos";
import "aos/dist/aos.css";

import TrainerCard from "../../components/TrainerCard/TrainerCard";
export default function Trainer() {
  const [trainers, setTrainers] = useState([]);

  useEffect(() => {
    Aos.init({ duration: 1000 });
    fetchTrainers();
  }, []);

  const fetchTrainers = async () => {
    try {
      const response = await fetch('/api/trainers');
      if (response.ok) {
        const data = await response.json();
        setTrainers(data);
      }
    } catch (error) {
      console.error("Error fetching trainers:", error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto my-8">
      <h1
        data-aos="flip-up"
        className="text-4xl font-extrabold text-center my-8 text-brand"
      >
        TRAINERS
      </h1>

      <div
        data-aos="zoom-in"
        className="grid grid-cols-1 md:grid-cols-4 gap-4 px-4"
      >
        {trainers.map((trainer) => (
          <TrainerCard key={trainer.id} trainer={trainer} />
        ))}
      </div>
    </div>
  );
}
