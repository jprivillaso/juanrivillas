ON THE SHOULDERS OF GIANTS
Speaker script | Juan Pablo Rivillas
Adapted from the conversation; rehearse with pauses and demonstrations.

SLIDE 01 — On the shoulders of giants
1675 · ISAAC NEWTON

In 1675, Isaac Newton wrote to Robert Hooke a phrase that would become one of the most famous quotes in science. Today, technology seems to advance every week. Machines write software, explain mathematics and communicate with us. Recently I started reading Why Machines Learn by Anil Ananthaswamy. I recognized calculus, linear algebra, vectors and matrices from college, and statistics from a graduate course. Suddenly those independent subjects became pieces of a bigger picture. Today I do not want to talk about the latest AI model. I want to tell the story of the discoveries, questions and mistakes that made it possible. Our story begins more than 350 years ago.

——————————————————————————————————————————————————

SLIDE 02 — Understanding a universe that changes
1660s · NEWTON & LEIBNIZ

Imagine living in the seventeenth century. Humanity is trying to understand planetary motion and falling objects. The universe is constantly changing. How do you describe that mathematically? Newton and Leibniz independently developed calculus. Its central intuition is that we can understand how a change in one quantity affects another. If I change my speed, how does that affect distance? If I change a number inside a computer program, how does that affect its prediction? The same mathematical language can address both questions. They were not trying to build intelligent machines, but their mathematics would eventually teach machines how to learn. Keep that idea in mind.

——————————————————————————————————————————————————

SLIDE 03 — Finding the best possible answer
1805–1809 · LEGENDRE & GAUSS

Astronomers trying to calculate celestial orbits had imperfect observations. How do you choose the best mathematical description? Legendre and Gauss helped establish least squares. Imagine points on a graph and infinitely many possible lines. Rather than asking whether a line is absolutely correct, we ask how wrong it is. We square the differences between predictions and observations, add them together and find a line that minimizes the total. Does that sound familiar? Modern machine learning uses many different loss functions, but the philosophy remains: make a prediction, measure the error, and try to become less wrong. Some of its foundations emerged from humanity’s desire to understand the stars.

——————————————————————————————————————————————————

SLIDE 04 — Learning to live with uncertainty
1763 · THOMAS BAYES

The real world is not always predictable from our perspective. Thomas Bayes explored how evidence changes probabilities; his work was published after his death. Imagine waking up and seeing dark clouds. Before looking outside you might have believed there was a small chance of rain. Now you update your expectations. You are not certain, but your probability has changed. Modern language models are not simply giant implementations of Bayes’ theorem, but probability is fundamental to understanding them. At each generation step, they produce a distribution over possible next tokens. We now have ways to understand change, measure errors and reason about uncertainty. How do we represent the world inside a machine?

——————————————————————————————————————————————————

SLIDE 05 — Turning the world into numbers
1800s · GRASSMANN & CAYLEY

Imagine I give you an apple. You describe it as red, round, small and sweet. We can assign a number to each characteristic and represent the apple as a vector. Nineteenth-century mathematicians such as Grassmann and Cayley contributed to the theory of vectors and matrices. They explored abstract structures that would eventually give computers a language for representing information. A photograph, sound or sentence can become a collection of numbers. Even relationships between concepts can be represented numerically. We can take something complex from the real world and translate it into a space where we can perform mathematical operations. But we still do not have a machine that learns. For that, researchers looked at the brain.

——————————————————————————————————————————————————

SLIDE 06 — What if we could imitate nature?
1943–1949 · MCCULLOCH, PITTS & HEBB

In 1943 Warren McCulloch and Walter Pitts asked whether a neuron could be described mathematically. Their simplified artificial neuron received inputs, combined them and produced an output when conditions were met. It was a huge abstraction of biology, but it suggested that complex behavior could emerge from many simple computational units. In 1949 Donald Hebb proposed an influential theory of how connections between biological neurons might strengthen through activity. The intuition is often summarized as neurons that fire together, wire together. Perhaps learning is about changing the strength of connections rather than explicitly storing rules. This idea inspired generations of researchers, including Frank Rosenblatt.

