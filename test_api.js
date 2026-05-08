async function test() {
    try {
        const res = await fetch('http://localhost:4242/api/offerings?category=service');
        const text = await res.text();
        console.log("Status:", res.status);
        console.log("Response Text:", text);
    } catch (e) {
        console.error("Error:", e);
    }
}
test();
