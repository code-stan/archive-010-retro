import CopySplit from "../CopySplit";
import "./style.scss";

const Footer = () => {
	const navItems = ["CARS", "OLD CARS", "big three"];
	const contactItems = ["15, Ayodele str, ikotun lagos", "+234-70234678", "ayomideraphael609@gmail.com"];

	const marqueeText = "Three revolutionary brands defied the odds. DeLorean's futuristic steel, Tucker's ahead-of-time safety, and Bristol's handcrafted excellence - each wrote their own chapter in automotive history before vanishing into legend.";

	return (
		<footer className="footer">
			<div className="cars-container"></div>

			<nav className="footer__nav">
				<div className="footer__nav-item-container">
					{navItems.map((item, index) => (
						<CopySplit key={index}>
							<span>{item}</span>
						</CopySplit>
					))}
				</div>
			</nav>

			<div className="footer__contact">
				{contactItems.map((item, index) => (
					<CopySplit key={index}>
						<span>{item}</span>
					</CopySplit>
				))}
			</div>

			<div className="footer__logo-container">
				<CopySplit>
					<h1 className="logo">retro</h1>
				</CopySplit>
			</div>

			<div className="footer__marquee">
				<div className="footer__marquee-content">
					{Array(2)
						.fill(marqueeText)
						.map((item, i) => (
							<p key={item + i} className="footer__marquee-item">
								<CopySplit>{item}</CopySplit>
							</p>
						))}
				</div>
			</div>

			<div className="footer__bg-image">
				<img src="/footer.webp" alt="" width={1440} height={356} />
			</div>
		</footer>
	);
};

export default Footer;
