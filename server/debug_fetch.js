async function fetchData() {
    try {
        const response = await fetch('http://localhost:4242/api/offerings?category=treatment');
        const data = await response.json();
        // Check first few items
        const targets = data.slice(0, 5);
        targets.forEach(item => {
            console.log("--------------------------------------------------");
            console.log(`TITLE: ${item.title}`);
            console.log(`LONG:  ${item.long_dsc ? item.long_dsc.substring(0, 30) + '...' : 'MISSING'}`);
        });
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

fetchData();
