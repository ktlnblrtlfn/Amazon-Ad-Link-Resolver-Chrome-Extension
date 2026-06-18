// Amazon Ad Link Resolver - Popup Logic

// Function to update the statistics display in the popup
function updateStats() {
  chrome.storage.local.get({ bypassCount: 0 }, (result) => {
    const element = document.getElementById('bypass-count');
    if (!element) return;
    
    const prevVal = parseInt(element.textContent) || 0;
    const newVal = result.bypassCount || 0;
    
    element.textContent = newVal;
    
    // Play a subtle pop animation when the counter updates
    if (newVal > prevVal) {
      element.style.transform = 'scale(1.15)';
      setTimeout(() => {
        element.style.transform = 'scale(1)';
      }, 150);
    }
  });
}

// Set up UI listeners on DOM Content Loaded
document.addEventListener('DOMContentLoaded', () => {
  updateStats();
  
  // Sync UI immediately if changes occur in background
  chrome.storage.onChanged.addListener((changes, namespace) => {
    if (namespace === 'local' && changes.bypassCount) {
      updateStats();
    }
  });
  
  // Reset stats button click handler
  const resetBtn = document.getElementById('reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      // Add a brief rotation effect to the reset icon
      const svg = resetBtn.querySelector('svg');
      if (svg) {
        svg.style.transition = 'transform 0.4s ease';
        svg.style.transform = 'rotate(-180deg)';
        setTimeout(() => {
          svg.style.transform = '';
        }, 400);
      }
      
      chrome.storage.local.set({ bypassCount: 0 }, () => {
        updateStats();
      });
    });
  }
});
