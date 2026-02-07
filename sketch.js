let roses = [];
let showerRoses = [];
let scrollAmount = 0;
let time = 0;

function setup() {
    const container = document.getElementById('p5-container');
    let w = container.offsetWidth;
    let h = container.offsetHeight;
    
    let canvas = createCanvas(w, h);
    canvas.parent('p5-container');
    
    // Initialize circular roses
    for (let i = 0; i < 5; i++) {
        roses.push(new CircleRose(width / 2, height / 2, 100 + i * 60, i));
    }
    
    // Listen to scroll events
    window.addEventListener('wheel', (event) => {
        scrollAmount += event.deltaY * 0.5;
        
        // Create shower roses on scroll
        for (let i = 0; i < 3; i++) {
            showerRoses.push(new ShowerRose(
                random(width),
                -20,
                random(-1, 1),
                random(2, 4)
            ));
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', () => {
        w = container.offsetWidth;
        h = container.offsetHeight;
        resizeCanvas(w, h);
    });
}

function draw() {
    // Background with gradient
    background(240, 245, 250);
    
    // Draw background text
    drawBackgroundText();
    
    // Draw circular roses
    push();
    translate(width / 2, height / 2);
    time += 0.01;
    
    for (let rose of roses) {
        rose.update(time);
        rose.display();
    }
    pop();
    
    // Update and display shower roses
    for (let i = showerRoses.length - 1; i >= 0; i--) {
        showerRoses[i].update();
        showerRoses[i].display();
        
        if (showerRoses[i].isOffScreen()) {
            showerRoses.splice(i, 1);
        }
    }
    
    // Decay scroll amount
    scrollAmount *= 0.95;
}

function drawBackgroundText() {
    fill(220, 20, 60, 100); // Crimson red with transparency
    textSize(48);
    textAlign(CENTER, CENTER);
    textFont('Arial, sans-serif');
    
    // Draw text pattern
    push();
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            text('Roses for my Rose', (i + 0.5) * width / 3, (j + 0.5) * height / 3);
        }
    }
    pop();
}

// Circular roses class
class CircleRose {
    constructor(centerX, centerY, radius, index) {
        this.centerX = centerX;
        this.centerY = centerY;
        this.radius = radius;
        this.index = index;
        this.baseColor = color(220, 20, 60); // Crimson
        this.petalSize = 15 + index * 3;
    }
    
    update(time) {
        this.angle = time * 0.5 + (this.index * TWO_PI / 5);
    }
    
    display() {
        let x = cos(this.angle) * this.radius;
        let y = sin(this.angle) * this.radius;
        
        push();
        translate(x, y);
        this.drawRose();
        pop();
    }
    
    drawRose() {
        // Draw petals in circular pattern
        fill(220, 20, 60); // Crimson
        
        // Outer petals
        for (let i = 0; i < 5; i++) {
            let angle = (i * TWO_PI / 5) + random(-0.3, 0.3);
            push();
            rotate(angle);
            ellipse(0, -this.petalSize * 1.5, this.petalSize, this.petalSize * 2.5);
            pop();
        }
        
        // Middle petals with darker color
        fill(180, 10, 40);
        for (let i = 0; i < 5; i++) {
            let angle = (i * TWO_PI / 5 + PI / 5) + random(-0.3, 0.3);
            push();
            rotate(angle);
            ellipse(0, -this.petalSize, this.petalSize * 0.8, this.petalSize * 2);
            pop();
        }
        
        // Center
        fill(100, 5, 20);
        ellipse(0, 0, this.petalSize * 1.5);
        
        // Stem
        stroke(34, 139, 34);
        strokeWeight(3);
        line(0, 0, 0, this.petalSize * 2);
        
        // Leaves
        fill(34, 139, 34, 200);
        noStroke();
        push();
        translate(0, this.petalSize);
        rotate(-0.5);
        ellipse(-8, 0, 6, 12);
        pop();
        
        push();
        translate(0, this.petalSize);
        rotate(0.5);
        ellipse(8, 0, 6, 12);
        pop();
    }
}

// Shower roses class (falling roses)
class ShowerRose {
    constructor(x, y, velocityX, velocityY) {
        this.x = x;
        this.y = y;
        this.vx = velocityX;
        this.vy = velocityY;
        this.rotation = random(TWO_PI);
        this.rotationSpeed = random(-0.1, 0.1);
        this.size = random(15, 30);
        this.opacity = 255;
    }
    
    update() {
        this.y += this.vy;
        this.x += this.vx;
        this.rotation += this.rotationSpeed;
        this.vy += 0.15; // Gravity
        this.opacity -= 2;
    }
    
    isOffScreen() {
        return this.y > height + 50 || this.opacity <= 0;
    }
    
    display() {
        push();
        translate(this.x, this.y);
        rotate(this.rotation);
        
        fill(220, 20, 60, this.opacity);
        
        // Simple rose shape
        for (let i = 0; i < 4; i++) {
            let angle = (i * TWO_PI / 4);
            push();
            rotate(angle);
            ellipse(0, -this.size * 0.6, this.size * 0.5, this.size);
            pop();
        }
        
        // Center
        fill(150, 10, 30, this.opacity);
        ellipse(0, 0, this.size * 0.6);
        
        // Stem
        stroke(34, 139, 34, this.opacity);
        strokeWeight(2);
        line(0, 0, 0, this.size);
        
        pop();
    }
}

// Responsive canvas
window.addEventListener('resize', () => {
    const container = document.getElementById('p5-container');
    resizeCanvas(container.offsetWidth, container.offsetHeight);
});
