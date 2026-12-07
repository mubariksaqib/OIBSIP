function convertTemp() {
    let inputValue = document.getElementById('tempInput').value;
    let unit = document.getElementById('unitSelect').value;
    let resultBox = document.getElementById('resultBox');
    let weatherBg = document.getElementById('weather-bg');

    // Default reset
    document.body.style.backgroundColor = '#050810';
    weatherBg.innerHTML = ""; // Clear old emojis

    if (inputValue === '' || isNaN(inputValue)) {
        resultBox.innerHTML = "<p style='color: #ef4444;'>⚠️ Please enter a valid number!</p>";
        return;
    }

    let temp = parseFloat(inputValue);
    let c, f, k;

    if (unit === 'celsius' && temp < -273.15) {
        resultBox.innerHTML = "<p style='color: #ef4444;'>❌ Error: Temp cannot be below -273.15°C.</p>";
        return;
    } else if (unit === 'fahrenheit' && temp < -459.67) {
        resultBox.innerHTML = "<p style='color: #ef4444;'>❌ Error: Temp cannot be below -459.67°F.</p>";
        return;
    } else if (unit === 'kelvin' && temp < 0) {
        resultBox.innerHTML = "<p style='color: #ef4444;'>❌ Error: Kelvin cannot be negative.</p>";
        return;
    }

    if (unit === 'celsius') {
        c = temp;
        f = (temp * 9/5) + 32;
        k = temp + 273.15;
    } else if (unit === 'fahrenheit') {
        c = (temp - 32) * 5/9;
        f = temp;
        k = c + 273.15;
    } else if (unit === 'kelvin') {
        k = temp;
        c = temp - 273.15;
        f = (c * 9/5) + 32;
    }

    resultBox.innerHTML = `
        <p>🌡️ <strong style="color: #60a5fa;">Celsius:</strong> ${c.toFixed(2)} °C</p>
        <p>🔥 <strong style="color: #f97316;">Fahrenheit:</strong> ${f.toFixed(2)} °F</p>
        <p>❄️ <strong style="color: #38bdf8;">Kelvin:</strong> ${k.toFixed(2)} K</p>
    `;

    // ================= BACKGROUND & EMOJI LOGIC =================
    let emojiPattern = "";
    let emojiCount = 100; // Poore background mein 100 emojis phail jayenge

    if (c >= 35) {
        document.body.style.backgroundColor = '#450a0a';
        emojiPattern = "☀️";
        resultBox.style.color = '#f8fafc';
    } else if (c >= 20) {
        document.body.style.backgroundColor = '#1c1006';
        emojiPattern = "🌤️";
        resultBox.style.color = '#f8fafc';
    } else if (c >= 10) {
        document.body.style.backgroundColor = '#0f172a';
        emojiPattern = "☁️";
        resultBox.style.color = '#f8fafc';
    } else if (c >= 0) {
        document.body.style.backgroundColor = '#082f49';
        emojiPattern = "🌧️";
        resultBox.style.color = '#f8fafc';
    } else {
        document.body.style.backgroundColor = '#e0f2fe';
        emojiPattern = "❄️";
        resultBox.style.color = '#000';
    }

    // Generate emojis for the grid
    let emojisHTML = "";
    for (let i = 0; i < emojiCount; i++) {
        emojisHTML += `<span>${emojiPattern}</span>`;
    }
    weatherBg.innerHTML = emojisHTML;
}
