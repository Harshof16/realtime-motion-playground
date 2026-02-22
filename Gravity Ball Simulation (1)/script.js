
const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let animationId;

let ball = {
    x: 200,
    y: 100,
    radius: 20,
    velocityY: 0,
    gravity: 0.5,
    velocityX: 0.5
};

ctx.drawCircle = function (x, y, radius, startAngle = 0, endAngle = Math.PI * 2) {
    this.beginPath();
    this.arc(x, y, radius, startAngle, endAngle);
    this.fill();
};

const stopBallY = () => {
    if (ball.y + ball.radius >= canvas.height) {
        ball.y = canvas.height - ball.radius; // Keep the ball on the ground
        // ball.velocityY = 0; // Stop the ball from falling further
        ball.velocityY *= -0.7; // Simulate a bounce with some energy loss
    }
}

const stopBallX = () => {
    if (ball.x + ball.radius >= canvas.width) {
        ball.x = canvas.width - ball.radius; // Keep the ball within the right boundary
        ball.velocityX *= -0.7; // Simulate a bounce with some energy loss
        console.log('velocityX', ball.velocityX);
    }
}

const moveBallX = () => {
    ball.velocityX += 0.01; // Simulate horizontal acceleration (e.g., wind)
    ball.x += ball.velocityX; // Update the horizontal position of the ball
}


//free fall of ball
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Apply gravity 
    ball.velocityY += ball.gravity;

    // Update position
    ball.y += ball.velocityY;
    console.log(ball.y);

    // Draw ball
    ctx.fillStyle = 'black';
    ctx.drawCircle(ball.x, ball.y, ball.radius);

    // Stop the ball from falling below the ground and bounce it back up
    stopBallY();

    // Move the ball horizontally
    moveBallX();

    // Stop the ball from moving beyond the right boundary
    stopBallX();

    requestAnimationFrame(animate);
}

animate();


