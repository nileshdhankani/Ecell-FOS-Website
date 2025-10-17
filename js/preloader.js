// Record the time when the script starts
const startTime = new Date().getTime();

// Wait until the entire page is fully loaded
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    
    // Calculate how long the page took to load
    const endTime = new Date().getTime();
    const loadTime = endTime - startTime;
    
    // Set a minimum time for the preloader to be visible (in milliseconds)
    const minDisplayTime = 2500; // 2.5 seconds

    // Calculate how much longer we need to wait to meet the minimum display time
    const remainingTime = Math.max(0, minDisplayTime - loadTime);

    // Wait for the remaining time, then hide the preloader
    setTimeout(() => {
        preloader.classList.add('preloader-hidden');
    }, remainingTime);
});