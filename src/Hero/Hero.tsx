import CopySplit from "../CopySplit";
import "./style.scss";

const Hero = () => {
	const navItems = ["collections", "legends of the 80’s", "big three", "book appointment"];
	return (
		<div className="hero">
			<nav className="hero__nav">
				{navItems.map((item) => (
					<span key={item}>{item}</span>
				))}
			</nav>
			<div className="hero__container">
				<h1>Retro</h1>
				<div className="hero__img-container">
					<img src="/hero.webp" width={1440} height={762} alt="" />
				</div>
			</div>
			<CopySplit>
				<p className="hero__description">like a library has books, our collection has stories—each vintage car a chapter in the living history of design and drive. within our retro portal, timeless rides reveal whispered secrets of an era where passion reigned supreme</p>
			</CopySplit>
		</div>
	);
};

export default Hero;
