# Project: Interactive Talks & Essays — On the Shoulders of Giants

## 1. Context

I am a Staff Software Engineer with over 13 years of experience in software engineering. My professional and intellectual interests include distributed systems, artificial intelligence, mathematics, astronomy, energy, optimization, and the history of scientific discovery.

My personal website is:

https://www.juanrivillas.com/

I want to introduce a new section dedicated to interactive technical talks and essays. This should become a distinctive part of my professional identity and demonstrate how I think, how I connect ideas across disciplines, and how I communicate complex technical concepts.

I do not want to build another conventional technical blog or a static collection of presentation slides.

I want to create an experience where storytelling, mathematics, history, software engineering, and interactive visualizations come together.

The guiding principle is:

**Don't just explain an idea. Let the reader discover it.**

The first publication will be:

**On the Shoulders of Giants: The Extraordinary Journey from Newton to Large Language Models.**

It should be possible to experience this publication as both an interactive long-form essay and a full-screen presentation that I can use to deliver a 30–40 minute conference talk.

---

## 2. Before implementing anything

Inspect the existing repository thoroughly.

Understand:

- The existing framework and technology stack.
- Routing conventions.
- Component architecture.
- Design system and styling conventions.
- Typography.
- Existing blog implementation.
- Content management strategy.
- Build and deployment infrastructure.
- Testing conventions.
- Existing animation libraries.
- SEO and accessibility implementation.
- Mobile responsiveness.

Read any existing CLAUDE.md, README, architectural documentation, and relevant configuration files.

Do not assume that the project uses Next.js, React, or any particular framework before inspecting it.

Do not rewrite unrelated parts of the website.

Preserve existing functionality, URLs, blog posts, and architectural conventions unless there is a compelling reason to change them.

Before implementation, produce a concise architectural plan explaining:

1. How the new section will integrate into the existing website.
2. How content will be shared between reading and presentation modes.
3. How interactive mathematical components will be organized.
4. Which dependencies are necessary and why.
5. How future interactive publications can be added.
6. Any important trade-offs or limitations.

After establishing the plan, proceed with implementation unless a genuinely blocking architectural decision requires my input.

Do not stop after creating a proposal or scaffold. Deliver a functional implementation.

---

## 3. Product vision

Introduce a new section called:

**Talks & Interactive Essays**

Suggested routes:

- `/talks`
- `/talks/on-the-shoulders-of-giants`
- `/talks/on-the-shoulders-of-giants/present`

Adapt these routes if the existing website has different routing conventions.

The `/talks` page should serve as a publication index.

Each publication should support:

- Title.
- Subtitle.
- Description.
- Publication date.
- Estimated reading time.
- Estimated presentation duration.
- Topics and tags.
- Custom visual identity.
- Author information.
- Reading mode.
- Presentation mode.
- References and bibliography.
- Shareable chapter links.

The architecture must support future publications without requiring substantial changes to the underlying presentation engine.

Potential future publications include:

- The Architecture of Intelligence — Why building intelligent agents is fundamentally a distributed systems problem.
- The Cost of Intelligence — Energy, entropy, computation, and the physical limits of artificial intelligence.
- The Geometry of Knowledge — How vectors and high-dimensional spaces allow machines to represent meaning.
- The Beauty of Optimization — From physical systems to machine learning.

Do not create placeholder publications for these topics in production. They are examples of the intended extensibility.

---

## 4. Design philosophy

I want the experience to feel exceptional, memorable, intellectual, and minimalist.

It should feel like a combination of:

- A beautifully designed scientific publication.
- An interactive mathematics textbook.
- A cinematic documentary.
- A high-quality engineering portfolio.
- A modern conference presentation.

Use the following websites and creators as conceptual inspiration, not as designs to copy:

- https://ciechanow.ski/
- https://distill.pub/
- https://www.3blue1brown.com/
- https://pudding.cool/
- https://explorabl.es/

The most important inspiration is the way Bartosz Ciechanowski explains complex concepts through interactive visualizations.

I also appreciate the way 3Blue1Brown uses motion to build mathematical intuition.

### Visual identity

The visual language should draw inspiration from:

- Astronomy.
- Black holes.
- Orbital mechanics.
- Gravitational fields.
- Mathematical geometry.
- Energy.
- Scientific diagrams.
- The interconnected nature of knowledge.

However, remember that I am a software engineer, not a physicist. The visual identity should reinforce my intellectual interests without misrepresenting my professional identity.

### Color palette

Use the existing website's design system wherever possible.

For this publication, consider a dark, scientific visual theme with:

- Near-black background: `#090C12`
- Elevated surfaces: `#101820`
- Primary text: `#E8EDF2`
- Secondary text: `#94A3B8`
- Mathematical accents: `#5EEAD4`
- Scientific blue: `#83B8C9`
- Historical or discovery accents: `#D9A066`

Treat these as a starting point, not a mandatory replacement for the existing website's palette.

Use accent colors meaningfully and consistently across visualizations.

Avoid excessive gradients, glowing effects, glassmorphism, and decorative elements.

### Typography

Typography is extremely important.

