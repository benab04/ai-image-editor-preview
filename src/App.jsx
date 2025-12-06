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
								Adobe
								<br />
								<span className="gradient-text">
									Reimagining Photoshop - The AI Editor of 2030
								</span>
							</h1>
							<p className="hero-subtitle">
								Adobe's AI Editor for 2030 brings conversational, intuitive, and context-aware editing to every creator. With natural-language controls, semantic understanding, and mobile-first efficiency, it makes complex edits effortless. Creators stay fully in control through responsive sliders, dynamic layers, and intelligent suggestions.
							</p>

							{/* Feature Cards Grid */}
							<div className="feature-grid">


							</div>


						</div>
					</section>
					<section className="hero-section">
						<div className="hero-content">
							{/* Logo and Branding */}
							{/* <div className="brand-header">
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
							</div> */}

							<h1 className="hero-title">
								List of Features
								<br />
								{/* <span className="gradient-text">
									Reimagining Photoshop - The AI Editor of 2030
								</span> */}
							</h1>
							{/* <p className="hero-subtitle">
								Adobe's AI Editor for 2030 brings conversational, intuitive, and context-aware editing to every creator. With natural-language controls, semantic understanding, and mobile-first efficiency, it makes complex edits effortless. Creators stay fully in control through responsive sliders, dynamic layers, and intelligent suggestions.
							</p> */}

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
										<h3>Instruct Edit</h3>
									</div>
									<p>
										Transform any image instantly using simple natural-language prompts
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
										<h3>Strength Control</h3>
									</div>
									<p>
										Adjust the intensity of any AI edit with precise sliders, ensuring every change looks exactly as intended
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
										<h3> Layer Edit
										</h3>
									</div>
									<p>
										Automatically break images into semantic layers so each component can be edited independently and effortlessly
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
										<h3>Drag-and-Drop</h3>
									</div>
									<p>
										Move and reposition objects naturally, while the system handles extraction, cleanup, and seamless blending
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
										<h3>Poster Creation</h3>
									</div>
									<p>
										Turn rough ideas or prompts into polished, ready-to-use poster designs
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
										<h3>Sketch to Image</h3>
									</div>
									<p>
										Convert quick doodles into realistic or stylized objects that integrate smoothly into your photo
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
										<h3>Replication</h3>
									</div>
									<p>
										Instantly apply the visual style of any reference image to your own image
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
										<h3>Smart Suggestion</h3>
									</div>
									<p>
										Get intelligent, context-aware edit recommendations based on your image's lighting, mood, and composition
									</p>
								</div>
							</div>


						</div>
					</section>

					{/* Workflow Card 1: Edit Intensity Control */}
					<section className="workflow-section">
						<div className="workflow-card-inner">
							<span className="workflow-label">
								AI-Assisted Creative Editing Workflows
							</span>
							<h2 className="workflow-title">
								Instruct Edit 								<br />- Natural Language Editing
							</h2>
							<ol className="workflow-steps">
								<li>
									Upload an image and describe the change you want using a simple instruction.
								</li>
								<li>
									AI interprets the prompt and generates an initial edited version.


								</li>
								<li>
									Review the applied change and refine it by adding follow-up instructions.</li>
								<li>
									Save the updated result or continue stacking additional edits.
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
								Strength Control
								<br />
								- Edit Intensity Adjustment							</h2>
							<ol className="workflow-steps">
								<li>
									Apply an instruction-based edit such as “add warm lighting” or “make the object smile”.
								</li>
								<li>
									Adjust the corresponding strength slider to control how strongly the edit influences the image.

								</li>
								<li>
									Revisit previous edits and modify their individual intensity levels anytime.
								</li>
								<li>
									Confirm the final balance of all edits and export the refined version.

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
								Layer Edit 							<br />
								- Semantic Layer-Based Editing
							</h2>
							<ol className="workflow-steps">
								<li>
									Upload an image and let AI automatically separate it into semantic layers
								</li>
								<li>
									Select a layer to isolate only that component for editing.
								</li>
								<li>
									Apply changes-color, lighting, texture, or replacement-without affecting the rest of the image.

								</li>
								<li>
									Merge or export with all layers update.								</li>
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
								Drag-and-Drop
								<br />
								- Object Repositioning							</h2>
							<ol className="workflow-steps">
								<li>
									Double tap any object in the image to auto-extract it using AI.

								</li>
								<li>
									Drag the object to a new position within the scene.

								</li>
								<li>
									AI reconstructs the background and adjusts shadows and lighting for seamless blending.

								</li>
								<li>
									Approve the new layout or continue repositioning additional elements.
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
								Poster Creation
								<br />
								- Idea to Poster Workflow

							</h2>
							<ol className="workflow-steps">
								<li>
									Enter a theme, mood, or short prompt describing your poster concept.

								</li>
								<li>
									AI asks a few clarifying questions to better understand style, layout, and intent.
								</li>
								<li>
									Provide quick answers, and the system refines the creative direction based on your inputs.
								</li>
								<li>
									AI generates a polished poster aligned with your prompt and clarifications.
								</li>
							</ol>
							<div className="workflow-decoration"></div>
						</div>
					</section>
					{/* Workflow Card 6: Prompt-Driven Smart Creation */}
					<section className="workflow-section">
						<div className="workflow-card-inner">
							<span className="workflow-label">
								AI-Assisted Creative Editing Workflows
							</span>
							<h2 className="workflow-title">
								Sketch to Image
								<br />
								- Doodle-to-Realistic Element
							</h2>
							<ol className="workflow-steps">
								<li>
									Draw a quick sketch or doodle directly on the canvas.
								</li>
								<li>
									AI interprets the sketch and generates a realistic or stylized object based on context.								</li>

							</ol>
							<div className="workflow-decoration"></div>
						</div>
					</section>
					{/* Workflow Card 7: Prompt-Driven Smart Creation */}
					<section className="workflow-section">
						<div className="workflow-card-inner">
							<span className="workflow-label">
								AI-Assisted Creative Editing Workflows
							</span>
							<h2 className="workflow-title">
								Replication								<br />
								- Idea to Poster Workflow

							</h2>
							<ol className="workflow-steps">
								<li>
									Upload a reference image whose style elements you want to replicate.
								</li>
								<li>
									Describe which specific parameters of the reference image, you want applied to your own image.
								</li>
								<li>
									AI analyzes the reference image and extracts only the requested stylistic attributes.


								</li>
								<li>
									The selected style elements are applied to your content, with the option to fine-tune intensity before saving.								</li>
							</ol>
							<div className="workflow-decoration"></div>
						</div>
					</section>
					{/* Workflow Card 8: Prompt-Driven Smart Creation */}
					<section className="workflow-section">
						<div className="workflow-card-inner">
							<span className="workflow-label">
								AI-Assisted Creative Editing Workflows
							</span>
							<h2 className="workflow-title">
								Smart Suggestion								<br />
								- AI-Driven Enhancement Options

							</h2>
							<ol className="workflow-steps">
								<li>
									Upload an image and let the system analyze lighting, mood, composition, and subject clarity.
								</li>
								<li>
									Receive context-aware editing suggestions tailored to common enhancement needs.

								</li>
								<li>
									Apply your chosen enhancement.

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
							// className="phone-iframe"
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
