
// POST form validation for login
function validateLoginPost(event) {
    event.preventDefault(); // Prevent default form submission
    
    var username = document.getElementById("nam").value;
    var password = document.getElementById("pwd").value;
    var validUsers = ["Aron", "Githe"];
    var found = false;
    
    // Check if username is in the valid users array
    for(var i = 0; i < validUsers.length; i++) {
        if (username === validUsers[i]) {
            found = true;
            break;
        }
    }
    
    if (found && password.length > 0) {
        // Valid user - show POST success message then redirect
        alert("Login successful! (Data sent via POST method)");
        setTimeout(function() {
            window.location.href = "index.html";
        }, 1000);
        return true;
    } else {
        // Invalid user - show error
        alert("Wrong username/password!");
        return false;
    }
}

// Original GET-style validation (kept for compatibility)
function validateLogin() {
    var username = document.getElementById("nam").value;
    var validUsers = ["Aron", "Githe"];
    var found = false;
    
    // Check if username is in the valid users array
    for(var i = 0; i < validUsers.length; i++) {
        if (username === validUsers[i]) {
            found = true;
            break;
        }
    }
    
    if (found) {
        // Valid user - redirect to main page
        window.location.href = "index.html";
        return true;
    } else {
        // Invalid user - show error
        alert("Wrong password/Username");
        return false;
    }
}


function validateRequired(fieldId, fieldName) {
    var field = document.getElementById(fieldId);
    if (!field.value.trim()) {
        alert(fieldName + " is required!");
        field.focus();
        return false;
    }
    return true;
}

function validateEmail(email) {
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    // At least 6 characters
    return password.length >= 6;
}

function validateForm(formId) {
    var form = document.getElementById(formId);
    var inputs = form.querySelectorAll('input[required], textarea[required]');
    var isValid = true;
    
    inputs.forEach(function(input) {
        if (!input.value.trim()) {
            input.style.borderColor = "red";
            isValid = false;
        } else {
            input.style.borderColor = "#ccc";
        }
    });
    
    if (!isValid) {
        alert("Please fill in all required fields!");
    }
    
    return isValid;
}

// Real-time validation
function setupRealTimeValidation() {
    document.addEventListener('DOMContentLoaded', function() {
        var inputs = document.querySelectorAll('input, textarea');
        
        inputs.forEach(function(input) {
            input.addEventListener('blur', function() {
                if (this.hasAttribute('required') && !this.value.trim()) {
                    this.style.borderColor = "red";
                } else {
                    this.style.borderColor = "#ccc";
                }
            });
        });
        
        // Setup POST login form validation
        var loginForm = document.getElementById('Frmm');
        if (loginForm && loginForm.method === 'post') {
            loginForm.addEventListener('submit', validateLoginPost);
        }
    });
}

setupRealTimeValidation();