Explore an editorial serif font for major titles, a clean sans-serif for prose, and a restrained monospace font for mathematical labels, dates, and technical details.

Possible combinations:

- Instrument Serif + Geist.
- Newsreader + Inter.
- Source Serif 4 + IBM Plex Sans.
- IBM Plex Mono for mathematical annotations.

Evaluate these against the website's existing typography.

Use generous whitespace, strong typographic hierarchy, readable line lengths, and careful spacing.

Avoid making the experience look like a generic SaaS dashboard or an AI-generated landing page.

### Animation philosophy

Animations must communicate something.

Every meaningful animation should help explain:

- A mathematical transformation.
- A historical transition.
- A relationship between concepts.
- An optimization process.
- A flow of information.
- The emergence of complexity from simpler components.

Decorative animations should be subtle and secondary.

Respect `prefers-reduced-motion`.

---

## 5. Publication landing page

Create a compelling landing experience for the first publication.

Display:

INTERACTIVE TALK / 001

# On the Shoulders of Giants

The extraordinary journey from Newton to large language models.

350 years of discoveries. One interconnected story.

Juan Rivillas — Staff Software Engineer

Provide two prominent actions:

- Explore the story.
- Enter presentation mode.

Include an elegant, original animated hero visualization.

The preferred concept is an abstract gravitational field or black-hole-inspired visualization representing centuries of knowledge converging into a single point.

Potential visual elements:

- Thin elliptical orbital paths.
- Particles moving along mathematical trajectories.
- Subtle gravitational distortion.
- Historical discoveries represented as points.
- Connections gradually emerging between discoveries.
- A central region representing the convergence of knowledge.

The animation should feel precise, mathematical, and sophisticated rather than resembling a science-fiction video game.

Use SVG, Canvas, or WebGL depending on the actual requirements and existing architecture.

Do not introduce a heavy 3D dependency solely for a decorative animation that can be achieved efficiently with SVG or Canvas.

The hero must remain attractive when animations are disabled.

---

## 6. Two modes, one content source

The most important architectural requirement is that the essay and presentation must share the same underlying content and interactive components.

Do not maintain two independent versions of the publication.

### Reading mode

Reading mode should be an immersive long-form essay.

Features:

- Scroll-driven storytelling.
- Sticky interactive visualizations where appropriate.
- Chapter navigation.
- Reading progress indicator.
- Deep links to individual sections.
- Responsive typography.
- Historical illustrations.
- Interactive mathematical experiments.
- Expandable mathematical details.
- Inline citations.
- Bibliography.
- Smooth transitions between chapters.
- An option to switch to presentation mode.

For selected sections, use scrollytelling.

For example, as the reader progresses through the explanation of a neural network, the visualization could evolve from a single neuron to multiple connected layers and then illustrate forward propagation and backpropagation.

Do not use scroll hijacking.

Readers must retain normal browser scrolling behavior.

### Presentation mode

Presentation mode must be suitable for delivering a real conference talk.

Requirements:

- Full-screen presentation.
- 16:9 slide layout that adapts to different displays.
- Keyboard navigation.
- Arrow keys, space, Page Up, and Page Down.
- Home and End navigation.
- Slide numbers.
- Presentation progress.
- Slide overview.
- Smooth transitions.
- Incremental content reveals.
- Interactive mathematical experiments.
- Deep links to individual slides.
- Touch navigation.
- Presenter notes.
- Presentation timer.
- Optional separate presenter window with current slide, next slide, notes, and elapsed time.
- Ability to exit full-screen mode.
- Ability to restart the presentation.

Use Reveal.js if it integrates naturally with the existing architecture.

If Reveal.js introduces unnecessary complexity, implement a lightweight presentation engine using the existing framework.

Do not sacrifice the interactive mathematical components to accommodate the presentation framework.

Interactive controls must not accidentally trigger slide navigation.

For example, pressing an arrow key while manipulating a slider should adjust the slider rather than advance the presentation.

Presentation mode should prioritize legibility from a distance.

Avoid dense paragraphs on slides. The full narrative belongs in the presenter notes.

Where practical, provide an offline-capable presentation build or cache the required assets so that a conference venue's unreliable internet connection does not break the experience.

---

## 7. Content architecture

Design a reusable content model that supports:

- Acts.
- Chapters.
- Slides.
- Historical events.
- Historical figures.
- Narrative prose.
- Presenter notes.
- Mathematical equations.
- Interactive experiments.
- Historical images.
- Citations.
- Incremental reveal steps.

Consider MDX if compatible with the existing framework.

Otherwise, use typed content definitions and reusable components.

A possible conceptual structure is:

```typescript
interface Publication {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  author: string;
  publishedAt?: string;
  readingTimeMinutes: number;
  presentationDurationMinutes: number;
  tags: string[];
  acts: Act[];
  references: Reference[];
}

interface Act {
  id: string;
  title: string;
  description?: string;
  chapters: Chapter[];
}

interface Chapter {
  id: string;
  title: string;
  year?: string;
  narrative: ContentBlock[];
  slides: Slide[];
  references?: string[];
}

interface Slide {
  id: string;
  title: string;
  content: ContentBlock[];
  speakerNotes: string;
  estimatedDurationSeconds?: number;
  revealSteps?: RevealStep[];
}
```