——————————————————————————————————————————————————

SLIDE 07 — A machine that could learn
1957–1958 · FRANK ROSENBLATT

Rosenblatt developed the perceptron in the late 1950s. Traditional programs follow instructions written by humans. But imagine trying to write rules to recognize a cat. Four legs, two ears, whiskers and a tail? What if the cat is sitting, a leg is hidden, or the photograph is taken from an unusual angle? What if it is actually a dog? The complexity of the rules becomes enormous. Rosenblatt explored a different paradigm: show a machine examples and allow it to learn a decision rule. This was a fundamental change in how we think about computing.

——————————————————————————————————————————————————

SLIDE 08 — Programming versus learning
A NEW COMPUTATIONAL PARADIGM

As a software engineer, this distinction fascinates me. In traditional programming we provide data and rules and receive answers. In supervised learning we provide data and examples of expected answers, and a learning algorithm produces a model. In a sense we reverse the process. We are no longer explicitly programming every decision. We are programming a mechanism capable of discovering how to make decisions. How does the perceptron accomplish this? Its fundamental operation is surprisingly simple.

——————————————————————————————————————————————————

SLIDE 09 — The simplicity of a neuron
THE PERCEPTRON

Return to our apple. We have represented its characteristics as a vector. But not every characteristic is equally important. Perhaps roundness matters more than size. We introduce another vector, a vector of weights. Multiply each input by its corresponding weight, add the results and compare against a threshold. For those who studied linear algebra, this is a dot product followed by a decision function. The interesting part is that weights need not be manually defined. The perceptron adjusts them when it misclassifies an example. Repeat with more examples and a collection of numbers begins to exhibit learning behavior. It seemed we had found a building block of intelligence. Unfortunately there was a problem.

——————————————————————————————————————————————————

SLIDE 10 — The problem that broke the dream
1969 · MINSKY & PAPERT

Look at these four points. Can anyone tell me where to draw a straight line separating the colors? [Pause for audience.] There is no such line. This is XOR, a fundamental limitation of a single-layer perceptron. In 1969 Minsky and Papert published Perceptrons, rigorously exploring limitations of this class of models. Imagine the disappointment. Computational limitations, data and unrealistic expectations also contributed to declining enthusiasm. Scientific progress is not a straight line. Discovering what something cannot do can be as important as discovering what it can. What if one neuron was not enough? What if we needed a network?

——————————————————————————————————————————————————

SLIDE 11 — Intelligence through composition
MULTILAYER NETWORKS

Composition is an idea I love in software engineering. A transistor is relatively simple, but billions working together create extraordinary computers. Similarly, connect artificial neurons into layers. With appropriate nonlinear activations, these layers can represent relationships a single perceptron cannot. But imagine a network with a thousand weights that makes a mistake. Which weights should change? By how much? In which direction? Now imagine a billion weights. To answer that question we return to where our story began.

——————————————————————————————————————————————————

SLIDE 12 — The mountain in the fog
1847 · AUGUSTIN-LOUIS CAUCHY

Imagine standing on a mountain at night surrounded by fog. You cannot see the bottom, but you can feel the slope beneath your feet. Take a small step downhill, check the slope again and repeat. This is the intuition behind gradient descent. In 1847 Cauchy described an early steepest-descent method. Imagine altitude represents the error of our neural network. Every configuration of weights corresponds to a position on the landscape. Calculus gives us a way to determine how the error changes as we move. Instead of randomly adjusting weights, we use gradients to choose a direction. Real networks have billions of dimensions and much more complicated landscapes, but the intuition remains: become less wrong, one step at a time.

——————————————————————————————————————————————————

SLIDE 13 — Who is responsible for the mistake?
1970s–1986 · BACKPROPAGATION

Gradient descent tells us what to do if we know the gradient. How do we calculate it across all the layers? The chain rule connects how changes in one operation affect the next and ultimately the prediction. Paul Werbos explored backpropagation for neural networks in the 1970s. Rumelhart, Hinton and Williams helped popularize it in 1986. First send information through the network. Measure the error. Work backward to calculate how the error changes with each weight. Then an optimizer updates the weights. Repeat. Notice what happened: neuroscience, linear algebra, statistics and calculus are working together inside one computational system. But even this was not enough.

