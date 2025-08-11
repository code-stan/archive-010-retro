import Collection from "./Collection/Collection";
import Filler from "./Fillter/Filler";
import Footer from "./Footer/Footer";
import Hero from "./Hero/Hero";
import SmoothScroll from "./smoothScroll";

function App() {
	return (
		<SmoothScroll>
			<main className="app">
				<Hero />
				<Collection />
				<Filler />
				<Footer />
			</main>
		</SmoothScroll>
	);
}

export default App;
