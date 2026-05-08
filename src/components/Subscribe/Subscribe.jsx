import { useState } from "react";
// import Aos from "aos";
// import 'aos/dist/aos.css'
// import { useEffect } from "react";

const Subscribe = () => {
    // useEffect(()=>{
    //     Aos.init({duration:2000})
    // },[])

    const [email, setEmail] = useState("");
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubscribe = async () => {
        if (!email) {
            setStatus("Please enter an email address.");
            return;
        }

        setLoading(true);
        setStatus("");

        try {
            const response = await fetch('/api/subscribers', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });

            let data = {};
            try {
                const contentType = response.headers.get("content-type");
                if (contentType && contentType.includes("application/json")) {
                    data = await response.json();
                }
            } catch (e) {
                console.warn("Failed to parse JSON response");
            }

            if (response.ok) {
                setStatus("Successfully subscribed!");
                setEmail("");
            } else {
                setStatus(data.error || "Subscription failed. Please check if backend is running.");
            }
        } catch (error) {
            console.error("Error subscribing:", error);
            setStatus("Network error. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div data-aos="zoom-in-down" className="bg-[#ED0B5A]">
            <div className="max-w-7xl mx-auto px-2 md:px-2 lg:px-2">
                <div className="grid grid-cols-1 md:grid-cols-6 gap-2 py-24">
                    <div className="text-center py-4 md:ml-3 col-span-2 lg:ml-0 md:text-left text-white">
                        <h1>Subscribe and Access the services</h1>
                        <h1 className="text-4xl font-bold">SUBSCRIBE US</h1>
                    </div>
                    <div className="flex flex-col justify-center md:items-end col-span-4">
                        <div className="flex w-full md:w-auto mt-4 md:mt-0">
                            <input
                                className="py-4 px-4 w-full md:w-96 rounded-l-full focus:outline-none text-black"
                                placeholder="Your Email Address"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <button
                                onClick={handleSubscribe}
                                disabled={loading}
                                className="text-brand bg-white px-6 py-4 border-l-2 font-semibold rounded-r-full hover:bg-gray-100 transition-colors disabled:opacity-75 disabled:cursor-not-allowed"
                            >
                                {loading ? "SUBSCRIBING..." : "SUBSCRIBE"}
                            </button>
                        </div>
                        {status && (
                            <p className={`mt-2 font-semibold ${status.includes("Success") ? 'text-green-300' : 'text-yellow-200'}`}>
                                {status}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Subscribe;