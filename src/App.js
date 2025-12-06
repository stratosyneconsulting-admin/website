import React from 'react';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import GuidingLine from './components/UI/GuidingLine';
import Hero from './components/Sections/Hero';
import Process from './components/Sections/Process';
import Services from './components/Sections/Services';

function App() {
	return (
		<div className="relative bg-background min-h-screen selection:bg-accent/20 selection:text-primary">
			<Navbar />

			<main className="relative">
				{/* The Guiding Line runs through the entire main content */}
				<GuidingLine />

				<Hero />
				<Process />
				<Services />

				<section id="contact" className="py-32 container mx-auto px-6 text-center relative z-10">
					<div className="bg-primary rounded-sm p-12 md:p-20 text-white overflow-hidden relative">
						<div className="relative z-10">
							<h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Engineer Your Future?</h2>
							<p className="text-slate-300 mb-10 max-w-xl mx-auto text-lg">
								Schedule a consultation to discuss how we can transform your complex challenges into clear solutions.
							</p>
							<a
								href="mailto:stratosyneconsulting@gmail.com"
								className="inline-block bg-accent px-8 py-4 rounded-sm font-bold text-white hover:bg-white hover:text-primary transition-colors duration-300"
							>
								Book Your Consultation
							</a>
						</div>

						{/* Background pattern */}
						<div className="absolute top-0 left-0 w-full h-full opacity-10">
							<svg width="100%" height="100%">
								<pattern id="footer-grid" width="40" height="40" patternUnits="userSpaceOnUse">
									<path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
								</pattern>
								<rect width="100%" height="100%" fill="url(#footer-grid)" />
							</svg>
						</div>
					</div>
				</section>
			</main>

			<Footer />
		</div>
	);
}

export default App;
