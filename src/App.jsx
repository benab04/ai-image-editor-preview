import "./App.css";

function App() {
	return (
		<div className="container">
			<div className="content">
				<div className="content-inner">
					<h1>Mobile App Preview</h1>
					<p className="subtitle">
						Experience the app in a mobile-optimized view
					</p>

					<div className="instructions">
						<h2>How to Use</h2>
						<ul>
							<li>
								<span className="step">1</span>
								<div>
									<strong>Desktop View:</strong> The mobile
									app appears in a phone frame on the right
									side
								</div>
							</li>
							<li>
								<span className="step">2</span>
								<div>
									<strong>Mobile View:</strong> The app takes
									up the full screen for native experience
								</div>
							</li>
							<li>
								<span className="step">3</span>
								<div>
									<strong>Interact:</strong> All app features
									are fully functional within the embedded
									frame
								</div>
							</li>
						</ul>
					</div>
				</div>
			</div>

			<div className="phone-container">
				<div className="phone-frame">
					{/* <div className="phone-notch"></div> */}
					<div className="phone-screen">
						<iframe
							src={import.meta.env.VITE_WEBSITE_URL || ""}
							title="Embedded App"
							allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
						/>
					</div>
					<div className="phone-bottom-bar"></div>
				</div>
			</div>
		</div>
	);
}

export default App;
