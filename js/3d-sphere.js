document.addEventListener('DOMContentLoaded', () => {
    // 1. Scene Setup
    const scene = new THREE.Scene();

    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 2.5;

    // 3. Renderer Setup
    const renderer = new THREE.WebGLRenderer({
        antialias: true // Smoothens the edges
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio); // Use device's pixel ratio
    document.body.appendChild(renderer.domElement);

    // 4. Create the Sphere Geometry
    // The geometry is the shape, the material is the "skin"
    const geometry = new THREE.SphereGeometry(1, 64, 64); // Radius, width segments, height segments

    // We use PointsMaterial to render just the vertices (dots)
    const material = new THREE.PointsMaterial({
        size: 0.005, // Size of each dot
        color: 0x64ffda // The electric blue color from your CSS
    });

    const sphere = new THREE.Points(geometry, material);
    scene.add(sphere);

    // 5. Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    document.addEventListener('mousemove', (event) => {
        // Normalize mouse position from -0.5 to 0.5
        mouseX = (event.clientX / window.innerWidth) - 0.5;
        mouseY = (event.clientY / window.innerHeight) - 0.5;
    });
    
    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // 6. Animation Loop
    const animate = () => {
        requestAnimationFrame(animate);

        // Gently rotate the sphere based on mouse position
        // The multiplication factor determines the sensitivity
        sphere.rotation.y += mouseX * 0.1;
        sphere.rotation.x += -mouseY * 0.1;
        
        // Ensure the sphere stays centered if the mouse leaves the window
        sphere.rotation.y *= 0.99;
        sphere.rotation.x *= 0.99;

        renderer.render(scene, camera);
    };

    animate();
});