import * as THREE from "three";

/* =========================================================
   BAITHAK 3D BACKGROUND
   Three.js
   ========================================================= */


// =========================================================
// 1. GET CONTAINER
// =========================================================

const container = document.getElementById("three-container");

if (!container) {
    console.error("Three.js container not found!");
    throw new Error("Missing #three-container");
}


// =========================================================
// 2. SCENE
// =========================================================

const scene = new THREE.Scene();


// =========================================================
// 3. CAMERA
// =========================================================

const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    100
);

camera.position.set(0, 0.3, 7);


// =========================================================
// 4. RENDERER
// =========================================================

const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
    stencil: false,
    depth: true
});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

const isMobile = window.innerWidth < 768;

renderer.setPixelRatio(
    Math.min(
        window.devicePixelRatio,
        isMobile ? 1.15 : 1.6
    )
);

renderer.outputColorSpace = THREE.SRGBColorSpace;

renderer.domElement.style.willChange = "transform";
container.appendChild(renderer.domElement);


// =========================================================
// 5. LIGHTING
// =========================================================

// General soft light
const ambientLight = new THREE.AmbientLight(
    0xfff4dd,
    2.3
);

scene.add(ambientLight);


// Warm cafe light
const warmLight = new THREE.DirectionalLight(
    0xffd28a,
    3.5
);

warmLight.position.set(
    4,
    5,
    5
);

scene.add(warmLight);


// Teal side light
const tealLight = new THREE.DirectionalLight(
    0x1f4b44,
    1.8
);

tealLight.position.set(
    -4,
    2,
    3
);

scene.add(tealLight);


// Soft front light
const frontLight = new THREE.PointLight(
    0xffffff,
    1.5,
    20
);

frontLight.position.set(
    0,
    2,
    5
);

scene.add(frontLight);


// =========================================================
// 6. MAIN CUP GROUP
// =========================================================

const cupGroup = new THREE.Group();

scene.add(cupGroup);


// =========================================================
// 7. CUP BODY
// =========================================================

const cupGeometry = new THREE.CylinderGeometry(
    1,
    0.78,
    1.55,
    40
);

const cupMaterial = new THREE.MeshStandardMaterial({
    color: 0xf6eedc,

    roughness: 0.32,

    metalness: 0.04
});

const cup = new THREE.Mesh(
    cupGeometry,
    cupMaterial
);

cupGroup.add(cup);


// =========================================================
// 8. CUP TOP RIM
// =========================================================

const rimGeometry = new THREE.TorusGeometry(
    0.98,
    0.045,
    16,
    40
);

const rimMaterial = new THREE.MeshStandardMaterial({
    color: 0xd8ac55,

    metalness: 0.45,

    roughness: 0.25
});

const rim = new THREE.Mesh(
    rimGeometry,
    rimMaterial
);

rim.rotation.x = Math.PI / 2;

rim.position.y = 0.78;

cupGroup.add(rim);


// =========================================================
// 9. CHAI
// =========================================================

const teaGeometry = new THREE.CylinderGeometry(
    0.92,
    0.92,
    0.035,
    40
);

const teaMaterial = new THREE.MeshStandardMaterial({
    color: 0x7a3e24,

    roughness: 0.2,

    metalness: 0.02
});

const tea = new THREE.Mesh(
    teaGeometry,
    teaMaterial
);

tea.position.y = 0.79;

cupGroup.add(tea);


// =========================================================
// 10. SMALL CHAI HIGHLIGHT
// =========================================================

const teaHighlightGeometry = new THREE.CircleGeometry(
    0.65,
    40
);

const teaHighlightMaterial = new THREE.MeshBasicMaterial({
    color: 0xc97a45,

    transparent: true,

    opacity: 0.12
});

const teaHighlight = new THREE.Mesh(
    teaHighlightGeometry,
    teaHighlightMaterial
);

teaHighlight.rotation.x = -Math.PI / 2;

teaHighlight.position.set(
    -0.12,
    0.812,
    0.05
);

cupGroup.add(teaHighlight);


// =========================================================
// 11. CUP HANDLE
// =========================================================

const handleGeometry = new THREE.TorusGeometry(
    0.52,
    0.13,
    20,
    40
);

const handleMaterial = new THREE.MeshStandardMaterial({
    color: 0xd8ac55,

    roughness: 0.28,

    metalness: 0.42
});

const handle = new THREE.Mesh(
    handleGeometry,
    handleMaterial
);

handle.position.set(
    0.98,
    0.03,
    0
);

handle.rotation.y = Math.PI / 2;

cupGroup.add(handle);


// =========================================================
// 12. DECORATIVE TEAL BAND ON CUP
// =========================================================

