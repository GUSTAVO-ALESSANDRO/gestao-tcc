"use client";

import { useEffect, useRef } from "react";
import styles from "./ParticleBackground.module.css";

export default function ParticleBackground() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");
        if (!context) return;

        const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
        const pointer = { x: null, y: null };
        let particles = [];
        let colors = [];
        let width = 0;
        let height = 0;
        let frame = 0;

        function updateColors() {
            const dark = document.documentElement.getAttribute("data-bs-theme") === "dark";
            colors = dark
                ? ["#8ab4dc", "#a4c6e4", "#7c9db8", "#a0aab5", "#8494a7"]
                : ["#285780", "#447ba6", "#53708a", "#687585", "#8496a8"];
            particles.forEach((particle) => {
                particle.opacity = (dark ? 0.34 : 0.28) + particle.opacityVariation;
            });
            if (!frame) draw();
        }

        function draw() {
            context.clearRect(0, 0, width, height);
            particles.forEach((particle) => {
                context.globalAlpha = particle.opacity;
                context.fillStyle = colors[particle.color];
                context.beginPath();
                context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
                context.fill();
            });
            context.globalAlpha = 1;
        }

        function resize() {
            const bounds = canvas.getBoundingClientRect();
            width = bounds.width;
            height = bounds.height;
            const scale = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(width * scale);
            canvas.height = Math.round(height * scale);
            context.setTransform(scale, 0, 0, scale, 0, 0);

            // A grade com pequenas variações espalha as partículas sem formar padrões rígidos.
            const count = width < 768
                ? Math.max(18, Math.min(110, Math.round(150 * width * height / (1280 * 800))))
                : 150;
            const columns = Math.max(1, Math.ceil(Math.sqrt(count * width / Math.max(height, 1))));
            const rows = Math.ceil(count / columns);
            particles = Array.from({ length: count }, (_, index) => {
                const driftX = (Math.random() - 0.5) * 0.28;
                const driftY = (Math.random() - 0.5) * 0.28;
                return {
                    x: ((index % columns) + 0.2 + Math.random() * 0.6) * width / columns,
                    y: (Math.floor(index / columns) + 0.2 + Math.random() * 0.6) * height / rows,
                    vx: driftX, vy: driftY, driftX, driftY,
                    radius: 1.5 + Math.random() * 1.5,
                    opacityVariation: Math.random() * 0.22,
                    color: index % colors.length,
                };
            });
            updateColors();
            draw();
        }

        function animate() {
            frame = 0;
            particles.forEach((particle) => {
                if (pointer.x !== null) {
                    const dx = particle.x - pointer.x;
                    const dy = particle.y - pointer.y;
                    const distance = Math.hypot(dx, dy);
                    if (distance > 0 && distance < 110) {
                        const force = (1 - distance / 110) * 0.09;
                        particle.vx += dx / distance * force;
                        particle.vy += dy / distance * force;
                    }
                }
                // A velocidade retorna gradualmente ao deslocamento natural.
                particle.vx += (particle.driftX - particle.vx) * 0.025;
                particle.vy += (particle.driftY - particle.vy) * 0.025;
                const speed = Math.hypot(particle.vx, particle.vy);
                if (speed > 0.7) {
                    particle.vx *= 0.7 / speed;
                    particle.vy *= 0.7 / speed;
                }
                particle.x += particle.vx;
                particle.y += particle.vy;
                // Reaparece do lado oposto depois que sai completamente da área visível.
                if (particle.x > width + particle.radius) particle.x = -particle.radius;
                else if (particle.x < -particle.radius) particle.x = width + particle.radius;
                if (particle.y > height + particle.radius) particle.y = -particle.radius;
                else if (particle.y < -particle.radius) particle.y = height + particle.radius;
            });
            draw();
            if (canAnimate()) frame = requestAnimationFrame(animate);
        }

        function canAnimate() {
            return width > 0 && height > 0 && !document.hidden && !motionPreference.matches;
        }

        function syncAnimation() {
            if (canAnimate()) {
                if (!frame) frame = requestAnimationFrame(animate);
            } else {
                cancelAnimationFrame(frame);
                frame = 0;
                draw();
            }
        }

        function movePointer(event) {
            const bounds = canvas.getBoundingClientRect();
            pointer.x = event.clientX >= bounds.left && event.clientX <= bounds.right ? event.clientX - bounds.left : null;
            pointer.y = event.clientY >= bounds.top && event.clientY <= bounds.bottom ? event.clientY - bounds.top : null;
        }

        function clearPointer() {
            pointer.x = null;
            pointer.y = null;
        }

        const resizeObserver = new ResizeObserver(() => { resize(); syncAnimation(); });
        const themeObserver = new MutationObserver(updateColors);
        resizeObserver.observe(canvas);
        themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-bs-theme"] });
        window.addEventListener("pointermove", movePointer, { passive: true });
        window.addEventListener("blur", clearPointer);
        document.addEventListener("visibilitychange", syncAnimation);
        motionPreference.addEventListener("change", syncAnimation);
        updateColors();
        resize();
        syncAnimation();

        return () => {
            cancelAnimationFrame(frame);
            resizeObserver.disconnect();
            themeObserver.disconnect();
            window.removeEventListener("pointermove", movePointer);
            window.removeEventListener("blur", clearPointer);
            document.removeEventListener("visibilitychange", syncAnimation);
            motionPreference.removeEventListener("change", syncAnimation);
        };
    }, []);

    return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