This is illustrative. Adapt it to the actual framework and avoid unnecessary abstraction.

The content model should allow reading mode and presentation mode to render the same concepts differently without duplicating their source material.

Mathematical logic must be separated from rendering logic.

For example, gradient descent should have a pure mathematical implementation that can be independently tested and consumed by both presentation and reading components.

---

## 8. Narrative: On the Shoulders of Giants

The publication tells the story of the mathematical, scientific, and engineering discoveries that made modern large language models possible.

The objective is not to provide a comprehensive history of AI.

The objective is to show how discoveries from different disciplines and centuries eventually converged.

The audience should repeatedly experience the realization:

"So that's why we learned this in college."

### Opening

Begin with Isaac Newton's famous quote from his letter to Robert Hooke:

"If I have seen further, it is by standing on the shoulders of giants."

The opening should be visually restrained and dramatic.

The personal motivation behind the talk is that I started reading *Why Machines Learn* by Anil Ananthaswamy and began rediscovering mathematics I had studied during my undergraduate education, as well as statistics I had studied in a graduate-level statistics for data science course.

Concepts that once seemed independent suddenly became pieces of a much larger puzzle.

The central question is:

**How did humanity go from trying to understand the motion of planets to building machines that can generate language?**

Use three recurring themes:

- Representation: How do we turn the world into mathematics?
- Learning: How do we improve our predictions based on mistakes?
- Scale: How do we make these ideas work at increasingly larger levels of complexity?

### Act I — Before machines could learn

#### Chapter 1: On the shoulders of giants

Introduce Newton's quote and the idea that scientific knowledge is cumulative.

Explain that modern AI is the convergence of centuries of discoveries rather than an isolated technological revolution.

#### Chapter 2: Understanding a universe that changes

Introduce Newton and Leibniz and the independent development of calculus.

Explain derivatives intuitively as a way to understand how one quantity changes in response to another.

Connect planetary motion to the eventual problem of understanding how changing a neural network parameter affects its error.

Interactive experiment: orbital motion and instantaneous rates of change.

#### Chapter 3: Finding the best possible answer

Introduce Legendre and Gauss and the method of least squares.

Explain the challenge of imperfect astronomical observations.

Introduce prediction, residuals, error functions, and minimizing error.

Interactive experiment: fit a line to noisy observations.

#### Chapter 4: Learning to live with uncertainty

Introduce probability and Thomas Bayes.

Explain how new evidence can change our expectations.

Connect probabilistic thinking to modern language models without suggesting that LLM training is simply Bayesian inference.

Interactive experiment: Bayesian belief updating.

#### Chapter 5: Turning the world into numbers

Introduce vectors and matrices, with historical context from Grassmann, Cayley, and other contributors.

Explain how objects, images, sounds, and language can be represented numerically.

Interactive experiment: represent a physical object or image as a numerical vector.

### Act II — The dream of an artificial brain

#### Chapter 6: What if we could imitate nature?

Introduce McCulloch and Pitts in 1943 and Donald Hebb in 1949.

Explain the mathematical abstraction of a neuron and the idea that learning may involve changing the strengths of connections.

Avoid suggesting that artificial neural networks accurately reproduce biological brains.

#### Chapter 7: A machine that could learn

Introduce Frank Rosenblatt and the perceptron.

Explain the transition from explicitly programming decision rules to learning decision rules from examples.

Include historically appropriate photographs of the Mark I Perceptron if properly licensed.

#### Chapter 8: Programming versus learning

Contrast traditional programming with supervised machine learning.

Traditional programming:

Data + Rules → Answers

Supervised machine learning:

Data + Expected Answers → Learned Model

Use an animated diagram.

#### Chapter 9: The simplicity of a neuron

Introduce inputs, weights, bias, dot products, and activation functions.

Use an intuitive example involving fruit classification.

Interactive experiment: adjustable perceptron weights.

#### Chapter 10: The problem that broke the dream

Introduce linear separability, XOR, and the limitations explored by Minsky and Papert.

Let the audience attempt to solve XOR using a single straight decision boundary.

Explain that scientific failure often reveals the next important question.

Avoid presenting the decline of neural network research as the consequence of a single book or event.

### Act III — Learning from mistakes

#### Chapter 11: Intelligence through composition

Introduce multilayer neural networks.

Connect this idea to software engineering and composition.

Explain why nonlinear activation functions are necessary.

Interactive experiment: combine simple decision boundaries to solve XOR.

#### Chapter 12: The mountain in the fog

Introduce Cauchy's work on steepest descent and the intuition behind gradient descent.

Use the metaphor of a person trying to reach the bottom of a mountain while surrounded by fog.

Connect derivatives to optimization.

Interactive experiment: gradient descent with adjustable learning rate.

#### Chapter 13: Who is responsible for the mistake?

Introduce the chain rule and backpropagation.

Discuss Paul Werbos and the influential 1986 work of Rumelhart, Hinton, and Williams.

Explain the distinction between calculating gradients and using an optimizer to update parameters.