const bandGeometry = new THREE.TorusGeometry(
    0.83,
    0.035,
    12,
    40
);

const bandMaterial = new THREE.MeshStandardMaterial({
    color: 0x1f4b44,

    roughness: 0.3
});

const band = new THREE.Mesh(
    bandGeometry,
    bandMaterial
);

band.rotation.x = Math.PI / 2;

band.position.y = -0.30;

cupGroup.add(band);


// =========================================================
// 13. SAUCER
// =========================================================

const saucerGeometry = new THREE.CylinderGeometry(
    1.42,
    1.58,
    0.13,
    40
);

const saucerMaterial = new THREE.MeshStandardMaterial({
    color: 0x1f4b44,

    roughness: 0.32,

    metalness: 0.05
});

const saucer = new THREE.Mesh(
    saucerGeometry,
    saucerMaterial
);

saucer.position.y = -0.85;

cupGroup.add(saucer);


// =========================================================
// 14. SAUCER BRASS RING
// =========================================================

const saucerRingGeometry = new THREE.TorusGeometry(
    1.22,
    0.035,
    12,
    40
);

const saucerRingMaterial = new THREE.MeshStandardMaterial({
    color: 0xd8ac55,

    metalness: 0.5,

    roughness: 0.25
});

const saucerRing = new THREE.Mesh(
    saucerRingGeometry,
    saucerRingMaterial
);

saucerRing.rotation.x = Math.PI / 2;

saucerRing.position.y = -0.775;

cupGroup.add(saucerRing);


// =========================================================
// 15. SMALL SHADOW UNDER CUP
// =========================================================

const shadowGeometry = new THREE.CircleGeometry(
    1.15,
    40
);

const shadowMaterial = new THREE.MeshBasicMaterial({
    color: 0x2b2118,

    transparent: true,

    opacity: 0.10,

    depthWrite: false
});

const cupShadow = new THREE.Mesh(
    shadowGeometry,
    shadowMaterial
);

cupShadow.rotation.x = -Math.PI / 2;

cupShadow.position.y = -0.93;

cupGroup.add(cupShadow);


// =========================================================
// 16. STEAM MATERIAL
// =========================================================

function createSteamMaterial() {

    return new THREE.MeshBasicMaterial({

        color: 0xffffff,

        transparent: true,

        opacity: 0.20,

        depthWrite: false

    });

}


// =========================================================
// 17. CREATE STEAM
// =========================================================

function createSteam(x, height, offset) {

    const curve = new THREE.CatmullRomCurve3([

        new THREE.Vector3(
            x,
            0.90,
            0
        ),

        new THREE.Vector3(
            x + 0.12,
            1.25,
            0
        ),

        new THREE.Vector3(
            x - 0.10,
            1.55,
            0
        ),

        new THREE.Vector3(
            x + 0.13,
            1.90,
            0
        ),

        new THREE.Vector3(
            x,
            height,
            0
        )

    ]);


    const geometry = new THREE.TubeGeometry(
        curve,
        50,
        0.022,
        8,
        false
    );


    const steam = new THREE.Mesh(
        geometry,
        createSteamMaterial()
    );


    steam.userData.offset = offset;


    cupGroup.add(steam);


    return steam;
}


// Three steam trails

const steam1 = createSteam(
    -0.35,
    2.35,
    0
);

const steam2 = createSteam(
    0,
    2.55,
    1.7
);

const steam3 = createSteam(
    0.35,
    2.30,
    3.4
);


// =========================================================
// 18. POSITION CUP IN CENTER
// =========================================================

cupGroup.position.set(
    0,
    -0.15,
    0
);


// Slightly smaller so it works as background artwork

cupGroup.scale.set(
    0.78,
    0.78,
    0.78
);


// Initial viewing angle

cupGroup.rotation.x = 0.08;

cupGroup.rotation.y = -0.25;


// =========================================================
// 19. DECORATIVE BACKGROUND RINGS
// =========================================================

const backgroundGroup = new THREE.Group();

scene.add(backgroundGroup);


function createBackgroundRing(radius, opacity) {

    const geometry = new THREE.TorusGeometry(
        radius,
        0.012,
        8,
        100
    );


    const material = new THREE.MeshBasicMaterial({

        color: 0xb8862e,

        transparent: true,

        opacity: opacity,

        depthWrite: false

    });


    const ring = new THREE.Mesh(
        geometry,
        material
    );


    return ring;
}


const bgRing1 = createBackgroundRing(
    2.6,
    0.08
);

const bgRing2 = createBackgroundRing(
    3.1,
    0.05
);


backgroundGroup.add(
    bgRing1,
    bgRing2
);


backgroundGroup.position.z = -1;


