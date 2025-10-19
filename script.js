document.addEventListener('DOMContentLoaded', () => {
    const background = document.getElementById('background');
    const building = document.getElementById('building');
    const character = document.getElementById('character');
    const skyObject = document.getElementById('sky-object');
    const spacer = document.getElementById('scroll-spacer');
    const body = document.body;

    // Get the total scrollable height (Spacer height minus viewport height)
    // This defines the "length" of our animation.
    const animationLength = spacer.offsetHeight - window.innerHeight;

    function animateScene() {
        // 1. Get the current scroll position
        const scrollPosition = window.scrollY;

        // 2. Calculate the progress as a percentage (0 to 1)
        // Clamp the value between 0 and 1
        let scrollProgress = Math.min(1, Math.max(0, scrollPosition / animationLength));

        // ---------------------------------------------
        // SCROLL SECTION 1: Fade in the Background & Building
        // (0% to 30% of scroll)
        // ---------------------------------------------
        if (scrollProgress <= 0.3) {
            let progress1 = scrollProgress / 0.3; // Re-scale progress for this section (0 to 1)

            // Background Fade In
            background.style.opacity = progress1;
            
            // Building Rise and Scale
            building.style.opacity = progress1;
            // Scale from 0.5 to 1.0
            building.style.transform = `scale(${0.5 + progress1 * 0.5})`;
            // Move up from -100px to 0px (initial position)
            building.style.bottom = `${-100 + progress1 * 100}px`;

        } else if (scrollProgress > 0.3 && scrollProgress <= 0.6) {
            // Ensure SCENE 1 is fully visible before starting the next
            background.style.opacity = 1;
            building.style.opacity = 1;
            building.style.transform = `scale(1.0)`;
            building.style.bottom = `0px`;

            // ---------------------------------------------
            // SCROLL SECTION 2: Introduce the Character & Move Sky
            // (30% to 60% of scroll)
            // ---------------------------------------------
            let progress2 = (scrollProgress - 0.3) / 0.3; // Re-scale progress (0 to 1)

            // Character Rise and Fade In
            character.style.opacity = progress2;
            // Move up from -200px to 0px
            character.style.bottom = `${-200 + progress2 * 200}px`;
            
            // Sky Object (Sun) moves across the screen
            skyObject.style.opacity = 1;
            // Moves from -20% (right off-screen) to 40% (center-ish)
            skyObject.style.right = `${-20 + progress2 * 60}%`;

        } else if (scrollProgress > 0.6) {
            // Ensure SCENE 2 is fully visible before starting the next
            character.style.opacity = 1;
            character.style.bottom = `0px`;
            skyObject.style.opacity = 1;
            skyObject.style.right = `40%`;

            // ---------------------------------------------
            // SCROLL SECTION 3: Night/Mood Change
            // (60% to 100% of scroll)
            // ---------------------------------------------
            let progress3 = (scrollProgress - 0.6) / 0.4; // Re-scale progress (0 to 1)

            // Background color shift (Day to Night)
            // 87CEEB (Day Blue) to 191970 (Night Blue)
            // You can use a library or just change the background property
            // For simplicity, we use CSS variables or a class swap in a complex app.
            // Here, we'll use a simple filter overlay on the whole scene.
            let filterValue = `brightness(${1 - progress3 * 0.7}) hue-rotate(${progress3 * 150}deg)`;
            sceneContainer.style.filter = filterValue;

            // Swap Sky Object (Sun fades out, Moon could fade in - simplified here)
            skyObject.style.opacity = 1 - progress3; // Sun fades out
            
            // Text color shift on the spacer (optional)
            spacer.style.color = `rgb(${255 * progress3}, ${255 * progress3}, ${255 * progress3})`;
        }
    }

    // Attach the animation function to the scroll event
    window.addEventListener('scroll', animateScene);
    
    // Run once on load to set initial state if page is already scrolled
    animateScene(); 
});