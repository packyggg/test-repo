// Test Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const testButton = document.getElementById('testButton');
    const gitStatus = document.getElementById('gitStatus');
    
    // Button click handler
    testButton.addEventListener('click', function() {
        // Create a fun animation
        testButton.style.transform = 'scale(0.95)';
        testButton.textContent = 'Clicked! 🎉';
        
        setTimeout(() => {
            testButton.style.transform = 'scale(1)';
            testButton.textContent = 'Click Me!';
        }, 200);
        
        // Show success message
        showNotification('Button clicked successfully! Git is working! 🚀', 'success');
    });
    
    // Simulate Git status check
    setTimeout(() => {
        updateGitStatus();
    }, 1000);
    
    // Add some interactive features
    addInteractiveEffects();
});

function updateGitStatus() {
    const gitStatus = document.getElementById('gitStatus');
    const statusMessages = [
        '✅ Git repository initialized',
        '✅ Files added to staging area',
        '✅ Changes committed successfully',
        '✅ Ready to push to remote repository',
        '🎉 Git is working perfectly!'
    ];
    
    let currentIndex = 0;
    const interval = setInterval(() => {
        if (currentIndex < statusMessages.length) {
            gitStatus.innerHTML = `<p>${statusMessages[currentIndex]}</p>`;
            currentIndex++;
        } else {
            clearInterval(interval);
            gitStatus.style.borderLeftColor = '#28a745';
            gitStatus.style.backgroundColor = '#d4edda';
        }
    }, 800);
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : '#007bff'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function addInteractiveEffects() {
    // Add hover effects to feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
        });
    });
    
    // Add click effects to header
    const header = document.querySelector('header');
    header.addEventListener('click', function() {
        this.style.transform = 'scale(1.02)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
    });
    
    // Add typing effect to hero text
    const heroText = document.querySelector('.hero h2');
    const originalText = heroText.textContent;
    heroText.textContent = '';
    
    let i = 0;
    const typeWriter = setInterval(() => {
        if (i < originalText.length) {
            heroText.textContent += originalText.charAt(i);
            i++;
        } else {
            clearInterval(typeWriter);
        }
    }, 100);
}

// Add some console logging for debugging
console.log('🚀 Test website loaded successfully!');
console.log('📁 Files loaded: index.html, styles.css, script.js');
console.log('🔧 Git integration ready for testing');
