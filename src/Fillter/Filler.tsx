import { useEffect, useRef } from "react";
import Matter from "matter-js";
import CopySplit from "../CopySplit";
import "./style.scss";

const config = {
	gravity: { x: 0, y: 1 },
	restitution: 0.5,
	friction: 0.15,
	frictionAir: 0.02,
	density: 0.001,
	wallThickness: 50,
	mouseStiffness: 0.2,
	mouseDamping: 0,
};

const Filler = () => {
	const buttonName = "read stories";
	const cars = ["Ferrari Daytona", "Lamborghini Miura", "Porsche 911 Turbo", "Aston Martin DB5", "Maserati Bora", "De Tomaso Pantera", "BMW M1", "Lotus Esprit", "Ferrari 308", "Dodge Viper", "Jaguar E-Type", "McLaren F1", "Nissan 300ZX", "Acura NSX"];

	const sceneRef = useRef<HTMLDivElement>(null);
	const engineRef = useRef<Matter.Engine | null>(null);
	const mouseConstraintRef = useRef<Matter.MouseConstraint | null>(null);
	const entitiesRef = useRef<Matter.Body[]>([]);
	const animationFrameRef = useRef<number | null>(null);

	useEffect(() => {
		const container = sceneRef.current;
		if (!container) return;

		// Create engine
		const engine = Matter.Engine.create();
		engineRef.current = engine;
		engine.world.gravity.y = config.gravity.y;
		engine.world.gravity.x = config.gravity.x;

		// Get container dimensions
		const { width, height } = container.getBoundingClientRect();

		// Create boundaries (walls)
		const createBoundary = (x: number, y: number, w: number, h: number) => {
			return Matter.Bodies.rectangle(x, y, w, h, {
				isStatic: true,
				restitution: config.restitution,
			});
		};

		const boundaries = [
			createBoundary(width / 2, -config.wallThickness / 2, width * 2, config.wallThickness), // top
			createBoundary(width / 2, height + config.wallThickness / 2, width * 2, config.wallThickness), // bottom
			createBoundary(-config.wallThickness / 2, height / 2, config.wallThickness, height * 2), // left
			createBoundary(width + config.wallThickness / 2, height / 2, config.wallThickness, height * 2), // right
		];

		Matter.World.add(engine.world, boundaries);

		// Create physics bodies for car items
		const carElements = container.querySelectorAll<HTMLParagraphElement>(".car-item");
		const entities: Matter.Body[] = [];

		// Calculate positions to spread items across viewport
		let x = 50;
		let y = 100;
		const margin = 20;

		carElements.forEach((el, index) => {
			// Get element dimensions
			const rect = el.getBoundingClientRect();
			const elementWidth = rect.width;
			const elementHeight = rect.height;

			// Check if we need to wrap to next line
			if (x + elementWidth > width - 50) {
				x = 50;
				y += elementHeight + margin;
			}

			// Create physics body
			const body = Matter.Bodies.rectangle(x + elementWidth / 2, y + elementHeight / 2, elementWidth, elementHeight, {
				restitution: config.restitution,
				friction: config.friction,
				frictionAir: config.frictionAir,
				density: config.density,
				chamfer: { radius: 5 },
			});

			// Store reference to DOM element
			(body as any).element = el;
			el.dataset.bodyId = body.id.toString();

			// Add some initial random velocity for dynamic start
			Matter.Body.setVelocity(body, {
				x: (Math.random() - 0.5) * 5,
				y: Math.random() * 2,
			});

			Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.05);

			entities.push(body);
			x += elementWidth + margin;
		});

		entitiesRef.current = entities;
		Matter.World.add(engine.world, entities);

		// Add mouse control
		const mouse = Matter.Mouse.create(container);
		const mouseConstraint = Matter.MouseConstraint.create(engine, {
			mouse: mouse,
			constraint: {
				stiffness: config.mouseStiffness,
				damping: config.mouseDamping,
				render: {
					visible: false,
				},
			},
		});
		mouseConstraintRef.current = mouseConstraint;

		Matter.World.add(engine.world, mouseConstraint);

		// Handle mouse events
		Matter.Events.on(mouseConstraint, "startdrag", (e) => {
			const body = e.body as Matter.Body;
			const el = container.querySelector<HTMLElement>(`[data-body-id="${body.id}"]`);
			if (el) {
				el.classList.add("dragging");
			}
		});

		Matter.Events.on(mouseConstraint, "enddrag", (e) => {
			const body = e.body as Matter.Body;
			const el = container.querySelector<HTMLElement>(`[data-body-id="${body.id}"]`);
			if (el) {
				el.classList.remove("dragging");
			}
		});

		// Animation loop
		const update = () => {
			// Update Matter.js engine
			Matter.Engine.update(engine, 1000 / 60);

			// Update all bodies if mouse constraint exists
			if (mouseConstraintRef.current) {
				const allBodies = Matter.Composite.allBodies(engine.world);
				Matter.MouseConstraint.update(mouseConstraintRef.current, allBodies);
				(Matter.MouseConstraint as any)._triggerEvents(mouseConstraintRef.current);
			}

			// Update DOM elements based on physics bodies
			entitiesRef.current.forEach((body) => {
				const element = (body as any).element as HTMLElement;
				if (element) {
					const x = body.position.x - element.offsetWidth / 2;
					const y = body.position.y - element.offsetHeight / 2;
					element.style.transform = `translate(${x}px, ${y}px) rotate(${body.angle}rad)`;
				}
			});

			animationFrameRef.current = requestAnimationFrame(update);
		};

		update();

		// Handle resize
		const handleResize = () => {
			const newWidth = container.clientWidth;
			const newHeight = container.clientHeight;

			// Update boundary positions
			const newBoundaries = [createBoundary(newWidth / 2, -config.wallThickness / 2, newWidth * 2, config.wallThickness), createBoundary(newWidth / 2, newHeight + config.wallThickness / 2, newWidth * 2, config.wallThickness), createBoundary(-config.wallThickness / 2, newHeight / 2, config.wallThickness, newHeight * 2), createBoundary(newWidth + config.wallThickness / 2, newHeight / 2, config.wallThickness, newHeight * 2)];

			Matter.World.remove(engine.world, boundaries);
			Matter.World.add(engine.world, newBoundaries);
			boundaries.splice(0, boundaries.length, ...newBoundaries);
		};

		window.addEventListener("resize", handleResize);

		// Cleanup
		return () => {
			window.removeEventListener("resize", handleResize);
			if (animationFrameRef.current) {
				cancelAnimationFrame(animationFrameRef.current);
			}
			Matter.World.clear(engine.world, false);
			Matter.Engine.clear(engine);
		};
	}, []);

	return (
		<div className="filler" ref={sceneRef}>
			<div className="filler__cars-container">
				{cars.map((car, index) => (
					<p key={index} className="car-item">
						{car}
					</p>
				))}
			</div>
			<div className="filler__content-container">
				<CopySplit>
					<h2>AUTOMOTIVE LEGENDS OF THE '80s</h2>
				</CopySplit>
				<CopySplit>
					<p>Three revolutionary brands defied the odds. DeLorean's futuristic steel, Tucker's ahead-of-time safety, and Bristol's handcrafted excellence - each wrote their own chapter in automotive history before vanishing into legend.</p>
				</CopySplit>
				<CopySplit>
					<button data-attr={buttonName}>{buttonName}</button>
				</CopySplit>
			</div>
		</div>
	);
};

export default Filler;
