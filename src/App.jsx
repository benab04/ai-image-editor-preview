import "./App.css";

function App() {
	return (
		<div className="container">
			<div className="content">
				<div className="content-inner">
					{/* Hero Section */}
					<section className="hero-section">
						<div className="hero-content">
							<h1 className="hero-title">
								Adobe Photoshop
								<br />
								Mobile Studio
							</h1>
							<p className="hero-subtitle">
								Create polished visuals with guided, AI-powered
								workflows.
							</p>
							<div className="feature-bubbles">
								<div className="bubble">
									Fine-tune every change with intuitive
									intensity sliders
								</div>
								<div className="bubble">
									Drag, reposition, and clean up objects with
									automatic background rebuild
								</div>
								<div className="bubble">
									Edit specific areas using generative layers
									instead of global filters
								</div>
								<div className="bubble">
									Match the look of any reference image with
									one-tap style replication
								</div>
								<div className="bubble accent">
									Describe edits in natural language and let
									prompts handle complex adjustments
								</div>
							</div>
						</div>
					</section>

					{/* Workflow Card 1: Edit Intensity Control */}
					<section className="workflow-card">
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
					<section className="workflow-card">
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
					<section className="workflow-card">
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
					<section className="workflow-card">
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
					<section className="workflow-card">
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
