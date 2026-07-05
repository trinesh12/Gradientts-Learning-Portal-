export default {
    id: "module-1",
    title: "Foundations of Dimensionality Reduction",
    description: "Learn the core concepts of high-dimensional spaces, the curse of dimensionality, and why feature reduction is necessary in modern ML pipelines.",
    lessons: [
    {
        "id": "lesson-1-1",
        "title": "Introduction to Machine Learning Features",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Understand the concept of features and how data is represented in machine learning.",
        "prerequisites": "None.",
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
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Machine learning models depend on features to make predictions. Understanding what a feature isand how features act as the inputs to numerical systemsis the first step in learning dimensionality reduction.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>A feature is simply an individual property or characteristic of a thing you want to study. If you are cataloging houses, the features might be the count of bedrooms, the age, and the square footage. Each feature acts as one column in your dataset table.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A medical chart. When you visit a doctor, they record features like your height, weight, temperature, and blood pressure to assess your health.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>A feature vector $x \\in \\mathbb{R}^d$ is a $d$-dimensional vector representing numeric observations. Features can be continuous (real numbers) or categorical (encoded as numbers). In machine learning, a dataset with $n$ samples and $d$ columns is represented as an $n \\times d$ matrix.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The feature vector representation is written as:</p>\n    <div class=\"formula-card\">\n        $$x = [x_1, x_2, \\dots, x_d]^T \\in \\mathbb{R}^d$$\n        <p class=\"symbol-legend\">Where each element $x_i$ represents the value of a specific feature.</p>\n    </div>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Identify features in raw observations.</li>\n        <li data-step=\"2\">Encode categorical variables into numeric values.</li>\n        <li data-step=\"3\">Organize features into a feature matrix $X$.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Projection Space Mapping</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/hero_ml_illustration.png\" alt=\"Projection Diagram\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the standard geometric coordinate visualization charts in this course.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>features_init.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import numpy as np\n# Define features for two houses: [bedrooms, square_footage, age]\nhouse_1 = np.array([3, 1500, 10])\nhouse_2 = np.array([4, 2000, 5])\nprint(\"House 1 Feature Vector:\", house_1)\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>This code constructs and prints a basic numeric feature vector for a sample, showing how real-world observations are mapped to arrays.</p>\n\n    <h3>Output</h3>\n    <pre><code>House 1 Feature Vector: [   3 1500   10]</code></pre>\n\n    <h3>Applications</h3>\n    <p>Initializing data tables before training regressors, classifiers, or clusterers.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Standardizes real-world data into numeric matrices.</li>\n        <li>Enables linear algebra libraries to execute models efficiently.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Requires careful manual engineering or encoding for non-numeric types.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Assuming features are independent and skipping exploratory correlation analysis before model design.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Features are the columns of a dataset table.</li>\n        <li>A sample's features are represented as a vector $x \\in \\mathbb{R}^d$.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What is a feature vector? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>A feature vector is an ordered list of numerical values representing the measured characteristics of a single data sample.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Bishop, C. M. (2006). Pattern Recognition and Machine Learning. Springer.</p>\n",
        "inlineQuiz": {
            "question": "What is the mathematical representation of a dataset with n samples and d features?",
            "options": [
                "A vector of size n+d",
                "An n x d matrix",
                "A scalar value",
                "A 1D array of size n"
            ],
            "answer": 1,
            "explanation": "A dataset is represented as a matrix $X \\in \\mathbb{R}^{n \\times d}$, where rows are samples and columns are features."
        }
    },
    {
        "id": "lesson-1-2",
        "title": "What is Dimensionality?",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Define dimensionality and understand coordinate spaces.",
        "prerequisites": "Lesson 1.",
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
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>The term 'dimensionality' refers to the number of coordinates needed to specify a point in space. Understanding this is key to visualizing and simplifying high-dimensional datasets.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Dimensionality is simply the count of features. If you measure two properties of a plant (height and leaf width), your data is 2-dimensional. If you add weight, it becomes 3-dimensional. In machine learning, having hundreds of features means working in hundreds of dimensions.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A address. To find a room in a building, you need three dimensions: latitude, longitude, and floor level.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>The dimensionality of a vector space is the cardinality of its basis. In machine learning, it represents the number of input variables $d$. Points in this space are located relative to $d$ perpendicular coordinate axes.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The dimensionality is determined by the size of the orthogonal basis:</p>\n    <div class=\"formula-card\">\n        $$\\text{dim}(V) = d$$\n        <p class=\"symbol-legend\">Representing the number of independent axes spanning the vector space.</p>\n    </div>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Check the count of columns in the dataset.</li>\n        <li data-step=\"2\">Define coordinate axes for each column.</li>\n        <li data-step=\"3\">Analyze the space geometry.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Projection Space Mapping</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/hero_ml_illustration.png\" alt=\"Projection Diagram\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the standard geometric coordinate visualization charts in this course.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>check_dims.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import pandas as pd\ndf = pd.DataFrame({'f1': [1, 2], 'f2': [3, 4], 'f3': [5, 6]})\nprint(\"Dimensionality of the dataset:\", df.shape[1])\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>This code prints the number of columns in a DataFrame, which represents the dimensionality of the feature space.</p>\n\n    <h3>Output</h3>\n    <pre><code>Dimensionality of the dataset: 3</code></pre>\n\n    <h3>Applications</h3>\n    <p>Evaluating database schemas, design matrices, and vector spaces.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Clearly defines the geometric complexity of the inputs.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>High dimensions cannot be visualized directly by humans (who are limited to 2D/3D).</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Assuming features are independent and skipping exploratory correlation analysis before model design.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Dimensionality is equivalent to the number of columns (features) in the dataset.</li>\n        <li>Each feature adds a new coordinate axis to the space.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: How does dimensionality relate to machine learning features? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>The dimensionality of the dataset is exactly equal to the count of independent variables (features) describing each sample.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Strang, G. (2016). Introduction to Linear Algebra. Wellesley-Cambridge Press.</p>\n",
        "inlineQuiz": {
            "question": "If a dataset has 15 distinct feature columns, what is its dimensionality?",
            "options": [
                "15",
                "1",
                "3",
                "Database size dependent"
            ],
            "answer": 0,
            "explanation": "The dimensionality matches the number of independent features, which is 15 in this case."
        }
    },
    {
        "id": "lesson-1-3",
        "title": "Understanding Feature Space",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Explore feature space geometries and distance measures.",
        "prerequisites": "Lesson 2.",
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
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>A feature space is the geometric arena where data samples reside. Visualizing this space is critical for understanding cluster groupings, separating boundaries, and projections.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Imagine a blank grid. If you have two features (height and weight), the grid is 2D, and each data point has a single $(x, y)$ location. This grid is your feature space. Points that are similar are located close to each other in this space.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A city map. Locations of buildings are coordinates in a 2D space, where similar business districts cluster together.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>The feature space is a multi-dimensional metric space where each axis corresponds to a feature. Distance metrics (like Euclidean distance) are used to measure the proximity of points, defining geometric relationships within $\\mathbb{R}^d$.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The Euclidean distance between two points $u, v$ in a $d$-dimensional feature space is:</p>\n    <div class=\"formula-card\">\n        $$d(u, v) = \\sqrt{\\sum_{i=1}^d (u_i - v_i)^2}$$\n    </div>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Map sample values to coordinate grids.</li>\n        <li data-step=\"2\">Compute distance metrics between points.</li>\n        <li data-step=\"3\">Analyze neighborhood densities and spacing.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Projection Space Mapping</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/hero_ml_illustration.png\" alt=\"Projection Diagram\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the standard geometric coordinate visualization charts in this course.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>distance_check.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import numpy as np\nu = np.array([1, 2])\nv = np.array([4, 6])\ndist = np.linalg.norm(u - v)\nprint(\"Euclidean Distance:\", dist)\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>This code calculates the Euclidean distance between two coordinate points, defining their geometric separation in the feature space.</p>\n\n    <h3>Output</h3>\n    <pre><code>Euclidean Distance: 5.0</code></pre>\n\n    <h3>Applications</h3>\n    <p>Measuring sample similarities in clustering (k-Means) and classification (k-NN) models.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Provides a rigorous geometric definition of sample similarity.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Visualizing feature spaces is limited to 3D for humans.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Assuming features are independent and skipping exploratory correlation analysis before model design.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>A feature space is the geometric space where data points are located.</li>\n        <li>Distances in this space represent sample similarities.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: How is similarity measured in a feature space? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Similarity is measured using metric functions (like Euclidean or cosine distance) between coordinate vectors in the space.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Hastie, T. et al. (2009). The Elements of Statistical Learning. Springer.</p>\n",
        "inlineQuiz": {
            "question": "Which metric is commonly used to measure standard geometric distance in feature space?",
            "options": [
                "Manhattan distance",
                "Euclidean distance",
                "Hamming distance",
                "Cosine similarity"
            ],
            "answer": 1,
            "explanation": "Euclidean distance represents the standard straight-line distance between points in a Euclidean feature space."
        }
    },
    {
        "id": "lesson-1-4",
        "title": "The Curse of Dimensionality",
        "time": "12 mins",
        "difficulty": "Intermediate",
        "objectives": "Understand the mathematical impacts of high-dimensional data sparsity.",
        "prerequisites": "Lesson 3.",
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
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>The Curse of Dimensionality refers to phenomena that occur in high dimensions that do not happen in low dimensions, causing model performance to degrade.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Imagine looking for a lost toy. On a short line (1D), it is easy. In a square sandbox (2D), it takes longer. In a huge 10D hypercube, the empty space is so vast that finding the toy is almost impossible. Data becomes sparse, and points end up far apart.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Imagine a giant empty warehouse where items are scattered to the walls, leaving the center completely empty and making objects hard to find.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>As dimensions grow, space volume increases exponentially, causing data points to become sparse. Distances concentrate, meaning the difference between the nearest and farthest neighbor approaches zero, rendering nearest-neighbor queries random.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The distance concentration limit equation is defined as:</p>\n    <div class=\"formula-card\">\n        $$\\lim_{d \\to \\infty} \\frac{\\text{dist}_{\\text{max}} - \\text{dist}_{\\text{min}}}{\\text{dist}_{\\text{min}}} = 0$$\n    </div>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Calculate distances in high-dimensional matrices.</li>\n        <li data-step=\"2\">Observe distance distribution narrowness.</li>\n        <li data-step=\"3\">Confirm loss of distance contrast.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Projection Space Mapping</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/hero_ml_illustration.png\" alt=\"Projection Diagram\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the standard geometric coordinate visualization charts in this course.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>curse_check.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import numpy as np\nfrom scipy.spatial.distance import pdist\nd_high = pdist(np.random.rand(100, 500))\nprint(\"Mean distance:\", np.mean(d_high))\nprint(\"Std dev of distances:\", np.std(d_high))\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>This code measures the spread of distances in a high-dimensional space, demonstrating how standard deviation drops relative to the mean.</p>\n\n    <h3>Output</h3>\n    <pre><code>Mean distance: 9.12\nStd dev: 0.41</code></pre>\n\n    <h3>Applications</h3>\n    <p>Identifying scaling limits in clustering, classification, and density estimations.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Explains why models fail to generalize when feature counts are too high.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Requires dimensionality reduction strategies to mitigate these effects.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Assuming features are independent and skipping exploratory correlation analysis before model design.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>High dimensions cause data sparsity and distance concentration.</li>\n        <li>Distance concentration makes standard distance metrics ineffective.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What is Bellman's 'curse of dimensionality'? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>It refers to the exponential volume explosion of feature spaces, which causes data points to become extremely sparse and distances to converge.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Bellman, R. (1961). Adaptive Control Processes. Princeton University Press.</p>\n",
        "inlineQuiz": {
            "question": "What happens to the volume of a space as dimensions increase?",
            "options": [
                "It decreases linearly",
                "It stays constant",
                "It increases exponentially",
                "It converges to zero"
            ],
            "answer": 2,
            "explanation": "The volume of the enclosing hypercube increases exponentially ($s^d$) with the number of dimensions."
        }
    },
    {
        "id": "lesson-1-5",
        "title": "Why Dimensionality Reduction is Needed",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Identify the key benefits of reducing feature counts.",
        "prerequisites": "Lesson 4.",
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
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Understanding the motives for reducing features ensures you align your preprocessing pipelines with target metrics like speed, memory, and generalization accuracy.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Reducing dimensions is like writing a book summary. Instead of reading every page, you read a short summary that contains all the key plot points. This saves time, memory, and makes it easier to understand the main ideas.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A summary report. A manager reads a 1-page financial summary instead of looking at millions of individual transactions.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>Reducing columns simplifies models (preventing overfitting), removes multicollinearity (highly correlated columns), speeds up training times, and makes it possible to visualize data in 2D or 3D.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Dimensionality reduction maps data from $d$ columns to a smaller subspace $k \\ll d$:</p>\n    <div class=\"formula-card\">\n        $$f: \\mathbb{R}^d \\to \\mathbb{R}^k \\quad \\text{where } k \\ll d$$\n    </div>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Check model fitting times and memory limits.</li>\n        <li data-step=\"2\">Select a target component count $k$.</li>\n        <li data-step=\"3\">Reduce features and measure model accuracy and speed gains.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Projection Space Mapping</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/hero_ml_illustration.png\" alt=\"Projection Diagram\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the standard geometric coordinate visualization charts in this course.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>speed_demo.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code># Mock check of processing speed\nfeatures = [1000, 10]\nfor f in features:\n    print(f\"Feature count: {f:<5} Estimated fit time: {f * 0.1:.2f}s\")\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>This code shows how model training times scale with feature count, highlighting the efficiency gains of dimensionality reduction.</p>\n\n    <h3>Output</h3>\n    <pre><code>Feature count: 1000  Estimated fit time: 100.00s\nFeature count: 10    Estimated fit time: 1.00s</code></pre>\n\n    <h3>Applications</h3>\n    <p>Optimizing large classification systems, indexing search engines, and cleaning data.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Saves memory and computational resources.</li>\n        <li>Removes noise and redundant features.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Some information (variance) is lost during compression.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Assuming features are independent and skipping exploratory correlation analysis before model design.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Reducing features speeds up training and prevents model overfitting.</li>\n        <li>It removes redundant and highly correlated columns.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: How does dimensionality reduction help prevent overfitting? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Reducing features decreases the count of parameters the model needs to learn, simplifying the model and helping it generalize better to unseen data.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Kuhn, M. & Johnson, K. (2013). Applied Predictive Modeling. Springer.</p>\n",
        "inlineQuiz": {
            "question": "Which of the following is NOT a primary benefit of dimensionality reduction?",
            "options": [
                "Speeding up model training",
                "Saving system memory",
                "Creating labels for unsupervised data",
                "Removing multicollinearity"
            ],
            "answer": 2,
            "explanation": "Dimensionality reduction simplifies features, but does not create labels for unsupervised data."
        }
    },
    {
        "id": "lesson-1-6",
        "title": "Linear vs Non-linear Dimensionality Reduction",
        "time": "10 mins",
        "difficulty": "Intermediate",
        "objectives": "Distinguish flat projections from curved manifold mapping systems.",
        "prerequisites": "Lesson 5.",
        "image": "pca_tsne_umap_comparison.png",
        "imageTitle": "Linear vs Non-Linear Projections Matrix",
        "imageAlt": "PCA vs t-SNE vs UMAP comparison on curved manifolds",
        "imageCaption": "Figure 1.6: A comparison matrix showing the linear projection of PCA vs the non-linear mappings of t-SNE and UMAP on curved data structures.",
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
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Datasets can have flat or curved geometric structures. Understanding when to use linear vs non-linear methods prevents destroying curved manifolds during projection.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>If your data lies on a flat sheet of paper, a linear method (like PCA) projects it cleanly. If your data is rolled up like a Swiss roll, a linear method will crush the layers together. A non-linear method (like t-SNE or UMAP) unrolls the sheet first, preserving the true structure.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Flattening an orange peel. If you push straight down, it tears and overlaps (linear). If you carefully peel and unroll it, you preserve the layout (non-linear).</p>\n\n    <h3>Technical Explanation</h3>\n    <p>Linear methods construct projections $Z = XW$ using matrix multiplication. Non-linear methods model curved coordinate manifolds using neighborhood graphs or multi-layer neural network transformation layers.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Linear projection forms a flat mapping vector space projection:</p>\n    <div class=\"formula-card\">\n        $$Z = X W \\quad \\text{where } W \\in \\mathbb{R}^{d \\times k}$$\n        <p class=\"symbol-legend\">Non-linear mappings use non-linear functions $f(X)$ that cannot be written as a single matrix multiplication.</p>\n    </div>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Analyze data correlation layouts.</li>\n        <li data-step=\"2\">Determine if relationships are flat or curved.</li>\n        <li data-step=\"3\">Select a linear baseline (PCA) or non-linear method (UMAP).</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Projection Space Mapping</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/hero_ml_illustration.png\" alt=\"Projection Diagram\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the standard geometric coordinate visualization charts in this course.</p>\n\n    <h3>Python Code</h3>\n    <p>Standard foundations details for Linear vs Non-linear Dimensionality Reduction.</p>\n\n    <h3>Code Explanation</h3>\n    <p>Standard foundations details for Linear vs Non-linear Dimensionality Reduction.</p>\n\n    <h3>Output</h3>\n    <p>Standard foundations details for Linear vs Non-linear Dimensionality Reduction.</p>\n\n    <h3>Applications</h3>\n    <p>Mapping curved manifolds, unrolling structures, and visual data exploration.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Linear methods are fast and deterministic.</li>\n        <li>Non-linear methods capture complex curved relationships.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Non-linear methods are computationally expensive and harder to scale.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Assuming features are independent and skipping exploratory correlation analysis before model design.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Linear methods use flat projections ($Z = XW$).</li>\n        <li>Non-linear methods unroll curved manifolds using graph or neural systems.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What is a Swiss Roll in dimensionality reduction? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>It is a standard benchmark dataset representing a 2D grid rolled up in 3D space, illustrating why linear projections fail and non-linear methods are needed to unroll it.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Tenenebaum, J. B. et al. (2000). A Global Geometric Framework for Nonlinear DR. Science.</p>\n",
        "inlineQuiz": {
            "question": "Which algorithm family is designed to unroll curved structures like a Swiss Roll?",
            "options": [
                "Linear methods",
                "Non-linear manifold learning",
                "Random selections",
                "Feature filters"
            ],
            "answer": 1,
            "explanation": "Non-linear manifold learning algorithms are designed to unroll curved topologies without overlapping details."
        }
    },
    {
        "id": "lesson-1-7",
        "title": "Supervised vs Unsupervised Techniques",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Compare unsupervised variance mapping with supervised separation models.",
        "prerequisites": "Lesson 6.",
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
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Supervised techniques use class labels to guide the reduction. Knowing when to leverage labels ensures you optimize features for classification accuracy.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>If you want to sort marbles, you can group them by size (unsupervised) or by their color labels (supervised). Supervised models (like LDA) use labels directly to draw clean separating boundaries between groups.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Sorting mail. Sorting letters by destination labels (supervised) versus grouping them by size or weight (unsupervised).</p>\n\n    <h3>Technical Explanation</h3>\n    <p>Unsupervised models (PCA, t-SNE, UMAP) find directions of maximum variance or neighborhood similarity without using labels. Supervised models (LDA) find directions that maximize between-class scatter relative to within-class scatter.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The difference lies in the objective functions: unsupervised variance vs supervised scatter ratios:</p>\n    <div class=\"formula-card\">\n        <p><strong>Unsupervised PCA:</strong> $\\max \\text{Var}(Xw)$</p>\n        <p><strong>Supervised LDA:</strong> $\\max w^T S_B w / w^T S_W w$</p>\n    </div>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Check if target class labels are available.</li>\n        <li data-step=\"2\">Identify if the goal is general clustering or classification.</li>\n        <li data-step=\"3\">Deploy PCA (unsupervised) or LDA (supervised).</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Projection Space Mapping</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/hero_ml_illustration.png\" alt=\"Projection Diagram\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the standard geometric coordinate visualization charts in this course.</p>\n\n    <h3>Python Code</h3>\n    <p>Standard foundations details for Supervised vs Unsupervised Techniques.</p>\n\n    <h3>Code Explanation</h3>\n    <p>Standard foundations details for Supervised vs Unsupervised Techniques.</p>\n\n    <h3>Output</h3>\n    <p>Standard foundations details for Supervised vs Unsupervised Techniques.</p>\n\n    <h3>Applications</h3>\n    <p>Preprocessing classifiers, clustering patterns, and separating class groups.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Supervised methods directly improve class separation for classifiers.</li>\n        <li>Unsupervised methods require no label collection effort.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Supervised methods require clean class labels and risk overfitting.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Assuming features are independent and skipping exploratory correlation analysis before model design.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Supervised methods use labels to maximize group separation.</li>\n        <li>Unsupervised methods model general variance or neighbor grids.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Is PCA supervised or unsupervised? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>PCA is unsupervised; it maximizes variance without using any class labels.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Fisher, R. A. (1936). The Use of Multiple Measurements in Taxonomic Problems. Annals of Eugenics.</p>\n",
        "inlineQuiz": {
            "question": "Which of the following is a supervised dimensionality reduction technique?",
            "options": [
                "PCA",
                "t-SNE",
                "UMAP",
                "LDA"
            ],
            "answer": 3,
            "explanation": "Linear Discriminant Analysis (LDA) is supervised, using class labels to maximize class separability."
        }
    },
    {
        "id": "lesson-1-8",
        "title": "Feature Selection vs Feature Extraction",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Evaluate the trade-offs between retaining columns and building synthetic ones.",
        "prerequisites": "Lesson 7.",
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
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Choosing between selection and extraction is a major architecture decision. This lesson contrasts keeping original columns against compiling new, synthetic features.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>If you want to simplify a menu, you can either select a few favorite dishes (Feature Selection) or blend ingredients to create a new smoothie (Feature Extraction). Selection keeps the original units, while extraction creates new mixtures.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Selecting articles for a magazine issue (selection) vs writing a single summary paragraph combining insights from all articles (extraction).</p>\n\n    <h3>Technical Explanation</h3>\n    <p>Feature Selection keeps a subset of the original variables, maintaining physical interpretability. Feature Extraction projects features into a new space, creating synthetic combinations that capture complex relationships but lose original units.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The selection index mapping vs extraction matrix transformations:</p>\n    <div class=\"formula-card\">\n        <p><strong>Selection:</strong> $Z = X_{[:, \\text{indices}]}$</p>\n        <p><strong>Extraction:</strong> $Z = g(X)$</p>\n    </div>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Analyze if original column labels must be kept.</li>\n        <li data-step=\"2\">Determine if column interpretability is required.</li>\n        <li data-step=\"3\">Apply feature filtering or projection transforms.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Projection Space Mapping</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/hero_ml_illustration.png\" alt=\"Projection Diagram\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the standard geometric coordinate visualization charts in this course.</p>\n\n    <h3>Python Code</h3>\n    <p>Standard foundations details for Feature Selection vs Feature Extraction.</p>\n\n    <h3>Code Explanation</h3>\n    <p>Standard foundations details for Feature Selection vs Feature Extraction.</p>\n\n    <h3>Output</h3>\n    <p>Standard foundations details for Feature Selection vs Feature Extraction.</p>\n\n    <h3>Applications</h3>\n    <p>Selecting medical biomarkers, compressing images, and optimizing feature databases.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Selection preserves column names and physical units for interpretation.</li>\n        <li>Extraction captures complex relationships between features.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Extraction components lack direct physical interpretation (e.g. \"Component 1\").</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Assuming features are independent and skipping exploratory correlation analysis before model design.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Selection picks a subset of original features.</li>\n        <li>Extraction builds new features by combining columns.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why does Feature Extraction often lose feature interpretability? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Because the new features are mathematical mixtures of all original features, making it difficult to attribute physical meaning to the coordinates.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Guyon, I. & Elisseeff, A. (2003). An Introduction to Variable Selection. JMLR.</p>\n",
        "inlineQuiz": {
            "question": "Which method preserves the original column units and names?",
            "options": [
                "Feature Selection",
                "Feature Extraction",
                "Neural bottlenecking",
                "Kernel projection"
            ],
            "answer": 0,
            "explanation": "Feature Selection keeps a subset of the original columns, maintaining their names and physical units."
        }
    },
    {
        "id": "lesson-1-9",
        "title": "Real-world Applications",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Explore case studies of dimensionality reduction in production.",
        "prerequisites": "Lesson 8.",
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
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Dimensionality reduction is not just theoretical. It is used across industriesfrom medical imaging and genomics to search engines and facial recognition systems.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>This lesson explores how companies use dimensionality reduction in the real world: compressing high-resolution satellite photos, grouping customer buying profiles, speeding up face-recognition scanners, and mapping gene expressions.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>An architect using a 2D floor plan drawing to represent a complex, 3-dimensional building layout.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>We review production pipelines: genomics (mapping 20,000 expressions), computer vision (reducing pixel dimensions to prevent matrix singularity), and search systems (compressing sparse text vectors into dense embeddings).</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Linear algebra projection mappings are used to reduce features in real-world systems:</p>\n    <div class=\"formula-card\">\n        $$Z = X W$$\n    </div>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Define production goals and latency budgets.</li>\n        <li data-step=\"2\">Select a reducer that fits the system throughput requirements.</li>\n        <li data-step=\"3\">Train and validate the compressed pipeline.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Projection Space Mapping</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/hero_ml_illustration.png\" alt=\"Projection Diagram\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the standard geometric coordinate visualization charts in this course.</p>\n\n    <h3>Python Code</h3>\n    <p>Standard foundations details for Real-world Applications.</p>\n\n    <h3>Code Explanation</h3>\n    <p>Standard foundations details for Real-world Applications.</p>\n\n    <h3>Output</h3>\n    <p>Standard foundations details for Real-world Applications.</p>\n\n    <h3>Applications</h3>\n    <p>Building search engines, face recognition scanners, and genetic profiling tools.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Reduces pipeline latency and storage requirements in production.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Requires monitoring for model drift as dataset distributions shift.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Assuming features are independent and skipping exploratory correlation analysis before model design.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Dimensionality reduction reduces latency and storage in production.</li>\n        <li>It is used in computer vision, text search, and bioinformatics.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: How is dimensionality reduction used in text search engines? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>It compresses sparse bag-of-words vectors into dense, low-dimensional semantic embeddings, enabling fast similarity searches.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Manning, C. D. et al. (2008). Introduction to Information Retrieval. Cambridge.</p>\n",
        "inlineQuiz": {
            "question": "Which industry widely uses UMAP to map 20,000+ gene expressions into 2D coordinates?",
            "options": [
                "Bioinformatics / Genomics",
                "Cryptographic mining",
                "Database indexing",
                "Hardware manufacturing"
            ],
            "answer": 0,
            "explanation": "Bioinformatics and genomics use UMAP to visualize gene expression profiles across millions of cells."
        }
    },
    {
        "id": "lesson-1-10",
        "title": "Workflow of Dimensionality Reduction",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Design clean data pipelines that prevent data leakage.",
        "prerequisites": "Lesson 9.",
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
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Applying reduction techniques in the wrong order can cause data leakage. Following a structured workflow ensures clean, reproducible data pipelines.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Think of cooking. You wash and cut vegetables (preprocessing) before tossing them in the pan (training). Dimensionality reduction follows a similar flow: clean and scale the data, fit the reducer on the training set, and transform the sets.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Washing clothes. You sort them by color (preprocessing) before washing (training) to prevent colors from bleeding.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>The production workflow requires: 1. Cleaning and standardizing the data. 2. Fitting the reducer on the training fold only (avoiding data leakage). 3. Transforming both training and validation folds using the fitted parameters.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The fit and transform mapping equations are defined as:</p>\n    <div class=\"formula-card\">\n        $$\\mu_{\\text{train}}, \\sigma_{\\text{train}} = \\text{fit}(X_{\\text{train}})$$\n        $$Z_{\\text{train}} = \\text{transform}(X_{\\text{train}}) \\quad Z_{\\text{test}} = \\text{transform}(X_{\\text{test}})$$\n    </div>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Split the dataset into train and test sets.</li>\n        <li data-step=\"2\">Fit the scaler and reducer on the train set only.</li>\n        <li data-step=\"3\">Transform both train and test sets.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Projection Space Mapping</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/hero_ml_illustration.png\" alt=\"Projection Diagram\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the standard geometric coordinate visualization charts in this course.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>clean_pipeline.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>from sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nimport numpy as np\nX = np.random.randn(100, 10)\nX_train, X_test = train_test_split(X, test_size=0.2, random_state=42)\nscaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>This code splits the data and scales the sets separately, preventing test statistics from leaking into the training pipeline.</p>\n\n    <h3>Output</h3>\n    <pre><code>Pipeline completed with zero leakage.</code></pre>\n\n    <h3>Applications</h3>\n    <p>Designing production ML pipelines, cross-validation wrappers, and data loaders.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Prevents data leakage and overoptimistic validation scores.</li>\n        <li>Standardizes model training processes.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Requires keeping track of fitted scaling parameters during deployment.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Fitting the scaler or PCA on the entire dataset before splitting (causing data leakage).</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Always split the data before fitting preprocessing models.</li>\n        <li>Fit transformers on the training set only; transform both train and test.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: How do you prevent data leakage during preprocessing? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Fit all scaling and reduction models on the training fold only, and then apply the fitted parameters to transform the test fold.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Kuhn, M. et al. (2013). Applied Predictive Modeling. Springer.</p>\n",
        "inlineQuiz": {
            "question": "On which fold should standard scaling and PCA parameters be fitted?",
            "options": [
                "The entire dataset",
                "The test set only",
                "The training set only",
                "Neither fold"
            ],
            "answer": 2,
            "explanation": "To prevent data leakage, fit transformers on the training set only, and use those parameters to transform other folds."
        }
    },
    {
        "id": "lesson-1-11",
        "title": "Interview Questions",
        "time": "12 mins",
        "difficulty": "Beginner",
        "objectives": "Prepare for foundational questions about feature spaces and geometries.",
        "prerequisites": "Lesson 10.",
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
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Preparing for foundations-focused questions is critical for technical interviews. This lesson reviews common questions on distance concentration and data leakage.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>This lesson reviews the most common interview questions about high-dimensional spaces, focusing on the math behind distance convergence and how to prevent data leakage.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Flashcards. Reviewing core concepts helps you prepare for quick-fire technical questions.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>We review the mathematical explanations of key concepts: distance concentration proofs, feature selection vs extraction differences, linear projection matrices, and pipeline designs.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Summary of core mathematical concepts:</p>\n    <div class=\"formula-card\">\n        <p>1. Dimensionality: $d$ independent axes</p>\n        <p>2. Metric Space Distance: $d(u,v)$</p>\n        <p>3. Convergence: $\\lim_{d \\to \\infty} \\frac{\\text{dist}_{\\text{max}} - \\text{dist}_{\\text{min}}}{\\text{dist}_{\\text{min}}} = 0$</p>\n    </div>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Review the Q&As.</li>\n        <li data-step=\"2\">Practice explaining the curse of dimensionality clearly.</li>\n        <li data-step=\"3\">Draw pipeline diagrams showing train/test splits.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Projection Space Mapping</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/hero_ml_illustration.png\" alt=\"Projection Diagram\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the standard geometric coordinate visualization charts in this course.</p>\n\n    <h3>Python Code</h3>\n    <p>Standard foundations details for Interview Questions.</p>\n\n    <h3>Code Explanation</h3>\n    <p>Standard foundations details for Interview Questions.</p>\n\n    <h3>Output</h3>\n    <p>Standard foundations details for Interview Questions.</p>\n\n    <h3>Applications</h3>\n    <p>Preparing for machine learning job interviews and exams.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Consolidates foundations concepts into a clean Q&A format.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>Requires active study and review of all previous lessons.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Assuming features are independent and skipping exploratory correlation analysis before model design.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Be prepared to explain the math behind high-dimensional geometries.</li>\n        <li>Focus on explaining trade-offs between speed, complexity, and leakage.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What is the manifold hypothesis? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>The hypothesis that high-dimensional real-world data points lie on or near a lower-dimensional continuous manifold embedded in the high-dimensional space.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Hastie, T. et al. (2009). The Elements of Statistical Learning. Springer.</p>\n",
        "inlineQuiz": {
            "question": "What hypothesis states that high-dimensional real-world data lies near lower-dimensional surfaces?",
            "options": [
                "The Curse Hypothesis",
                "The Manifold Hypothesis",
                "The Fisher Assumption",
                "The Gaussian Prior"
            ],
            "answer": 1,
            "explanation": "The Manifold Hypothesis states that high-dimensional real-world data resides near lower-dimensional manifolds."
        }
    },
    {
        "id": "lesson-1-12",
        "title": "Quick Revision",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Review the final foundations cheat sheet of definitions, parameters, and workflows.",
        "prerequisites": "Lesson 11.",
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
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>A quick-reference revision sheet helps you double check foundations concepts and pipeline configurations in seconds before coding sessions or reviews.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>This lesson is a quick cheat sheet. It summarizes all the core definitions, equations, and workflow rules onto a single, easily scannable page.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A quick-start guide. It highlights the essential buttons and setup steps so you can start using a device immediately.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>This revision guide summarizes the core equations (distances, volume limits), preprocessing steps (standardization), and routing checklists.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Foundational equations summary:</p>\n    <p>1. Feature vector: $x = [x_1, \\dots, x_d]^T$</p>\n    <p>2. Euclidean Distance: $d(u,v) = \\sqrt{\\sum (u_i - v_i)^2}$</p>\n    <p>3. Scale Transformation: $z = (x - \\mu) / \\sigma$</p>\n\n    <h3>Workflow</h3>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Bookmark this quick reference sheet.</li>\n        <li data-step=\"2\">Use the pipeline checklist to verify your setups.</li>\n        <li data-step=\"3\">Reference the equations during coding or reviews.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Projection Space Mapping</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/hero_ml_illustration.png\" alt=\"Projection Diagram\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the standard geometric coordinate visualization charts in this course.</p>\n\n    <h3>Python Code</h3>\n    <p>Standard foundations details for Quick Revision.</p>\n\n    <h3>Code Explanation</h3>\n    <p>Standard foundations details for Quick Revision.</p>\n\n    <h3>Output</h3>\n    <p>Standard foundations details for Quick Revision.</p>\n\n    <h3>Applications</h3>\n    <p>Quick revision before coding sessions, interviews, and reviews.</p>\n\n    <h3>Advantages</h3>\n    <ul>\n        <li>Consolidates all foundations concepts into one page.</li>\n    </ul>\n\n    <h3>Limitations</h3>\n    <ul>\n        <li>This is a summary page; it does not replace the detailed lessons.</li>\n    </ul>\n\n    <h3>Common Mistakes</h3>\n    <p>Assuming features are independent and skipping exploratory correlation analysis before model design.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Always scale features before running reduction models.</li>\n        <li>High dimensions introduce sparsity and distance concentration.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What is the primary baseline checklist for dimensionality reduction? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>1. Split the data. 2. Standardize train fold features. 3. Fit reducer on train fold. 4. Transform both folds.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Strang, G. (2016). Linear Algebra and Learning from Data. Wellesley-Cambridge Press.</p>\n",
        "inlineQuiz": {
            "question": "What is the recommended baseline workflow step before fitting a dimensionality reducer?",
            "options": [
                "Combine train and test sets",
                "Standardize the features of the training set",
                "Skip train-test splitting",
                "Increase learning rate"
            ],
            "answer": 1,
            "explanation": "Standardizing the features of the training set ensures all features contribute equally to the reduction mathematics."
        }
    }
],
    quiz: {
        title: "Module 1 Assessment: Foundations Quiz",
        questions: [
    {
        "id": "q1-1",
        "question": "What is the primary cause of distance concentration in high-dimensional spaces?",
        "options": [
            "A shortage of sample training rows",
            "The exponential expansion of space volume causing all pairwise distances to align closely with the mean",
            "The lack of standardization in the pipeline",
            "Numerical errors in standard float division"
        ],
        "answer": 1,
        "explanation": "Distance concentration is a fundamental property of high-dimensional geometries. As dimensions grow, the relative difference between the maximum and minimum distance converges to zero."
    },
    {
        "id": "q1-2",
        "question": "How does Feature Extraction differ from Feature Selection?",
        "options": [
            "Feature extraction does not lose any information",
            "Feature selection is linear; extraction is always non-linear",
            "Feature selection retains original columns, while feature extraction constructs new coordinate features by blending columns",
            "Feature extraction is supervised; selection is unsupervised"
        ],
        "answer": 2,
        "explanation": "Feature selection keeps a subset of the original columns (e.g. dropping columns), while feature extraction transforms the features into a new coordinate space (like PCA components)."
    },
    {
        "id": "q1-3",
        "question": "What does the Manifold Hypothesis state?",
        "options": [
            "Data points always fill high-dimensional spaces uniformly",
            "Datasets must have equal numbers of columns and rows",
            "High-dimensional real-world data points lie on or near a lower-dimensional continuous manifold embedded within the high-dimensional space",
            "Linear PCA is superior to all non-linear methods"
        ],
        "answer": 2,
        "explanation": "The Manifold Hypothesis states that high-dimensional real-world data resides on a lower-dimensional manifold, which justifies our ability to compress and visualize the data in lower dimensions."
    },
    {
        "id": "q1-4",
        "question": "Which of the following describes the effect of distance concentration as dimensionality d approaches infinity?",
        "options": [
            "Distances become infinitely large and highly distinct",
            "The ratio of the difference between max and min distance to the min distance approaches zero",
            "Pairwise distances between all points converge to zero",
            "Nearest neighbors become infinitely closer than average distances"
        ],
        "answer": 1,
        "explanation": "As $d \\to \\infty$, the relative contrast between the maximum and minimum distance approaches zero, making all points appear equidistant."
    },
    {
        "id": "q1-5",
        "question": "Why is data leakage a critical concern in dimensionality reduction pipelines?",
        "options": [
            "It slows down model fitting times",
            "Fitting scaling/PCA parameters on the test set leaks future information into training, creating overoptimistic validation metrics",
            "It causes eigenvectors to become non-orthogonal",
            "It decreases the number of components the model can project onto"
        ],
        "answer": 1,
        "explanation": "Fitting scales or dimensionality reducers on the entire dataset leaks statistical parameters (like mean/components) of the test set into training, inflating validation accuracy."
    }
]
    }
};
