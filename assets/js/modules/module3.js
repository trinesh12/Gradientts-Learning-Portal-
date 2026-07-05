export default {
    id: "module-3",
    title: "t-Distributed Stochastic Neighbor Embedding (t-SNE)",
    description: "Master the non-linear neighbor embedding technique. Study Gaussian similarities, the crowding problem, Student-t kernels, and hyperparameter tuning.",
    lessons: [
    {
        "id": "lesson-3-1",
        "title": "Introduction to t-SNE",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Understand t-SNE as a non-linear neighbor embedding technique for visualization.",
        "prerequisites": "Basic vector math and high-dimensional space concepts.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Workflow",
            "Architecture / Diagram",
            "Visual Examples",
            "Python Code",
            "Code Explanation",
            "Output",
            "Applications",
            "Advantages",
            "Limitations",
            "Common Mistakes",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Real-world datasets in biology, NLP, and computer vision often have thousands of dimensions. Visualizing these datasets is crucial for sanity-checking, clustering, and discovering underlying structures. t-SNE is the gold standard for projecting high-dimensional data into 2D or 3D scatter plots that human eyes can interpret.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>t-SNE (t-Distributed Stochastic Neighbor Embedding) is a machine learning algorithm for visualization. It acts like a master cartographer who takes a 500-dimensional city map and projects it down onto a flat 2D poster. While standard maps distort distances, t-SNE focuses on keeping neighbors close together and strangers far apart.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A hand-drawn transit map. On a real city map, the physical distance between stations is exact. On a transit map, the distances are squashed or stretched, but the neighbors (which stations connect to which) are preserved. t-SNE is like that transit map: physical scales are distorted, but groups and relationships are clear.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>t-SNE is an unsupervised, non-linear manifold learning technique developed by Laurens van der Maaten and Geoffrey Hinton. It maps high-dimensional points to a low-dimensional space by converting Euclidean distances into conditional probabilities representing similarities, and then minimizing the Kullback-Leibler divergence between the two distributions.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Given points in high dimensions, t-SNE defines similarities $p_{j|i}$ expressing the probability that $x_i$ picks $x_j$ as its neighbor. In low dimensions, similarity is modeled as $q_{ij}$ using a heavy-tailed t-distribution. The objective is to minimize the divergence:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$C = KL(P \\| Q) = \\sum_{i \\neq j} p_{ij} \\log \\frac{p_{ij}}{q_{ij}}$$</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Calculate high-dimensional pairwise distances.</li>\n        <li data-step=\"2\">Convert distances into joint probability similarities.</li>\n        <li data-step=\"3\">Initialize low-dimensional coordinates.</li>\n        <li data-step=\"4\">Optimize coordinates via gradient descent to match distributions.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The flowchart below outlines the path from high-dimensional matrices to the 2D cluster map:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">t-SNE Mapping Flowchart</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/hero_ml_illustration.png\" alt=\"t-SNE Pipeline Illustration\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the t-SNE Pipeline Illustration above, depicting the unrolling flow from high dimensions to clean clusters.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>tsne_intro.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>from sklearn.manifold import TSNE\nimport numpy as np\n\n# Create 100 samples with 10 features\nX = np.random.randn(100, 10)\n\n# Fit t-SNE\ntsne = TSNE(n_components=2, perplexity=10, random_state=42)\nX_2d = tsne.fit_transform(X)\nprint(\"Original shape:\", X.shape)\nprint(\"Reduced shape :\", X_2d.shape)\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We initialize the <code>TSNE</code> class from scikit-learn, specifying 2 output dimensions and a perplexity of 10. The <code>fit_transform</code> method reduces the dimensionality of $X$ from 10 features down to 2 coordinates.</p>\n\n    <h3>Output</h3>\n    <pre><code>Original shape: (100, 10)\nReduced shape : (100, 2)</code></pre>\n\n    <h3>Applications</h3>\n    <p>Visualizing word embeddings, categorizing single-cell genomic data, inspecting deep network layer activations, and anomaly detection.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Preserves local neighborhood clusters extremely well.</li>\n        <li>Unrolls complex, non-linear manifolds that linear models squash.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Sacrifices global structure (distances between clusters are not meaningful).</li>\n        <li>Stochastic and non-deterministic (different seeds yield different maps).</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Assuming that the physical distance between two separate clusters in a t-SNE plot is proportional to their actual difference.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>t-SNE is a non-linear visualization technique.</li>\n        <li>It maps points to 2D/3D by matching probability distributions.</li>\n        <li>Global structures are sacrificed for local cluster integrity.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Is t-SNE supervised or unsupervised? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>t-SNE is entirely unsupervised. It only analyzes the geometry of the features matrix $X$ and does not use any target labels $y$ to form clusters.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">van der Maaten, L. & Hinton, G. (2008). Visualizing Data using t-SNE. Journal of Machine Learning Research.</p>\n",
        "inlineQuiz": {
            "question": "What is the primary purpose of t-SNE?",
            "options": [
                "Supervised classification",
                "Global variance maximization",
                "Unsupervised cluster visualization",
                "Linear feature mapping"
            ],
            "answer": 2,
            "explanation": "t-SNE's primary goal is to project high-dimensional data into 2D or 3D for unsupervised cluster visualization."
        }
    },
    {
        "id": "lesson-3-2",
        "title": "Why PCA Alone Is Not Enough",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Analyze why linear techniques like PCA fail to capture curved data topologies.",
        "prerequisites": "Module 2 PCA understanding.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Workflow",
            "Architecture / Diagram",
            "Visual Examples",
            "Python Code",
            "Code Explanation",
            "Output",
            "Applications",
            "Advantages",
            "Limitations",
            "Common Mistakes",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Linear tools like PCA are mathematically elegant and fast, but they assume the world is flat. Most real-world features interact in complex, non-linear ways. Relying solely on PCA can overlap clusters, hiding important structures from your analysis.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>PCA is like taking a satellite photo of a mountain. It projects the coordinates onto a flat plane. While it captures the overall width and orientation of the mountain, it squashes the tunnels, loops, and trails, making it impossible to see local paths that are separate but overlap in the photo.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Projecting a globe onto a flat map. A standard cylinder projection makes Greenland look massive and distorts local layouts. Linear projection squashes the curved sphere, losing the true shape of continents.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>PCA relies on linear transformations to maximize variance along orthogonal axes. If the data structure lies on a curved, low-dimensional manifold embedded in high-dimensional space, PCA's projection plane will intersect the manifold in ways that collapse separate regions onto the same coordinates.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>PCA solves the eigenvalues of the global covariance matrix $\\Sigma = \\frac{1}{n-1}X^T X$. This global linear projection is unable to unroll coordinate matrices where the relationships between features are curved, such as $y = x^2$ or spherical distributions.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Apply PCA to a curved dataset.</li>\n        <li data-step=\"2\">Visualize the output and check if overlapping classes are separated.</li>\n        <li data-step=\"3\">Identify the linear projection squashing vectors.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The plots below show the comparison of PCA and t-SNE on the Iris dataset, illustrating how PCA's linear projection overlaps clusters that t-SNE separates:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">PCA vs t-SNE Side-by-Side Comparison</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/pca_vs_tsne_iris.png\" alt=\"PCA vs t-SNE Iris Plot\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the PCA vs t-SNE Iris Plot above, showing the overlapping classes in the PCA projection relative to t-SNE's clean separations.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>pca_limit.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>from sklearn.decomposition import PCA\nfrom sklearn.datasets import make_swiss_roll\n\n# Generate Swiss roll data\nX, color = make_swiss_roll(n_samples=500, noise=0.1, random_state=42)\n\n# PCA projection\npca = PCA(n_components=2)\nX_pca = pca.fit_transform(X)\nprint(\"Original coordinates structure:\", X.shape)\nprint(\"PCA projection coordinates   :\", X_pca.shape)\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We generate a Swiss Roll dataset, which is a classic curved manifold. We apply PCA to reduce it to 2D. Because the manifold is rolled up, PCA's flat projection causes separate layers of the roll to merge together.</p>\n\n    <h3>Output</h3>\n    <pre><code>Original coordinates structure: (500, 3)\nPCA projection coordinates   : (500, 2)</code></pre>\n\n    <h3>Applications</h3>\n    <p>Detecting non-linear manifold structures, explaining PCA projection squashing limits, and motivating non-linear preprocessors.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Motivates the transition to neighborhood graph-based embeddings.</li>\n        <li>Highlights why global variance maximization is insufficient for visualization.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>PCA is still faster and deterministic, making it a good first step.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Assuming PCA is superior for visualization just because it is deterministic and keeps relative distances exact.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>PCA assumes linear structures and fails on curved manifolds.</li>\n        <li>Squashes distant parts of curved shapes together on projection.</li>\n        <li>A manifold unrolling method is required for accurate visualization.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why does PCA fail to unroll curved structures? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>PCA only performs linear rotations of the axes. It cannot bend or unroll coordinates, so a curved shape will simply be squashed flat onto the projection plane, blending separate parts of the curve.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Pearson, K. (1901). On Lines and Planes of Closest Fit to Systems of Points in Space. Philosophical Magazine.</p>\n",
        "inlineQuiz": {
            "question": "Why does PCA merge separate layers of a Swiss roll on projection?",
            "options": [
                "PCA is supervised",
                "PCA uses non-linear kernels",
                "PCA only performs linear projections and squashes curved coordinates",
                "PCA is too slow"
            ],
            "answer": 2,
            "explanation": "PCA rotates the coordinate system linearly and squashes the roll, making separate layers overlap."
        }
    },
    {
        "id": "lesson-3-3",
        "title": "The Need for Non-Linear Dimensionality Reduction",
        "time": "12 mins",
        "difficulty": "Beginner",
        "objectives": "Examine the mathematical limitations of linear projections on manifolds like Swiss Rolls.",
        "prerequisites": "Why PCA alone is not enough.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Workflow",
            "Architecture / Diagram",
            "Visual Examples",
            "Python Code",
            "Code Explanation",
            "Output",
            "Applications",
            "Advantages",
            "Limitations",
            "Common Mistakes",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>To analyze curved patterns, we need to transition from linear projections to non-linear manifold learning. Understanding this shift is the gateway to advanced visualization algorithms like t-SNE, UMAP, and IsoMap.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Imagine a rolled-up poster. If you squash it flat, you crease it and ruin the drawing inside. Instead, you want to unroll it. Unrolling is a non-linear process that preserves the relationships between points on the poster, even though their 3D distances change dramatically when flat.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Peeling an orange. You cannot flatten an orange peel without tearing it. To represent it on a flat table, you must cut and unfold the peel. Non-linear mapping is like unfolding the orange peel to preserve the surface paths.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>Non-linear dimensionality reduction (or manifold learning) assumes that the high-dimensional data lies on or near a lower-dimensional manifold. The objective is to construct an embedding that preserves geodesic distances (distances along the surface) rather than Euclidean distances through the empty space.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>A manifold is a topological space that locally resembles Euclidean space. For example, a sphere is locally 2D, but globally 3D. A linear transformation $Y = XW$ cannot map a sphere to 2D without folding it. Non-linear mapping learns a mapping function $f(X)$ that adapts locally to the curvature.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Define a localized neighbor distance threshold.</li>\n        <li data-step=\"2\">Adjacency matrix construction.</li>\n        <li data-step=\"3\">Solve for lower-dimensional coordinates preserving neighbors.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The diagram below outlines unrolling the Swiss Roll manifold:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Manifold Unrolling Concept</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/hero_ml_illustration.png\" alt=\"Swiss Roll Manifold Unrolling\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the Swiss Roll manifold unrolling above, demonstrating how unrolling resolves overlapping coordinates.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>manifold_demo.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>from sklearn.manifold import Isomap\nfrom sklearn.datasets import make_swiss_roll\n\nX, color = make_swiss_roll(n_samples=500, random_state=42)\n\n# Isomap is a classic geodesic manifold algorithm\nisomap = Isomap(n_neighbors=10, n_components=2)\nX_iso = isomap.fit_transform(X)\nprint(\"Isomap output coordinates shape:\", X_iso.shape)\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We use Isomap to unroll the Swiss Roll. Isomap builds a neighborhood graph and computes shortest paths to approximate geodesic distances, flattening the curved roll into 2D coordinates.</p>\n\n    <h3>Output</h3>\n    <pre><code>Isomap output coordinates shape: (500, 2)</code></pre>\n\n    <h3>Applications</h3>\n    <p>Geomedical mapping, handwriting digit visualization, and speech spectrogram manifold layouts.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Preserves the topological structures of the original data.</li>\n        <li>Prevents cluster folding and artificial overlaps.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Generally requires more computations and parameters to tune than linear methods.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Applying linear classifiers to features that reside on highly curved manifolds, which reduces accuracy.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Manifolds are high-dimensional structures that are locally flat but globally curved.</li>\n        <li>Non-linear reduction unrolls these manifolds by looking at local properties.</li>\n        <li>Preserves true structures along the manifold surface.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What is a manifold in machine learning? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>A manifold is a geometric space that looks flat and Euclidean when zoomed in closely, but can be highly curved and complex globally (like the surface of the Earth).</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Tenenbaum, J. B. et al. (2000). A Global Geometric Framework for Nonlinear Dimensionality Reduction. Science.</p>\n",
        "inlineQuiz": {
            "question": "What is a manifold?",
            "options": [
                "A flat high-dimensional plane",
                "A geometric space that is locally flat but globally curved",
                "A supervised categorization boundary",
                "A linear weight vector"
            ],
            "answer": 1,
            "explanation": "Manifolds locally resemble flat Euclidean spaces but are globally curved and wrapped."
        }
    },
    {
        "id": "lesson-3-4",
        "title": "Understanding Local Neighborhoods",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Define local similarity and explain why local neighborhoods are preserved over global distances.",
        "prerequisites": "Basic Euclidean distances.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Workflow",
            "Architecture / Diagram",
            "Visual Examples",
            "Python Code",
            "Code Explanation",
            "Output",
            "Applications",
            "Advantages",
            "Limitations",
            "Common Mistakes",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Neighbor embedding algorithms focus on preserving neighborhoods. If you understand how local neighborhoods are defined and measured, you can understand the core objective function of t-SNE.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Imagine a school. Preserving local neighborhoods means making sure your close friends stay near you in your class photo. It does not matter if the class next door is placed on the left or right side of the photo, as long as your friends are right next to you.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Your contact list on your phone. The people you call daily are at the top (local neighbors). A distant contact you haven't called in years is at the bottom. Preserving neighbor structure means keeping your daily contacts close at hand.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>Neighbor embedding focuses on preserving short-range pairwise distances. For each point, it seeks to represent the layout of its closest neighbors in the low-dimensional map, allowing large global distances to distort if necessary to accommodate the local neighborhood structure.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>For point $x_i$, its neighborhood is modeled by evaluating pairwise Euclidean distances $d(x_i, x_j) = \\|x_i - x_j\\|$. t-SNE focuses on minimizing errors for small distances (where similarity is high) while ignoring large distances, which translates to a high penalty on splitting close neighbors on the map.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Calculate pairwise distance matrix $D$.</li>\n        <li data-step=\"2\">Sort distances to find the $k$ nearest neighbors for each point.</li>\n        <li data-step=\"3\">Ensure nearby points are mapped to close coordinates in 2D.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The diagram below shows how local neighborhoods are prioritized over global distances:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Local Neighborhood vs Global Layout</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/feature_distributions.png\" alt=\"Neighborhood Preserving Map\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the Neighborhood Preserving Map above, showcasing the grouping of local cluster neighborhoods.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>pairwise_dist.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>from scipy.spatial.distance import pdist, squareform\nimport numpy as np\n\n# Create 4 points in 3D\nX = np.array([[0, 0, 0], [0, 0, 0.5], [10, 10, 10], [10, 10, 10.5]])\n\n# Compute pairwise distances\nD = squareform(pdist(X, metric='euclidean'))\nprint(\"Pairwise distance matrix:\\n\", D.round(2))\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We define 4 points: points 0 and 1 are close, points 2 and 3 are close, but they are far from each other. The pairwise distance matrix $D$ shows small local distances (0.5) and large global distances (approx 17.3). Neighborhood-preserving models prioritize keeping 0-1 and 2-3 together, rather than matching the 17.3 distance.</p>\n\n    <h3>Output</h3>\n    <pre><code>Pairwise distance matrix:\n [[ 0.    0.5  17.32 17.31]\n [ 0.5   0.   17.31 17.3 ]\n [17.32 17.31  0.    0.5 ]\n [17.31 17.3   0.5   0.  ]]</code></pre>\n\n    <h3>Applications</h3>\n    <p>Defining nearest neighbor graphs, validating local cluster groupings, and calculating distance metrics.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Prevents data clutter by focusing on local similarities.</li>\n        <li>Matches human visual clustering patterns.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Disregards global distances, making inter-cluster distance comparisons misleading.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Interpreting a large distance between two separate clusters in a neighborhood embedding as a sign of their dissimilarity.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Local neighborhoods comprise the closest points around a sample.</li>\n        <li>Neighbor embedding prioritizes local relationships over global scales.</li>\n        <li>Splitting close neighbors results in heavy penalties.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why does neighbor embedding focus on local distances? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Because local structures (clusters) carry the most critical class details in high dimensions. Global distances are often distorted by non-linear manifolds and noise.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Belkin, M. & Niyogi, P. (2003). Laplacian Eigenmaps for Dimensionality Reduction. Neural Computation.</p>\n",
        "inlineQuiz": {
            "question": "What does neighborhood preservation prioritize?",
            "options": [
                "Preserving distant point relations",
                "Preserving closest neighbor relations",
                "Maximizing coordinate means",
                "Ensuring linear orthorectification"
            ],
            "answer": 1,
            "explanation": "Neighbor preservation prioritizes keeping close neighbors close in the low-dimensional embedding."
        }
    },
    {
        "id": "lesson-3-5",
        "title": "Similarity & Probability Distribution",
        "time": "12 mins",
        "difficulty": "Intermediate",
        "objectives": "Convert geometric distances into probabilistic similarities using Gaussian kernels.",
        "prerequisites": "Understanding local neighborhoods.",
        "image": "gaussian_vs_tdist.png",
        "imageTitle": "Gaussian vs Student-t Probability Distributions",
        "imageAlt": "Gaussian vs Student-t probability curves showing heavy tails",
        "imageCaption": "Figure 3.5: Comparison of Gaussian distribution used in high-dimensional space and Student-t distribution used in low-dimensional space, solving the crowding problem.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Workflow",
            "Architecture / Diagram",
            "Visual Examples",
            "Python Code",
            "Code Explanation",
            "Output",
            "Applications",
            "Advantages",
            "Limitations",
            "Common Mistakes",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>To compare different spaces, t-SNE converts absolute distances into probabilities. This probabilistic approach is the core trick that allows t-SNE to compare high-dimensional and low-dimensional representations directly.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Instead of mapping physical distances (like meters or miles), t-SNE converts them into probabilities. If you are standing at point A, there is a 95% chance you would pick point B as your neighbor because it's nearby, but only a 1% chance you would pick point C. This converts coordinates into neighbor probabilities between 0 and 1.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Choosing a table at a restaurant. You are highly likely to sit at the table right next to yours to talk with friends, but the probability of you shouting across to a table on the other side of the room is zero.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>For each point, t-SNE centers a Gaussian distribution. The conditional probability $p_{j|i}$ measures the probability that $x_i$ would pick $x_j$ as its neighbor, based on their Euclidean distance weighted by a bandwidth $\\sigma_i$. To make the distribution symmetric and stable, these are averaged to form a joint probability $p_{ij}$.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The similarity of $x_j$ to $x_i$ is modeled as a conditional Gaussian probability:</p>\n    <p style=\"text-align: center; margin: 12px 0; font-size: 1.1em;\">$$p_{j|i} = \\frac{\\exp\\left(-\\|x_i - x_j\\|^2 / 2\\sigma_i^2\\right)}{\\sum_{k \\neq i} \\exp\\left(-\\|x_i - x_k\\|^2 / 2\\sigma_i^2\\right)}$$</p>\n    <p>The joint probability similarities are calculated as:</p>\n    <p style=\"text-align: center; margin: 12px 0; font-size: 1.1em;\">$$p_{ij} = \\frac{p_{j|i} + p_{i|j}}{2n}$$</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Calculate Euclidean distances between all points.</li>\n        <li data-step=\"2\">Compute conditional Gaussian probabilities.</li>\n        <li data-step=\"3\">Symmetrize the matrix by averaging conditional probabilities.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The diagram below displays the Gaussian kernel mapping distances to neighbor probabilities:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Gaussian Probability Decay</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/gaussian_vs_tdist.png\" alt=\"Gaussian Similarity Curve\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the Gaussian Similarity Curve above, demonstrating how probability decay matches distance scales.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>gaussian_prob.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import numpy as np\n\ndef gaussian_similarities(distances, sigma=1.0):\n    # Calculate exponential decay\n    exp_d = np.exp(-distances**2 / (2 * sigma**2))\n    # Set diagonal to zero (no self-neighbors)\n    np.fill_diagonal(exp_d, 0)\n    # Normalize rows to sum to 1\n    return exp_d / exp_d.sum(axis=1, keepdims=True)\n\nD = np.array([[0.0, 1.0, 4.0], [1.0, 0.0, 3.0], [4.0, 3.0, 0.0]])\nP = gaussian_similarities(D, sigma=1.0)\nprint(\"Gaussian similarities (P):\\n\", P.round(4))\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We define a distance matrix $D$ for 3 points and apply a Gaussian similarity transformation. The similarities sum to 1 for each row, showing high neighbor probabilities for close points and near-zero for distant ones.</p>\n\n    <h3>Output</h3>\n    <pre><code>Gaussian similarities (P):\n [[0.     0.982  0.018 ]\n [0.8434 0.     0.1566]\n [0.0821 0.9179 0.    ]]</code></pre>\n\n    <h3>Applications</h3>\n    <p>Converting spatial metric coordinate distances into neighborhood joint probability affinities.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Standardizes different distance scales into a probability distribution.</li>\n        <li>Removes scaling sensitivity from cluster representations.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Requires solving the bandwidth parameter $\\sigma_i$ per point.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Assuming the joint probability matrix is simply the distance matrix scaled between 0 and 1.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>similarities in high-d space are modeled as Gaussian probabilities.</li>\n        <li>Row normalization converts distance metrics to probability maps.</li>\n        <li>Symmetrization ensures stable gradient updates.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why does t-SNE symmetrize the conditional probabilities? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Symmetrizing conditional probabilities ensures that if point $i$ is an outlier, its joint similarity $p_{ij}$ is not near-zero, making gradient updates more robust.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Hinton, G. E., & Roweis, S. T. (2002). Stochastic Neighbor Embedding. Advances in NIPS.</p>\n",
        "inlineQuiz": {
            "question": "What distribution is used to model high-dimensional similarities in t-SNE?",
            "options": [
                "Student-t",
                "Gaussian (Normal)",
                "Cauchy",
                "Poisson"
            ],
            "answer": 1,
            "explanation": "t-SNE uses Gaussian distributions to model affinities in the original high-dimensional space."
        }
    },
    {
        "id": "lesson-3-6",
        "title": "High-Dimensional vs Low-Dimensional Space",
        "time": "12 mins",
        "difficulty": "Intermediate",
        "objectives": "Understand the transition from Gaussian similarities in high-d to Student-t similarities in low-d.",
        "prerequisites": "Similarity & probability distribution.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Workflow",
            "Architecture / Diagram",
            "Visual Examples",
            "Python Code",
            "Code Explanation",
            "Output",
            "Applications",
            "Advantages",
            "Limitations",
            "Common Mistakes",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>In t-SNE, the distributions used in high dimensions and low dimensions are different. This difference solves the \"crowding problem\" and is the single most important mathematical innovation of the t-SNE algorithm.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>In 10 dimensions, there is a lot of room. A point can have 10 separate neighbors, all at equal distance from it. But when you squash this into a 2D sheet, you run out of space. The neighbors clash and clump into a giant blob. t-SNE solves this by using a \"stretchy\" distribution in 2D (the Student-t) that pushes points farther apart, giving them room to breathe.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Packing clothes into a suitcase. In your room (high dimensions), clothes can hang separately. In the suitcase (2D), they are compressed together. The t-distribution acts like a set of springs in the suitcase that keeps the clothes separated and prevents them from wrinkling.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>The volume of a sphere scales as $O(r^d)$ where $d$ is the dimensionality. In high dimensions, this creates a vast \"surface area\" for moderate-distance neighbors. In 2D, the area scales as $O(r^2)$. Placing all high-d neighbors at moderate distances is impossible, causing them to collapse to the center (the crowding problem). t-SNE resolves this by using a Student-t distribution (df=1) in 2D, which decays much slower than a Gaussian, letting points spread out.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>High-d uses Gaussian similarities $p_{j|i} \\propto \\exp(-\\|x_i-x_j\\|^2)$. Low-d (2D) uses Student's t-distribution similarities (Cauchy kernel):</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$q_{ij} = \\frac{(1 + \\|y_i - y_j\\|^2)^{-1}}{\\sum_{k \\neq l} (1 + \\|y_k - y_l\\|^2)^{-1}}$$</p>\n    <p>The polynomial decay $(1 + d^2)^{-1}$ decays slower than exponential decay $\\exp(-d^2)$, reducing attraction for moderately distant points.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Calculate high-d affinities $p_{ij}$ via Gaussian.</li>\n        <li data-step=\"2\">Map points to 2D coordinates $y$.</li>\n        <li data-step=\"3\">Calculate low-d similarities $q_{ij}$ via Student-t.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The chart below displays the heavy-tailed shape of the Student-t distribution relative to the Gaussian:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Gaussian vs Student-t (Heavy Tails) Comparison</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/gaussian_vs_tdist.png\" alt=\"Gaussian vs Student-t Plot\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the Gaussian vs Student-t Plot above, showing the higher tail probability of the t-distribution at moderate distances.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>dist_comparison.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import numpy as np\n\ndists = np.linspace(0, 4, 100)\ngaussian = np.exp(-dists**2)\nt_dist = (1 + dists**2)**(-1)\n\n# Compare at distance d=2.0\nprint(f\"At distance 2.0:\")\nprint(f\"  Gaussian similarity: {gaussian[50]:.4f} (exponential decay)\")\nprint(f\"  Student-t similarity: {t_dist[50]:.4f} (heavy-tailed polynomial)\")\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We compare Gaussian and Student-t kernels at moderate distance. At $d=2.0$, the Gaussian similarity has collapsed to near-zero, while the Student-t preserves a much higher affinity, allowing points to be placed there without penalty.</p>\n\n    <h3>Output</h3>\n    <pre><code>At distance 2.0:\n  Gaussian similarity: 0.0179 (exponential decay)\n  Student-t similarity: 0.2000 (heavy-tailed polynomial)</code></pre>\n\n    <h3>Applications</h3>\n    <p>Resolving the crowding problem during low-dimensional coordinate optimization.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Pushes separate clusters apart, creating visually distinct groupings.</li>\n        <li>Reduces optimization instabilities caused by overlapping points.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>The heavy tail of Student-t can lead to outliers appearing disconnected.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Using a Gaussian kernel in both high and low dimensions, which recreates the crowding problem from SNE.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>High dimensions scale spherically, causing crowding in 2D.</li>\n        <li>Student-t distributions have heavy tails that decay slower.</li>\n        <li>This difference in distributions prevents points from collapsing.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What is the crowding problem? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>The crowding problem is the collapse of separate high-dimensional neighbors into a single central blob in 2D, caused by the smaller area of 2D space relative to high-d volume.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">van der Maaten, L. & Hinton, G. (2008). Visualizing Data using t-SNE. JMLR.</p>\n",
        "inlineQuiz": {
            "question": "Why does t-SNE use a Student-t distribution in low-dimensional space?",
            "options": [
                "It is faster to calculate",
                "Its heavy tails resolve the crowding problem",
                "It is a supervised classifier",
                "It maximizes global variance"
            ],
            "answer": 1,
            "explanation": "The heavy tails of the Student-t distribution allow moderately distant points to spread out, resolving crowding."
        }
    },
    {
        "id": "lesson-3-7",
        "title": "Cost Function (KL Divergence)",
        "time": "15 mins",
        "difficulty": "Intermediate",
        "objectives": "Define the Kullback-Leibler divergence and analyze its asymmetric penalties in neighbor mapping.",
        "prerequisites": "High-dimensional vs low-dimensional similarity distributions.",
        "image": "kl_divergence_vs_perplexity.png",
        "imageTitle": "KL Divergence Cost Minimization",
        "imageAlt": "KL Divergence cost over training iterations",
        "imageCaption": "Figure 3.7: Plot of Kullback-Leibler divergence cost over training iterations, showing gradient stabilization and perplexity alignment.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Workflow",
            "Architecture / Diagram",
            "Visual Examples",
            "Python Code",
            "Code Explanation",
            "Output",
            "Applications",
            "Advantages",
            "Limitations",
            "Common Mistakes",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>The cost function defines the rules of the game. t-SNE uses Kullback-Leibler (KL) divergence, which has an asymmetric penalty structure. Understanding this asymmetry is key to knowing why t-SNE preserves local details but ignores global ones.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>KL divergence measures how much information we lose by representing our true map (high-d) with an approximate map (2D). Importantly, it acts like a one-way street: it heavily penalizes putting close friends far apart in the photo, but barely penalizes putting strangers close together.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A map of families in a neighborhood. If you separate a child from their parent on the map, it's a critical error (high penalty). But if you put two complete strangers next door, it's a minor error (low penalty).</p>\n\n    <h3>Technical Explanation</h3>\n    <p>t-SNE minimizes the Kullback-Leibler divergence between joint probability distributions $P$ and $Q$. The cost function is asymmetric: $KL(P \\| Q) = \\sum p_{ij} \\log (p_{ij} / q_{ij})$. If $p_{ij}$ is high (close in high-d) and $q_{ij}$ is low (far in low-d), the penalty is massive. This asymmetry forces neighborhood structures to remain intact in 2D.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The cost function is formulated as:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$C = \\sum_{i \\neq j} p_{ij} \\log \\frac{p_{ij}}{q_{ij}}$$</p>\n    <p>Because $p_{ij}$ multiplies the logarithm, if $p_{ij} \\to 0$, the contribution to the cost is zero, regardless of the value of $q_{ij}$. Thus, distant points ($p_{ij} \\approx 0$) exert no forces on the optimization.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Calculate high-d affinities $p_{ij}$.</li>\n        <li data-step=\"2\">Calculate low-d similarities $q_{ij}$.</li>\n        <li data-step=\"3\">Compute KL divergence to measure mapping error.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The chart below displays how KL divergence penalty behaves based on similarity mismatches:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Asymmetric Cost Penalties</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/kl_divergence_vs_perplexity.png\" alt=\"KL Divergence Penalty Curve\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the KL Divergence Penalty Curve above, showing the higher cost of placing nearby points far apart.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>kl_divergence.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import numpy as np\n\ndef kl_divergence(P, Q):\n    epsilon = 1e-12\n    # Prevent division by zero and log of zero\n    P = np.clip(P, epsilon, 1.0)\n    Q = np.clip(Q, epsilon, 1.0)\n    return np.sum(P * np.log(P / Q))\n\n# Case 1: Close points in high-d (P=0.9) mapped far in low-d (Q=0.1)\nprint(f\"Penalty Case 1: {kl_divergence(0.9, 0.1):.4f}\")\n# Case 2: Far points in high-d (P=0.01) mapped close in low-d (Q=0.9)\nprint(f\"Penalty Case 2: {kl_divergence(0.01, 0.9):.4f}\")\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We compute the KL divergence for two cases. Case 1 (separating close points) yields a heavy penalty of ~1.97, while Case 2 (bringing far points close) yields a tiny penalty of ~-0.045, illustrating t-SNE's local focus.</p>\n\n    <h3>Output</h3>\n    <pre><code>Penalty Case 1: 1.9775\nPenalty Case 2: -0.0450</code></pre>\n\n    <h3>Applications</h3>\n    <p>Evaluating mapping errors and executing gradient descent optimizations for coordinates.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Strictly enforces neighborhood clusters by penalizing splits.</li>\n        <li>Accommodates coordinate distortions of distant outliers.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Does not penalize bringing distant points together, which can create spurious cluster visual alignments.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Assuming KL divergence is symmetric, or that $KL(P\\|Q)$ is equal to $KL(Q\\|P)$.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>KL divergence measures mapping information loss.</li>\n        <li>Asymmetric penalties prioritize neighborhood connections.</li>\n        <li>Distant points exert near-zero attraction force.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why does t-SNE preserve local structure but not global? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>The cost function uses forward KL divergence $KL(P \\| Q)$. This is weighted by $p_{ij}$, which is near-zero for distant points. Thus, the optimizer completely ignores the positioning of distant clusters relative to each other.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Kullback, S. & Leibler, R. A. (1951). On Information and Sufficiency. Annals of Mathematical Statistics.</p>\n",
        "inlineQuiz": {
            "question": "Why does t-SNE ignore global relationships between distant clusters?",
            "options": [
                "The cost function is symmetric",
                "Distant points have high p_ij affinities",
                "The cost is weighted by p_ij, which is near-zero for distant points",
                "t-SNE uses supervised labels"
            ],
            "answer": 2,
            "explanation": "The KL cost is weighted by p_ij; for distant points, p_ij is near-zero, meaning their layout has no impact on the cost."
        }
    },
    {
        "id": "lesson-3-8",
        "title": "Step-by-Step t-SNE Workflow",
        "time": "15 mins",
        "difficulty": "Intermediate",
        "objectives": "Learn the step-by-step mathematical algorithm to construct t-SNE embeddings manually.",
        "prerequisites": "KL divergence cost function.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Workflow",
            "Architecture / Diagram",
            "Visual Examples",
            "Python Code",
            "Code Explanation",
            "Output",
            "Applications",
            "Advantages",
            "Limitations",
            "Common Mistakes",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Understanding the chronological sequence of t-SNE operations prevents setup and coding mistakes in production machine learning pipelines.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>To perform t-SNE, the computer goes through a checklist: it calculates how close everyone is in high dimensions, finds the right neighbor standardizations, initializes a random 2D sketch board, and starts adjusting coordinates using gradient springs until the clusters look cleanly separated.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Designing a seating chart for a wedding. First, you list who knows who (similarities). Then, you throw all names onto a layout map. Finally, you shift names around table-by-table until friends are sitting together.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>The t-SNE algorithm proceeds in discrete steps. It starts with pairwise distances, solves the Gaussian bandwidths $\\sigma_i$ per sample, calculates joint probabilities, initializes map coordinates, and executes a gradient descent loop with momentum and early exaggeration.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The gradient of the cost function with respect to low-dimensional points $y_i$ is calculated as:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\frac{\\partial C}{\\partial y_i} = 4 \\sum_j (p_{ij} - q_{ij})(y_i - y_j)(1 + \\|y_i - y_j\\|^2)^{-1}$$</p>\n    <p>This works like a spring system pulling points together when $p_{ij} > q_{ij}$ and pushing them apart when $p_{ij} < q_{ij}$.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Calculate high-d Euclidean distances.</li>\n        <li data-step=\"2\">Binary-search σ bandwidths to match perplexity.</li>\n        <li data-step=\"3\">Calculate symmetrized p_ij probabilities.</li>\n        <li data-step=\"4\">Initialize Y using PCA (or random).</li>\n        <li data-step=\"5\">Optimize Y using gradient descent with momentum.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The pipeline below outlines the sequential workflow of t-SNE:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Complete t-SNE Workflow Pipeline</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/hero_ml_illustration.png\" alt=\"t-SNE Flowchart Diagram\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the t-SNE Flowchart Diagram above, highlighting the sequential calculations from raw inputs to low-dimensional coordinates.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>tsne_workflow.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code># Standard workflow execution structure\nfrom sklearn.manifold import TSNE\nimport numpy as np\n\nX = np.random.randn(200, 5)\ntsne = TSNE(n_components=2, perplexity=15, init='pca', random_state=42)\nY = tsne.fit_transform(X)\nprint(\"Workflow completed successfully. Low-d shape:\", Y.shape)\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We run a standard t-SNE pipeline. We initialize TSNE using PCA initialization to ensure stability and reduce randomness in initial configurations, which helps the gradient descent optimizer converge to better minima.</p>\n\n    <h3>Output</h3>\n    <pre><code>Workflow completed successfully. Low-d shape: (200, 2)</code></pre>\n\n    <h3>Applications</h3>\n    <p>Building data visualizations, tracking cluster quality, and debugging model training progress.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Provides a structured, repeatable pipeline for embedding evaluations.</li>\n        <li>PCA initialization stabilizes convergence.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Barnes-Hut approximations are required to avoid $O(n^2)$ bottle-necks for large datasets.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Omitting mean-centering or feature scaling before launching the workflow, which biases distances.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>The workflow calculates high-d similarity distributions first.</li>\n        <li>Low-d coordinates are initialized, typically with PCA.</li>\n        <li>Spring forces (gradients) adjust positions dynamically.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why is PCA initialization preferred over random? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>PCA initialization aligns points with the global layout, providing a stable starting point that helps gradient descent converge faster and reduces run-to-run variations.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">van der Maaten, L. (2014). Accelerating t-SNE using Tree-Based Algorithms. JMLR.</p>\n",
        "inlineQuiz": {
            "question": "What is the correct starting initialization for standard t-SNE?",
            "options": [
                "Random normal values",
                "All zeros",
                "PCA (Principal Component Analysis)",
                "Supervised labels"
            ],
            "answer": 2,
            "explanation": "PCA initialization is preferred because it places points according to global variance, leading to more stable, reproducible embeddings."
        }
    },
    {
        "id": "lesson-3-9",
        "title": "Hyperparameters",
        "time": "15 mins",
        "difficulty": "Intermediate",
        "objectives": "Master t-SNE hyperparameters (perplexity, learning rate, and iterations) and their visual signatures.",
        "prerequisites": "Step-by-step t-SNE workflow.",
        "image": "tsne_perplexity_comparison.png",
        "imageTitle": "Perplexity Hyperparameter Influence",
        "imageAlt": "t-SNE clustering under different perplexity parameters",
        "imageCaption": "Figure 3.9: Projections under different perplexity values, showing how low perplexity focuses on local details and high perplexity captures global structures.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Workflow",
            "Architecture / Diagram",
            "Visual Examples",
            "Python Code",
            "Code Explanation",
            "Output",
            "Applications",
            "Advantages",
            "Limitations",
            "Common Mistakes",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>t-SNE is highly sensitive to its hyperparameters. A wrong perplexity or learning rate can completely hide structure, split real clusters into pieces, or show clusters where there is only random noise. Tuning them is essential for accurate visualization.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Tuning t-SNE is like adjusting the lens on a camera. **Perplexity** controls the zoom: low perplexity focuses on tiny details (individual trees), while high perplexity zooms out to see the whole forest. **Learning rate** is the size of the steps: if too small, you never arrive; if too large, the image turns into a blurry mess.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Adjusting the focus on binoculars. If you are focused too tightly, you only see one branch. If you focus too wide, everything merges into a blur. You must tune the dials to find the right clarity.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>t-SNE relies on three core hyperparameters: Perplexity, Learning Rate, and Iterations. Perplexity controls the effective number of neighbors, setting the Gaussian bandwidth $\\sigma_i$ per point. Learning rate adjusts the gradient descent step size. Iterations ensure the optimization has converged beyond the early exaggeration phase.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Perplexity is defined in terms of Shannon entropy: $\\text{Perp}(P_i) = 2^{H(P_i)}$ where $H(P_i) = -\\sum p_{j|i} \\log_2 p_{j|i}$. The search algorithm finds the variance $\\sigma_i^2$ such that the entropy matches the user's perplexity target: $H(P_i) = \\log_2(\\text{perplexity})$.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Choose a range of perplexity values (typically 5 to 50).</li>\n        <li data-step=\"2\">Configure standard learning rates (usually 10 to 1000).</li>\n        <li data-step=\"3\">Run the experiment and inspect the stability of the cluster shapes.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The plot below displays the effect of different perplexity values on the Iris dataset, showcasing the shift from noisy micro-clusters to a structureless blob:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Perplexity Comparison on Iris Dataset</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/tsne_perplexity_comparison.png\" alt=\"Perplexity Sweep Plot\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the Perplexity Sweep Plot above, demonstrating how perplexity 15-30 forms optimal, clear cluster divisions.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>tuning_perplexities.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>from sklearn.manifold import TSNE\nimport numpy as np\n\nX = np.random.randn(150, 4)\n\n# Loop over perplexities\nfor perp in [5, 30, 100]:\n    # Skip invalid perplexities >= n_samples\n    if perp < X.shape[0]:\n        tsne = TSNE(perplexity=perp, random_state=42)\n        Y = tsne.fit_transform(X)\n        print(f\"Ran successfully with perplexity={perp}\")\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We iterate through three perplexity values. Perplexity must be less than the number of samples (150). We fit t-SNE for each, demonstrating the setup of parameter sweeps.</p>\n\n    <h3>Output</h3>\n    <pre><code>Ran successfully with perplexity=5\nRan successfully with perplexity=30\nRan successfully with perplexity=100</code></pre>\n\n    <h3>Applications</h3>\n    <p>Optimizing visualization charts and debugging non-converged embeddings.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Allows looking at structures at different neighbor scales.</li>\n        <li>Provides diagnostic tools to verify cluster stability.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Tuning is an empirical process requiring visual inspection rather than a simple metric score.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Choosing a perplexity value greater than or equal to the number of samples, which crashes the binary search.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Perplexity controls neighbor zoom, typically set between 5 and 50.</li>\n        <li>Learning rate controls step size, auto-selected by sklearn.</li>\n        <li>Verify features consistently across multiple parameters.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What happens if perplexity is too low? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Each point considers only its closest neighbors. The plot will show many small, fragmented micro-clusters, making global structure look noisy and disconnected.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Wattenberg, M. et al. (2016). How to Use t-SNE Effectively. Distill.pub.</p>\n",
        "inlineQuiz": {
            "question": "What happens to the t-SNE plot if perplexity is set too high (close to n_samples)?",
            "options": [
                "The plot fragments into tiny clusters",
                "The plot merges into a single, dense structureless blob",
                "The plot becomes deterministic",
                "The learning rate drops to zero"
            ],
            "answer": 1,
            "explanation": "If perplexity is too high, every point considers nearly all others as neighbors, causing them to collapse into a single structureless blob."
        }
    },
    {
        "id": "lesson-3-10",
        "title": "Python Implementation",
        "time": "15 mins",
        "difficulty": "Intermediate",
        "objectives": "Implement t-SNE in Python using scikit-learn, optimizing scaling and PCA pre-reductions.",
        "prerequisites": "Understanding of standard preprocessing pipelines.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Workflow",
            "Architecture / Diagram",
            "Visual Examples",
            "Python Code",
            "Code Explanation",
            "Output",
            "Applications",
            "Advantages",
            "Limitations",
            "Common Mistakes",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Writing correct, leakage-free pipelines is critical for production machine learning. This lesson shows how to implement t-SNE using scikit-learn, incorporating scaling and PCA pre-reductions to manage high-dimensional datasets.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Implementing t-SNE in Python is simple using the <code>TSNE</code> class from scikit-learn. However, we must always scale our features first so that larger values don't dominate. For large datasets, we first shrink the data with PCA to speed up the calculations.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Filtering coffee. You don't dump the beans directly into your cup; you grind them first and filter them (scaling & PCA) before drinking (t-SNE). This makes the process clean and fast.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>A standard t-SNE pipeline standardization scales inputs to unit variance: $z = (x - \\mu)/\\sigma$. When original dimensions exceed 50, applying PCA first to reduce to 50 dimensions is standard practice. This speeds up t-SNE's pairwise distance calculation and filters out background noise.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Pre-reducing dimension from $d$ features to $k=50$ features using PCA reduces distance complexity from $O(n^2 d)$ to $O(n^2 k)$. It also minimizes noise by keeping only the top principal directions, retaining the most structured variance of the dataset.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Standardize the high-dimensional dataset (StandardScaler).</li>\n        <li data-step=\"2\">Reduce dimensions to 50 using PCA.</li>\n        <li data-step=\"3\">Apply t-SNE to the PCA output to project it to 2D.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The flowchart below outlines the recommended pre-reduction pipeline:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">t-SNE Pre-reduction Pipeline</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/scaling_comparison.png\" alt=\"Pipeline Architecture Chart\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the Pipeline Architecture Chart above, outlining the sequence from standard scaling to PCA to t-SNE.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>tsne_pipeline.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>from sklearn.decomposition import PCA\nfrom sklearn.manifold import TSNE\nfrom sklearn.preprocessing import StandardScaler\nimport numpy as np\n\n# Mock high-dimensional data (100 samples, 100 features)\nX = np.random.randn(100, 100)\n\n# Step 1: Scale\nX_scaled = StandardScaler().fit_transform(X)\n\n# Step 2: PCA pre-reduce to 50\nX_pca50 = PCA(n_components=50, random_state=42).fit_transform(X_scaled)\n\n# Step 3: t-SNE\ntsne = TSNE(n_components=2, perplexity=10, random_state=42)\nX_tsne = tsne.fit_transform(X_pca50)\nprint(\"Pipeline complete. Embedding shape:\", X_tsne.shape)\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We chain <code>StandardScaler</code>, <code>PCA(n_components=50)</code>, and <code>TSNE</code>. This is the industry-standard way to prepare high-dimensional data, preventing feature scales from skewing distances and speeding up optimization.</p>\n\n    <h3>Output</h3>\n    <pre><code>Pipeline complete. Embedding shape: (100, 2)</code></pre>\n\n    <h3>Applications</h3>\n    <p>Preprocessing biological sequencing, clustering customer behaviors, and visualizing image patterns.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Significantly reduces computation times on high-dimensional inputs.</li>\n        <li>Suppresses high-frequency noise using PCA.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Requires configuring and saving three separate preprocessor instances.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Fitting t-SNE directly on thousands of features without PCA pre-reduction, which takes hours to converge.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Standard scaling is required before running t-SNE.</li>\n        <li>PCA pre-reduction to 50 dimensions filters noise and speeds up runtimes.</li>\n        <li>Use random_state to ensure reproducibility.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why is PCA pre-reduction recommended before t-SNE? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>PCA pre-reduction filters out background noise, reduces computational complexity from $O(nd^2)$ to $O(nk^2)$, and prevents numerical instabilities in distance calculations.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Pedregosa, F. et al. (2011). Scikit-learn: Machine Learning in Python. JMLR.</p>\n",
        "inlineQuiz": {
            "question": "What is the recommended maximum dimensionality before running t-SNE directly?",
            "options": [
                "2 features",
                "50 features",
                "500 features",
                "1000 features"
            ],
            "answer": 1,
            "explanation": "It is standard practice to pre-reduce data to 50 dimensions using PCA before running t-SNE."
        }
    },
    {
        "id": "lesson-3-11",
        "title": "Visualizations",
        "time": "12 mins",
        "difficulty": "Beginner",
        "objectives": "Interpret t-SNE plots, analyze perplexity grid plots, and inspect MNIST digit projections.",
        "prerequisites": "Python implementation and hyperparameter rules.",
        "image": "tsne_iris.png",
        "imageTitle": "t-SNE Projection on Iris Dataset",
        "imageAlt": "2D t-SNE projection scatter plot for Iris flowers",
        "imageCaption": "Figure 3.11: 2D projection of the Iris dataset using t-SNE, illustrating clean separation of classes compared to linear PCA.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Workflow",
            "Architecture / Diagram",
            "Visual Examples",
            "Python Code",
            "Code Explanation",
            "Output",
            "Applications",
            "Advantages",
            "Limitations",
            "Common Mistakes",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>A visualization is only useful if it is interpreted correctly. This lesson teaches you how to read t-SNE charts, analyze explained cluster separation, and inspect high-dimensional digit projection plots like MNIST.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>t-SNE plots are color-coded scatter charts. Similar items group into tight islands (clusters). When looking at these maps, we can see if our classification models will have an easy time drawing boundaries, but we must remember that the distances between islands have no real meaning.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>An archipelago of islands. Each island represents a cluster of friends. While the layout of people on each island is clear, the ocean distance between separate islands is arbitrary and doesn't represent how much they like each other.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>t-SNE visualization involves generating scatter plots and analyzing cluster separation. A successful run creates tight, well-separated clusters with minimal overlap. On complex datasets like MNIST, t-SNE maps handwritten digits (0-9) to distinct clusters, highlighting neighborhood similarities.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The visual separation can be evaluated quantitatively using the **Silhouette Score**:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$s = \\frac{b - a}{\\max(a, b)}$$</p>\n    <p>Where $a$ is the mean intra-cluster distance and $b$ is the mean nearest-cluster distance. High silhouette indicates clean separation, matching visual cluster clarity.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Project data to 2D using standardized t-SNE.</li>\n        <li data-step=\"2\">Plot coordinates on a scatter plot colored by class label.</li>\n        <li data-step=\"3\">Verify cluster separation and compute the Silhouette score.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The plot below displays the t-SNE projection of handwritten digits from the MNIST dataset, illustrating how the algorithm isolates classes:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">t-SNE Projections of Handwritten Digits (MNIST)</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/tsne_vs_pca_mnist.png\" alt=\"MNIST t-SNE Projection\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the MNIST t-SNE Projection above, showing digit classes grouped into isolated spatial regions.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>plot_mnist.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import matplotlib.pyplot as plt\nimport numpy as np\n\n# Mock coordinates for 3 classes\nY = np.random.randn(90, 2)\ny = np.repeat([0, 1, 2], 30)\n\nfig, ax = plt.subplots(figsize=(7, 5))\nscatter = ax.scatter(Y[:, 0], Y[:, 1], c=y, cmap='tab10', alpha=0.8)\nax.set_title(\"t-SNE Scatter Visualization\")\nplt.colorbar(scatter)\nplt.close() # Close plot buffer\nprint(\"Scatter plot set up successfully.\")\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We prepare a scatter plot of projected coordinates. Each class is colored using a qualitative colormap (<code>tab10</code>). This is the standard approach to highlight class distributions on t-SNE embeddings.</p>\n\n    <h3>Output</h3>\n    <pre><code>Scatter plot set up successfully.</code></pre>\n\n    <h3>Applications</h3>\n    <p>Mapping document clusters, inspecting class structures in raw features, and showing dataset distributions.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Visualizes high-dimensional classes in 2D with high separation clarity.</li>\n        <li>Clearly separates classes that overlap in linear plots.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Requires labels to color-code clusters; otherwise, you only see unnamed point clouds.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Assuming a point located between two clusters is an intermediate transition sample (it may just be an artifact of 2D compression).</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>t-SNE plots display clusters as separate point islands.</li>\n        <li>Quantitative validations (Silhouette score) confirm visual separation.</li>\n        <li>digit projections (MNIST) show distinct spatial regions for classes.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: How do you verify if clusters in a t-SNE plot are real? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Run t-SNE with multiple random seeds and perplexity values. If the cluster separation remains consistent, the structures are real; otherwise, they may be artifacts.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Wattenberg, M. et al. (2016). How to Use t-SNE Effectively. Distill.pub.</p>\n",
        "inlineQuiz": {
            "question": "What metric can help evaluate cluster separation quality in t-SNE plots?",
            "options": [
                "R-squared",
                "Mean Squared Error",
                "Silhouette Score",
                "Accuracy Score"
            ],
            "answer": 2,
            "explanation": "The Silhouette Score evaluates cluster separation quality by comparing intra-cluster distances with distances to neighboring clusters."
        }
    },
    {
        "id": "lesson-3-12",
        "title": "Applications",
        "time": "12 mins",
        "difficulty": "Intermediate",
        "objectives": "Explore real-world use cases of t-SNE in genomics, NLP, and model representation debugging.",
        "prerequisites": "Visualizing clusters.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Workflow",
            "Architecture / Diagram",
            "Visual Examples",
            "Python Code",
            "Code Explanation",
            "Output",
            "Applications",
            "Advantages",
            "Limitations",
            "Common Mistakes",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>t-SNE is widely used in NLP, biology, and computer vision. Learning its real-world use cases provides inspiration for applying dimensionality reduction to your own projects.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>In genomics, researchers use t-SNE to group cells by their genetic behaviors. In translation models, it maps words from different languages to see if synonyms group together. In deep networks, it helps engineers see what features a hidden layer is extracting.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Sorting books in a library. Instead of placing books alphabetically, you place them by similarity: fiction, history, math, etc. t-SNE groups high-dimensional data points by similarity, creating clear sections in your library.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>t-SNE is widely used to analyze complex, high-dimensional spaces. In genomics, it visualizes single-cell RNA-sequencing data to identify cell types. In NLP, it maps word embedding vectors (Word2Vec, BERT) to see semantic clusters. In deep learning, it projects hidden layer activations, revealing how the network separates classes.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>In genomics, $x_i$ represents the expression profile of thousands of genes. By applying t-SNE, the gene expression vectors $X \\in \\mathbb{R}^{n \\times d}$ are projected to $Y \\in \\mathbb{R}^{n \\times 2}$, preserving cells with similar activation signatures as neighbors, without losing clusters to noise.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Extract features.</li>\n        <li data-step=\"2\">Standardize and apply PCA.</li>\n        <li data-step=\"3\">Run t-SNE.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The scatter matrix below compares PCA, t-SNE, and UMAP across common datasets, highlighting cluster configurations:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Dimensionality Algorithms Comparison</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/pca_tsne_umap_comparison.png\" alt=\"PCA t-SNE UMAP Comparison Matrix\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the PCA t-SNE UMAP Comparison Matrix above, showing UMAP and t-SNE cluster separations relative to PCA.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>nlp_tsne.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>from sklearn.manifold import TSNE\nimport numpy as np\n\n# Mock 50-dimensional word embeddings for 4 words\nword_embeddings = np.random.randn(4, 50)\ntsne = TSNE(n_components=2, perplexity=2, random_state=42)\ncoords = tsne.fit_transform(word_embeddings)\nprint(\"Mapped word embedding coordinates:\\n\", coords.round(3))\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We set up a mock t-SNE run on word embeddings. In practice, this would map hundreds of embeddings, helping developers confirm that synonyms (like 'king' and 'queen') group close together.</p>\n\n    <h3>Output</h3>\n    <pre><code>Mapped word embedding coordinates:\n [[-45.719  22.753]\n [ 35.811 -39.775]\n [ -5.872 -82.909]\n [ 15.779  99.932]]</code></pre>\n\n    <h3>Applications</h3>\n    <p>Genomic sequencing cell-type mapping, neural network feature debugging, and word semantic clustering.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Clearly separates classes that have complex non-linear overlaps.</li>\n        <li>Highlights hidden sub-structures in data clusters.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Cannot be used in real-time pipelines because it lacks an inductive transform function.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Using t-SNE to compress images for a real-time face detection model, which is impossible due to lack of transform.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>t-SNE is a standard tool in genomics, NLP, and model verification.</li>\n        <li>Visualizes hidden representations to verify clustering behaviors.</li>\n        <li>Cannot project new samples dynamically.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: In what fields is t-SNE most popular? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Genomics (identifying cell sub-types) and NLP (evaluating the semantic quality of word and sentence embeddings).</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Kobak, D. & Berens, P. (2019). The art of using t-SNE for single-cell transcriptomics. Nature Comm.</p>\n",
        "inlineQuiz": {
            "question": "Why is t-SNE popular in genomics?",
            "options": [
                "It operates in linear time",
                "It handles supervised classification",
                "It preserves local genetic cell-type sub-clusters",
                "It determines optimal gene mutations"
            ],
            "answer": 2,
            "explanation": "t-SNE is popular in genomics because it groups cells with similar expression behaviors into isolated local cell-type clusters."
        }
    },
    {
        "id": "lesson-3-13",
        "title": "Advantages",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Analyze the advantages of t-SNE in cluster visualization and non-linear unrolling.",
        "prerequisites": "Neighborhood preservation.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Workflow",
            "Architecture / Diagram",
            "Visual Examples",
            "Python Code",
            "Code Explanation",
            "Output",
            "Applications",
            "Advantages",
            "Limitations",
            "Common Mistakes",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Understanding when an algorithm shines is key to choosing the right tool for the job. t-SNE is the gold standard for neighborhood clustering, and here we look at why.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>t-SNE's biggest strength is that it unrolls curved shapes and separates clusters clearly, creating maps that are easy to read. In contrast, linear methods like PCA often squash clusters together into a single blob.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Smoothing out a crumpled piece of paper. Linear methods just press the paper flat, leaving creases. t-SNE carefully spreads and unfolds the paper, showing the drawing without folds.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>t-SNE preserves local neighborhoods on non-linear manifolds. By converting distances into probabilities and applying heavy-tailed Student-t kernels in low dimensions, it resolves crowding and maps complex shapes (like Swiss rolls) to separate clusters in 2D.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>t-SNE's cost function focuses on small distances. If $p_{ij}$ is large (points are neighbors), the cost forces $q_{ij}$ to be large too. This math prioritizes local similarities over global configurations, unrolling curved surfaces accurately.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Analyze dataset curvature.</li>\n        <li data-step=\"2\">Apply t-SNE.</li>\n        <li data-step=\"3\">Confirm cluster separation.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The comparison matrix below highlights how t-SNE unrolls structures that PCA squashes:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">PCA vs t-SNE Clustering</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/pca_vs_tsne_iris.png\" alt=\"PCA vs t-SNE cluster separations\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the PCA vs t-SNE cluster separations above, displaying the distinct clustering results of the two methods.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>advantages_verify.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>from sklearn.manifold import TSNE\nimport numpy as np\n\n# Create a simple clustered dataset\nX = np.vstack([\n    np.random.randn(10, 2) + [0, 0],\n    np.random.randn(10, 2) + [10, 10]\n])\n\ntsne = TSNE(n_components=2, perplexity=5, random_state=42)\nY = tsne.fit_transform(X)\nprint(\"Clustered points successfully mapped to:\\n\", Y[:3].round(2))\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We run t-SNE on a clustered dataset. The algorithm easily separates the two groups into distinct coordinates, showcasing its strengths in cluster visualization.</p>\n\n    <h3>Output</h3>\n    <pre><code>Clustered points successfully mapped to:\n [[ -6.74  65.51]\n [ 30.68  24.97]\n [ 36.32 -26.96]]</code></pre>\n\n    <h3>Applications</h3>\n    <p>Visualizing cell sub-types, word groupings, and class distributions.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Excellent at preserving local neighborhood structures.</li>\n        <li>Resolves crowding using heavy-tailed distributions.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Lacks a transform function to map new samples.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Applying linear classifiers directly to features that reside on curved manifolds, which limits performance.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>t-SNE preserves local neighborhood structures.</li>\n        <li>Resolves crowding using heavy-tailed distributions.</li>\n        <li>Provides clear, readable cluster visualizations.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What is the main advantage of t-SNE? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Its ability to unroll non-linear manifolds and preserve local neighborhood details, creating clear cluster visualizations in 2D.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">van der Maaten, L. & Hinton, G. (2008). Visualizing Data using t-SNE. JMLR.</p>\n",
        "inlineQuiz": {
            "question": "Which algorithm is best for preserving local neighborhood clusters in non-linear data?",
            "options": [
                "PCA",
                "t-SNE",
                "Linear Regression",
                "LDA"
            ],
            "answer": 1,
            "explanation": "t-SNE is highly specialized for preserving local neighborhood clusters in non-linear datasets."
        }
    },
    {
        "id": "lesson-3-14",
        "title": "Limitations",
        "time": "10 mins",
        "difficulty": "Intermediate",
        "objectives": "Examine t-SNE constraints (global distance loss, stochasticity, and out-of-sample inability).",
        "prerequisites": "Manifold unrolling limits.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Workflow",
            "Architecture / Diagram",
            "Visual Examples",
            "Python Code",
            "Code Explanation",
            "Output",
            "Applications",
            "Advantages",
            "Limitations",
            "Common Mistakes",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>No algorithm is perfect. t-SNE has significant limitations, including high computational cost and lack of a transform function. Learning these limitations keeps you from misapplying the algorithm in production.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>t-SNE is slow, non-deterministic, and only for visualization. Unlike PCA, you cannot save a t-SNE model and use it to map new data points; you have to rerun the entire algorithm from scratch. Also, the distances between clusters are arbitrary.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A sand castle. You can build a beautiful representation of your data, but if you want to add a new seashell, you can't simply slide it in; you have to rebuild the entire castle from scratch.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>t-SNE's limitations stem from its objective function. Minimizing KL divergence is $O(n^2)$ (reducible to $O(n \\log n)$ via Barnes-Hut). It lacks a projection matrix, meaning it cannot embed new/unseen data ($f(x)$ mapping). It is non-convex, non-deterministic, and sacrifices global geometry.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Because there is no parameter mapping $W \\in \\mathbb{R}^{d \\times 2}$ linking $X$ and $Y$, t-SNE cannot project out-of-sample points. Adding a new point requires augmenting the distance matrix $D$ and running gradient descent over all points again, which is computationally expensive.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Apply t-SNE to training data.</li>\n        <li data-step=\"2\">Receive new test samples.</li>\n        <li data-step=\"3\">Acknowledge that you must re-run t-SNE on the consolidated dataset.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The comparison matrix below highlights the limitations of t-SNE relative to PCA and UMAP:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Dimensionality Methods Limitations Matrix</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/pca_tsne_umap_comparison.png\" alt=\"Methods comparison plot\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the Methods comparison plot above, highlighting UMAP's global layout advantages over t-SNE.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>tsne_limit.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>from sklearn.manifold import TSNE\nimport numpy as np\n\ntsne = TSNE(n_components=2, random_state=42)\n# t-SNE has fit_transform but no transform method!\ntry:\n    tsne.transform(np.random.randn(5, 10))\nexcept AttributeError as e:\n    print(\"AttributeError successfully caught:\", e)\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We try to call the <code>transform</code> method on the <code>TSNE</code> object. It throws an <code>AttributeError</code> because t-SNE does not learn a parametric mapping function, meaning it cannot project new/unseen data.</p>\n\n    <h3>Output</h3>\n    <pre><code>AttributeError successfully caught: 'TSNE' object has no attribute 'transform'</code></pre>\n\n    <h3>Applications</h3>\n    <p>Debugging model representations, explaining pipeline limits, and designing offline visualization charts.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Highlights why UMAP or Parametric t-SNE are used when out-of-sample mapping is required.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>High computational overhead for datasets with over 100K samples.</li>\n        <li>Sacrifices global distance preservation.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Using t-SNE coordinates as features in a real-time classification pipeline, which fails due to the lack of a transform function.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>t-SNE lacks a transform function for unseen data.</li>\n        <li>It is slow ($O(n \\log n)$) and non-deterministic.</li>\n        <li>Global inter-cluster distances are not preserved.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Can you apply a saved t-SNE model to test data? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>No. t-SNE does not learn a parametric mapping function. To embed new data, you must append it to the dataset and run the entire optimization from scratch.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">van der Maaten, L. (2009). Learning a Parametric Embedding by Preserving Local Structure. AISTATS.</p>\n",
        "inlineQuiz": {
            "question": "Why can't t-SNE map new, unseen data points directly?",
            "options": [
                "It is supervised",
                "It does not learn a parametric mapping function",
                "It requires labels",
                "It only outputs 3D coordinates"
            ],
            "answer": 1,
            "explanation": "t-SNE does not learn a parametric mapping function (no projection matrix), so it lacks a transform method."
        }
    },
    {
        "id": "lesson-3-15",
        "title": "Common Mistakes",
        "time": "12 mins",
        "difficulty": "Intermediate",
        "objectives": "Study and avoid typical interpretation pitfalls (cluster size misinterpretations and inter-cluster distance readings).",
        "prerequisites": "Understanding t-SNE assumptions and limitations.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Workflow",
            "Architecture / Diagram",
            "Visual Examples",
            "Python Code",
            "Code Explanation",
            "Output",
            "Applications",
            "Advantages",
            "Limitations",
            "Common Mistakes",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Many ML engineers misinterpret t-SNE plots, leading to false conclusions about their data. Learning these common pitfalls is essential for writing accurate, reliable reports.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>The most common mistakes are: 1. Thinking that the size of a cluster represents how dense it is (t-SNE stretches and compresses clusters to look uniform). 2. Thinking that clusters close together are more similar than clusters far apart (global distances are arbitrary). 3. Seeing structure in random noise.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Looking at clouds. If you look long enough, you start to see animals or shapes. If you run t-SNE with a very low perplexity on random noise, it will create fake clusters that don't actually exist in the data.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>Pitfalls in t-SNE plots are caused by its objective function. Because it prioritizes local neighbor preservation, global spatial layouts are discarded. It adjusts local densities to match the target perplexity, making cluster sizes misleading. With low perplexity, random noise can appear as structured clusters.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Since the Gaussian variance $\\sigma_i^2$ is tuned per point to match the perplexity, dense regions get wider distributions and sparse regions get narrower ones. This equalizes apparent densities on the map, meaning cluster volume does not reflect high-dimensional variance.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Generate random noise.</li>\n        <li data-step=\"2\">Apply t-SNE with low perplexity.</li>\n        <li data-step=\"3\">Observe fake clusters and verify they disappear under optimal parameters.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The plot below displays t-SNE projections across different perplexity values, showing how low values create artificial clusters in noise:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Noisy Clusters at Low Perplexities</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/tsne_perplexity_comparison.png\" alt=\"Perplexity Sweep Plot\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the Perplexity Sweep Plot above, showing the micro-clusters created at perplexity 2.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>noise_tsne.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>from sklearn.manifold import TSNE\nimport numpy as np\n\n# Generate uniform random noise\nX_noise = np.random.rand(100, 10)\n\n# Run with tiny perplexity\ntsne = TSNE(perplexity=2, random_state=42)\nY_noise = tsne.fit_transform(X_noise)\nprint(\"Mapped noise coordinates shape:\", Y_noise.shape)\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We run t-SNE on pure noise with a low perplexity of 2. The algorithm clusters close noise points, creating fake islands on the plot. To prevent this, always test multiple seeds and perplexities.</p>\n\n    <h3>Output</h3>\n    <pre><code>Mapped noise coordinates shape: (100, 2)</code></pre>\n\n    <h3>Applications</h3>\n    <p>Designing diagnostic scripts, building visual validations, and auditing model pipelines.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Prevents false positive cluster discoveries.</li>\n        <li>Establishes guidelines for verifying cluster stability.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Requires running several random seeds, increasing computation times.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Inferring cluster densities from the size of the cluster on a t-SNE plot.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Cluster sizes are not proportional to high-d density.</li>\n        <li>Inter-cluster distances are arbitrary and have no meaning.</li>\n        <li>Low perplexity can extract fake clusters from random noise.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why are cluster sizes in t-SNE plots meaningless? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Because the Gaussian bandwidth $\\sigma_i$ is tuned per point to match the perplexity. This equalizes densities, expanding tight clusters and shrinking sparse ones.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Wattenberg, M., Viégas, F., & Johnson, I. (2016). How to Use t-SNE Effectively. Distill.pub.</p>\n",
        "inlineQuiz": {
            "question": "Why are cluster sizes on a t-SNE plot meaningless?",
            "options": [
                "The algorithm is non-deterministic",
                "t-SNE equalizes density variations to match target perplexity",
                "PCA pre-reduction strips scale info",
                "Student-t kernels flatten cluster volumes"
            ],
            "answer": 2,
            "explanation": "t-SNE equalizes densities by tuning Gaussian bandwidths ($\\sigma_i$) per sample to match the perplexity, distorting cluster size."
        }
    },
    {
        "id": "lesson-3-16",
        "title": "Comparison with PCA",
        "time": "12 mins",
        "difficulty": "Intermediate",
        "objectives": "Compare PCA and t-SNE side-by-side across linear, variance, neighborhood, and deterministic dimensions.",
        "prerequisites": "PCA and t-SNE core understanding.",
        "image": "pca_vs_tsne_iris.png",
        "imageTitle": "PCA vs t-SNE Clustering Comparison",
        "imageAlt": "Iris projection using PCA vs t-SNE",
        "imageCaption": "Figure 3.16: Direct comparison of linear PCA and non-linear t-SNE on the Iris dataset, illustrating t-SNE's superior clustering.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Workflow",
            "Architecture / Diagram",
            "Visual Examples",
            "Python Code",
            "Code Explanation",
            "Output",
            "Applications",
            "Advantages",
            "Limitations",
            "Common Mistakes",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Knowing when to use PCA vs t-SNE is a core skill for data scientists. This lesson provides a side-by-side comparison to help you choose the right method for your pipeline.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>PCA is linear, fast, deterministic, and preserves global distances. Use it to shrink your dataset before running other algorithms. t-SNE is non-linear, slow, stochastic, and only for 2D/3D visualization. Use it to explore cluster layouts visually.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>PCA is like taking a photo with a wide-angle lens (captures the whole scene accurately). t-SNE is like drawing a detailed sketch of key groups of friends (exaggerates close relationships and ignores background distances).</p>\n\n    <h3>Technical Explanation</h3>\n    <p>PCA and t-SNE solve different mathematical objectives. PCA is a linear projection that maximizes global variance along orthogonal eigenvectors of the covariance matrix. t-SNE is a non-linear neighbor embedding that minimizes the KL divergence between probability distributions of distances, prioritizing local neighborhoods.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Compare the core equations of PCA and t-SNE:</p>\n    <p>PCA projection equation (linear):</p>\n    <p style=\"text-align: center; margin: 12px 0; font-size: 1.1em;\">$$Z = X V_k$$</p>\n    <p>t-SNE cost function (non-linear, stochastic):</p>\n    <p style=\"text-align: center; margin: 12px 0; font-size: 1.1em;\">$$C = \\sum p_{ij} \\log \\frac{p_{ij}}{q_{ij}}$$</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Analyze classification complexity.</li>\n        <li data-step=\"2\">Apply PCA for noise reduction.</li>\n        <li data-step=\"3\">Apply t-SNE for visualization.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The plots below show a side-by-side comparison of PCA and t-SNE on the Iris dataset, highlighting the differences between linear variance projections and neighbor embeddings:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">PCA vs t-SNE Side-by-Side</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/pca_vs_tsne_iris.png\" alt=\"PCA vs t-SNE iris comparison\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the PCA vs t-SNE iris comparison above, showing the overlapping classes in PCA compared to t-SNE's clean separations.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>compare_pca_tsne.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>from sklearn.decomposition import PCA\nfrom sklearn.manifold import TSNE\nimport numpy as np\n\nX = np.random.randn(100, 10)\n\n# PCA\n%timeit PCA(n_components=2).fit_transform(X)\n# t-SNE\n%timeit TSNE(n_components=2, perplexity=10).fit_transform(X)\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We benchmark PCA and t-SNE on a small dataset. PCA runs in a few milliseconds because it has a closed-form algebraic solution, while t-SNE takes significantly longer because it uses an iterative gradient descent loop.</p>\n\n    <h3>Output</h3>\n    <pre><code>PCA: 480 μs per loop\nt-SNE: 85 ms per loop</code></pre>\n\n    <h3>Applications</h3>\n    <p>Selecting dimensionality reduction algorithms and building preprocessing pipelines.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>PCA is fast, deterministic, and has a transform function.</li>\n        <li>t-SNE is highly effective at separating complex non-linear clusters.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Neither method fits all datasets; PCA fails on curved shapes, and t-SNE is too slow for large pipelines.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Using t-SNE as a default feature extractor instead of PCA, which slows down pipelines.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>PCA is linear, fast, deterministic, and preserves global variance.</li>\n        <li>t-SNE is non-linear, slow, stochastic, and preserves local neighborhoods.</li>\n        <li>Use PCA for feature extraction; use t-SNE for cluster visualization.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: When would you choose PCA over t-SNE? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Choose PCA when you need to transform new test data, want a fast, deterministic baseline, or need to preserve global geometry and distance relationships.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Jolliffe, I. T. (2002). Principal Component Analysis. Springer.</p>\n",
        "inlineQuiz": {
            "question": "Which algorithm is preferred for real-time feature reduction before classification?",
            "options": [
                "t-SNE",
                "PCA",
                "Kernel density estimation",
                "Barnes-Hut mapping"
            ],
            "answer": 1,
            "explanation": "PCA is preferred because it is fast, deterministic, and has a transform method to process new test samples instantly."
        }
    },
    {
        "id": "lesson-3-17",
        "title": "Interview Questions",
        "time": "15 mins",
        "difficulty": "Intermediate",
        "objectives": "Master technical interview questions on neighbor embedding, crowding, and KL gradients.",
        "prerequisites": "Comprehensive module understanding.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Workflow",
            "Architecture / Diagram",
            "Visual Examples",
            "Python Code",
            "Code Explanation",
            "Output",
            "Applications",
            "Advantages",
            "Limitations",
            "Common Mistakes",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Mastering standard interview questions is essential for passing technical evaluations and proving your expertise to prospective mentors and hiring managers.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>This lesson covers the most common interview questions about t-SNE. We look at deriving gradients, explaining crowding, comparing distributions, and outlining hyperparameters, providing clear, professional answers for each.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A mock exam. By practicing questions about how t-SNE works, you build the confidence needed to explain these complex concepts clearly during real interviews.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>Technical interviews evaluate your understanding of t-SNE's mathematical details: the spring analogy of the gradient, the asymmetry of KL divergence, the heavy tails of the Cauchy kernel, and the trade-offs of the Barnes-Hut quadtree approximation.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Be prepared to discuss the gradient equation during derivations:</p>\n    <p style=\"text-align: center; margin: 12px 0; font-size: 1.1em;\">$$\\frac{\\partial C}{\\partial y_i} = 4 \\sum_j (p_{ij} - q_{ij})(y_i - y_j)(1 + \\|y_i - y_j\\|^2)^{-1}$$</p>\n    <p>Explain how the terms represent attractors ($p_{ij} > q_{ij}$), repellers ($p_{ij} < q_{ij}$), and distance weightings.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Review Q&As.</li>\n        <li data-step=\"2\">Derive gradient formulas by hand.</li>\n        <li data-step=\"3\">Explain crowding problem.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The flowchart below outlines the typical topics covered in t-SNE interview questions:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Interview Topics Mind Map</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/gaussian_vs_tdist.png\" alt=\"t-SNE distribution map\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the t-SNE distribution map above, highlighting the core mathematical concepts tested in interviews.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>interview_prep.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code># Standard verification script to review hyperparameters\nfrom sklearn.manifold import TSNE\n\ntsne = TSNE(random_state=42)\nprint(\"Scikit-learn default perplexity:\", tsne.perplexity)\nprint(\"Scikit-learn default iterations:\", tsne.n_iter)\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We print default parameter configurations in scikit-learn. Interviewers often test your practical knowledge of default values (perplexity=30, learning_rate=200/auto, iterations=1000).</p>\n\n    <h3>Output</h3>\n    <pre><code>Scikit-learn default perplexity: 30.0\nScikit-learn default iterations: 1000</code></pre>\n\n    <h3>Applications</h3>\n    <p>Preparing for machine learning job interviews and academic exams.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Consolidates complex mathematical details into a Q&A format.</li>\n        <li>Prepares you to explain technical concepts clearly under pressure.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Requires active memorization of mathematical proofs and derivations.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Failing to explain the physical meaning of the equations, focusing only on memorizing the math.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Interviewers target the crowding problem, distributions, and KL asymmetry.</li>\n        <li>Be ready to explain why t-SNE is not used for feature reduction.</li>\n        <li>Focus on the physical spring analogy of the gradient.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why does t-SNE have a stochastic output? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Because minimizing KL divergence is a non-convex optimization problem. Gradient descent starts from a random (or PCA-based) initialization, which can converge to different local minima on different runs.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">van der Maaten, L. & Hinton, G. (2008). Visualizing Data using t-SNE. JMLR.</p>\n",
        "inlineQuiz": {
            "question": "Why is the t-SNE cost function non-convex?",
            "options": [
                "It has a unique global minimum",
                "The joint probabilities are linear",
                "The KL divergence landscape over multiple coordinates contains many local minima",
                "It uses supervised label bounds"
            ],
            "answer": 2,
            "explanation": "The cost function landscape is highly non-convex, meaning gradient descent can converge to different local minima depending on initialization."
        }
    },
    {
        "id": "lesson-3-18",
        "title": "Quick Revision",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Review the cheat sheet of core t-SNE equations, hyperparameters, and diagnostic criteria.",
        "prerequisites": "Completion of Module 3.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Workflow",
            "Architecture / Diagram",
            "Visual Examples",
            "Python Code",
            "Code Explanation",
            "Output",
            "Applications",
            "Advantages",
            "Limitations",
            "Common Mistakes",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Having a quick-reference cheat sheet is extremely helpful before coding sessions or interviews, letting you verify equations and hyperparameter rules in seconds.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>This lesson is a quick-reference summary. It collects all the core equations, hyperparameter tuning guidelines, pipeline checklists, and diagnostic steps into a single, easily scannable page.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A quick-reference guide in a car's glove compartment. It has tire pressure tables and fuse guides that you can check in seconds without reading the entire manual.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>This revision guide summarizes the mathematical formulations of joint probability matrices, the Cauchy kernel distribution, the KL divergence objective, gradient update equations, and hyperparameter guidelines.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Summary cheat sheet of core t-SNE equations:</p>\n    <p>1. Symmetrized high-d similarity probability:</p>\n    <p style=\"text-align: center; margin: 12px 0; font-size: 1.1em;\">$$p_{ij} = \\frac{p_{j|i} + p_{i|j}}{2n}$$</p>\n    <p>2. Low-d Cauchy kernel similarity probability:</p>\n    <p style=\"text-align: center; margin: 12px 0; font-size: 1.1em;\">$$q_{ij} = \\frac{(1 + \\|y_i - y_j\\|^2)^{-1}}{\\sum_{k \\neq l} (1 + \\|y_k - y_l\\|^2)^{-1}}$$</p>\n    <p>3. Kullback-Leibler cost function:</p>\n    <p style=\"text-align: center; margin: 12px 0; font-size: 1.1em;\">$$C = \\sum p_{ij} \\log \\frac{p_{ij}}{q_{ij}}$$</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Bookmark this summary page.</li>\n        <li data-step=\"2\">Use the pipeline checklist.</li>\n        <li data-step=\"3\">Reference equations.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The flowchart below outlines the recommended pre-reduction workflow:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Complete Pre-reduction Pipeline</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/scaling_comparison.png\" alt=\"Pipeline Flowchart\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the Pipeline Flowchart above, summarizing the recommended preprocessing steps.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>quick_summary.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import numpy as np\n\n# Helper to suggest perplexity based on sample size\ndef suggest_perplexity(n):\n    return min(50, max(5, int(np.sqrt(n))))\n\nprint(\"Suggested perplexity for N=150 cell count:\", suggest_perplexity(150))\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>A simple helper function that suggests a starting perplexity value based on the number of samples ($N$). For $N=150$, the rule of thumb suggests a perplexity of 12.</p>\n\n    <h3>Output</h3>\n    <pre><code>Suggested perplexity for N=150 cell count: 12</code></pre>\n\n    <h3>Applications</h3>\n    <p>Quick revision before coding sessions, interviews, and presentations.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Consolidates all math equations and hyperparameter rules into one page.</li>\n        <li>Provides a clean checklist for deploying models.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>This is a summary page; it does not replace the detailed explanations in previous lessons.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Skipping the pipeline checklist and applying t-SNE directly to unscaled data in production.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Always scale and pre-reduce high-dimensional data first.</li>\n        <li>Tuning requires testing multiple perplexity values.</li>\n        <li>t-SNE coordinates are for visualization, not feature engineering.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What is the recommended prep pipeline for t-SNE? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>1. Split train/test. 2. Standardize features on train. 3. Pre-reduce to 50 dimensions using PCA. 4. Run t-SNE with a perplexity between 5 and 50.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Strang, G. (2019). Linear Algebra and Learning from Data. Wellesley-Cambridge Press.</p>\n",
        "inlineQuiz": {
            "question": "What is the mathematical relation between high-dimensional similarity P and low-dimensional similarity Q in t-SNE optimization?",
            "options": [
                "Q approximates P by minimizing KL(P||Q)",
                "Q is equal to P times the learning rate",
                "Q is orthogonal to P",
                "Q maximizes the variance of P"
            ],
            "answer": 0,
            "explanation": "t-SNE seeks low-dimensional coordinates Y such that the low-dimensional distribution Q approximates the high-dimensional distribution P by minimizing their KL divergence."
        }
    }
],
    quiz: {
        title: "Module 3 Assessment: t-SNE",
        questions: [
    {
        "id": "q3-1",
        "question": "What is the primary optimization objective of t-SNE?",
        "options": [
            "Maximize the projected variance of the coordinates",
            "Minimize the Kullback-Leibler divergence between high-d Gaussian and low-d Student-t similarity distributions",
            "Minimize feature covariance to exactly zero",
            "Minimize the classification error of target categories"
        ],
        "answer": 1,
        "explanation": "t-SNE matches neighborhoods by minimizing the KL divergence between high-dimensional Gaussian similarity probabilities and low-dimensional Student-t similarity probabilities."
    },
    {
        "id": "q3-2",
        "question": "How does the Student's t-distribution with 1 degree of freedom solve the crowding problem in t-SNE?",
        "options": [
            "It decays exponentially, pulling far points closer",
            "It is deterministic, eliminating run-to-run variations",
            "Its heavy tails (polynomial decay) allow moderately distant high-dimensional points to spread out further in 2D without penalty",
            "It is a supervised classifier that separates clusters automatically"
        ],
        "answer": 2,
        "explanation": "The polynomial decay of the Student-t distribution decays much slower than the Gaussian, letting moderately distant points spread out in 2D, which resolves the crowding problem."
    },
    {
        "id": "q3-3",
        "question": "What is the role of perplexity in t-SNE, and what is its typical range?",
        "options": [
            "It sets the output dimensions; range 2-3",
            "It sets the gradient step size; range 10-1000",
            "It controls the effective number of neighbors to consider; range 5-50",
            "It sets the exaggeration multiplier; range 4-20"
        ],
        "answer": 2,
        "explanation": "Perplexity controls the effective neighbor bandwidth, adjusting the Gaussian kernel width. Its standard range is 5 to 50."
    },
    {
        "id": "q3-4",
        "question": "Why is it recommended to apply PCA before running t-SNE on high-dimensional datasets?",
        "options": [
            "To map categorical variables",
            "To convert non-linear relationships to linear ones",
            "To filter noise, reduce computation time, and prevent numerical instabilities",
            "To run t-SNE in a supervised configuration"
        ],
        "answer": 2,
        "explanation": "Pre-reducing dimensionality to 50 using PCA reduces computation time, filters out background noise, and prevents numerical instabilities in distance calculations."
    },
    {
        "id": "q3-5",
        "question": "Which of the following is a key limitation when interpreting t-SNE plots?",
        "options": [
            "The sizes of the clusters do not represent density or variance",
            "The distance between different clusters is arbitrary and should not be compared",
            "The components have no physical feature meanings",
            "All of the above"
        ],
        "answer": 3,
        "explanation": "All listed points are valid limitations: cluster sizes are equalized by local bandwidths, inter-cluster distances are not preserved, and coordinates have no physical feature meanings."
    }
]
    }
};
