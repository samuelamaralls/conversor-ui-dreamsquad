document.getElementById('convertBtn').addEventListener('click', function() {
    const celsiusInput = document.getElementById('celsius');
    const resultElement = document.getElementById('result');

    const celsius = parseFloat(celsiusInput.value);

    if (isNaN(celsius)) {
        resultElement.textContent = "Por favor, insira um número válido.";
        resultElement.style.color = 'red';
    } else {
        const fahrenheit = (celsius * 9/5) + 32;
        resultElement.textContent = `${celsius}°C é igual a ${fahrenheit.toFixed(2)}°F`;
        resultElement.style.color = '#333';
    }
});