// =========================================================
// 20. CLOCK
// =========================================================

const clock = new THREE.Clock();


// =========================================================
// 21. SCROLL VALUE
// =========================================================

let scrollAmount = 0;

let targetScroll = 0;


window.addEventListener(
    "scroll",
    () => {

        targetScroll =
            window.scrollY /
            Math.max(
                document.body.scrollHeight -
                window.innerHeight,
                1
            );

    },
    {
        passive: true
    }
);


// =========================================================
// 22. ANIMATION LOOP
// =========================================================

let animationFrameId = null;
let animationPaused = document.hidden;

function animate() {

    if (animationPaused) return;
    animationFrameId = requestAnimationFrame(animate);

    const time =
        clock.getElapsedTime();


    // -----------------------------------------------------
    // Smooth scroll value
    // -----------------------------------------------------

    scrollAmount +=
        (targetScroll - scrollAmount) *
        0.035;


    // -----------------------------------------------------
    // Gentle floating cup
    // -----------------------------------------------------

    const floating =
        Math.sin(time * 1.15) *
        0.07;


    cupGroup.position.y =
        -0.15 +
        floating;


    // -----------------------------------------------------
    // Very slow automatic rotation
    // NO mouse movement
    // -----------------------------------------------------

    cupGroup.rotation.y =
        -0.25 +
        Math.sin(time * 0.32) *
        0.07;


    cupGroup.rotation.x =
        0.08 +
        Math.sin(time * 0.25) *
        0.015;


    // -----------------------------------------------------
    // Tiny scroll rotation
    // -----------------------------------------------------

    cupGroup.rotation.y +=
        scrollAmount * 0.18;


    // -----------------------------------------------------
    // Scroll depth effect
    // -----------------------------------------------------

    cupGroup.position.z =
        -scrollAmount * 0.35;


    // -----------------------------------------------------
    // Steam movement
    // -----------------------------------------------------

    const steams = [
        steam1,
        steam2,
        steam3
    ];


    steams.forEach(
        (steam, index) => {

            const offset =
                steam.userData.offset;


            // Move upward/downward slightly

            steam.position.y =
                Math.sin(
                    time * 1.4 +
                    offset
                ) * 0.07;


            // Gentle sideways movement

            steam.position.x =
                Math.sin(
                    time * 0.9 +
                    offset
                ) * 0.025;


            // Steam breathing opacity

            steam.material.opacity =
                0.16 +
                (
                    Math.sin(
                        time * 1.6 +
                        offset
                    ) + 1
                ) * 0.055;


            // Tiny steam sway

            steam.rotation.z =
                Math.sin(
                    time * 0.75 +
                    index
                ) * 0.025;

        }
    );


    // -----------------------------------------------------
    // Chai surface subtle movement
    // -----------------------------------------------------

    teaHighlight.material.opacity =
        0.08 +
        (
            Math.sin(time * 1.2) + 1
        ) * 0.035;


    // -----------------------------------------------------
    // Background rings slow rotation
    // -----------------------------------------------------

    bgRing1.rotation.z =
        time * 0.025;


    bgRing2.rotation.z =
        -time * 0.018;


    // -----------------------------------------------------
    // Render
    // -----------------------------------------------------

    renderer.render(
        scene,
        camera
    );

}


animate();


// =========================================================
// 23. RESPONSIVE SIZE
// =========================================================

function updateResponsiveScene() {

    const width =
        window.innerWidth;


    if (width < 600) {

        // Phone

        cupGroup.scale.set(
            0.55,
            0.55,
            0.55
        );

        camera.position.z = 7.8;


    } else if (width < 900) {

        // Tablet

        cupGroup.scale.set(
            0.68,
            0.68,
            0.68
        );

        camera.position.z = 7.4;


    } else {

        // Desktop

        cupGroup.scale.set(
            0.78,
            0.78,
            0.78
        );

        camera.position.z = 7;

    }

}


updateResponsiveScene();


// =========================================================
// 24. WINDOW RESIZE (RAF throttled)
// =========================================================

let resizeQueued = false;
window.addEventListener("resize", () => {
    if (resizeQueued) return;
    resizeQueued = true;
    requestAnimationFrame(() => {
        resizeQueued = false;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight, false);
        const mobileNow = window.innerWidth < 768;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobileNow ? 1.15 : 1.6));
        updateResponsiveScene();
    });
}, { passive: true });


// =========================================================
// 25. PAUSE WHEN TAB IS HIDDEN
// =========================================================

document.addEventListener("visibilitychange", () => {
    animationPaused = document.hidden;
    if (animationPaused) {
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
    } else if (!animationFrameId) {
        clock.getDelta();
        animate();
    }
});
