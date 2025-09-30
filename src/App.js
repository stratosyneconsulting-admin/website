import React, { useState } from 'react';
import './App.css';
import Logo from './logo.svg';

// Import icons for each service
import { FaCogs, FaHeartbeat, FaLaptopCode, FaPencilRuler, FaCloud, FaDatabase, FaLock, FaCube } from 'react-icons/fa';

const services = [
	{
		title: 'DevOps',
		summary: 'End-to-end automation and CI/CD pipelines.',
		details:
			'We streamline your software delivery process with robust CI/CD pipelines, infrastructure as code, and automation, ensuring faster and more reliable releases.',
		icon: <FaCogs className="service-icon" style={{ color: '#e60028' }} />,
	},
	{
		title: 'SRE - Alerting and Monitoring',
		summary: 'Proactive reliability engineering.',
		details:
			'Our SRE team implements advanced alerting and monitoring solutions, enabling proactive incident response and maintaining high system reliability.',
		icon: <FaHeartbeat className="service-icon" style={{ color: '#0070f3' }} />,
	},
	{
		title: 'Website Development',
		summary: 'Modern, responsive web solutions.',
		details:
			'We build fast, secure, and scalable websites tailored to your business needs, using the latest technologies and best practices.',
		icon: <FaLaptopCode className="service-icon" style={{ color: '#181818' }} />,
	},
	{
		title: 'Product Design',
		summary: 'User-centric digital experiences.',
		details:
			'Our design team crafts intuitive and engaging user experiences, from wireframes to polished interfaces, ensuring your product stands out.',
		icon: <FaPencilRuler className="service-icon" style={{ color: '#e60028' }} />,
	},
	{
		title: 'Cloud Services / Solution Architecture',
		summary: 'Scalable and secure cloud solutions.',
		details:
			'We architect, migrate, and manage cloud infrastructure on AWS, Azure, or GCP, optimizing for performance, cost, and security.',
		icon: <FaCloud className="service-icon" style={{ color: '#0070f3' }} />,
	},
	{
		title: 'Database Management',
		summary: 'Reliable data solutions.',
		details:
			'Our experts handle database design, optimization, migration, and maintenance, ensuring your data is always available and secure.',
		icon: <FaDatabase className="service-icon" style={{ color: '#181818' }} />,
	},
	{
		title: 'Blockchain Development',
		summary: 'Next-gen decentralized apps.',
		details:
			'We develop secure and scalable blockchain solutions, including smart contracts, dApps, and integrations with existing systems.',
		icon: <FaCube className="service-icon" style={{ color: '#e60028' }} />,
	},
	{
		title: 'Information/Cloud Security',
		summary: 'Protect your digital assets.',
		details:
			'We provide comprehensive security assessments, cloud security architecture, and ongoing monitoring to safeguard your information.',
		icon: <FaLock className="service-icon" style={{ color: '#0070f3' }} />,
	},
];

function App() {
	const [openIndex, setOpenIndex] = useState(null);
	const [isScrolled, setIsScrolled] = useState(false);

	// Handle scroll effect for header
	React.useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 20);
		};
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	const scrollToSection = (sectionId) => {
		const element = document.getElementById(sectionId);
		if (element) {
			element.scrollIntoView({ behavior: 'smooth' });
		}
	};

	const handleToggle = (idx) => {
		setOpenIndex(openIndex === idx ? null : idx);
	};

	return (
		<div>
			<header className={`main-header${isScrolled ? ' scrolled' : ''}`}>
				<div className="container header-flex">
					<img src={Logo} alt="Stratosyne Logo" className="company-logo" />
					<div className="logo-text">Stratosyne Consulting</div>
					<nav>
						<a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About</a>
						<a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Services</a>
						<a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a>
					</nav>
				</div>
			</header>

			<section className="hero">
				<div className="container">
					<h1>Empowering Your Business Transformation</h1>
					<p>Expert consulting for strategy, technology, and growth.</p>
					<div className="hero-buttons">
						<button 
							className="primary-btn" 
							onClick={() => scrollToSection('services')}
						>
							Explore Services
						</button>
						<button 
							className="secondary-btn"
							onClick={() => scrollToSection('contact')}
						>
							Contact Us
						</button>
					</div>
				</div>
			</section>

			<section id="about" className="about-section">
				<div className="container">
					<h2>About Us</h2>
					<p className="about-lead">
						Empowering businesses through innovative technology solutions and expert consulting.
					</p>
					<p className="about-text">
						Stratosyne Consulting helps organizations achieve their goals through expert advice, innovative solutions, and
						hands-on support. We combine deep technical expertise with business acumen to deliver transformative results.
					</p>
					<div className="about-stats">
						<div className="stat-item">
							<span className="stat-number">50+</span>
							<span className="stat-label">Projects Delivered</span>
						</div>
						<div className="stat-item">
							<span className="stat-number">95%</span>
							<span className="stat-label">Client Satisfaction</span>
						</div>
						<div className="stat-item">
							<span className="stat-number">24/7</span>
							<span className="stat-label">Support</span>
						</div>
					</div>
				</div>
			</section>

			<section id="services" className="services-section">
				<div className="container">
					<h2>Our Services</h2>
					<div className="services-list">
						{services.map((service, idx) => (
							<div
								key={service.title}
								className={`service-card${openIndex === idx ? ' open' : ''}`}
								onClick={() => handleToggle(idx)}
								style={{ cursor: 'pointer' }}
							>
								<div className="service-header">
									{service.icon}
									<h3>{service.title}</h3>
								</div>
								<p>{service.summary}</p>
								{openIndex === idx && (
									<div className="service-details">
										<p>{service.details}</p>
									</div>
								)}
							</div>
						))}
					</div>
				</div>
			</section>

			<section id="contact" className="contact-section">
				<div className="container">
					<h2>Contact Us</h2>
					<p>
						Email:{' '}
						<a href="mailto:stratosyneconsulting@gmail.com">stratosyneconsulting@gmail.com</a>
					</p>
				</div>
			</section>

			<footer className="main-footer">
				<div className="container">
					&copy; {new Date().getFullYear()} Stratosyne Consulting. All rights reserved.
				</div>
			</footer>
		</div>
	);
}

export default App;

