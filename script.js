document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects to table rows for better interaction
    const tableRows = document.querySelectorAll('tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', () => {
            row.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
            row.style.transition = 'background-color 0.3s ease';
        });
        row.addEventListener('mouseleave', () => {
            row.style.backgroundColor = 'transparent';
        });
    });

    // Add click effect to steps
    const steps = document.querySelectorAll('.step');
    steps.forEach(step => {
        step.addEventListener('click', () => {
            step.style.transform = 'scale(1.02)';
            setTimeout(() => {
                step.style.transform = 'scale(1)';
                step.style.transition = 'transform 0.2s ease';
            }, 200);
        });
    });
});
