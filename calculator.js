        function appendToScreen(value) {
            const screen = document.getElementById('answer');
            screen.value += value;
        }
        
        function clearScreen() {
            document.getElementById('answer').value = '';
        }
        
        function deleteLast() {
            const screen = document.getElementById('answer');
            screen.value = screen.value.slice(0, -1);
        }
        
        function calculate() {
            const screen = document.getElementById('answer');
            try {
                const expression = screen.value.replace(/×/g, '*');
                const result = eval(expression);
                screen.value = result;
                
                
                if (typeof saveHistory === 'function') {
                    saveHistory(expression, result);
                }
            } catch (error) {
                screen.value = 'Error';
            }
        }
        
        function closeHistory() {
            document.getElementById('history-panel').classList.remove('show');
            document.querySelector('.overlay').classList.remove('show');
        }
        
        // Show history function
        function showHistory() {
            document.getElementById('history-panel').classList.add('show');
            document.querySelector('.overlay').classList.add('show');
        }

        function changeTheme(){
            const time = new Date().getHours();
            const body = document.body;
            
            if (time > 18 || time < 7) {
                // Dark theme for evening/night (6 PM to 7 AM)
                body.classList.add('dark-theme');
                body.classList.remove('light-theme');
                console.log('Dark theme applied - Current time: ' + time + ':00');
            } else {
                // Light theme for day time (7 AM to 6 PM)
                body.classList.add('light-theme');
                body.classList.remove('dark-theme');
                console.log('Light theme applied - Current time: ' + time + ':00');
            }
        }

        // Manual theme toggle function
        function toggleTheme() {
            const body = document.body;
            
            if (body.classList.contains('dark-theme')) {
                body.classList.remove('dark-theme');
                body.classList.add('light-theme');
                console.log('Switched to light theme manually');
            } else {
                body.classList.remove('light-theme');
                body.classList.add('dark-theme');
                console.log('Switched to dark theme manually');
            }
        }


        // SCIENTIFIC CALCULATOR FUNCTIONS
       

        let isScientificMode = false;
        let isDegreeMode = true; // true for degrees, false for radians

        // Toggle between basic and scientific calculator
        function toggleCalculatorMode() {
            const scientificButtons = document.getElementById('scientific-buttons');
            const toggleButton = document.getElementById('calc-mode-toggle');
            
            isScientificMode = !isScientificMode;
            
            if (isScientificMode) {
                scientificButtons.style.display = 'block';
                toggleButton.textContent = 'Basic Mode';
                console.log('Switched to Scientific Calculator Mode');
            } else {
                scientificButtons.style.display = 'none';
                toggleButton.textContent = 'Scientific Mode';
                console.log('Switched to Basic Calculator Mode');
            }
        }

        // Append scientific functions with proper formatting
        function appendFunction(func) {
            const screen = document.getElementById('answer');
            screen.value += func;
        }

        // Toggle between degrees and radians
        function toggleDegRad() {
            const button = document.getElementById('deg-rad-btn');
            isDegreeMode = !isDegreeMode;
            
            if (isDegreeMode) {
                button.textContent = 'DEG';
                button.style.background = 'linear-gradient(145deg, #ffc107, #e0a800)';
            } else {
                button.textContent = 'RAD';
                button.style.background = 'linear-gradient(145deg, #dc3545, #c82333)';
            }
            
            console.log('Angle mode:', isDegreeMode ? 'Degrees' : 'Radians');
        }

        // Calculate factorial
        function factorial() {
            const screen = document.getElementById('answer');
            const num = parseFloat(screen.value);
            
            if (num >= 0 && Number.isInteger(num) && num <= 170) {
                let result = 1;
                for (let i = 2; i <= num; i++) {
                    result *= i;
                }
                screen.value = result;
            } else {
                screen.value = 'Error';
            }
        }

        // Enhanced calculate function for scientific operations
        function calculate() {
            const screen = document.getElementById('answer');
            let expression = screen.value;
            
            try {
                // Replace mathematical constants
                expression = expression.replace(/π/g, Math.PI);
                expression = expression.replace(/e/g, Math.E);
                
                // Replace power operator
                expression = expression.replace(/\^/g, '**');
                
                // Handle trigonometric functions
                if (isDegreeMode) {
                    // Convert degrees to radians for trig functions
                    expression = expression.replace(/sin\(([^)]+)\)/g, (match, angle) => {
                        return `Math.sin(${angle} * Math.PI / 180)`;
                    });
                    expression = expression.replace(/cos\(([^)]+)\)/g, (match, angle) => {
                        return `Math.cos(${angle} * Math.PI / 180)`;
                    });
                    expression = expression.replace(/tan\(([^)]+)\)/g, (match, angle) => {
                        return `Math.tan(${angle} * Math.PI / 180)`;
                    });
                    
                    // Inverse trig functions (result in degrees)
                    expression = expression.replace(/asin\(([^)]+)\)/g, (match, value) => {
                        return `(Math.asin(${value}) * 180 / Math.PI)`;
                    });
                    expression = expression.replace(/acos\(([^)]+)\)/g, (match, value) => {
                        return `(Math.acos(${value}) * 180 / Math.PI)`;
                    });
                    expression = expression.replace(/atan\(([^)]+)\)/g, (match, value) => {
                        return `(Math.atan(${value}) * 180 / Math.PI)`;
                    });
                } else {
                    // Radians mode - use Math functions directly
                    expression = expression.replace(/sin\(/g, 'Math.sin(');
                    expression = expression.replace(/cos\(/g, 'Math.cos(');
                    expression = expression.replace(/tan\(/g, 'Math.tan(');
                    expression = expression.replace(/asin\(/g, 'Math.asin(');
                    expression = expression.replace(/acos\(/g, 'Math.acos(');
                    expression = expression.replace(/atan\(/g, 'Math.atan(');
                }
                
                // Replace other mathematical functions
                expression = expression.replace(/log\(/g, 'Math.log10(');
                expression = expression.replace(/ln\(/g, 'Math.log(');
                expression = expression.replace(/sqrt\(/g, 'Math.sqrt(');
                expression = expression.replace(/×/g, '*');
                
                const result = eval(expression);
                
                // Round to avoid floating point precision issues
                const roundedResult = Math.round(result * 1e12) / 1e12;
                screen.value = roundedResult;
                
                if (typeof saveHistory === 'function') {
                    saveHistory(screen.value, roundedResult);
                }
            } catch (error) {
                screen.value = 'Error';
                console.error('Calculation error:', error);
            }
        }

        // Auto-apply theme when page loads
        document.addEventListener('DOMContentLoaded', function() {
            changeTheme();
            document.getElementById('history-btn').onclick = showHistory;
            document.getElementById('theme-toggle').onclick = toggleTheme;
            document.getElementById('calc-mode-toggle').onclick = toggleCalculatorMode;
        });
