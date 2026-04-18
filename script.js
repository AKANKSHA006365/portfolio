// Smooth scroll for better UX
document.querySelectorAll('section').forEach(section => {
    section.addEventListener('click', () => {
        section.style.transform = "scale(1.01)";
        setTimeout(() => {
            section.style.transform = "scale(1)";
        }, 200);
    });
});

// Simple console message (for recruiter/dev impression)
console.log("Backend Portfolio Loaded Successfully 🚀");