Interactive experiment: forward propagation and backward gradient propagation.

#### Chapter 14: The right idea at the wrong time

Explain computational limitations, data scarcity, and the difficulty of training deep networks.

Introduce important contributions from LeCun, Hinton, Bengio, and other researchers.

Mention alternative machine learning approaches without going into unnecessary mathematical detail.

#### Chapter 15: When video games helped change AI

Introduce GPUs, parallel computation, ImageNet, and AlexNet.

Explain how graphics hardware became useful for neural network computation.

Connect individual dot products to matrix multiplication and parallel execution.

Show AlexNet's historical ImageNet performance compared with the runner-up.

Use verified historical figures.

### Act IV — When meaning became geometry

#### Chapter 16: How do you teach a computer what a word means?

Introduce the distributional hypothesis and J. R. Firth's famous observation about understanding words through their context.

Use the example of dog, cat, and refrigerator.

Explain why arbitrary numerical identifiers do not inherently encode semantic relationships.

#### Chapter 17: Meaning becomes geometry

Introduce neural language models, Bengio's 2003 work, and Word2Vec in 2013.

Explain learned vector representations.

Interactive experiment: explore an embedding space containing related concepts.

#### Chapter 18: Can we calculate meaning?

Introduce the famous illustrative relationship:

King − Man + Woman ≈ Queen

Explain that certain relationships can emerge as directions in learned embedding spaces.

Do not present this property as exact, universal, or free from bias.

Interactive experiment: vector arithmetic.

#### Chapter 19: Measuring how similar two ideas are

Introduce cosine similarity and the angle between vectors.

Connect embeddings to semantic search and retrieval-augmented generation.

Include a brief personal connection to my AI product, momento.baby, where vector representations and retrieval are used in practical software engineering.

Interactive experiment: adjustable vector angles and cosine similarity.

### Act V — Learning to pay attention

#### Chapter 20: Language is a sequence

Introduce probabilistic sequence modeling, recurrent neural networks, and LSTMs.

Consider including Andrey Markov's 1913 analysis of sequences in Pushkin's *Eugene Onegin* as a historical connection to language modeling.

Also consider Claude Shannon's work on information theory and the predictability of English text.

These additions should strengthen the narrative without significantly increasing the duration of the talk.

Explain the challenges of long-range dependencies and sequential computation.

#### Chapter 21: Attention

Introduce attention mechanisms and their role in neural machine translation.

Use two sentences containing the word "bank" in different contexts.

For a bidirectional attention illustration, explicitly identify it as such.

For an autoregressive Transformer illustration, respect causal masking and use examples where relevant context precedes the ambiguous token.

Interactive experiment: contextual attention.

#### Chapter 22: Attention Is All You Need

Introduce the 2017 Transformer paper.

Explain the architectural significance of attention and parallelizable training.

Connect the Transformer to the mathematical concepts introduced earlier.

#### Chapter 23: Centuries of mathematics in one equation

Display the scaled dot-product attention equation:

Attention(Q, K, V) = softmax(QKᵀ / √dₖ)V

Explain:

- Queries, keys, and values.
- Vector representations.
- Dot products.
- Matrix multiplication.
- Scaling.
- Softmax.
- Weighted combinations.

The objective is not to derive the equation but to show that the audience has already encountered many of its underlying concepts.

Interactive experiment: scaled dot-product attention.

### Act VI — The convergence

#### Chapter 24: A surprisingly simple objective

Introduce autoregressive next-token prediction.

Explain how predicting language encourages models to learn useful representations of linguistic patterns, facts, relationships, and other structures.

Explain the distinction between pretraining and post-training.

Interactive experiment: next-token probability distributions and sampling.

#### Chapter 25: The engineering of intelligence

Explain that modern AI is also an extraordinary software and infrastructure engineering achievement.

Discuss:

- Distributed training.
- GPU clusters.
- Parallel computation.
- Memory bandwidth.
- Networking.
- Synchronization.
- Fault tolerance.
- Energy consumption.
- Computational efficiency.
- Inference infrastructure.

Connect this section to my professional interests in distributed systems, optimization, and energy.

Avoid turning the talk into a detailed infrastructure lecture.

#### Chapter 26: Standing on their shoulders

Bring together all the concepts introduced throughout the publication.

Create a beautiful animated convergence visualization showing the contributions of:

- Calculus.
- Linear algebra.
- Probability.
- Statistics.
- Optimization.
- Neuroscience.
- Information theory.
- Computer science.
- Linguistics.
- Distributed systems.
- Hardware engineering.

These should converge toward modern large language models.

Return to Newton's original quote.

End with:

"Today, we are standing on the shoulders of those giants.

And perhaps the most exciting question is not what artificial intelligence will allow us to do tomorrow.

Perhaps the most exciting question is:

What will future generations be able to see by standing on our shoulders?"

The final question should appear by itself on a visually restrained slide.

---

## 9. Interactive mathematical experiments

The interactive experiments are the most important differentiating feature of this project.

Do not implement them as static screenshots, decorative animations, or fake simulations.

