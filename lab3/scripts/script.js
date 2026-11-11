document.addEventListener("DOMContentLoaded", () => {
    const sphere = document.getElementById('sphere');
    if (!sphere) return;

    const fragment = document.createDocumentFragment();
    const SNOWFLAKES_COUNT = 75; 

    for (let i = 0; i < SNOWFLAKES_COUNT; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snow';

        const left = Math.random() * 100;               
        const size = Math.random() * 3.5 + 2.5;             
        const duration = Math.random() * 5 + 4;         
        const delay = Math.random() * 9;                

        const opacity = Math.random() * 0.5 + 0.5;      

        snowflake.style.cssText = `
            left: ${left}%;
            width: ${size}px;
            height: ${size}px;
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
            opacity: ${opacity};
        `;

        fragment.appendChild(snowflake);
    }

    sphere.insertBefore(fragment, sphere.firstChild);
});