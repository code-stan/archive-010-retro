import { useGSAP } from "@gsap/react";
import "./style.scss";
import { useRef } from "react";
import { gsap } from "gsap";
import CopySplit from "../CopySplit";

const Collection = () => {
	const collectionRef = useRef<HTMLDivElement | null>(null);
	useGSAP(() => {
		const collection = collectionRef.current;
		if (!collection) return;
		const images = collection.querySelectorAll("img");
		const imagesParent = collection.querySelector(".collection__cars");
		gsap.timeline({
			defaults: {
				ease: "power3.out",
			},
			scrollTrigger: {
				trigger: imagesParent,
				start: "top 20%",
				end: "+=100%",
				// pin: true,
				scrub: 0.3,
			},
		})
			.set(imagesParent, { perspective: 800 })
			.from(images, {
				stagger: {
					amount: 0.4,
					from: "random",
					grid: [1, 2],
				},
				y: () => window.innerHeight,
				rotationX: -70,
				transformOrigin: "50% 0%",
				z: -100,
				opacity: 0,
			})
			.to(
				images,
				{
					opacity: 0.45,
					duration: 1,
					immediateRender: false,
				},
				">"
			);
	}, [collectionRef]);
	return (
		<div className="collection" ref={collectionRef}>
			<div className="collection__content-container">
				<CopySplit>
					<h2>classic collections</h2>
				</CopySplit>
				<div className="collection__content">
					<CopySplit>
						<p>each model tells a story of passion, innovation, and the enduring allure of vintage design. take a trip down memory lane, where every detail celebrates the artistry and engineering that transformed cars into living legends</p>
						<button>see more collections</button>
					</CopySplit>
				</div>
			</div>
			<div className="collection__cars">
				{Array.from({ length: 8 }, (_, i) => (
					<img key={i} src={`/cars/0${i + 1}.webp`} width={460.5} height={579} alt={`Car ${i + 1}`} />
				))}
			</div>
		</div>
	);
};

export default Collection;
