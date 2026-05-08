import { useEffect, useMemo, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useSearchParams } from "react-router-dom";
import BookingConfirmationModal from "./BookingConfirmationModal";

const timeSlots = ["06:00", "07:00", "08:00", "09:00", "10:00", "17:00", "18:00", "19:00"];

const toDateKey = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const BookingCalendar = () => {
  const [searchParams] = useSearchParams();
  const [offerings, setOfferings] = useState([]);
  const [selectedOfferingId, setSelectedOfferingId] = useState(""); // Format: "type-id"
  const [selectedDate, setSelectedDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d;
  });
  const [selectedTime, setSelectedTime] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBooking, setIsBooking] = useState(false);

  const [duration, setDuration] = useState(() => {
    let raw = searchParams.get("duration");
    // Ensure casing is correct if user passes "day" instead of "Day"
    if (raw) {
      if (raw.toLowerCase() === "daily") raw = "Day";
      if (raw.toLowerCase() === "weekly") raw = "Week";
      if (raw.toLowerCase() === "monthly") raw = "Month";
      const capitalized = raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase();
      if (["Day", "Week", "Month"].includes(capitalized)) {
        return capitalized;
      }
    }
    return "Day";
  });

  const paramType = searchParams.get("type");
  const paramId = searchParams.get("id");

  useEffect(() => {
    fetch("/api/offerings")
      .then((res) => res.json())
      .then((data) => {
        const allOfferings = data.map((item) => ({
          ...item,
          type: item.category, // 'service' or 'treatment'
          uniqueId: `${item.category}-${item.id}`,
        }));
        setOfferings(allOfferings);

        // Pre-select based on URL params or default to first item
        if (paramType && paramId) {
          const targetId = `${paramType}-${paramId}`;
          const found = allOfferings.find((o) => o.uniqueId === targetId);
          if (found) {
            setSelectedOfferingId(targetId);
          } else if (allOfferings.length) {
            setSelectedOfferingId(allOfferings[0].uniqueId);
          }
        } else if (allOfferings.length) {
          setSelectedOfferingId(allOfferings[0].uniqueId);
        }
      })
      .catch((err) => console.error("Failed to fetch offerings:", err));
  }, [paramType, paramId]);

  const selectedOffering = useMemo(
    () => offerings.find((o) => o.uniqueId === selectedOfferingId),
    [offerings, selectedOfferingId]
  );

  const calculatePrice = (basePrice) => {
    if (!basePrice) return null;
    let multiplier = 1;
    if (duration === "Week") multiplier = 5; // 500 * 5 = 2500
    if (duration === "Month") multiplier = 16; // 500 * 16 = 8000
    return basePrice * multiplier;
  };

  const finalPrice = useMemo(
    () => (selectedOffering ? calculatePrice(selectedOffering.price) : null),
    [selectedOffering, duration]
  );

  const getEndDate = (start, durationType) => {
    const end = new Date(start);
    if (durationType === "Week") {
      end.setDate(end.getDate() + 6);
    } else if (durationType === "Month") {
      end.setDate(end.getDate() + 29);
    }
    return end;
  };

  const endDate = useMemo(() => getEndDate(selectedDate, duration), [selectedDate, duration]);
  const dateKey = useMemo(() => {
    const startStr = toDateKey(selectedDate);
    if (duration === "Day" || duration === "Daily") return startStr;
    const endStr = toDateKey(endDate);
    return `${startStr} to ${endStr}`;
  }, [selectedDate, endDate, duration]);

  const tileClassName = ({ date, view }) => {
    if (view === 'month') {
      // Check if date is within range [selectedDate, endDate]
      // We compare timestamps, stripping time portion just in case
      const dTime = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
      const sTime = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate()).getTime();
      const eTime = new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate()).getTime();

      if (dTime >= sTime && dTime <= eTime) {
        return 'highlight-range';
      }
    }
    return null;
  };

  const handleBook = () => {
    if (!selectedOffering || !selectedTime) return;
    setIsModalOpen(true);
  };

  const handleConfirmBooking = async (userDetails) => {
    setIsBooking(true);
    const booking = {
      serviceId: selectedOffering.id,
      serviceTitle: selectedOffering.title,
      serviceType: selectedOffering.type,
      dateKey, // Now contains range string if applicable
      startDate: toDateKey(selectedDate),
      endDate: toDateKey(endDate),
      time: selectedTime,
      duration,
      price: finalPrice,
      createdAt: new Date().toISOString(),
      user: userDetails
    };

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(booking),
      });

      if (response.ok) {
        // Save to local storage as fallback/history for user
        const prev = JSON.parse(localStorage.getItem("bookings") || "[]");
        localStorage.setItem("bookings", JSON.stringify([booking, ...prev]));

        setIsModalOpen(false);
        setSelectedTime("");
        alert("Booked successfully! You will receive a confirmation shortly.");
      } else {
        let errorMsg = 'Unknown error';
        try {
          const errorData = await response.json();
          errorMsg = errorData.error || errorMsg;
        } catch (e) {
          // If response is not JSON (e.g. 404 HTML), use status text
          errorMsg = `Server Error: ${response.status} ${response.statusText}. The server might not be running or needs a restart.`;
        }
        alert(`Booking failed: ${errorMsg}`);
      }
    } catch (error) {
      console.error("Booking error:", error);
      alert(`An error occurred while booking. Please try again. Details: ${error.message}`);
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-neutral-900">
          Schedule your session
        </h1>
        <p className="text-neutral-600 mt-3">
          Check out our availability and book the date and time that works for you
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Service + calendar */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <p className="text-sm font-semibold text-neutral-700">Choose a service or treatment</p>

          <select
            className="select select-bordered w-full mt-3"
            value={selectedOfferingId}
            onChange={(e) => {
              setSelectedOfferingId(e.target.value);
              setSelectedTime("");
            }}
          >
            <optgroup label="Services">
              {offerings.filter(o => o.type === 'service').map((s) => (
                <option key={s.uniqueId} value={s.uniqueId}>
                  {s.title}
                </option>
              ))}
            </optgroup>
            <optgroup label="Treatments">
              {offerings.filter(o => o.type === 'treatment').map((t) => (
                <option key={t.uniqueId} value={t.uniqueId}>
                  {t.title}
                </option>
              ))}
            </optgroup>
          </select>

          {selectedOffering?.img && (
            <img
              src={selectedOffering.img}
              alt={selectedOffering.title}
              className="w-full h-44 object-cover rounded-xl mt-5"
            />
          )}

          {selectedOffering && (
            <div className="mt-4">
              <div className="mb-3">
                <p className="text-sm font-semibold text-neutral-700 mb-1">Duration</p>
                <select
                  className="select select-bordered select-sm w-full"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                >
                  <option value="Day">Day</option>
                  <option value="Week">Week</option>
                  <option value="Month">Month</option>
                </select>
              </div>

              <div className="flex justify-between items-baseline mb-2">
                <h3 className="font-bold text-lg text-gray-800">{selectedOffering.title}</h3>
                <span className="text-xl font-bold text-[#ED0B5A]">
                  {finalPrice ? `₹${finalPrice}` : 'Price on Request'}
                </span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                {selectedOffering.dsc}
              </p>
            </div>
          )}

          <div className="mt-6">
            <p className="text-sm font-semibold text-neutral-700">Select a date</p>
            <div className="mt-3">
              <Calendar
                value={selectedDate}
                onChange={(d) => {
                  setSelectedDate(d);
                  setSelectedTime("");
                }}
                minDate={(() => {
                  const d = new Date();
                  d.setDate(d.getDate() + 1);
                  return d;
                })()}
                tileClassName={tileClassName}
              />
            </div>
            <p className="text-xs text-neutral-500 mt-3">Selected: {dateKey}</p>
          </div>
        </div>

        {/* Times */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-neutral-900">Available times</h2>
              <p className="text-sm text-neutral-600 mt-1">
                {selectedOffering ? selectedOffering.title : "Loading..."} • {dateKey}
              </p>
            </div>

            <button
              onClick={handleBook}
              disabled={!selectedTime || !selectedOffering}
              className="px-6 py-3 rounded-full font-bold bg-brand text-white disabled:opacity-40"
            >
              Book now
            </button>
          </div>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {timeSlots.map((t) => (
              <button
                key={t}
                onClick={() => setSelectedTime(t)}
                className={[
                  "border rounded-xl py-3 font-bold",
                  selectedTime === t
                    ? "bg-brand text-white border-brand"
                    : "bg-white text-neutral-800 hover:bg-neutral-50",
                ].join(" ")}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>
      <BookingConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmBooking}
        isBooking={isBooking}
        checkOutDetails={{
          serviceTitle: selectedOffering?.title,
          dateKey: dateKey,
          time: selectedTime,
          duration: duration,
          price: finalPrice
        }}
      />
    </div>
  );
};

export default BookingCalendar;
