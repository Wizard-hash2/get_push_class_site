// Handle POST form submissions
function handlePostForm(formId, targetUrl) {
    var form = document.getElementById(formId);
    
    if (!form) {
        console.error("Form with ID '" + formId + "' not found");
        return;
    }
    
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent default form submission
        
        // Validate form before submission
        if (!validateForm(formId)) {
            return false;
        }
        
        // Collect form data
        var formData = new FormData(form);
        var data = {};
        
        for (var pair of formData.entries()) {
            data[pair[0]] = pair[1];
        }
        
        // Simulate POST request (since we don't have a backend)
        simulatePostRequest(data, targetUrl);
    });
}

/
function simulatePostRequest(data, targetUrl) {
    console.log("POST Data being sent:", data);
    
    // Show loading state
    showLoadingState();
    
    // Simulate server response delay
    setTimeout(function() {
        hideLoadingState();
        
        // Display success message
        displayPostResult(data, targetUrl);
        
        // In a real application, you would send data to server like this:
        /*
        fetch(targetUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(result => {
            console.log('Success:', result);
            displayPostResult(data, targetUrl);
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Error submitting form');
        });
        */
    }, 1000);
}

// Display POST form results
function displayPostResult(data, targetUrl) {
    var resultDiv = document.getElementById('post-result');
    
    if (!resultDiv) {
        resultDiv = document.createElement('div');
        resultDiv.id = 'post-result';
        resultDiv.style.cssText = `
            margin-top: 20px;
            padding: 15px;
            border: 1px solid #ddd;
            background: #f0f8ff;
            border-radius: 4px;
        `;
        document.body.appendChild(resultDiv);
    }
    
    var html = "<h3>POST Form Submitted Successfully!</h3>";
    html += "<p><strong>Target URL:</strong> " + targetUrl + "</p>";
    html += "<p><strong>Data sent via POST:</strong></p><ul>";
    
    for (var key in data) {
        if (key === 'password') {
            html += "<li><b>" + key + "</b>: [HIDDEN FOR SECURITY]</li>";
        } else {
            html += "<li><b>" + key + "</b>: " + data[key] + "</li>";
        }
    }
    
    html += "</ul>";
    html += "<p><em>Note: POST data is not visible in the URL (unlike GET)</em></p>";
    
    resultDiv.innerHTML = html;
    
    // Scroll to result
    resultDiv.scrollIntoView({ behavior: 'smooth' });
}

// Loading state functions
function showLoadingState() {
    var loadingDiv = document.createElement('div');
    loadingDiv.id = 'loading-state';
    loadingDiv.innerHTML = '<p>Submitting form...</p>';
    loadingDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        padding: 20px;
        background: white;
        border: 2px solid #333;
        border-radius: 8px;
        box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        z-index: 1000;
    `;
    document.body.appendChild(loadingDiv);
}

function hideLoadingState() {
    var loadingDiv = document.getElementById('loading-state');
    if (loadingDiv) {
        loadingDiv.remove();
    }
}

// Initialize POST form handling when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Auto-detect and setup POST forms
    var postForms = document.querySelectorAll('form[method="POST"], form[method="post"]');
    
    postForms.forEach(function(form) {
        var targetUrl = form.getAttribute('action') || window.location.href;
        handlePostForm(form.id, targetUrl);
    });
});