Where an experiment represents a mathematical process, implement the actual underlying mathematics.

Every experiment should include:

- A clear conceptual objective.
- Sensible default parameters.
- Interactive controls.
- Immediate visual feedback.
- A reset mechanism.
- Accessible labels.
- Keyboard interaction.
- A concise explanation.
- Optional mathematical details.
- A responsive layout.
- Reduced-motion support.

Use deterministic seeded randomness where reproducibility is useful.

### Experiment 1 — The moving planet

Concept: derivatives and instantaneous change.

Create an orbital visualization with a moving body.

Display:

- Orbital trajectory.
- Current position.
- Velocity vector.
- Tangent to the trajectory.
- Time.

Controls:

- Play/pause.
- Time scrubber.
- Animation speed.
- Optional orbital eccentricity.

Use a mathematically consistent orbit model.

If modeling an elliptical Keplerian orbit, do not imply constant angular velocity unless that simplification is explicitly disclosed.

The reader should understand that calculus allows us to describe motion at a particular instant.

### Experiment 2 — Finding the perfect line

Concept: least squares and linear regression.

Render a scatterplot containing reproducible noisy observations.

Display:

- Candidate regression line.
- Residuals.
- Squared errors.
- Mean squared error.
- Optimal least-squares line when requested.

Controls:

- Slope.
- Intercept.
- Noise level.
- Generate new observations.
- Fit optimal line.
- Reset.

Animate the line moving toward the least-squares solution.

The loss must be calculated from the actual data.

### Experiment 3 — Updating our beliefs

Concept: Bayesian probability.

Use an intuitive scenario such as predicting rain after observing dark clouds.

Allow the reader to modify:

- Prior probability.
- Probability of observing evidence given the hypothesis.
- Probability of observing evidence given the alternative hypothesis.

Calculate and display the posterior probability using Bayes' theorem.

Use an area-based or natural-frequency visualization to make the intuition accessible.

Handle invalid or undefined probability combinations appropriately.

### Experiment 4 — The artificial neuron

Concept: perceptron.

Render a neuron with multiple inputs and adjustable weights.

Implement:

```text
z = w · x + b
prediction = step(z)
```

Controls:

- Input feature values.
- Individual weights.
- Bias.
- Optional activation function selection.

Display:

- Weighted inputs.
- Sum.
- Activation threshold.
- Output classification.

Connection thickness should reflect weight magnitude.

Color or line style should distinguish positive and negative weights without relying on color alone.

Add a training mode that uses the actual perceptron learning rule on a small linearly separable dataset.

### Experiment 5 — The impossible boundary

Concept: XOR and linear separability.

Display the four XOR observations.

Allow the reader to:

- Rotate a linear decision boundary.
- Translate the boundary.
- Observe classification accuracy.
- Attempt to correctly classify all four observations.

The experiment must demonstrate that no single linear decision boundary can perfectly classify XOR.

Then provide a second mode showing how multiple nonlinear computational units can solve the problem.

Make the transition from one neuron to a multilayer network visually satisfying.

### Experiment 6 — The mountain in the fog

Concept: gradient descent.

Start with a simple differentiable loss function:

```text
L(w) = w²
dL/dw = 2w
w_next = w - learning_rate × dL/dw
```

Display:

- Loss landscape.
- Current parameter position.
- Gradient direction.
- Optimization trajectory.
- Current loss.
- Iteration count.

Controls:

- Learning rate.
- Starting position.
- Single optimization step.
- Play/pause.
- Animation speed.
- Reset.

Allow the reader to observe:

- Slow convergence.
- Efficient convergence.
- Oscillation.
- Divergence.

For the specified quadratic function, learning rates between zero and one converge, a learning rate of one produces constant-magnitude oscillation, and values greater than one diverge.

Ensure that the visualization and mathematical calculations accurately reflect these behaviors.

Add an optional more complex loss landscape with multiple local minima.

Clearly distinguish the simple illustrative landscape from the complexity of real neural network optimization.

### Experiment 7 — Following the error

Concept: backpropagation.

Implement a small neural network with actual numerical weights and differentiable activation functions.

Visualize:

1. Forward propagation.
2. Prediction.
3. Loss calculation.
4. Backward gradient propagation.
5. Weight updates.

Controls:

- Forward pass.
- Backward pass.
- Update weights.
- Train one iteration.
- Train multiple iterations.
- Learning rate.
- Reset.

Display intermediate values on demand.

Keep the default visualization approachable.

Provide an optional expanded view for readers who want to inspect derivatives and chain-rule calculations.

Test analytical gradients against numerical finite-difference approximations.

### Experiment 8 — The geometry of meaning

Concept: embeddings.

Create an interactive two-dimensional or three-dimensional embedding visualization.

Include groups of concepts such as:

- Animals.
- Astronomy.
- Transportation.
- Programming.
- Food.

Allow users to:

- Select a word.
- Highlight nearby words.
- Inspect similarity scores.
- Explore relationships.
- Zoom and pan.
- Compare concepts.

Prefer a small, locally bundled dataset of actual pretrained embeddings with documented provenance and redistribution permissions.