——————————————————————————————————————————————————

SLIDE 14 — The right idea at the wrong time
1980s–2000s · PRACTICAL LIMITS

Sometimes the world is not ready for a good idea. Computers were slow, memory expensive, large datasets difficult to obtain, and deep networks difficult to train. Other approaches such as decision trees and support vector machines became popular. Researchers including Hinton, LeCun and Bengio continued exploring neural networks. LeCun and colleagues demonstrated practical handwritten digit recognition, including applications in reading bank checks. Meanwhile something seemingly unrelated was happening in an industry interested in rendering increasingly realistic video games.

——————————————————————————————————————————————————

SLIDE 15 — When video games helped change AI
2012 · ALEXNET & IMAGENET

GPUs were developed to perform many numerical operations in parallel for graphics. Neural networks also require many parallel operations. Remember our perceptron’s dot product? Across layers, many computations become matrix multiplication. GPUs are very good at this. Meanwhile the internet made unprecedented data available. Fei-Fei Li and collaborators developed ImageNet. In 2012 Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton introduced AlexNet, dramatically improving the ImageNet competition result. This was not the invention of deep learning. It was the convergence of better algorithms, more data and more computation. But what about something more abstract than images? What about language?

——————————————————————————————————————————————————

SLIDE 16 — How do you teach a computer meaning?
1950s · J. R. FIRTH

Which is more similar to dog: cat or refrigerator? You immediately know the answer. But arbitrary numerical identifiers do not capture those relationships. Linguists explored the idea that meaning can be inferred from context. J. R. Firth expressed it in the phrase on the screen. In thousands of sentences containing dog, you might see pet, puppy, food, walk and owner. Cat appears in many similar contexts. Refrigerator appears in different ones. Perhaps we can allow a computer to discover useful relationships by observing how language is used, rather than explicitly defining every word.

——————————————————————————————————————————————————

SLIDE 17 — Meaning becomes geometry
2003–2013 · NEURAL LANGUAGE MODELS & WORD2VEC

Bengio and collaborators developed influential neural language models that learned distributed word representations. In 2013 Mikolov and colleagues introduced Word2Vec, helping popularize these representations. Instead of assigning a word a single arbitrary number, represent it with a vector whose values are learned from language. Words appearing in similar contexts can occupy nearby regions. Dogs and cats, stars and galaxies, cars and trucks. We have transformed aspects of language into geometry. Once something exists in a mathematical space, we can perform mathematical operations on it.

——————————————————————————————————————————————————

SLIDE 18 — Can we calculate meaning?
VECTOR ARITHMETIC

One famous example associated with Word2Vec is king minus man plus woman approximately equals queen. Think about how strange that sounds. We are not adding or subtracting words themselves, but their numerical representations. In some learned spaces, semantic relationships correspond approximately to directions. This is not universal; embeddings contain biases and inconsistencies. But the fact that such patterns emerge at all is remarkable. Nobody necessarily programmed that relationship explicitly. The representation was learned from language. Nineteenth-century vector mathematics is now helping us explore human concepts.

——————————————————————————————————————————————————

SLIDE 19 — Measuring how similar two ideas are
COSINE SIMILARITY

Once concepts are vectors, how do we compare them? Cosine similarity focuses on the angle rather than magnitude. Similar directions give high similarity; perpendicular vectors give zero; opposite directions give negative similarity. Modern semantic search and retrieval-augmented generation systems often use embeddings and vector similarity. In an AI product I have been building, momento.baby, these concepts have practical applications. Mathematics I studied years ago is now solving problems at the forefront of software engineering. But representing a word alone is not the same as understanding a sentence. Bank can mean a financial institution or the side of a river. How do we solve that?

——————————————————————————————————————————————————

SLIDE 20 — Language is a sequence
1997 · LSTM

