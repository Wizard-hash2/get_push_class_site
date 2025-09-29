
function displayGetParameters() {
    const params = new URLSearchParams(window.location.search);
    const outputDiv = document.getElementById("output");
    
    if (!outputDiv) {
        console.error("Output div with ID 'output' not found");
        return;
    }
    
    if (params.toString()) {
        let html = "<h3>Received Query Parameters (GET Data):</h3>";
        html += "<div class='get-data'>";
        html += "<p><strong>Full URL:</strong> " + window.location.href + "</p>";
        html += "<ul>";
        
        for (const [key, value] of params.entries()) {
            html += `<li><b>${key}</b>: ${value}</li>`;
        }
        
        html += "</ul>";
        html += "<p><em>Note: GET data is visible in the URL and can be bookmarked</em></p>";
        html += "</div>";
        
        outputDiv.innerHTML = html;
        
        // Style the output
        outputDiv.style.cssText = `
            margin-top: 20px;
            padding: 15px;
            border: 1px solid #ddd;
            background: #f9f9f9;
            border-radius: 4px;
        `;
    } else {
        outputDiv.innerHTML = "<p><em>No query parameters found. Submit the form above to see GET data.</em></p>";
    }
}

// Handle GET form submissions
function handleGetForm(formId) {
    var form = document.getElementById(formId);
    
    if (!form) {
        console.error("Form with ID '" + formId + "' not found");
        return;
    }
    
    form.addEventListener('submit', function(e) {
        // Validate form before submission
        if (!validateForm(formId)) {
            e.preventDefault();
            return false;
        }
        
       
        console.log("GET form submitted - data will appear in URL");
    });
}

// Parse URL parameters into an object
function getUrlParameters() {
    const params = new URLSearchParams(window.location.search);
    const paramObj = {};
    
    for (const [key, value] of params.entries()) {
        paramObj[key] = value;
    }
    
    return paramObj;
}

// Get a specific parameter from URL
function getParameter(paramName) {
    const params = new URLSearchParams(window.location.search);
    return params.get(paramName);
}

// Update URL with new parameters (without page reload)
function updateUrlParameters(newParams) {
    const currentParams = new URLSearchParams(window.location.search);
    
    // Add or update parameters
    for (const [key, value] of Object.entries(newParams)) {
        currentParams.set(key, value);
    }
    
    // Update URL without reloading page
    const newUrl = window.location.pathname + '?' + currentParams.toString();
    window.history.pushState({}, '', newUrl);
    
    // Update display
    displayGetParameters();
}

// Remove parameter from URL
function removeParameter(paramName) {
    const params = new URLSearchParams(window.location.search);
    params.delete(paramName);
    
    const newUrl = window.location.pathname + 
        (params.toString() ? '?' + params.toString() : '');
    
    window.history.pushState({}, '', newUrl);
    displayGetParameters();
}

// Clear all parameters from URL
function clearAllParameters() {
    const newUrl = window.location.pathname;
    window.history.pushState({}, '', newUrl);
    displayGetParameters();
}

// Create interactive parameter display
function createInteractiveDisplay() {
    const params = getUrlParameters();
    const outputDiv = document.getElementById("output");
    
    if (Object.keys(params).length > 0 && outputDiv) {
        let html = outputDiv.innerHTML;
        html += "<div class='parameter-controls' style='margin-top: 15px;'>";
        html += "<h4>Interactive Controls:</h4>";
        html += "<button onclick='clearAllParameters()' style='padding: 5px 10px; margin: 5px; background: #dc3545; color: white; border: none; border-radius: 3px; cursor: pointer;'>Clear All Parameters</button>";
        
        for (const [key, value] of Object.entries(params)) {
            html += `<button onclick="removeParameter('${key}')" style='padding: 5px 10px; margin: 5px; background: #6c757d; color: white; border: none; border-radius: 3px; cursor: pointer;'>Remove ${key}</button>`;
        }
        
        html += "</div>";
        outputDiv.innerHTML = html;
    }
}

// Initialize GET handling when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Display any existing GET parameters
    displayGetParameters();
    
    // Add interactive controls
    setTimeout(createInteractiveDisplay, 100);
    
    // Auto-detect and setup GET forms
    var getForms = document.querySelectorAll('form[method="GET"], form[method="get"], form:not([method])');
    
    getForms.forEach(function(form) {
        handleGetForm(form.id);
    });
});