If real embeddings are unavailable, use explicitly labeled synthetic illustrative embeddings.

Never represent fabricated coordinates as measured model embeddings.

If dimensionality reduction is used, explain that the visualization is a projection and does not preserve every relationship from the original high-dimensional space.

Calculate similarity in the original vector space where available, not solely from projected coordinates.

### Experiment 9 — Vector arithmetic

Concept: semantic relationships as vector directions.

Visualize:

```text
King - Man + Woman ≈ Queen
```

Animate the addition and subtraction of vectors.

Allow the reader to inspect other relationships if supported by the actual embedding dataset.

Clearly distinguish a geometric illustration from an empirical embedding result.

Do not hardcode a successful nearest-neighbor result and pretend it was computed.

### Experiment 10 — Measuring meaning

Concept: cosine similarity.

Render two vectors originating from the same point.

Controls:

- Angle between vectors.
- Magnitude of vector A.
- Magnitude of vector B.

Display:

```text
cosine_similarity = dot(a, b) / (norm(a) × norm(b))
```

Show:

- Angle.
- Dot product.
- Vector magnitudes.
- Cosine similarity.

Demonstrate that changing the magnitude of nonzero vectors does not change cosine similarity when their directions remain unchanged.

Handle zero vectors appropriately.

### Experiment 11 — Learning to pay attention

Concept: attention.

Provide two levels of interaction.

First, an intuitive sentence-level illustration showing how context changes the interpretation of an ambiguous word.

Second, a small actual scaled dot-product attention calculation.

Display:

- Tokens.
- Query vectors.
- Key vectors.
- Value vectors.
- Raw compatibility scores.
- Scaled scores.
- Softmax weights.
- Weighted value combinations.
- Attention matrix.

Allow the user to select a query token and inspect how it attends to other tokens.

Implement optional causal masking.

Use numerically stable softmax.

Clearly label manually designed example vectors and hypothetical attention weights.

Do not imply that the demonstration is extracting attention weights from a real pretrained LLM unless it actually is.

### Experiment 12 — Predicting what comes next

Concept: autoregressive generation.

Show a sentence followed by a distribution of possible next tokens.

Allow the user to:

- Select a token.
- Generate the most probable token.
- Sample from the distribution.
- Adjust temperature.
- Inspect probabilities.
- Restart generation.

Implement actual temperature scaling and sampling over the example logits.

Optionally include top-k and top-p sampling in an advanced view.

A locally bundled illustrative language model or scripted example distribution is acceptable, provided its limitations are clearly disclosed.

Do not require paid API calls or external AI services for this experiment.

The presentation must remain functional without API credentials.

---

## 10. Historical timeline and convergence

Create a reusable interactive historical timeline.

Include important milestones from the seventeenth century through the modern AI era.

Potential milestones:

- 1660s: Development of calculus.
- 1675/1676: Newton's letter to Hooke, with appropriate historical dating context.
- 1763: Publication of Bayes' work.
- 1805: Legendre publishes least squares.
- 1809: Gauss publishes related work.
- 1844: Grassmann's work on linear extensions.
- 1847: Cauchy's steepest descent method.
- 1858: Cayley's memoir on matrix theory.
- 1913: Markov's analysis of literary sequences.
- 1943: McCulloch and Pitts.
- 1948: Shannon's mathematical theory of communication.
- 1949: Hebbian learning.
- 1957–1958: Rosenblatt's perceptron.
- 1969: Minsky and Papert's Perceptrons.
- 1970s: Backpropagation-related developments.
- 1986: Influential backpropagation paper.
- 1997: LSTM.
- 2003: Neural probabilistic language model.
- 2009: ImageNet.
- 2012: AlexNet.
- 2013: Word2Vec.
- 2014–2015: Neural machine translation attention.
- 2017: Transformer.
- 2018 onward: GPT and subsequent large language models.
- 2022: Widespread adoption of conversational generative AI.

Verify all historical dates and claims before publication.

The timeline should not suggest that scientific progress was linear or inevitable.

Represent discoveries as interconnected contributions, with branches and overlapping developments.

The final convergence animation should reuse this historical visual language.

Ideally, concepts introduced throughout the talk gradually become nodes in a network that is revealed in its entirety at the end.

---

## 11. Speaker notes and storytelling

The presentation should include a complete speaker script.

Use a casual, conversational, intellectually curious tone.

I want to sound like an engineer sharing a fascinating discovery, not like a professor delivering a formal lecture.

Use:

- Rhetorical questions.
- Short historical anecdotes.
- Natural transitions.
- Moments of curiosity.
- Audience interaction.
- Occasional pauses.
- Recurring metaphors.
- Connections to earlier discoveries.

Avoid:

- Excessive mathematical derivations.
- Generic motivational language.
- Repetitive AI-generated phrasing.
- Overstating historical causality.
- Anthropomorphizing neural networks unnecessarily.
- Treating speculative interpretations of intelligence as established facts.

The emotional progression should be:

Curiosity → Discovery → Hope → Failure → Breakthrough → Wonder → Reflection.

Target a total presentation duration of approximately 38 minutes.

Suggested allocation:

- Act I: 8 minutes.
- Act II: 7 minutes.
- Act III: 8 minutes.
- Act IV: 5 minutes.
- Act V: 5 minutes.
- Act VI and closing: 5 minutes.

Provide approximately 26 primary slides, with optional incremental reveals.

Do not force all the reading-mode content into the presentation.

The interactive essay can contain more detail, expandable explanations, and additional historical context.

The presentation should remain focused on the narrative.

If I provide an existing speaker script, use it as the primary source for the narration rather than unnecessarily rewriting it.

---

## 12. Technical implementation

Choose technologies based on the existing repository.

Potential technologies include:

- React and TypeScript.
- Reveal.js.
- MDX.
- D3.js.
- Motion.
- KaTeX.
- SVG.
- Canvas.
- Three.js, only when justified.

These are suggestions, not mandatory dependencies.

Prefer the simplest technology that accomplishes each requirement.

### Architecture

Separate:

- Mathematical domain logic.
- Visualization components.
- Content definitions.
- Reading-mode rendering.
- Presentation-mode rendering.
- Shared layouts.
- Presenter state.
- Historical references.

Avoid coupling mathematical calculations to animation state.

Avoid duplicating experiments between presentation and reading modes.

Keep components focused and composable.

Do not create a general-purpose publishing framework beyond what the actual requirements justify.

### Performance

The website should remain fast despite its interactive nature.

Implement:

- Lazy loading of expensive visualizations.
- Route-level code splitting where appropriate.
- Animation lifecycle management.
- Cleanup of event listeners and animation frames.
- Efficient SVG rendering.
- Appropriate Canvas usage for large particle counts.
- Optimized historical images.
- Font loading optimization.
- Responsive image sizes.
- Minimal unnecessary dependencies.

Pause animations when their components are outside the viewport or when the document is hidden.

Avoid loading every experiment on the publication index or landing page.

Ensure that reading mode does not mount all expensive simulations simultaneously.

### Accessibility

Implement:

- Semantic HTML.
- Accessible interactive controls.
- Keyboard navigation.
- Visible focus indicators.
- Screen-reader-friendly explanations.
- Appropriate ARIA attributes.
- Sufficient contrast.
- Reduced-motion alternatives.
- Text alternatives for mathematical visualizations.
- Accessible equation rendering where supported.

Do not rely solely on color to communicate mathematical relationships.

### SEO

Include:

- Page titles and descriptions.
- Canonical URLs.
- Open Graph metadata.
- Social sharing images.
- Structured data where appropriate.
- Sitemap integration.
- Indexable narrative content.
- Stable chapter anchors.

Presentation mode should not create unnecessary duplicate-content indexing problems.

### Privacy

The mathematical experiments should run locally in the browser.

Do not introduce tracking, external API calls, or third-party analytics without a clear reason.

Respect the website's existing analytics and privacy conventions.

---

## 13. Historical accuracy and references

Historical accuracy is important.

This publication will be publicly associated with my professional identity.

Verify historical claims using primary sources or reputable academic and historical references.

Do not fabricate:

- Quotations.
- Publication dates.
- Scientific discoveries.
- Historical anecdotes.
- Research results.
- Citations.
- Embedding values.
- Model probabilities.
- Attention measurements.

Important references include:

- *Why Machines Learn* — Anil Ananthaswamy.
- *The Information* — James Gleick.
- *Genius Makers* — Cade Metz.
- McCulloch and Pitts, 1943.
- Shannon, *A Mathematical Theory of Communication*, 1948.
- Hebb, *The Organization of Behavior*, 1949.
- Rosenblatt's perceptron paper, 1958.
- Minsky and Papert, *Perceptrons*, 1969.
- Rumelhart, Hinton, and Williams, 1986.
- Hochreiter and Schmidhuber, *Long Short-Term Memory*, 1997.
- Bengio et al., *A Neural Probabilistic Language Model*, 2003.
- Krizhevsky, Sutskever, and Hinton, AlexNet, 2012.
- Mikolov et al., Word2Vec, 2013.
- Bahdanau, Cho, and Bengio, neural machine translation attention.
- Vaswani et al., *Attention Is All You Need*, 2017.
- Brown et al., *Language Models Are Few-Shot Learners*, 2020.

Useful primary-source starting points:

https://www.jmlr.org/papers/v3/bengio03a.html

https://arxiv.org/abs/1301.3781

https://arxiv.org/abs/1409.0473

https://arxiv.org/abs/1706.03762

https://arxiv.org/abs/2005.14165

https://doi.org/10.1162/neco.1997.9.8.1735

Use original writing rather than reproducing passages from copyrighted books.

Historical photographs and illustrations must be public domain, appropriately licensed, or used with permission.

Store attribution and licensing information alongside assets.

If historical verification cannot be completed, explicitly document the outstanding claims rather than inventing supporting references.

---

## 14. Testing and quality assurance

Treat this as production software.

Follow the existing repository's testing conventions.

### Mathematical unit tests

Test:

- Dot products.
- Vector normalization.
- Cosine similarity.
- Linear regression.
- Least-squares loss.
- Bayesian posterior calculations.
- Perceptron predictions.
- Perceptron weight updates.
- Gradient descent convergence and divergence.
- Forward propagation.
- Backpropagation gradients.
- Stable softmax.
- Causal attention masking.
- Temperature scaling.
- Probability sampling.

Include edge cases such as:

- Zero-length vectors.
- Invalid probability distributions.
- Extremely large logits.
- Undefined Bayesian denominators.
- Divergent optimization.
- Numerical instability.

### Component tests

Verify:

- Controls update visualizations.
- Reset restores defaults.
- Play and pause work correctly.
- Components clean up animation resources.
- Reduced-motion preferences are respected.
- Interactive controls remain accessible.

### End-to-end tests

Verify:

- Publication index loads.
- Reading mode loads.
- Presentation mode loads.
- Navigation works.
- Chapter deep links work.
- Slide deep links work.
- Presenter notes work.
- Full-screen behavior works where supported.
- Interactive controls do not accidentally navigate slides.
- Mobile layouts remain usable.
- Existing website routes continue working.

Use Playwright or the existing browser-testing framework where available.

Inspect screenshots at desktop, tablet, and mobile viewport sizes.

Test the presentation at common conference display resolutions, including 1920×1080.

Check for browser console errors, broken links, layout overflow, unreadable text, and animation performance problems.

Do not consider the project complete simply because the build succeeds.

---

## 15. Implementation strategy

Implement the project in coherent phases.

### Phase 1 — Foundation

- Inspect the existing architecture.
- Define the content model.
- Implement publication routes.
- Build shared layouts.
- Establish the visual identity.
- Implement reading and presentation mode foundations.

### Phase 2 — Mathematical experiments

- Implement pure mathematical functions.
- Write unit tests.
- Build reusable visualization primitives.
- Implement the interactive experiments.
- Validate their mathematical accuracy.

### Phase 3 — Narrative and content

- Create the complete publication.
- Integrate the experiments into the appropriate chapters.
- Add historical context.
- Add speaker notes.
- Add references and citations.

### Phase 4 — Presentation experience

- Implement keyboard navigation.
- Implement incremental reveals.
- Implement full-screen mode.
- Implement presenter notes and timer.
- Implement slide overview.
- Test live presentation usability.

### Phase 5 — Visual refinement

- Refine typography.
- Improve spacing and composition.
- Refine animations.
- Create the hero visualization.
- Create the final convergence visualization.
- Optimize responsive layouts.

### Phase 6 — Validation

- Run all relevant tests.
- Run linting and type checking.
- Run the production build.
- Inspect the experience in a real browser.
- Verify accessibility and performance.
- Review historical references.
- Document remaining limitations.

If using subagents, delegate independent work such as mathematical implementation, historical research, visualization components, and testing.

Maintain a single coherent architecture and visual identity.

Avoid having multiple agents independently create competing abstractions or incompatible design systems.

---

## 16. Deliverables

Deliver:

1. A functional Talks & Interactive Essays section.
2. A publication landing page.
3. The complete On the Shoulders of Giants interactive essay.
4. A complete browser-based presentation.
5. Approximately 26 primary slides.
6. A complete speaker script integrated into presenter notes.
7. All twelve interactive mathematical experiments.
8. Historical timeline and convergence animations.
9. Responsive desktop and mobile layouts.
10. Mathematical unit tests.
11. Component and end-to-end tests where supported.
12. Verified references and asset attributions.
13. Documentation explaining how to create future publications.
14. Instructions for presenting locally and deploying the publication.
15. A summary of architectural decisions and remaining limitations.

Do not deploy to production or push changes to a remote repository without my explicit approval.

---

## 17. Definition of done

The implementation is complete when:

- I can visit the Talks section of my website.
- I can open On the Shoulders of Giants.
- I can read the entire story as an interactive essay.
- I can enter presentation mode and deliver a 30–40 minute talk.
- I can navigate using my keyboard.
- I can access my speaker notes.
- I can manipulate mathematical experiments live in front of an audience.
- All numerical experiments perform their actual intended calculations.
- Illustrative data is clearly identified.
- The presentation does not depend on external paid APIs.
- The experience works on desktop and mobile.
- The design feels intentional, distinctive, and sophisticated.
- Existing website functionality remains intact.
- The code is maintainable and extensible.
- Relevant tests and production builds pass.

The result should not feel like a conventional slide deck embedded into a website.

It should feel like an original interactive scientific publication that happens to have an exceptional presentation mode.

---

## 18. Final creative direction

I want visitors to leave this experience with a sense of wonder about how human knowledge evolves.

I want them to understand that calculus, linear algebra, probability, statistics, neuroscience, computer science, and engineering are not disconnected disciplines.

They are part of an interconnected intellectual journey.

I want the mathematical animations to make complex concepts feel intuitive.

I want the historical narrative to make scientific discoveries feel human.

And I want the implementation itself to demonstrate the quality of engineering, attention to detail, and intellectual curiosity that I value professionally.

Be ambitious about the experience.

Be disciplined about the architecture.

Be rigorous about the mathematics.

Be accurate about the history.

And above all, make the result memorable.