import React, { useEffect, useRef } from 'react';

const AnimatedBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Simple gradient orb class
    class GradientOrb {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.radius = Math.random() * 80 + 40;
        this.speed = Math.random() * 0.3 + 0.1;
        this.direction = Math.random() * Math.PI * 2;
        this.opacity = Math.random() * 0.3 + 0.1;
        this.hue = Math.random() * 40 + 200; // Subtle blue range
      }

      update() {
        // Gentle floating movement
        this.x += Math.cos(this.direction) * this.speed;
        this.y += Math.sin(this.direction) * this.speed;
        
        // Bounce off edges gently
        if (this.x < this.radius || this.x > canvas.width - this.radius) {
          this.direction = Math.PI - this.direction;
        }
        if (this.y < this.radius || this.y > canvas.height - this.radius) {
          this.direction = -this.direction;
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        
        // Create subtle radial gradient
        const gradient = ctx.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, this.radius
        );
        gradient.addColorStop(0, `hsla(${this.hue}, 50%, 70%, 0.6)`);
        gradient.addColorStop(0.7, `hsla(${this.hue}, 40%, 60%, 0.3)`);
        gradient.addColorStop(1, `hsla(${this.hue}, 30%, 50%, 0.1)`);
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Subtle line class
    class SubtleLine {
      constructor() {
        this.y = Math.random() * canvas.height;
        this.opacity = Math.random() * 0.15 + 0.05;
        this.speed = Math.random() * 0.5 + 0.2;
        this.offset = Math.random() * Math.PI * 2;
        this.hue = Math.random() * 30 + 210; // Very subtle blue
      }

      update() {
        this.offset += this.speed * 0.01;
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.strokeStyle = `hsla(${this.hue}, 30%, 60%, ${this.opacity})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        
        // Draw very subtle horizontal line with slight wave
        for (let x = 0; x < canvas.width; x += 4) {
          const y = this.y + Math.sin(x * 0.002 + this.offset) * 3;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        
        ctx.stroke();
        ctx.restore();
      }
    }

    // Create objects
    const orbs = [];
    const lines = [];
    
    for (let i = 0; i < 6; i++) {
      orbs.push(new GradientOrb());
    }
    
    for (let i = 0; i < 4; i++) {
      lines.push(new SubtleLine());
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw subtle background gradient
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#0f172a');
      gradient.addColorStop(0.5, '#1e293b');
      gradient.addColorStop(1, '#0f172a');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw orbs
      orbs.forEach(orb => {
        orb.update();
        orb.draw();
      });

      // Update and draw lines
      lines.forEach(line => {
        line.update();
        line.draw();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};

export default AnimatedBackground; 