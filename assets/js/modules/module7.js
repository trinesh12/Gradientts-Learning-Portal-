export default {
    id: "module-7",
    title: "Algorithmic Comparison & Summary",
    description: "Formulate a structural comparison of all dimensionality reduction models. Study operational scaling constraints and decision guidelines.",
    lessons: [
    {
        "id": "lesson-7-1",
        "title": "Why Compare Dimensionality Reduction Techniques?",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Understand the importance of selecting the right dimensionality reduction technique.",
        "prerequisites": "Completion of Modules 1 to 6.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Comparison Tables",
            "Workflow",
            "Visual Examples",
            "Applications",
            "Advantages",
            "Limitations",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>No single dimensionality reduction algorithm is optimal for all datasets. Understanding their mathematical trade-offs is essential for selecting the correct tool and preventing deployment failures in production ML pipelines.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Dimensionality reduction methods are like vehicles. A train is linear and fast for straight routes; a helicopter is non-linear and flies anywhere but requires complex controls and massive fuel. Comparing these methods ensures you pick a bicycle for a short park ride and a jet for crossing oceans.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Choosing a lens for a camera. A wide-angle lens captures the whole landscape (global structure), while a macro lens zooms in on a tiny insect (local structure). You must choose the lens that fits your target subject.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>Algorithms optimize different mathematical objectives: PCA maximizes variance, LDA maximizes class separability, t-SNE and UMAP preserve local neighborhood distances, and Autoencoders minimize reconstruction loss. Evaluating them side-by-side reveals their operational limits and suitability for various tasks.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The intrinsic dimensionality of a dataset on a manifold $\\mathcal{M}$ represents the minimum number of variables needed to represent the features without loss of information: $k = \\text{dim}(\\mathcal{M}) \\ll d$. Different techniques use different projection functions $f: \\mathbb{R}^d \\to \\mathbb{R}^k$ to align coordinates with this manifold.</p>\n\n    <h3>Comparison Tables</h3>\n    <p>Refer to the master comparison table in Feature-by-Feature Comparison for complete details.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Analyze dataset properties (dimensions, labels, sample size).</li>\n        <li data-step=\"2\">Determine project constraints (reconstruction, streaming data, speed).</li>\n        <li data-step=\"3\">Evaluate candidate algorithms against these criteria to select the optimal model.</li>\n    </ol>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the comparison charts and flowcharts embedded in the lessons for illustration.</p>\n\n    <h3>Applications</h3>\n    <p>Designing automated model selection logic for enterprise pipelines and autoML frameworks.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Prevents expensive trial-and-error mistakes.</li>\n        <li>Aligns pipeline architectures with hardware and throughput constraints.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Requires understanding the mathematics behind all five families of algorithms.</li>\n    </ul>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Dimensionality reduction selection is a multi-criteria design problem.</li>\n        <li>Different algorithms target different mathematical objectives.</li>\n        <li>Matching the algorithm to the data structure is critical.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why is 'no free lunch' applicable to dimensionality reduction? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Because there is a fundamental trade-off: preserving local neighborhood distances (e.g. t-SNE) comes at the cost of global coordinate structure, while preserving global layouts (e.g. PCA) loses fine local details.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Kuhn, M., & Johnson, K. (2013). Applied Predictive Modeling. Springer.</p>\n",
        "inlineQuiz": {
            "question": "What fundamental trade-off exists when reducing dimensions?",
            "options": [
                "Speed vs accuracy only",
                "Preserving local vs global structure",
                "Supervised vs unsupervised labels",
                "Number of layers vs epochs"
            ],
            "answer": 1,
            "explanation": "Preserving fine local distances (e.g., in t-SNE) and preserving global coordinate layouts (e.g., in PCA) represent a fundamental trade-off in dimensionality reduction."
        }
    },
    {
        "id": "lesson-7-2",
        "title": "Review of PCA",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Review Principal Component Analysis mechanics, objectives, and limitations.",
        "prerequisites": "Module 2 PCA concepts.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Comparison Tables",
            "Workflow",
            "Visual Examples",
            "Applications",
            "Advantages",
            "Limitations",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>PCA is the gold-standard baseline. Reviewing its key mechanicsmaximizing variance, standardization requirements, and singular value decompositionssets the foundation for comparative evaluation.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>PCA is like taking a 2D photo of a 3D object from the angle that casts the largest, most descriptive shadow. It is simple, deterministic, and fast, but it only works along straight axes.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A shadow puppet show. You rotate your hand to cast the widest, most recognizable animal silhouette on the screen.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>PCA centers the data and computes the covariance matrix $S = \\frac{1}{n-1} X^T X$. It solves the eigenvalue equation $S v = \\lambda v$ to find orthogonal directions of maximum variance, projecting coordinates using the top $k$ eigenvectors.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The covariance matrix formulation and eigen-decomposition equation are:</p>\n    <div class=\"formula-card\">\n        $$S = \\frac{1}{n-1} \\tilde{X}^T \\tilde{X} \\quad \\text{and} \\quad S v_i = \\lambda_i v_i$$\n        <p class=\"symbol-legend\">Eigenvectors $v_i$ represent the principal component directions.</p>\n    </div>\n\n    <h3>Comparison Tables</h3>\n    <p>Refer to the master comparison table in Feature-by-Feature Comparison for complete details.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Standardize features to zero mean and unit variance.</li>\n        <li data-step=\"2\">Compute eigenvectors of the covariance matrix (or via SVD).</li>\n        <li data-step=\"3\">Multiply data by the top $k$ eigenvectors to project coordinates.</li>\n    </ol>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the comparison charts and flowcharts embedded in the lessons for illustration.</p>\n\n    <h3>Applications</h3>\n    <p>Standard baseline compression, image eigenvalue filtering, and noise reduction.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Extremely fast, closed-form, and deterministic.</li>\n        <li>Inductive, supporting out-of-sample mapping easily.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Cannot capture curved, non-linear structures.</li>\n        <li>Assumes variance represents information.</li>\n    </ul>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>PCA is linear, unsupervised, and maximizes variance.</li>\n        <li>Standardization is mandatory before running PCA.</li>\n        <li>Components are orthogonal and ordered by explained variance.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why is SVD preferred over eigendecomposition in production PCA? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Because SVD is more numerically stable, avoiding the computation of $X^T X$ directly (which squares the condition number of the matrix, amplifying floating-point errors).</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Pearson, K. (1901). On Lines and Planes of Closest Fit to Systems of Points in Space. Philosophical Magazine.</p>\n",
        "inlineQuiz": {
            "question": "What matrix decomposition is preferred for stable PCA implementations in production?",
            "options": [
                "Cholesky Decomposition",
                "Singular Value Decomposition (SVD)",
                "QR Decomposition",
                "LU Decomposition"
            ],
            "answer": 1,
            "explanation": "Singular Value Decomposition (SVD) is numerically stabler than calculating the covariance matrix and its eigenvalues directly."
        }
    },
    {
        "id": "lesson-7-3",
        "title": "Review of t-SNE",
        "time": "10 mins",
        "difficulty": "Intermediate",
        "objectives": "Review t-SNE mechanics, neighbor probabilities, and crowding limitations.",
        "prerequisites": "Module 3 t-SNE concepts.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Comparison Tables",
            "Workflow",
            "Visual Examples",
            "Applications",
            "Advantages",
            "Limitations",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>t-SNE is a classic visualization algorithm. Reviewing its local focus and heavy-tailed Student-t similarities helps understand how it handles clustered structures.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>t-SNE is like drawing a map of your friends. It tries to keep close friends next to each other on the map, but it does not care about the distance between different cliques of friends, sometimes placing distant groups randomly.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A seating chart at a wedding. You place family members next to each other at the same table (local structure) but the distance between separate tables (global structure) is secondary.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>t-SNE calculates Gaussian similarities $p_{j|i}$ in high dimensions and Student-t similarities $q_{ij}$ in low dimensions, minimizing their Kullback-Leibler (KL) divergence via gradient descent to resolve the crowding problem.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The asymmetric KL divergence cost function is defined as:</p>\n    <div class=\"formula-card\">\n        $$\\mathcal{L}_{\\text{t-SNE}} = \\sum_{i \\neq j} p_{ij} \\log \\frac{p_{ij}}{q_{ij}}$$\n        <p class=\"symbol-legend\">$p_{ij}$: high-dimensional affinities. $q_{ij}$: low-dimensional affinities.</p>\n    </div>\n\n    <h3>Comparison Tables</h3>\n    <p>Refer to the master comparison table in Feature-by-Feature Comparison for complete details.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Calculate pairwise similarities in high dimensions.</li>\n        <li data-step=\"2\">Define Student-t distribution mapping in 2D or 3D.</li>\n        <li data-step=\"3\">Minimize the KL divergence using gradient descent.</li>\n    </ol>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the comparison charts and flowcharts embedded in the lessons for illustration.</p>\n\n    <h3>Applications</h3>\n    <p>Visualizing high-dimensional biological single-cell data, clusters, and image embeddings.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Excellent at capturing complex non-linear structures and clusters.</li>\n        <li>Resolves the crowding problem using heavy-tailed distributions.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Transductive (cannot embed new data points without refitting).</li>\n        <li>Very slow: $O(n^2)$ computational complexity.</li>\n    </ul>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>t-SNE is non-linear, unsupervised, and designed for visualization.</li>\n        <li>It preserves local structures but drops global structures.</li>\n        <li>It is transductive and non-deterministic.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why are t-SNE cluster coordinates and scales meaningless? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Because the KL divergence objective only penalizes local violations. t-SNE stretches and compresses empty regions to fit the visualization window, making the distance between clusters and the absolute cluster sizes arbitrary.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">van der Maaten, L., & Hinton, G. (2008). Visualizing Data using t-SNE. JMLR.</p>\n",
        "inlineQuiz": {
            "question": "Why is t-SNE generally unsuitable for out-of-sample data streaming?",
            "options": [
                "It is linear",
                "It is transductive and does not define a reusable mapping function",
                "It runs in constant time",
                "It uses PCA internally"
            ],
            "answer": 1,
            "explanation": "t-SNE is a transductive algorithm that optimizes coordinate locations directly, rather than learning a reusable mapping function."
        }
    },
    {
        "id": "lesson-7-4",
        "title": "Review of UMAP",
        "time": "10 mins",
        "difficulty": "Intermediate",
        "objectives": "Review UMAP topological formulations, neighbor scopes, and projection speeds.",
        "prerequisites": "Module 4 UMAP concepts.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Comparison Tables",
            "Workflow",
            "Visual Examples",
            "Applications",
            "Advantages",
            "Limitations",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>UMAP is the modern successor to t-SNE. Reviewing its topological foundations, speed advantages, and inductive nature shows why it is widely used in production pipelines.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>UMAP is like drawing a map using a network of local roads and highways. It preserves local neighborhoods (local roads) but also aligns them globally (highways), creating a layout that is fast to build and visually consistent.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A puzzle. UMAP pieces match locally (interlocking tabs) but also conform to a global picture template (the box cover).</p>\n\n    <h3>Technical Explanation</h3>\n    <p>UMAP assumes uniform manifold sampling and constructs high-dimensional fuzzy simplicial sets. It optimizes low-dimensional embeddings by minimizing fuzzy set cross-entropy, preserving both local and global structure in $O(n \\log n)$ time.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The fuzzy set cross-entropy loss function is:</p>\n    <div class=\"formula-card\">\n        $$\\mathcal{L}_{\\text{UMAP}} = \\sum_{i \\neq j} \\left[ p_{ij} \\log \\frac{p_{ij}}{q_{ij}} + (1 - p_{ij}) \\log \\frac{1 - p_{ij}}{1 - q_{ij}} \\right]$$\n        <p class=\"symbol-legend\">The second term represents repulsion, preventing non-neighbors from overlapping.</p>\n    </div>\n\n    <h3>Comparison Tables</h3>\n    <p>Refer to the master comparison table in Feature-by-Feature Comparison for complete details.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Construct a weighted k-nearest neighbor graph.</li>\n        <li data-step=\"2\">Define high-dimensional and low-dimensional fuzzy simplicial sets.</li>\n        <li data-step=\"3\">Minimize cross-entropy using spectral initialization and SGD.</li>\n    </ol>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the comparison charts and flowcharts embedded in the lessons for illustration.</p>\n\n    <h3>Applications</h3>\n    <p>Genomics visualization, clustering pipelines, and feature pre-processing.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Extremely fast: $O(n \\log n)$ scaling.</li>\n        <li>Preserves both local and global structures.</li>\n        <li>Inductive, supporting out-of-sample mapping via transform().</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Has complex topological mathematical foundations.</li>\n        <li>Sensitive to the n_neighbors parameter choice.</li>\n    </ul>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>UMAP is non-linear, unsupervised, and topologically grounded.</li>\n        <li>Optimizes cross-entropy loss with a repulsion term.</li>\n        <li>Supports out-of-sample transformations.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why does UMAP preserve global structure better than t-SNE? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Because UMAP's cross-entropy loss function contains a second, repulsive term $(1 - p_{ij}) \\log \\frac{1 - p_{ij}}{1 - q_{ij}}$ that pushes non-neighbors far apart, preserving broader distances. It also uses spectral layout initialization.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">McInnes, L., Healy, J., & Melville, J. (2018). UMAP: Uniform Manifold Approximation and Projection. arXiv.</p>\n",
        "inlineQuiz": {
            "question": "What loss term in UMAP's objective prevents non-neighbors from collapsing onto each other?",
            "options": [
                "KL Divergence",
                "Reconstruction MSE",
                "Repulsion Cross-Entropy term",
                "Mahalanobis distance"
            ],
            "answer": 2,
            "explanation": "The second, repulsive term in UMAP's cross-entropy loss pushes non-neighbor points apart, preserving global structure."
        }
    },
    {
        "id": "lesson-7-5",
        "title": "Review of Autoencoders & Variational Autoencoders (VAE)",
        "time": "10 mins",
        "difficulty": "Advanced",
        "objectives": "Review Autoencoder and VAE architectures, losses, and reparameterization tricks.",
        "prerequisites": "Module 5 Autoencoder concepts.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Comparison Tables",
            "Workflow",
            "Visual Examples",
            "Applications",
            "Advantages",
            "Limitations",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Autoencoders are non-linear neural network architectures. Reviewing their training process, reconstruction goals, and VAE probabilistic extensions is essential for evaluating deep generative models.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Autoencoders are like text summaries. The encoder compresses a detailed book into a short paragraph, and the decoder expands it back to the original plot. VAEs map inputs to ranges (probability distributions) rather than single points, allowing you to generate completely new data.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A translator. Translating a detailed sentence into a simple code, and then translating it back to the original sentence with minimal loss of meaning.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>Autoencoders minimize reconstruction error $\\|x - g_\\theta(f_\\phi(x))\\|^2$. VAEs regularize the latent space using a standard normal prior $\\mathcal{N}(0, I)$, minimizing the ELBO loss function and using the reparameterization trick to allow backpropagation through random sampling steps.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The Evidence Lower Bound (ELBO) loss function is:</p>\n    <div class=\"formula-card\">\n        $$\\mathcal{L}_{\\text{VAE}} = \\mathbb{E}_{q_\\phi(z|x)}[\\log p_\\theta(x|z)] - D_{KL}(q_\\phi(z|x) \\parallel p(z))$$\n        <p class=\"symbol-legend\">The first term represents reconstruction; the second term represents KL regularization.</p>\n    </div>\n\n    <h3>Comparison Tables</h3>\n    <p>Refer to the master comparison table in Feature-by-Feature Comparison for complete details.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Define tapering encoder and expanding decoder architectures.</li>\n        <li data-step=\"2\">Utilize the reparameterization trick to sample latent vectors.</li>\n        <li data-step=\"3\">Train using backpropagation on reconstruction and KL losses.</li>\n    </ol>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the comparison charts and flowcharts embedded in the lessons for illustration.</p>\n\n    <h3>Applications</h3>\n    <p>Unsupervised anomaly detection, noise reduction, and data generation.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Learns complex, non-linear manifolds.</li>\n        <li>Generative capabilities (VAEs) and custom neural architectures.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Requires large datasets and is computationally expensive to train.</li>\n        <li>Risk of posterior collapse.</li>\n    </ul>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Autoencoders are non-linear, neural network compression models.</li>\n        <li>VAEs learn probabilistic latent spaces.</li>\n        <li>The reparameterization trick enables gradient backpropagation.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why is the reparameterization trick critical in VAEs? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Because random sampling has no derivative, which breaks the gradient flow. Reparameterization rewrites the sample as $z = \\mu + \\sigma \\odot \\epsilon$, isolating the randomness in $\\epsilon$ and leaving the path through $\\mu$ and $\\sigma$ differentiable.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Kingma, D. P., & Welling, M. (2013). Auto-Encoding Variational Bayes. ICLR.</p>\n",
        "inlineQuiz": {
            "question": "What loss term in a VAE prevents the model from collapsing into a deterministic Autoencoder?",
            "options": [
                "Reconstruction Loss",
                "KL Divergence regularization",
                "MSE loss",
                "Adversarial min-max loss"
            ],
            "answer": 1,
            "explanation": "The KL divergence term regularizes the latent space toward the standard normal prior, preventing the model from assigning zero variance to encodings."
        }
    },
    {
        "id": "lesson-7-6",
        "title": "Review of LDA",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Review Linear Discriminant Analysis supervised classification workflows.",
        "prerequisites": "Module 6 LDA concepts.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Comparison Tables",
            "Workflow",
            "Visual Examples",
            "Applications",
            "Advantages",
            "Limitations",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>LDA is the primary supervised dimensionality reduction method. Reviewing its class-separating scatter matrix mechanics explains when it is preferred over unsupervised PCA.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>LDA is like sorting items by their colors instead of their sizes. If you want to divide mixed colored marbles, you need the labels (colors) to split them cleanly. LDA uses labels directly to draw clear boundaries.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A post office. Mail is sorted into bins based on target labels (destination countries) rather than sorting items by box size or weight.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>LDA calculates within-class scatter $S_W$ and between-class scatter $S_B$. It solves the generalized eigenvalue problem $S_B w = \\lambda S_W w$ to find directions that maximize class separation (Fisher Criterion). Bounded to at most $C-1$ components.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The Fisher Criterion objective function is:</p>\n    <div class=\"formula-card\">\n        $$J(w) = \\frac{w^T S_B w}{w^T S_W w}$$\n        <p class=\"symbol-legend\">$S_B$: between-class scatter. $S_W$: within-class scatter.</p>\n    </div>\n\n    <h3>Comparison Tables</h3>\n    <p>Refer to the master comparison table in Feature-by-Feature Comparison for complete details.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Calculate class means and global mean.</li>\n        <li data-step=\"2\">Compute scatter matrices $S_W$ and $S_B$.</li>\n        <li data-step=\"3\">Solve the generalized eigenvalue problem for the top eigenvectors.</li>\n    </ol>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the comparison charts and flowcharts embedded in the lessons for illustration.</p>\n\n    <h3>Applications</h3>\n    <p>Preprocessing feature arrays before running linear classification models.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Supervised objective directly aids classification.</li>\n        <li>Extremely fast closed-form solution.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Requires target labels.</li>\n        <li>Bounded to project onto at most $C-1$ components.</li>\n    </ul>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>LDA is linear, supervised, and maximizes class separation.</li>\n        <li>It is bounded to project onto at most $C-1$ components.</li>\n        <li>Assumes Gaussian class distributions and shared covariance.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why can LDA extract at most C-1 components? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Because the between-class scatter matrix $S_B$ is built from $C$ mean difference vectors that sum to zero, restricting its rank to at most $C-1$.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Fisher, R. A. (1936). The Use of Multiple Measurements in Taxonomic Problems. Annals of Eugenics.</p>\n",
        "inlineQuiz": {
            "question": "What is the component projection limit in LDA for 3 classes?",
            "options": [
                "3 components",
                "2 components",
                "1 component",
                "Unlimited"
            ],
            "answer": 1,
            "explanation": "LDA can extract at most $C-1$ components, where $C$ is the number of classes. For 3 classes, the limit is $3 - 1 = 2$."
        }
    },
    {
        "id": "lesson-7-7",
        "title": "Feature-by-Feature Comparison",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Compare PCA, t-SNE, UMAP, LDA, and Autoencoders side-by-side across key features.",
        "prerequisites": "Completion of Reviews.",
        "image": "pca_tsne_umap_comparison.png",
        "imageTitle": "Comparative Projections Matrix",
        "imageAlt": "PCA vs t-SNE vs UMAP projection benchmarks",
        "imageCaption": "Figure 7.7: Global comparative matrix showing the performance of linear and non-linear methods on topological shapes.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Comparison Tables",
            "Workflow",
            "Visual Examples",
            "Applications",
            "Advantages",
            "Limitations",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>A side-by-side comparison table is the most valuable reference tool for learners. It summarizes all five families of algorithms across key operational dimensions in a single view.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>This lesson presents a master comparison table. It acts as a cheat sheet, showing which methods are linear, which need labels, which are fast, and which can generate new data.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A specification sheet for smartphones. It lists battery life, camera megapixels, and processing speed side-by-side so you can compare models before buying.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>We compare PCA, t-SNE, UMAP, LDA, and Autoencoders/VAEs across ten dimensions, including linear properties, supervision, structure preservation, inductivity, speed, scalability, and production readiness.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The comparison contrasts linear projections ($Z = XW$) against non-linear graph mappings and neural bottleneck composition functions ($Z = f_\\phi(x)$).</p>\n\n    <h3>Comparison Tables</h3>\n    <p>Refer to the master comparison table in Feature-by-Feature Comparison for complete details.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Check the master comparison table.</li>\n        <li data-step=\"2\">Verify if the selected technique supports the required properties.</li>\n        <li data-step=\"3\">Confirm alignment with project constraints.</li>\n    </ol>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the Master Comparison Table above for a side-by-side view of all techniques.</p>\n\n    <h3>Applications</h3>\n    <p>Selecting algorithms, auditing model portfolios, and training pipelines.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Consolidates all properties into a single reference table.</li>\n        <li>Provides clear selection criteria for production designs.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Features are summarized; individual tuning is still required for specific tasks.</li>\n    </ul>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>PCA and LDA are linear, fast, and inductive.</li>\n        <li>t-SNE is non-linear, transductive, and slow.</li>\n        <li>UMAP and Autoencoders are non-linear, fast, and inductive.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Which non-linear visual mapping methods support out-of-sample transform? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>UMAP and Autoencoders support out-of-sample transformation; t-SNE is transductive and does not.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Hastie, T. et al. (2009). The Elements of Statistical Learning. Springer.</p>\n",
        "inlineQuiz": {
            "question": "Which non-linear algorithm is transductive and does not support out-of-sample mapping?",
            "options": [
                "PCA",
                "t-SNE",
                "UMAP",
                "Autoencoders"
            ],
            "answer": 1,
            "explanation": "t-SNE is a transductive method that does not learn a reusable mapping function, requiring refitting for new data."
        }
    },
    {
        "id": "lesson-7-8",
        "title": "Performance Comparison",
        "time": "10 mins",
        "difficulty": "Intermediate",
        "objectives": "Quantify and compare algorithm performance using downstream task accuracy.",
        "prerequisites": "Feature-by-Feature Comparison.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Comparison Tables",
            "Workflow",
            "Visual Examples",
            "Applications",
            "Advantages",
            "Limitations",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Performance is defined by how well reduced features preserve original information and improve downstream classifier accuracy. Reviewing metrics helps quantify performance systematically.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Performance isn't just about speed. It is also about accuracy. If you reduce your features down to 2 dimensions, does your classification model still make accurate predictions? LDA and UMAP often lead the pack here.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Evaluating engines. A race car engine has high speed (performance) but poor fuel economy (scalability). You need to balance both criteria based on your goals.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>We measure performance using downstream task accuracy (classification and regression models trained on the reduced features) and reconstruction metrics (MSE). Supervised LDA and non-linear UMAP often preserve separating boundaries better than unsupervised PCA.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The reconstruction performance is evaluated using the Mean Squared Error (MSE) metric:</p>\n    <div class=\"formula-card\">\n        $$\\text{MSE} = \\frac{1}{n \\cdot d} \\sum_{i=1}^n \\|x_i - \\hat{x}_i\\|^2$$\n    </div>\n\n    <h3>Comparison Tables</h3>\n    <p>Refer to the master comparison table in Feature-by-Feature Comparison for complete details.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Reduce features using PCA, UMAP, and LDA.</li>\n        <li data-step=\"2\">Train a classifier on each reduced feature set.</li>\n        <li data-step=\"3\">Compare cross-validation accuracies to select the best performer.</li>\n    </ol>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the Projections Comparison Matrix above, showing how different algorithms organize data structures.</p>\n\n    <h3>Applications</h3>\n    <p>Benchmarking pipelines, optimizing classifiers, and evaluating representation metrics.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Quantifies feature quality systematically using cross-validation.</li>\n        <li>Highlights performance gains of supervised methods like LDA.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Performance varies based on dataset shapes and classifier choices.</li>\n    </ul>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Performance is measured via downstream accuracy and reconstruction error.</li>\n        <li>Supervised methods (LDA) prioritize class separation.</li>\n        <li>Always use cross-validation to get unbiased performance metrics.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why does LDA sometimes yield higher classification accuracy than PCA? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Because LDA leverages class labels to maximize group separation. PCA only maximizes variance, which might align with internal class spreads, collapsing class boundaries during projection.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Kuhn, M. et al. (2013). Applied Predictive Modeling. Springer.</p>\n",
        "inlineQuiz": {
            "question": "What validation setup prevents overfitting when evaluating feature performance?",
            "options": [
                "Hold-out training set check",
                "K-fold Cross-Validation",
                "Standardizing features",
                "Reducing learning rate"
            ],
            "answer": 1,
            "explanation": "K-fold Cross-Validation ensures evaluations are performed on unseen validation folds, preventing overfitting."
        }
    },
    {
        "id": "lesson-7-9",
        "title": "Visualization Quality Comparison",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Evaluate cluster quality and neighborhood trustworthiness across techniques.",
        "prerequisites": "Performance Comparison.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Comparison Tables",
            "Workflow",
            "Visual Examples",
            "Applications",
            "Advantages",
            "Limitations",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>For visual data exploration, the quality of clusters and neighborhoods is paramount. Understanding how algorithms organize layouts prevents misinterpreting plots.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>When you plot data, PCA creates a crowded cloud of overlapping points. t-SNE separates them into clean, tight clusters but scatters them randomly on the screen. UMAP creates clean clusters and keeps similar groups close together, making the overall layout more meaningful.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A map of a neighborhood. PCA is a flat top-down photo, t-SNE is a chart showing only neighbors, and UMAP is a complete schematic showing both neighbors and highway connections.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>We evaluate visualization quality based on cluster compactness, separation, and global layout consistency. t-SNE preserves local neighborhoods but loses global distances. UMAP preserves both neighborhood structures and global layouts, while PCA collapses non-linear details.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Neighborhood preservation is measured using Trustworthiness ($T(k)$), which checks if points that are close together in the low-dimensional space were also close in the original high-dimensional space:</p>\n    <div class=\"formula-card\">\n        $$T(k) = 1 - \\frac{2}{n k (2n - 3k - 1)} \\sum_{i=1}^n \\sum_{j \\in U_i^{(k)}} (r(i, j) - k)$$\n        <p class=\"symbol-legend\">$r(i, j)$: rank of point $j$ in the high-dimensional neighborhood of $i$.</p>\n    </div>\n\n    <h3>Comparison Tables</h3>\n    <p>Refer to the master comparison table in Feature-by-Feature Comparison for complete details.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Project coordinates to 2D using PCA, t-SNE, and UMAP.</li>\n        <li data-step=\"2\">Generate scatter plots colored by labels.</li>\n        <li data-step=\"3\">Evaluate cluster tightness and global relationships visually.</li>\n    </ol>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the PCA vs UMAP Cluster Quality chart above, illustrating UMAP's superior non-linear separation.</p>\n\n    <h3>Applications</h3>\n    <p>Evaluating visual charts, auditing embeddings, and validating visualizations.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Quantifies neighborhood preservation mathematically.</li>\n        <li>Guides the selection of visualization parameters (like perplexity).</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Trustworthiness does not measure the preservation of global structures.</li>\n    </ul>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Visual quality is measured by cluster separation and layout consistency.</li>\n        <li>Trustworthiness scores quantify neighborhood preservation.</li>\n        <li>UMAP preserves both local and global layout structures.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What does the trustworthiness metric measure in dimensionality reduction? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>It measures to what degree local neighborhoods are preserved: a high score means points that are close together in the low-dimensional embedding were also close in the original high-dimensional space.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Venna, J., & Kaski, S. (2006). Local Multidimensional Scaling. Neural Networks.</p>\n",
        "inlineQuiz": {
            "question": "What trustworthiness score indicates perfect local neighborhood preservation?",
            "options": [
                "0.0",
                "0.5",
                "1.0",
                "-1.0"
            ],
            "answer": 2,
            "explanation": "A trustworthiness score of 1.0 indicates that all local neighbor relationships have been perfectly preserved."
        }
    },
    {
        "id": "lesson-7-10",
        "title": "Computational Complexity",
        "time": "10 mins",
        "difficulty": "Intermediate",
        "objectives": "Analyze Big-O time and space complexities and scaling limits.",
        "prerequisites": "Visualization Quality Comparison.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Comparison Tables",
            "Workflow",
            "Visual Examples",
            "Applications",
            "Advantages",
            "Limitations",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Algorithmic complexity determines how a method scales with dataset size. Selecting an expensive algorithm (like $O(n^2)$ t-SNE) for massive datasets can exhaust system memory and freeze pipelines.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Some algorithms get slower very quickly as you add more data. If you double the data size, PCA takes twice as long, but t-SNE takes four times as long. Understanding this growth (Big-O complexity) prevents system crashes.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Sorting books. Sorting 10 books is easy; sorting 10,000 books by comparing every book to every other book takes days. You need an efficient sorting system (like index categories) to scale.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>We analyze the computational (Big-O) time and space complexity of each algorithm. PCA scales as $O(d^3) + O(d^2 n)$ (very fast for large $n$). t-SNE scales as $O(n^2)$ (quadratically slow). UMAP scales as $O(n \\log n)$ (highly scalable), and Autoencoders scale linearly $O(n)$ per epoch.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Mathematical scaling limits across sample size $n$ and feature dimension $d$:</p>\n    <div class=\"table-responsive\">\n        <table class=\"comparison-table\">\n            <thead>\n                <tr>\n                    <th>Algorithm</th>\n                    <th>Time Complexity</th>\n                    <th>Space Complexity</th>\n                    <th>Out-of-Memory Solution</th>\n                </tr>\n            </thead>\n            <tbody>\n                <tr>\n                    <td><strong>PCA</strong></td>\n                    <td>$O(d^3) + O(d^2 n)$</td>\n                    <td>$O(d^2)$</td>\n                    <td>Incremental PCA</td>\n                </tr>\n                <tr>\n                    <td><strong>t-SNE</strong></td>\n                    <td>$O(n^2)$ (Barnes-Hut: $O(n \\log n)$)</td>\n                    <td>$O(n^2)$ (Barnes-Hut: $O(n)$)</td>\n                    <td>Not supported</td>\n                </tr>\n                <tr>\n                    <td><strong>UMAP</strong></td>\n                    <td>$O(n \\log n)$</td>\n                    <td>$O(n)$</td>\n                    <td>Approx. NN search</td>\n                </tr>\n                <tr>\n                    <td><strong>Autoencoder</strong></td>\n                    <td>$O(n \\cdot w \\cdot h)$ per epoch</td>\n                    <td>$O(w \\cdot h)$ weights</td>\n                    <td>Mini-batch training</td>\n                </tr>\n            </tbody>\n        </table>\n    </div>\n\n    <h3>Comparison Tables</h3>\n    <p>Refer to the master comparison table in Feature-by-Feature Comparison for complete details.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Evaluate dataset sample count $n$ and feature count $d$.</li>\n        <li data-step=\"2\">Rule out quadratic algorithms (e.g. standard t-SNE) if $n &gt; 10,000$.</li>\n        <li data-step=\"3\">Select Incremental PCA or mini-batch Autoencoders for out-of-memory scale datasets.</li>\n    </ol>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the comparison charts and flowcharts embedded in the lessons for illustration.</p>\n\n    <h3>Applications</h3>\n    <p>Configuring resources, selecting hardware, and designing data pipelines.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Prevents memory exhaustions and pipeline timeouts.</li>\n        <li>Guides the selection of batch and incremental solvers.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Big-O estimates reflect asymptotic limits; absolute runtimes depend on implementation details.</li>\n    </ul>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>PCA is highly scalable with respect to sample size $n$.</li>\n        <li>t-SNE scales quadratically, limiting it to smaller datasets.</li>\n        <li>UMAP and Autoencoders offer excellent scalability for large datasets.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why is standard t-SNE difficult to scale beyond 10,000 samples? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Because computing pairwise similarities requires calculating distances between every pair of points, which has quadratic $O(n^2)$ time and space complexity, quickly exhausting memory.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">McInnes, L. et al. (2018). UMAP: Theory and Algorithms. arXiv.</p>\n",
        "inlineQuiz": {
            "question": "What is the time complexity of standard UMAP?",
            "options": [
                "O(n^2)",
                "O(n log n)",
                "O(d^3)",
                "O(1)"
            ],
            "answer": 1,
            "explanation": "UMAP uses approximate nearest neighbor graphs, scaling efficiently at $O(n \\log n)$ time complexity."
        }
    },
    {
        "id": "lesson-7-11",
        "title": "Choosing the Right Technique",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Apply decision guidelines to select the best algorithm for different scenarios.",
        "prerequisites": "Computational Complexity.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Comparison Tables",
            "Workflow",
            "Visual Examples",
            "Applications",
            "Advantages",
            "Limitations",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>This lesson consolidates the decision guidelines, providing a clear checklist and condition sets to help you select the optimal dimensionality reduction technique for any task.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Selecting a reducer is like choosing a cooking tool. If you need speed, use PCA. If you have labels and want to classify, use LDA. If you want to visualize large data, use UMAP. For complex patterns or anomaly detection, use Autoencoders.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A traffic director routing vehicles onto different highways based on their weight, size, and destination.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>The decision logic follows a structured path evaluating: 1. Presence of class labels. 2. Visualization vs. model pre-processing goals. 3. Computational resource constraints. 4. Intrinsic linear vs. non-linear data structures.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Evaluating the optimal projection mapping model is structured as a decision tree:</p>\n    <div class=\"formula-card\">\n        <p>1. If labels available $\\implies$ LDA</p>\n        <p>2. If visualization and $n > 10K \\implies$ UMAP</p>\n        <p>3. If reconstruction and linear $\\implies$ PCA</p>\n        <p>4. If reconstruction and non-linear $\\implies$ Autoencoder</p>\n    </div>\n\n    <h3>Comparison Tables</h3>\n    <p>Refer to the master comparison table in Feature-by-Feature Comparison for complete details.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Check for class labels.</li>\n        <li data-step=\"2\">Determine if the goal is visualization, classification, or reconstruction.</li>\n        <li data-step=\"3\">Evaluate linear vs non-linear manifold complexity.</li>\n    </ol>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the comparison charts and flowcharts embedded in the lessons for illustration.</p>\n\n    <h3>Applications</h3>\n    <p>Automating model routing in AutoML systems and data pipeline templates.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Standardizes model selection processes.</li>\n        <li>Prevents typical architecture mistakes (like using t-SNE in pipelines).</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Rigid guidelines may require adjustment for unique edge-case datasets.</li>\n    </ul>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>LDA is the primary supervised choice.</li>\n        <li>UMAP is preferred for non-linear visualization.</li>\n        <li>PCA is the default linear baseline.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: When would you recommend UMAP over PCA? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>When the data contains highly non-linear structures (curved manifolds) and preserving neighborhood clustering is critical for visualization or analysis.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Kuhn, M. & Johnson, K. (2013). Applied Predictive Modeling. Springer.</p>\n",
        "inlineQuiz": {
            "question": "Which algorithm is the default choice for linear, unsupervised pre-processing?",
            "options": [
                "t-SNE",
                "UMAP",
                "PCA",
                "LDA"
            ],
            "answer": 2,
            "explanation": "PCA is the standard linear, unsupervised baseline for general feature pre-processing."
        }
    },
    {
        "id": "lesson-7-12",
        "title": "Real-World Case Studies",
        "time": "12 mins",
        "difficulty": "Intermediate",
        "objectives": "Review real-world applications in biometrics, fraud detection, and genomics.",
        "prerequisites": "Choosing the Right Technique.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Comparison Tables",
            "Workflow",
            "Visual Examples",
            "Applications",
            "Advantages",
            "Limitations",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Case studies connect abstract mathematics to practical engineering. Reviewing real-world applications in genomics, fraud detection, and biometrics illustrates how to select and deploy these techniques.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>This lesson reviews real-world case studies: using UMAP to visualize millions of cells in genomics, using Autoencoders to catch fraudulent credit card transactions, and using PCA/LDA to build face-recognition scanners.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Medical diagnostics. A doctor selecting different imaging scans (X-ray, MRI, ultrasound) based on the target tissue and symptoms.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>We review three production architectures. 1. Single-cell genomics (UMAP handles high-dimensional, large-scale datasets). 2. Fraud detection (Autoencoder reconstruction error flags anomalies). 3. Biometrics (PCA reduces dimensions to prevent singularity, then LDA extracts separating class features).</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The biometrics pipeline combines PCA and LDA projection matrices:</p>\n    <div class=\"formula-card\">\n        $$W_{\\text{biometric}} = W_{\\text{pca}} \\cdot W_{\\text{lda}}$$\n    </div>\n\n    <h3>Comparison Tables</h3>\n    <p>Refer to the master comparison table in Feature-by-Feature Comparison for complete details.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Analyze case study architectures and constraints.</li>\n        <li data-step=\"2\">Review the combination of PCA and LDA in biometrics.</li>\n        <li data-step=\"3\">Evaluate how reconstruction errors flag anomalous transaction outliers.</li>\n    </ol>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the comparison charts and flowcharts embedded in the lessons for illustration.</p>\n\n    <h3>Applications</h3>\n    <p>Architecting biometrics pipelines, fraud detection systems, and genetic data visualizations.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Provides concrete template architectures for production tasks.</li>\n        <li>Demonstrates multi-model pipeline designs (like PCA + LDA).</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Real-world pipelines often require extensive custom pre-processing and tuning.</li>\n    </ul>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Genomics pipelines rely on UMAP for scale and structure preservation.</li>\n        <li>Fraud systems use Autoencoders to flag anomalous features.</li>\n        <li>Fisherfaces pipelines combine PCA and LDA to avoid matrix singularity.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: How is PCA used as a preprocessing step in face recognition? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>High-dimensional image pixels ($p \\gg n$) cause the LDA within-class scatter matrix $S_W$ to become singular. PCA is run first to reduce dimensions, making $S_W$ invertible for LDA.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Belhumeur, P. N. et al. (1997). Eigenfaces vs. Fisherfaces. IEEE PAMI.</p>\n",
        "inlineQuiz": {
            "question": "Why is UMAP widely used in genomics pipelines compared to t-SNE?",
            "options": [
                "It is linear",
                "It scales to millions of samples and preserves global structure",
                "It does not require hyperparameters",
                "It runs on CPUs only"
            ],
            "answer": 1,
            "explanation": "UMAP is highly scalable ($O(n \\log n)$) and preserves global structure, making it ideal for large-scale genetic datasets."
        }
    },
    {
        "id": "lesson-7-13",
        "title": "Advantages & Limitations Summary",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Summarize the pros and cons of PCA, t-SNE, UMAP, LDA, and Autoencoders.",
        "prerequisites": "Real-World Case Studies.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Comparison Tables",
            "Workflow",
            "Visual Examples",
            "Applications",
            "Advantages",
            "Limitations",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Every algorithm has clear pros and cons. Reviewing them in a structured advantages and limitations summary ensures you can explain these trade-offs clearly to stakeholders and team members.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>This lesson is a summary of pros and cons. PCA is fast but simple. t-SNE is beautiful but slow and non-reusable. UMAP is fast and preserves layout but complex. LDA is supervised but limited in components, and Autoencoders are powerful but data-hungry.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A comparison guide for appliances. It highlights key features, power usage, and maintenance costs so you can select the best unit for your kitchen.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>We summarize the key trade-offs of all five algorithm families. This includes computational cost, mathematical assumptions (like Gaussianity in LDA), reconstruction fidelity, and visual layout properties.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>We review the projection forms: linear projection matrices $W$, probabilistic neighbor mappings, and neural bottleneck functions.</p>\n\n    <h3>Comparison Tables</h3>\n    <p>Refer to the master comparison table in Feature-by-Feature Comparison for complete details.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Match data features to algorithm strengths.</li>\n        <li data-step=\"2\">Review the limitations of the selected method (e.g. rank bounds in LDA).</li>\n        <li data-step=\"3\">Ensure proper checks (like standardization) are in place.</li>\n    </ol>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the comparison charts and flowcharts embedded in the lessons for illustration.</p>\n\n    <h3>Applications</h3>\n    <p>Auditing pipelines, documenting decisions, and selecting models.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Consolidates all pros and cons into a single revision view.</li>\n        <li>Helps explain engineering trade-offs to stakeholders.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Does not replace detailed model evaluations.</li>\n    </ul>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Select PCA for fast, simple linear baselines.</li>\n        <li>Select UMAP for large-scale non-linear visualizations.</li>\n        <li>Select LDA for supervised classification tasks.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What is a major limitation of LDA compared to PCA? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>LDA is strictly limited to extracting at most $C-1$ components, whereas PCA can extract up to the total number of features $d$.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Goodfellow, I. et al. (2016). Deep Learning. MIT Press.</p>\n",
        "inlineQuiz": {
            "question": "Which algorithm is highly data-hungry, requiring large training datasets to perform well?",
            "options": [
                "PCA",
                "LDA",
                "Autoencoders",
                "t-SNE"
            ],
            "answer": 2,
            "explanation": "Autoencoders & Variational Autoencoders (VAE) require large datasets to optimize weights and prevent overfitting."
        }
    },
    {
        "id": "lesson-7-14",
        "title": "Decision Flowchart",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Trace and apply the visual algorithm selection flowchart.",
        "prerequisites": "Advantages & Limitations Summary.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Comparison Tables",
            "Workflow",
            "Visual Examples",
            "Applications",
            "Advantages",
            "Limitations",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>A visual decision flowchart is the most intuitive way to select an algorithm. This lesson provides a step-by-step routing diagram to guide you to the best technique based on data labels, size, and goals.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>This lesson provides a visual roadmap. You answer simple questions: \"Do I have labels?\" \"Is my goal visualization or modeling?\" and follow the arrows to find the correct algorithm.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A flowchart in a manual. It helps you troubleshoot a device by asking simple, yes/no questions and routing you to the correct solution.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>The decision flowchart represents a routing graph: starting at data input, evaluating supervision, determining visualization vs pre-processing tasks, checking dataset size, and identifying linear vs non-linear manifolds.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The flowchart formalizes the routing paths of the manifold hypothesis:</p>\n    <div class=\"formula-card\">\n        $$\\text{Data X} \\longrightarrow \\text{Supervision?} \\longrightarrow \\text{Goal?} \\longrightarrow \\text{Linearity?} \\longrightarrow \\text{Algorithm}$$    </div>\n\n    <h3>Comparison Tables</h3>\n    <p>Refer to the master comparison table in Feature-by-Feature Comparison for complete details.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Trace the decision flowchart.</li>\n        <li data-step=\"2\">Answer the routing questions for your dataset.</li>\n        <li data-step=\"3\">Identify the target algorithm at the end of your path.</li>\n    </ol>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the text-based decision flowchart above to route your datasets.</p>\n\n    <h3>Applications</h3>\n    <p>Building pipeline templates, automating routing, and model selection.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Provides a clear visual routing path.</li>\n        <li>Simplifies model selection for complex pipelines.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Flowcharts are simplifications; custom evaluations are still required for unique datasets.</li>\n    </ul>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Flowcharts simplify decision routing.</li>\n        <li>Supervision is the first branch in the decision path.</li>\n        <li>Linearity and goals determine subsequent branches.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Trace the selection path for a dataset with 50,000 samples, no labels, and a visualization goal. <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Start at Input. Labels? No. Goal? Visualization. n > 10K? Yes. Target: UMAP.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Kuhn, M. et al. (2013). Applied Predictive Modeling. Springer.</p>\n",
        "inlineQuiz": {
            "question": "What is the first question evaluated in the decision flowchart?",
            "options": [
                "Is the data linear?",
                "Are class labels available?",
                "What is the sample size?",
                "Is GPU hardware available?"
            ],
            "answer": 1,
            "explanation": "Supervision (the presence of class labels) is the first question evaluated, routing to LDA if labels are available."
        }
    },
    {
        "id": "lesson-7-15",
        "title": "Interview Questions",
        "time": "15 mins",
        "difficulty": "Intermediate",
        "objectives": "Prepare for comparison questions on objectives, complexity, and architectures.",
        "prerequisites": "Decision Flowchart.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Comparison Tables",
            "Workflow",
            "Visual Examples",
            "Applications",
            "Advantages",
            "Limitations",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Preparing for comparisons is a common part of technical interviews. This lesson prepares you for questions comparing SVD, rank limits, and topological graph objectives.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>This lesson consolidates the most common comparison questions asked in interviews, covering mathematical formulations of objectives, scaling complexities, and when to choose which method.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A flashcard study deck. Reviewing core comparisons prepares you for quick-fire technical questions.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>Interviewers evaluate your deep understanding of algorithms: contrasting PCA SVD decompositions against graph-based t-SNE/UMAP neighbor mappings, analyzing rank bounds in LDA scatter matrices, and explaining autoencoder reconstruction loss functions.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Comparison of mathematical objectives:</p>\n    <div class=\"formula-card\">\n        <p><strong>PCA:</strong> $\\max_W \\text{Tr}(W^T S W)$</p>\n        <p><strong>LDA:</strong> $\\max_w w^T S_B w / w^T S_W w$</p>\n        <p><strong>t-SNE:</strong> $\\min KL(P \\parallel Q)$</p>\n        <p><strong>Autoencoder:</strong> $\\min ||X - \\hat{X}||^2$</p>\n    </div>\n\n    <h3>Comparison Tables</h3>\n    <p>Refer to the master comparison table in Feature-by-Feature Comparison for complete details.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Review the Q&As.</li>\n        <li data-step=\"2\">Practice deriving objective functions from first principles.</li>\n        <li data-step=\"3\">Prepare to explain Big-O complexities clearly.</li>\n    </ol>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the comparison charts and flowcharts embedded in the lessons for illustration.</p>\n\n    <h3>Applications</h3>\n    <p>Preparing for machine learning job interviews and academic examinations.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Consolidates comparisons into a clean Q&A format.</li>\n        <li>Prepares you to explain mathematical trade-offs clearly.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Requires active study and review of all previous modules.</li>\n    </ul>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Interviewers target objective functions, scaling complexities, and use cases.</li>\n        <li>Practice comparing linear vs non-linear, and supervised vs unsupervised methods.</li>\n        <li>Reference the master comparison table for quick revisions.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Compare t-SNE and UMAP loss functions. <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>t-SNE uses Kullback-Leibler (KL) divergence, which only preserves local structure. UMAP uses fuzzy set cross-entropy, which includes a second, repulsive term that preserves global structure.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Hastie, T. et al. (2009). The Elements of Statistical Learning. Springer.</p>\n",
        "inlineQuiz": {
            "question": "What loss function does UMAP use to preserve global structure?",
            "options": [
                "KL Divergence",
                "Fuzzy Set Cross-Entropy",
                "Mean Squared Error",
                "Contrastive Loss"
            ],
            "answer": 1,
            "explanation": "UMAP minimizes the fuzzy set cross-entropy loss function, which incorporates a repulsive term to preserve global layout."
        }
    },
    {
        "id": "lesson-7-16",
        "title": "Quick Revision",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Review the final cheat sheet of equations, parameters, and workflows.",
        "prerequisites": "Completion of all lessons.",
        "subtopics": [
            "Why This Topic Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Mathematical Concepts",
            "Comparison Tables",
            "Workflow",
            "Visual Examples",
            "Applications",
            "Advantages",
            "Limitations",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Having a quick revision sheet is extremely helpful before coding sessions or technical interviews, allowing you to double check algorithm details in seconds.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>This lesson is a quick-reference cheat sheet. It compiles all the core equations, complexity bounds, and routing decisions into a single, easily scannable page.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A quick-start guide. It highlights the essential buttons and setup steps so you can start using a device immediately without reading the full manual.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>This revision guide summarizes the mathematical formulations of all five algorithm families, Big-O scaling limits, and standard hyperparameter default configurations.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Summary cheat sheet of core equations:</p>\n    <p>1. PCA: $S v = \\lambda v$</p>\n    <p>2. LDA: $S_B w = \\lambda S_W w$</p>\n    <p>3. t-SNE: $KL(P \\parallel Q)$</p>\n    <p>4. UMAP: $CE(P, Q)$</p>\n    <p>5. VAE: $\\text{Recon Loss} + KL(q_\\phi(z|x) \\parallel p(z))$</p>\n\n    <h3>Comparison Tables</h3>\n    <p>Refer to the master comparison table in Feature-by-Feature Comparison for complete details.</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Bookmark this quick reference sheet.</li>\n        <li data-step=\"2\">Use the pipeline checklist to verify your configurations.</li>\n        <li data-step=\"3\">Reference the equations during coding or technical reviews.</li>\n    </ol>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the comparison charts and flowcharts embedded in the lessons for illustration.</p>\n\n    <h3>Applications</h3>\n    <p>Quick revision before coding sessions, interviews, and presentations.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Consolidates all math equations and hyperparameter rules into one page.</li>\n        <li>Provides a clean checklist for deploying models.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>This is a summary page; it does not replace the detailed explanations in previous lessons.</li>\n    </ul>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Always scale features before running PCA or LDA.</li>\n        <li>Use UMAP for fast, global non-linear visual mapping.</li>\n        <li>Use Incremental PCA or mini-batch Autoencoders for massive datasets.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What is the primary baseline checklist for dimensionality reduction? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>1. Standardize features first. 2. Verify linearity. 3. Check labels. 4. Match goal (viz vs pre-processing) to algorithm bounds.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Strang, G. (2019). Linear Algebra and Learning from Data. Wellesley-Cambridge Press.</p>\n",
        "inlineQuiz": {
            "question": "Which algorithm is linear and supervised, designed to maximize class separability?",
            "options": [
                "PCA",
                "t-SNE",
                "UMAP",
                "LDA"
            ],
            "answer": 3,
            "explanation": "LDA is a supervised linear dimensionality reduction algorithm that optimizes class separability."
        }
    }
],
    quiz: {
        title: "Module 7 Assessment: Dimensionality Reduction Comparison",
        questions: [
    {
        "id": "q7-1",
        "question": "Which of the following parameters/terms is not part of a VAE loss function?",
        "options": [
            "Reconstruction MSE Loss",
            "KL Divergence between latent distribution and prior",
            "Fisher between-class scatter matrix loading",
            "Beta scaling coefficient"
        ],
        "answer": 2,
        "explanation": "Scatter matrices and Fisher criterion ratios belong to LDA, not VAEs."
    },
    {
        "id": "q7-2",
        "question": "Why does UMAP preserve global structure better than t-SNE?",
        "options": [
            "It is a supervised classifier",
            "Its Cross-Entropy objective contains a repulsive term that prevents non-neighbors from collapsing, and it uses spectral initialization",
            "It runs in constant time O(1)",
            "It only projects linear coordinates"
        ],
        "answer": 1,
        "explanation": "The repulsion term in UMAP's cross-entropy loss and its spectral layout initialization preserve global configurations."
    },
    {
        "id": "q7-3",
        "question": "What is the maximum number of dimensions LDA can project onto if there are 2 classes?",
        "options": [
            "2 dimensions",
            "1 dimension",
            "Unlimited",
            "3 dimensions"
        ],
        "answer": 1,
        "explanation": "LDA is bounded to project onto at most $C-1$ components, where $C$ is the number of classes. For 2 classes, the limit is $2 - 1 = 1$."
    },
    {
        "id": "q7-4",
        "question": "Which of the following algorithms is transductive and cannot transform new, out-of-sample data points directly?",
        "options": [
            "PCA",
            "t-SNE",
            "UMAP",
            "Autoencoder"
        ],
        "answer": 1,
        "explanation": "t-SNE is a transductive method that maps a fixed set of samples directly, rather than learning a reusable mapping function."
    },
    {
        "id": "q7-5",
        "question": "What is the computational complexity of standard UMAP relative to sample size n?",
        "options": [
            "O(n^2)",
            "O(n log n)",
            "O(d^3)",
            "O(1)"
        ],
        "answer": 1,
        "explanation": "UMAP uses approximate nearest neighbor search graphs, scaling efficiently at $O(n \\log n)$ time complexity."
    }
]
    }
};
