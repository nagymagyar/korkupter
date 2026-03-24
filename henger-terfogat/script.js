function CylinderVolumeCalculator(radius, height) {
    if (radius < 0 || height < 0) {
        throw new Error("Értékek nem lehetnek negatívak!");
    }
    
    const pi = Math.PI;
    const volume = pi * Math.pow(radius, 2) * height;
    
    return Math.round(volume * 100) / 100;
}

document.addEventListener('DOMContentLoaded', function() {
    const calculateBtn = document.getElementById('calculateBtn');
    const radiusInput = document.getElementById('radius');
    const heightInput = document.getElementById('height');
    const resultElement = document.getElementById('result');
    
    calculateBtn.addEventListener('click', function() {
        try {
            const radius = parseFloat(radiusInput.value);
            const height = parseFloat(heightInput.value);
            
            if (isNaN(radius) || isNaN(height)) {
                resultElement.textContent = 'Adj meg számokat!';
                resultElement.style.color = 'red';
                return;
            }
            
            const volume = CylinderVolumeCalculator(radius, height);
            
            resultElement.innerHTML = `${volume} cm³`;
            resultElement.style.color = 'green';
            
        } catch (error) {
            resultElement.textContent = error.message;
            resultElement.style.color = 'red';
        }
    });
    
    [radiusInput, heightInput].forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calculateBtn.click();
            }
        });
    });
});