Language depends on order and relationships. Recurrent neural networks process information one step at a time, maintaining a representation of what has already been processed. But relevant information might appear much earlier in a long sentence. Preserving it is difficult. In 1997 Hochreiter and Schmidhuber introduced LSTM to address important long-range learning difficulties. These architectures were influential in speech recognition, translation and language modeling. Yet sequential dependencies make parallel training difficult. What if a model could directly focus on relevant parts of a sequence?

——————————————————————————————————————————————————

SLIDE 21 — Attention
2014–2015 · NEURAL MACHINE TRANSLATION

The word bank appears in both sentences. Money and deposited are informative in one; river is informative in the other. Attention allows a model to learn how strongly different pieces of information should influence its representations. Attention became influential in neural machine translation through work including Bahdanau, Cho and Bengio. Then in 2017 researchers published a paper with one of the most memorable titles in computer science.

——————————————————————————————————————————————————

SLIDE 22 — Attention Is All You Need
2017 · VASWANI ET AL.

The Transformer used attention as a central mechanism instead of recurrent processing. It could directly relate information from different positions, and many computations could be parallelized during training. Underneath the architecture we find vectors, matrices, dot products, probability distributions, nonlinear transformations, backpropagation and gradient-based optimization. The Transformer is not disconnected from what came before. It is a new arrangement of the mathematical and computational ideas we have discussed.

——————————————————————————————————————————————————

SLIDE 23 — Centuries of mathematics in one equation
SCALED DOT-PRODUCT ATTENTION

Do not worry, I will not ask anyone to solve this equation. Look at the familiar ideas: matrices representing information, matrix multiplication calculating compatibility, softmax converting scores into normalized weights, and weighted combinations building contextual representations. There are many additional components in a Transformer, but this captures a central mechanism. Its parameters are learned through the process we discussed: predict, measure error, calculate gradients, update and repeat. Imagine doing that across enormous amounts of text, billions of parameters and powerful processors.

——————————————————————————————————————————————————

SLIDE 24 — A surprisingly simple objective
AUTOREGRESSIVE LANGUAGE MODELING

Complete this sentence. [Pause.] Most of you probably said blue. Give a computer a sequence of tokens and ask it to predict the next token. Training adjusts parameters to make observed tokens more probable. Repeat across enormous amounts of text. To become better at predicting language, a model benefits from learning grammar, relationships, facts, mathematical structures, programming languages and patterns of arguments. As models, data and computation grew, researchers observed capabilities beyond simple sentence completion. Modern assistants also use post-training, instruction tuning, feedback and sometimes external tools. But at the foundation of many of them is a deceptively simple objective: predict what comes next.

——————————————————————————————————————————————————

SLIDE 25 — The engineering of intelligence
SCALE · DISTRIBUTED SYSTEMS

As a software engineer, I cannot ignore this final part. Having mathematical foundations is one thing; making them work at extraordinary scale is another. Training requires distributing work, moving data efficiently, managing memory, synchronizing computations, handling failures and optimizing energy consumption. Serving models to millions of people introduces additional challenges. These are distributed systems, hardware, networking, energy and software engineering problems. No single discipline could have achieved what we have today. Each generation contributed something, often without knowing what it would eventually make possible.

——————————————————————————————————————————————————

SLIDE 26 — Standing on their shoulders
THE CONVERGENCE

Newton was trying to understand the universe. Bayes explored uncertainty. Gauss and Legendre fitted imperfect observations. Cauchy explored optimization. Rosenblatt explored learning. None individually invented modern AI, yet their contributions helped make it possible. Ideas can survive centuries, travel across disciplines and solve problems their creators could never imagine. Not every discovery needs an immediate application. Not every failed experiment is a waste of time. Sometimes we create a piece of knowledge that someone generations later will use to accomplish something extraordinary. When I started reading Why Machines Learn, I thought I would learn more about AI. Instead I rediscovered the beauty of mathematics and the interconnected nature of human knowledge. Today we stand on the shoulders of those giants. [Pause.] What will future generations be able to see by standing on our shoulders? Thank you.

——————————————————————————————————————————————————

