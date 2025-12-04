import "./App.css";

function App() {
	return (
		<div className="container">
			<div className="content">
				<div className="content-inner">
					{/* Hero Section */}
					<section className="hero-section">
						<div className="hero-content">
							{/* Logo and Branding */}
							<div className="brand-header">
								<div className="ps-logo">Ps</div>
								<span className="creative-cloud">
									<svg
										className="sparkle-icon"
										viewBox="0 0 24 24"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											d="M12 2L13.09 8.26L19 6L14.74 10.91L21 12L14.74 13.09L19 18L13.09 15.74L12 22L10.91 15.74L5 18L9.26 13.09L3 12L9.26 10.91L5 6L10.91 8.26L12 2Z"
											fill="currentColor"
										/>
									</svg>
									CREATIVE CLOUD
								</span>
							</div>

							<h1 className="hero-title">
								Adobe Photoshop
								<br />
								<span className="gradient-text">
									Mobile Studio
								</span>
							</h1>
							<p className="hero-subtitle">
								Professional image editing at your fingertips.
								Create stunning artwork, retouch photos, and
								design graphics anywhere with the power of
								Photoshop on iOS.
							</p>

							{/* Feature Cards Grid */}
							<div className="feature-grid">
								<div className="feature-card">
									<div className="feature-card-header">
										<div className="feature-icon purple">
											<svg
												viewBox="0 0 24 24"
												fill="none"
												xmlns="http://www.w3.org/2000/svg"
											>
												<path
													d="M12 2V6M12 18V22M6 12H2M22 12H18M19.07 4.93L16.24 7.76M7.76 16.24L4.93 19.07M19.07 19.07L16.24 16.24M7.76 7.76L4.93 4.93"
													stroke="currentColor"
													strokeWidth="2"
													strokeLinecap="round"
												/>
												<circle
													cx="12"
													cy="12"
													r="4"
													stroke="currentColor"
													strokeWidth="2"
												/>
											</svg>
										</div>
										<h3>Intensity Sliders</h3>
									</div>
									<p>
										Fine-tune every change with intuitive
										intensity sliders
									</p>
								</div>
								<div className="feature-card">
									<div className="feature-card-header">
										<div className="feature-icon purple">
											<svg
												viewBox="0 0 24 24"
												fill="none"
												xmlns="http://www.w3.org/2000/svg"
											>
												<path
													d="M5 9L2 12L5 15"
													stroke="currentColor"
													strokeWidth="2"
													strokeLinecap="round"
													strokeLinejoin="round"
												/>
												<path
													d="M9 5L12 2L15 5"
													stroke="currentColor"
													strokeWidth="2"
													strokeLinecap="round"
													strokeLinejoin="round"
												/>
												<path
													d="M15 19L12 22L9 19"
													stroke="currentColor"
													strokeWidth="2"
													strokeLinecap="round"
													strokeLinejoin="round"
												/>
												<path
													d="M19 9L22 12L19 15"
													stroke="currentColor"
													strokeWidth="2"
													strokeLinecap="round"
													strokeLinejoin="round"
												/>
												<rect
													x="7"
													y="7"
													width="10"
													height="10"
													rx="2"
													stroke="currentColor"
													strokeWidth="2"
												/>
											</svg>
										</div>
										<h3>Object Repositioning</h3>
									</div>
									<p>
										Drag, reposition, and clean up objects
										with automatic background rebuild
									</p>
								</div>
								<div className="feature-card">
									<div className="feature-card-header">
										<div className="feature-icon purple">
											<svg
												viewBox="0 0 24 24"
												fill="none"
												xmlns="http://www.w3.org/2000/svg"
											>
												<path
													d="M12 2L2 7L12 12L22 7L12 2Z"
													stroke="currentColor"
													strokeWidth="2"
													strokeLinecap="round"
													strokeLinejoin="round"
												/>
												<path
													d="M2 17L12 22L22 17"
													stroke="currentColor"
													strokeWidth="2"
													strokeLinecap="round"
													strokeLinejoin="round"
												/>
												<path
													d="M2 12L12 17L22 12"
													stroke="currentColor"
													strokeWidth="2"
													strokeLinecap="round"
													strokeLinejoin="round"
												/>
											</svg>
										</div>
										<h3>Generative Layers</h3>
									</div>
									<p>
										Edit specific areas using generative
										layers instead of global filters
									</p>
								</div>
								<div className="feature-card">
									<div className="feature-card-header">
										<div className="feature-icon purple">
											<svg
												viewBox="0 0 24 24"
												fill="none"
												xmlns="http://www.w3.org/2000/svg"
											>
												<rect
													x="3"
													y="3"
													width="7"
													height="7"
													rx="1"
													stroke="currentColor"
													strokeWidth="2"
												/>
												<rect
													x="14"
													y="3"
													width="7"
													height="7"
													rx="1"
													stroke="currentColor"
													strokeWidth="2"
												/>
												<path
													d="M7 14V17C7 18.1046 7.89543 19 9 19H15C16.1046 19 17 18.1046 17 17V14"
													stroke="currentColor"
													strokeWidth="2"
													strokeLinecap="round"
												/>
												<path
													d="M12 10V16M12 16L9 13M12 16L15 13"
													stroke="currentColor"
													strokeWidth="2"
													strokeLinecap="round"
													strokeLinejoin="round"
												/>
											</svg>
										</div>
										<h3>Style Replication</h3>
									</div>
									<p>
										Match the look of any reference image
										with one-tap style replication
									</p>
								</div>
								<div className="feature-card wide">
									<div className="feature-card-header">
										<div className="feature-icon purple">
											<svg
												viewBox="0 0 24 24"
												fill="none"
												xmlns="http://www.w3.org/2000/svg"
											>
												<path
													d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z"
													stroke="currentColor"
													strokeWidth="2"
													strokeLinecap="round"
													strokeLinejoin="round"
												/>
												<path
													d="M8 9H16M8 13H12"
													stroke="currentColor"
													strokeWidth="2"
													strokeLinecap="round"
												/>
											</svg>
										</div>
										<h3>Natural Language Prompts</h3>
									</div>
									<p>
										Describe edits in natural language and
										let prompts handle complex adjustments
									</p>
								</div>
							</div>

							{/* CTA Buttons */}
							{/* <div className="cta-buttons">
								<button className="btn-primary">
									Download on App Store
								</button>
								<button className="btn-secondary">
									Learn More
								</button>
							</div> */}

							{/* Stats */}
							{/* <div className="stats-row">
								<div className="stat">
									<span className="stat-value">50M+</span>
									<span className="stat-label">
										Active Users
									</span>
								</div>
								<div className="stat">
									<span className="stat-value">4.8★</span>
									<span className="stat-label">
										App Store Rating
									</span>
								</div>
								<div className="stat">
									<span className="stat-value">100+</span>
									<span className="stat-label">
										Creative Tools
									</span>
								</div>
							</div> */}
						</div>
					</section>

					{/* Workflow Card 1: Edit Intensity Control */}
					<section className="workflow-section">
						<div className="workflow-card-inner">
							<span className="workflow-label">
								AI-Assisted Creative Editing Workflows
							</span>
							<h2 className="workflow-title">
								Edit Intensity Control
								<br />– Portrait Cleanup
							</h2>
							<ol className="workflow-steps">
								<li>
									Upload a portrait and let AI generate base
									enhancements.
								</li>
								<li>
									Use intensity sliders to tune skin,
									lighting, and background edits.
								</li>
								<li>
									Toggle between "Basic" and "Advanced" to
									refine specific parameters.
								</li>
								<li>
									Save as a new version while preserving the
									original image
								</li>
							</ol>
							<div className="workflow-decoration"></div>
						</div>
					</section>

					{/* Workflow Card 2: Drag-and-Drop Object Repositioning */}
					<section className="workflow-section">
						<div className="workflow-card-inner">
							<span className="workflow-label">
								AI-Assisted Creative Editing Workflows
							</span>
							<h2 className="workflow-title">
								Drag-and-Drop Object
								<br />
								Repositioning
							</h2>
							<ol className="workflow-steps">
								<li>
									Select an image and activate Drag N Drop
									editing.
								</li>
								<li>
									Grab the target object and drag it to the
									desired position.
								</li>
								<li>
									Let AI reconstruct the background behind the
									moved object.
								</li>
								<li>
									Fine-tune placement and edge blending, then
									confirm the change.
								</li>
							</ol>
							<div className="workflow-decoration"></div>
						</div>
					</section>

					{/* Workflow Card 3: Generative Layers for Local Edits */}
					<section className="workflow-section">
						<div className="workflow-card-inner">
							<span className="workflow-label">
								AI-Assisted Creative Editing Workflows
							</span>
							<h2 className="workflow-title">
								Generative Layers for
								<br />
								Local Edits
							</h2>
							<ol className="workflow-steps">
								<li>
									Import a raw image and trigger generative
									breakdown into layers.
								</li>
								<li>
									Select the layer for the area you want to
									edit (e.g., face, background).
								</li>
								<li>
									Apply prompts or sliders to modify only that
									specific layer.
								</li>
								<li>
									Blend layers back together and export the
									composite result.
								</li>
							</ol>
							<div className="workflow-decoration"></div>
						</div>
					</section>

					{/* Workflow Card 4: Replication Engine – Style Matching */}
					<section className="workflow-section">
						<div className="workflow-card-inner">
							<span className="workflow-label">
								AI-Assisted Creative Editing Workflows
							</span>
							<h2 className="workflow-title">
								Replication Engine –
								<br />
								Style Matching
							</h2>
							<ol className="workflow-steps">
								<li>
									Choose a reference image that has the
									desired look and mood.
								</li>
								<li>
									Select which parameters to replicate
									(texture, saturation, contrast, lighting).
								</li>
								<li>
									Apply the Replication Engine to the target
									photo for automatic style transfer.
								</li>
								<li>
									Adjust strength per parameter and save as a
									reusable style preset
								</li>
							</ol>
							<div className="workflow-decoration"></div>
						</div>
					</section>

					{/* Workflow Card 5: Prompt-Driven Smart Creation */}
					<section className="workflow-section">
						<div className="workflow-card-inner">
							<span className="workflow-label">
								AI-Assisted Creative Editing Workflows
							</span>
							<h2 className="workflow-title">
								Prompt-Driven Smart
								<br />
								Creation
							</h2>
							<ol className="workflow-steps">
								<li>
									Answer a short MCQ flow about poster goal,
									audience, and channel.
								</li>
								<li>
									Let Smart Creation generate an initial
									layout with text and visuals.
								</li>
								<li>
									Refine using natural-language prompts for
									edits across tone, color, and composition.
								</li>
								<li>
									Review AI suggestions, lock preferred
									options, and export final design
								</li>
							</ol>
							<div className="workflow-decoration"></div>
						</div>
					</section>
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
