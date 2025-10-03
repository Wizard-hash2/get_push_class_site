        // Basic calculator functions to work with the Malcolm script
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
                
                // Save to history if the Malcolm script functions exist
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
        
        // Connect history button after page loads
        document.addEventListener('DOMContentLoaded', function() {
            document.getElementById('history-btn').onclick = showHistory;
        });
