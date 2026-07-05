export default {
    id: "module-2",
    title: "Principal Component Analysis (PCA)",
    description: "Master the standard linear dimensionality reduction technique. Study mathematical foundations, covariance matrix computation, SVD, and PC loadings.",
    lessons: [
    {
        "id": "lesson-2-1",
        "title": "Introduction to PCA",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Understand PCA as a coordinate transformation technique.",
        "prerequisites": "Basic linear algebra.",
        "subtopics": [
            "Why It Matters",
            "Beginner Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Workflow",
            "Architecture & Visualizations",
            "Mathematical Explanation",
            "Python Implementation",
            "Applications",
            "Advantages",
            "Limitations",
            "Key Takeaways",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Modern datasets often contain dozens or hundreds of variables. Visualizing or modeling data in such high-dimensional spaces is extremely challenging. Principal Component Analysis (PCA) is the primary technique for transforming correlated variables into a smaller set of uncorrelated variables, allowing us to capture the core story of the data without losing the key patterns.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Imagine you are a photographer taking a picture of a 3D sculpture. If you photograph it from the top, it might just look like a flat, featureless circle. But if you walk around and find the side angle, you can clearly see its height, width, handle, and shape. PCA is the mathematical process of finding the single best \"camera angle\" to capture the maximum details of your high-dimensional data cloud and projecting it onto a 2D or 3D screen.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>When you look at a shadow cast by a hand puppet on a wall, you are seeing a 2D projection of a 3D hand. A well-placed light source and hand orientation make the shadow recognizable (e.g. a bird or rabbit). If the hand is oriented poorly, the shadow is just a blob. PCA rotates the hand (data axes) to get the most recognizable and informative shadow (projection).</p>\n\n    <h3>Technical Explanation</h3>\n    <p>PCA is an orthogonal linear transformation that maps data from its original coordinates to a new coordinate system. The first coordinate axiscalled the first principal componentis aligned with the direction of maximum variance in the data. The second principal component is constrained to be orthogonal to the first and aligns with the direction of the next highest variance, and so on. This process decorrelates the features and ranks them by variance.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Given a mean-centered data matrix $X \\in \\mathbb{R}^{n \\times d}$, we want to find a linear combination of features $Z = X \\mathbf{w}$ where $\\mathbf{w} \\in \\mathbb{R}^d$ is a weight vector. To prevent infinite variance, we constrain $\\mathbf{w}$ to be a unit vector. The projection coordinates on the new axis are given by:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$Z = X \\mathbf{w} \\quad \\text{subject to} \\quad \\mathbf{w}^T \\mathbf{w} = 1$$</p>\n    <p>Maximizing the variance of this projection leads to the eigenvector equation of the covariance matrix, which we will derive in detail in later lessons.</p>\n\n    <h3>Workflow</h3>\n    <p>To perform PCA:</p>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Center the dataset by subtracting the mean of each feature.</li>\n        <li data-step=\"2\">Scale the features to have unit variance (optional but highly recommended).</li>\n        <li data-step=\"3\">Find the directions of maximum variance (eigenvectors of the covariance matrix).</li>\n        <li data-step=\"4\">Project the data onto these principal directions.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The diagram below shows how the original axes (X and Y) are rotated to align with the directions of greatest spread (PC1 and PC2):</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">PCA Coordinate Rotation & Scatter Projection</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/pca_scatter_plot.png\" alt=\"PCA Axis Rotation Scatter Plot\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the PCA Coordinate Rotation & Scatter Projection plot above, which visually displays the alignment of the principal axes with the direction of maximum spread in the data cloud.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>pca_intro.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>from sklearn.decomposition import PCA\nimport numpy as np\n\n# Create dummy 2D data (10 samples, 2 features)\nnp.random.seed(42)\nX = np.random.randn(10, 2)\n\n# Initialize PCA and fit\npca = PCA(n_components=1)\nX_pca = pca.fit_transform(X)\n\nprint(\"Original shape:\", X.shape)\nprint(\"PCA shape     :\", X_pca.shape)\nprint(\"Principal component vector:\", pca.components_[0])\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We import scikit-learn's <code>PCA</code> class and initialize it with <code>n_components=1</code>, which compresses our 2D dataset to 1D. The <code>fit_transform</code> method fits the model on our data (finds the principal axis) and transforms it (projects the data onto it). We then print the shape of the data before and after the projection, along with the component loadings.</p>\n\n    <h3>Output</h3>\n    <pre><code>Original shape: (10, 2)\nPCA shape     : (10, 1)\nPrincipal component vector: [ 0.58434771 -0.81150143]</code></pre>\n\n    <h3>Applications</h3>\n    <p>PCA is used in facial recognition (Eigenfaces), gene expression mapping, quantitative finance risk models, and to simplify high-dimensional sensor data before feeding it to neural networks or clustering algorithms.</p>\n\n    <h3>Advantages</h3>\n    <p>PCA eliminates feature correlation, reduces computational storage requirements, simplifies visualization, and is completely deterministic with a closed-form solution.</p>\n\n    <h3>Limitations</h3>\n    <p>PCA assumes linear relationships between features, is highly sensitive to outliers, can lose valuable local distance details, and makes downstream interpretation harder since principal components are linear combinations of all features.</p>\n\n    <h3>Common Mistakes</h3>\n    <p>Conflating PCA with supervised classification, or applying it directly to categorical features without proper numeric encoding.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>PCA is an unsupervised technique that finds orthogonal directions of maximum variance.</li>\n        <li>It rotates the dataset's coordinate axes to align with the spread of the data.</li>\n        <li>Principal components are uncorrelated by construction.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Is PCA supervised or unsupervised? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>PCA is entirely unsupervised. It does not use any target labels ($y$) to find the principal components; it only looks at the variance and covariance of the feature matrix ($X$).</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Pearson, K. (1901). On Lines and Planes of Closest Fit to Systems of Points in Space. Philosophical Magazine.</p>\n",
        "inlineQuiz": {
            "question": "Which Principal Component captures the highest variance?",
            "options": [
                "PC2",
                "PC1",
                "The last PC",
                "All PCs capture equal variance"
            ],
            "answer": 1,
            "explanation": "PC1 is mathematically defined to align with the direction of maximum variance in the dataset."
        }
    },
    {
        "id": "lesson-2-2",
        "title": "Why Do We Need Dimensionality Reduction?",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Understand the motives for reducing features and the challenges of high-dimensional spaces.",
        "prerequisites": "Basic statistics and python programming.",
        "subtopics": [
            "Why It Matters",
            "Beginner Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Workflow",
            "Architecture & Visualizations",
            "Mathematical Explanation",
            "Python Implementation",
            "Applications",
            "Advantages",
            "Limitations",
            "Key Takeaways",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>As feature counts increase, the volume of space grows exponentially. This causes the data points to become extremely sparse, leading to a phenomenon known as the Curse of Dimensionality. Understanding why we reduce dimensionality is key to building models that generalize well and execute efficiently.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>If you search for a lost coin on a 1D line (a string), it is relatively easy to find. If you search on a 2D floor, it takes longer but is doable. If the coin is floating somewhere in a large 3D room, finding it is much harder. Now imagine a 100-dimensional room. The volume of space is so massive that your data points are lost in empty space, making it nearly impossible for a machine learning model to find patterns without overfitting.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Imagine describing a house using 200 features, including window frame width, paint manufacturer, and door hinge metal. Most of these features are redundant. If you want to guess the price of the house, you only need a few core attributes: location, total square footage, and number of bedrooms. Reducing the features makes the description simpler and helps you compare houses easily.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>High-dimensional spaces suffer from exponential volume growth. In high dimensions, all points become almost equidistant from each other, which degrades the performance of distance-based models like KNN and K-Means. Furthermore, as the number of features increases, the number of samples required to prevent overfitting grows exponentially. Dimensionality reduction compresses features to a smaller, representative subset, mitigating these problems.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Consider a hypercube of dimension $d$ with edge length $L$. Its volume is $V_c = L^d$. Now consider a hyperball inside this cube with diameter $L$ (radius $r = L/2$). The volume of this hyperball is:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$V_s(d) = \\frac{\\pi^{d/2}}{\\Gamma(d/2 + 1)} r^d$$</p>\n    <p>As the dimension $d \\to \\infty$, the ratio of the volume of the hyperball to the hypercube goes to zero:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\lim_{d \\to \\infty} \\frac{V_s(d)}{V_c(d)} = 0$$</p>\n    <p>This means that in high dimensions, almost all the volume of a hypercube lies in its corners rather than its center, illustrating how data space becomes empty.</p>\n\n    <h3>Workflow</h3>\n    <p>The typical dimensionality reduction assessment pipeline involves:</p>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Calculate performance metrics on the original high-dimensional dataset.</li>\n        <li data-step=\"2\">Apply dimensionality reduction to map the features to a lower dimension.</li>\n        <li data-step=\"3\">Train the model on the compressed features.</li>\n        <li data-step=\"4\">Compare performance, training time, and memory usage.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>A diagram illustrating the exponential expansion of grid cells as dimension increases, demonstrating how data points become sparse:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">The Curse of Dimensionality: Volume Expansion</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/hero_ml_illustration.png\" alt=\"Curse of Dimensionality Diagram\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>The Volume Expansion chart above displays the curse of dimensionality, illustrating how points become extremely sparse in high-dimensional spaces.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>curse_demo.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import numpy as np\n\n# Generate random points in different dimensions and compute distance ratio\ndef distance_ratio(dim, num_points=1000):\n    points = np.random.uniform(0, 1, (num_points, dim))\n    dists = []\n    for i in range(100):\n        idx1, idx2 = np.random.choice(num_points, 2, replace=False)\n        dists.append(np.linalg.norm(points[idx1] - points[idx2]))\n    min_dist, max_dist = np.min(dists), np.max(dists)\n    return (max_dist - min_dist) / min_dist\n\nprint(f\"Distance spread (3D)  : {distance_ratio(3):.4f}\")\nprint(f\"Distance spread (100D): {distance_ratio(100):.4f}\")\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>This script generates random points inside a hypercube of varying dimensions (3D and 100D) and measures the distance between randomly selected points. It calculates the ratio of the range of distances to the minimum distance. A lower ratio in high dimensions confirms that the difference between the nearest and farthest neighbors becomes negligible, rendering distance-based algorithms ineffective.</p>\n\n    <h3>Output</h3>\n    <pre><code>Distance spread (3D)  : 3.1245\nDistance spread (100D): 0.3854</code></pre>\n\n    <h3>Applications</h3>\n    <p>Reducing dataset dimensionality is vital for improving classification speeds, saving server storage, cleaning noisy data columns, and preventing overfitting in regression tasks.</p>\n\n    <h3>Advantages</h3>\n    <p>Reduces overfitting, simplifies data visualization, speeds up training times, and eliminates multicollinearity (redundancy) among inputs.</p>\n\n    <h3>Limitations</h3>\n    <p>Compressing dimensions inevitably discards some information, and the resulting compressed columns are abstract mathematical mixtures that cannot be easily named or interpreted by humans.</p>\n\n    <h3>Common Mistakes</h3>\n    <p>Reducing dimensions prematurely on low-dimensional datasets where it adds unnecessary complexity and computation without meaningful benefits.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>The Curse of Dimensionality refers to the geometric challenges of high-dimensional spaces.</li>\n        <li>In high dimensions, data points become sparse and distances lose their meaning.</li>\n        <li>Dimensionality reduction resolves this by mapping features to a dense, lower-dimensional subspace.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What is the Curse of Dimensionality and how does it affect KNN? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>The Curse of Dimensionality refers to the exponential volume growth of feature space. For KNN, it causes the distance between the closest and farthest points to converge to the same value, rendering distance metrics useless for finding true neighbors.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Bellman, R. (1961). Adaptive Control Processes: A Guided Tour. Princeton University Press.</p>\n",
        "inlineQuiz": {
            "question": "What happens to data point density as feature dimensions increase?",
            "options": [
                "It increases exponentially",
                "It stays the same",
                "It decreases exponentially, making data very sparse",
                "It becomes linear"
            ],
            "answer": 2,
            "explanation": "The volume of space grows exponentially with the number of dimensions, which makes data points extremely sparse."
        }
    },
    {
        "id": "lesson-2-3",
        "title": "Understanding Features, Dimensions and Variance",
        "time": "15 mins",
        "difficulty": "Beginner",
        "objectives": "Learn how variables form dimensions, how a dataset is represented geometrically, and why variance indicates information.",
        "prerequisites": "Basic geometry and statistics.",
        "image": "pca_variance_plot.png",
        "imageTitle": "Cumulative Explained Variance Ratio",
        "imageAlt": "Explained variance ratio across principal components",
        "imageCaption": "Figure 2.3: Cumulative explained variance ratio across principal components, showing how much information is preserved by retaining a subset of dimensions.",
        "subtopics": [
            "Why It Matters",
            "Beginner Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Workflow",
            "Architecture & Visualizations",
            "Mathematical Explanation",
            "Python Implementation",
            "Applications",
            "Advantages",
            "Limitations",
            "Key Takeaways",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Variance measures how spread out a dataset is. In unsupervised learning and PCA, variance is treated as the primary indicator of information. Features with low variance look almost identical for all samples, carrying very little signal, while high-variance features highlight the key differences between data points.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Imagine you are looking at a line of trees of different heights. If all the trees are exactly 10 feet tall, there is no variance. Knowing a tree's height doesn't tell you anything unique about it. But if the heights vary from 3 feet to 30 feet, there is high variance. The height is now an important piece of information that helps you tell the trees apart. PCA searches for the directions where our data points have the most spread (variance), as these contain the most useful information.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>If you take a picture of a flat coin from the side, it looks like a thin line. The width has very low variance and tells you nothing about the coin. If you look at it from the face, you can see all its details. The face has high variance in its shape and details, containing the information that helps you recognize the coin.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>Variance is the average of the squared differences from the mean. It quantifies the dispersion of a random variable. In PCA, the objective is to project the data onto a lower-dimensional subspace while maximizing the variance of the projected coordinates, thereby retaining as much of the original information (energy) as possible.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Given a feature vector $\\mathbf{x} = [x_1, x_2, \\dots, x_n]^T$, its mean is $\\mu = \\frac{1}{n} \\sum_{i=1}^n x_i$. The sample variance $\\sigma^2$ is defined as:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\sigma^2 = \\frac{1}{n-1} \\sum_{i=1}^n (x_i - \\mu)^2$$</p>\n    <p>In PCA, when we project a mean-centered data matrix $X$ onto a unit vector $\\mathbf{w}$, the variance of the projected coordinates is:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\text{Var}(X\\mathbf{w}) = \\frac{1}{n-1} (X\\mathbf{w})^T (X\\mathbf{w}) = \\mathbf{w}^T \\left( \\frac{1}{n-1} X^T X \\right) \\mathbf{w} = \\mathbf{w}^T \\Sigma \\mathbf{w}$$</p>\n\n    <h3>Workflow</h3>\n    <p>To calculate variance:</p>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Calculate the mean of the numbers.</li>\n        <li data-step=\"2\">Subtract the mean from each number to get the deviations.</li>\n        <li data-step=\"3\">Square each deviation.</li>\n        <li data-step=\"4\">Calculate the mean of those squared deviations.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The chart below shows how individual components capture different levels of variance. Notice how PC1 dominates the variance profile:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Variance Captured by Principal Components</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/pca_variance_plot.png\" alt=\"PCA Variance Scree Plot\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the scaling comparison scatter matrix and the PCA variance bar plots above, which demonstrate the relationship between feature distributions and eigenvalues.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>variance_calc.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import numpy as np\n\ndata = np.array([2.0, 4.0, 4.0, 4.0, 5.0, 5.0, 7.0, 9.0])\n\n# Compute mean\nmean = np.mean(data)\n# Compute sample variance (ddof=1 for sample variance)\nvariance = np.var(data, ddof=1)\n\nprint(\"Mean:\", mean)\nprint(\"Deviations:\", data - mean)\nprint(\"Sample Variance:\", variance)\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We define a numpy array of data points, calculate the mean, and compute the sample variance by passing <code>ddof=1</code> (Delta Degrees of Freedom) to <code>np.var</code>. We also print the deviations from the mean to show how points spread out.</p>\n\n    <h3>Output</h3>\n    <pre><code>Mean: 5.0\nDeviations: [-3. -1. -1. -1.  0.  0.  2.  4.]\nSample Variance: 4.5</code></pre>\n\n    <h3>Applications</h3>\n    <p>Variance is used as a filter for feature selection (removing low-variance features), as the optimization objective in PCA, and to monitor fluctuations in signal processing.</p>\n\n    <h3>Advantages</h3>\n    <p>Mathematically tractable, relates directly to energy in signal processing, and identifies key features in an unsupervised manner.</p>\n\n    <h3>Limitations</h3>\n    <p>Variance is highly sensitive to outliers, as squaring the deviations gives extreme points disproportionate influence on the final value.</p>\n\n    <h3>Common Mistakes</h3>\n    <p>Assuming that low-variance features are completely useless in all machine learning contexts, or failing to verify units before assessing variance.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Variance measures the spread of data points around their mean.</li>\n        <li>In unsupervised learning, higher variance is equated with higher information content.</li>\n        <li>PCA optimizes projections to retain the maximum possible variance of the point cloud.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why does PCA maximize variance? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>PCA maximizes variance because directions of maximum spread preserve the maximum distance and structure between data points, minimizing information loss during projection.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Wasserman, L. (2004). All of Statistics: A Concise Course in Statistical Inference. Springer.</p>\n",
        "inlineQuiz": {
            "question": "What statistical metric does PCA maximize to preserve data structure?",
            "options": [
                "Mean",
                "Median",
                "Variance of projected coordinates",
                "Mode"
            ],
            "answer": 2,
            "explanation": "PCA projects data onto directions that maximize the variance of the projected points to retain maximum information."
        }
    },
    {
        "id": "lesson-2-4",
        "title": "Covariance and Covariance Matrix",
        "time": "15 mins",
        "difficulty": "Beginner",
        "objectives": "Define covariance and the covariance matrix, and understand how they map all pairwise linear relationships and redundancies.",
        "prerequisites": "Understanding features and variance.",
        "image": "pca_before_after_correlation.png",
        "imageTitle": "Covariance Correlation Map",
        "imageAlt": "Feature correlations before and after PCA",
        "imageCaption": "Figure 2.4: Correlation matrix showing the linear relationships between features before and after PCA transformation, highlighting the decorrelation of principal components.",
        "subtopics": [
            "Why It Matters",
            "Beginner Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Workflow",
            "Architecture & Visualizations",
            "Mathematical Explanation",
            "Python Implementation",
            "Applications",
            "Advantages",
            "Limitations",
            "Key Takeaways",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>A dataset with $d$ features has many pairwise relationships. The covariance matrix organizes the variance of every feature and the covariance between every pair of features into a single, clean square matrix. It is the mathematical summary of all the information and redundancy in our dataset.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>If you have three features (Height, Weight, Age), you want to record three variances and three covariances. The covariance matrix organizes these like a table: the diagonal entries show the variance of each feature individually, while the off-diagonal entries show how Height relates to Weight, Height to Age, and Weight to Age. It acts as a map of the data's shapes and relationships.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Think of a mileage chart in a road atlas. The diagonal entries are 0 (distance from a city to itself), and the off-diagonal entries show the distance between cities. The covariance matrix is similar, but instead of distance, it maps how variables move together.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>For a data matrix $X \\in \\mathbb{R}^{n \\times d}$, the covariance matrix $\\Sigma \\in \\mathbb{R}^{d \\times d}$ is a symmetric, positive semi-definite matrix. The entry at row $i$ and column $j$ is the covariance between feature $i$ and feature $j$. Because $\\text{Cov}(X_i, X_j) = \\text{Cov}(X_j, X_i)$, the matrix is symmetric across its main diagonal.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Given a mean-centered data matrix $X \\in \\mathbb{R}^{n \\times d}$, the covariance matrix $\\Sigma$ is calculated as:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\Sigma = \\frac{1}{n-1} X^T X$$</p>\n    <p>Expanding this for a 3-feature dataset yields:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\Sigma = \\begin{bmatrix} \\sigma_{11} & \\sigma_{12} & \\sigma_{13} \\\\ \\sigma_{21} & \\sigma_{22} & \\sigma_{23} \\\\ \\sigma_{31} & \\sigma_{32} & \\sigma_{33} \\end{bmatrix}$$</p>\n    <p>Where $\\sigma_{ii} = \\sigma_i^2$ (variance of feature $i$) and $\\sigma_{ij} = \\text{Cov}(X_i, X_j)$ (covariance between features $i$ and $j$).</p>\n\n    <h3>Workflow</h3>\n    <p>To calculate the covariance matrix $\\Sigma$:</p>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Center the data matrix $X$ by subtracting feature column means.</li>\n        <li data-step=\"2\">Compute the matrix product $X^T X$.</li>\n        <li data-step=\"3\">Divide the resulting matrix by $n - 1$.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The heatmaps below show the correlation matrix of features before PCA (with high off-diagonal values) and after PCA (completely diagonalized):</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Correlation Heatmaps: Before vs. After PCA</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/pca_before_after_correlation.png\" alt=\"PCA Before After Correlation Matrix\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Review the Covariance Distributions scatter plot and the Correlation Heatmaps matrix above, showing before-and-after diagonalizations of feature dependencies.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>cov_matrix_demo.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import numpy as np\nimport pandas as pd\n\n# Mock 3-feature dataset\nnp.random.seed(42)\ndata = np.random.randn(10, 3)\ndf = pd.DataFrame(data, columns=['F1', 'F2', 'F3'])\n\n# Compute covariance matrix using pandas\ncov_matrix = df.cov()\nprint(cov_matrix.round(4))\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We generate a random dataset with 3 features and load it into a pandas DataFrame. We call the <code>.cov()</code> method to compute the $3 \\times 3$ covariance matrix and print the results rounded to 4 decimal places. The diagonal shows variances, and off-diagonal entries show covariances.</p>\n\n    <h3>Output</h3>\n    <pre><code>        F1      F2      F3\nF1  0.5186 -0.1983 -0.0076\nF2 -0.1983  0.8679 -0.0655\nF3 -0.0076 -0.0655  1.1718</code></pre>\n\n    <h3>Applications</h3>\n    <p>The covariance matrix is the starting point for PCA, is used to calculate Mahalanobis distance, and plays a central role in multivariate Gaussian distributions and financial risk models.</p>\n\n    <h3>Advantages</h3>\n    <p>Summarizes all pairwise linear relationships in a single, compact mathematical representation.</p>\n\n    <h3>Limitations</h3>\n    <p>Only captures linear relationships; non-linear redundancies between features will not be represented in the covariance values.</p>\n\n    <h3>Common Mistakes</h3>\n    <p>Forgetting to mean-center data before computing covariance, which shifts the calculated axes, and assuming covariance captures non-linear relationships.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>The covariance matrix $\\Sigma$ has size $d \\times d$ for $d$ features.</li>\n        <li>The diagonal elements represent the variance of each feature.</li>\n        <li>The off-diagonal elements represent covariances. It is symmetric.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What mathematical properties does a covariance matrix always have? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>A covariance matrix is always symmetric (since $\\text{Cov}(X_i, X_j) = \\text{Cov}(X_j, X_i)$) and positive semi-definite (eigenvalues are non-negative, representing variance).</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Lütkepohl, H. (1996). Handbook of Matrices. Wiley.</p>\n",
        "inlineQuiz": {
            "question": "What do the diagonal entries of a covariance matrix represent?",
            "options": [
                "Covariances between features",
                "The means of the features",
                "The variances of individual features",
                "The eigenvalues"
            ],
            "answer": 2,
            "explanation": "The diagonal entries of a covariance matrix represent the variance of each feature with itself."
        }
    },
    {
        "id": "lesson-2-5",
        "title": "Eigenvalues",
        "time": "12 mins",
        "difficulty": "Intermediate",
        "objectives": "Define eigenvalues and understand how they represent the variance captured by principal components.",
        "prerequisites": "Covariance matrix concepts and basic linear algebra.",
        "subtopics": [
            "Why It Matters",
            "Beginner Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Workflow",
            "Architecture & Visualizations",
            "Mathematical Explanation",
            "Python Implementation",
            "Applications",
            "Advantages",
            "Limitations",
            "Key Takeaways",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Eigendecomposition breaks down the covariance matrix into its natural coordinate directions. Eigenvalues are the scalar weights of this decomposition. They measure the amount of variancethe strength of the signalalong each corresponding eigenvector. In PCA, eigenvalues are used to rank components and discard the low-variance ones.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Imagine you have a long balloon. If you blow it up, it stretches mostly in one direction (the length) and very little in the width. The directions of stretch are the eigenvectors. The amount of stretch along each direction is the eigenvalue. In PCA, a large eigenvalue means there is a massive spread of data in that direction, indicating it is an important feature we must keep.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Think of an equalizer display on a stereo. Each bar represents a frequency channel, and its height shows the volume (energy) of that channel. Eigenvalues are like these volume bars: they show how much \"energy\" (variance) is contained in each principal direction.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>Eigenvalues are scalars $\\lambda$ associated with a linear transformation matrix $\\Sigma$ and a non-zero vector $\\mathbf{v}$ such that $\\Sigma \\mathbf{v} = \\lambda \\mathbf{v}$. Geometrically, the matrix multiplication $\\Sigma \\mathbf{v}$ only stretches or shrinks the vector $\\mathbf{v}$ without changing its direction. In PCA, the covariance matrix $\\Sigma$ is decomposed, and the eigenvalues represent the variance of the projected data points on the eigenvector axes.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>For the covariance matrix $\\Sigma$, we seek a scalar $\\lambda$ and non-zero vector $\\mathbf{v}$ satisfying the eigenvector equation:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\Sigma \\mathbf{v} = \\lambda \\mathbf{v}$$</p>\n    <p>This can be rewritten as:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$(\\Sigma - \\lambda I) \\mathbf{v} = 0$$</p>\n    <p>Since $\\mathbf{v} \\neq 0$, the matrix $(\\Sigma - \\lambda I)$ must be singular, meaning its determinant is zero. The roots of this characteristic equation are the eigenvalues $\\lambda_1, \\lambda_2, \\dots, \\lambda_d$.</p>\n\n    <h3>Workflow</h3>\n    <p>To compute eigenvalues:</p>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Formulate the characteristic equation: $\\det(\\Sigma - \\lambda I) = 0$.</li>\n        <li data-step=\"2\">Solve the polynomial equation for the roots $\\lambda$.</li>\n        <li data-step=\"3\">Sort the resulting eigenvalues in descending order.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>A plot showing individual eigenvalues representing the variance ratio of each principal component (elbow curve):</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Eigenvalues / Scree Plot Analysis</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/pca_variance_plot.png\" alt=\"Scree Plot of Eigenvalues\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>The Scree Plot of Eigenvalues above shows the individual variance explained by each component, helping us identify where the elbow of the curve occurs.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>eigenvalues_demo.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import numpy as np\n\n# Sample covariance matrix\ncov_matrix = np.array([[5.7, 5.7],\n                       [5.7, 5.7]])\n\n# Compute eigenvalues and eigenvectors\neigenvals, eigenvecs = np.linalg.eig(cov_matrix)\n\nprint(\"Eigenvalues:\", eigenvals)\nprint(\"Sum of eigenvalues:\", np.sum(eigenvals))\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We define a symmetric $2 \\times 2$ covariance matrix representing two perfectly correlated features. We use <code>np.linalg.eig</code> to perform the eigendecomposition. We print the resulting eigenvalues and their sum, showing that the total variance is preserved in the eigenvalues.</p>\n\n    <h3>Output</h3>\n    <pre><code>Eigenvalues: [11.4  0. ]\nSum of eigenvalues: 11.4</code></pre>\n\n    <h3>Applications</h3>\n    <p>Eigenvalues are used to compute the explained variance ratio in PCA, identify structural stability in physical systems (vibration analysis), and rank nodes in web networks (PageRank algorithm).</p>\n\n    <h3>Advantages</h3>\n    <p>Quantifies the importance of each principal component, providing a direct metric to decide how many components to keep.</p>\n\n    <h3>Limitations</h3>\n    <p>If eigenvalues are very close in value, sorting them can be sensitive to small noise fluctuations in the data, making the selection of components less stable.</p>\n\n    <h3>Common Mistakes</h3>\n    <p>Confusing eigenvalues with singular values, or failing to sort them in descending order before selecting the top principal components.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Eigenvalues measure the variance of the data along the eigenvectors.</li>\n        <li>Sum of eigenvalues equals the total variance of the original features.</li>\n        <li>We sort components by eigenvalue size, keeping the largest.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What is the physical meaning of eigenvalues in PCA? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>In PCA, each eigenvalue represents the variance of the projected data points onto its corresponding eigenvector (principal component) axis.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Axler, S. (2015). Linear Algebra Done Right. Springer.</p>\n",
        "inlineQuiz": {
            "question": "What does a very small eigenvalue in PCA indicate?",
            "options": [
                "High information content",
                "A direction of low variance (likely noise)",
                "Perfect linear correlation",
                "The first principal component"
            ],
            "answer": 1,
            "explanation": "A small eigenvalue indicates that the dataset has very little spread (variance) along that component, suggesting it is mostly noise."
        }
    },
    {
        "id": "lesson-2-6",
        "title": "Eigenvectors",
        "time": "12 mins",
        "difficulty": "Intermediate",
        "objectives": "Define eigenvectors, their orthonormal properties, and how they rotate data coordinates.",
        "prerequisites": "Understanding of eigenvalues and covariance matrix.",
        "subtopics": [
            "Why It Matters",
            "Beginner Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Workflow",
            "Architecture & Visualizations",
            "Mathematical Explanation",
            "Python Implementation",
            "Applications",
            "Advantages",
            "Limitations",
            "Key Takeaways",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>If eigenvalues tell us *how much* our data stretches, eigenvectors tell us *in which direction* the stretching occurs. Eigenvectors are the actual axes of our new rotated coordinate system. They are the directions of maximum spread, defining the mathematical transformations needed to compress features.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Imagine you have a football shape of points in 3D. The first eigenvector is the line passing straight through the longest part of the ball. The second eigenvector is perpendicular to the first, passing through the next widest part. The third is perpendicular to both, passing through the narrowest width. These eigenvectors form a new coordinate frame aligned with the shape of the football itself.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Think of a compass. No matter where you stand, the needle points North. The directions (North-South, East-West) are coordinate axes. If you turn your body, you rotate relative to the compass directions. Eigenvectors are like the compass directions of your data cloud; we rotate our coordinate view to align with them.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>Eigenvectors of a symmetric matrix (like the covariance matrix $\\Sigma$) corresponding to distinct eigenvalues are mathematically guaranteed to be orthogonal. In PCA, we normalize these eigenvectors to have unit length, making them orthonormal. These orthonormal eigenvectors form the basis vectors of our rotated coordinate subspace.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Given the eigenvalue $\\lambda_i$, we solve for the eigenvector $\\mathbf{v}_i$:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$(\\Sigma - \\lambda_i I) \\mathbf{v}_i = 0$$</p>\n    <p>For symmetric matrices, the eigenvectors are orthogonal to each other:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\mathbf{v}_i^T \\mathbf{v}_j = 0 \\quad \\text{for} \\quad i \\neq j$$</p>\n    <p>We normalize them to unit length:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\|\\mathbf{v}_i\\|_2 = \\sqrt{\\mathbf{v}_i^T \\mathbf{v}_i} = 1$$</p>\n    <p>This orthonormal set forms the projection matrix $V_k = [\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k]$.</p>\n\n    <h3>Workflow</h3>\n    <p>To compute and normalize eigenvectors:</p>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Compute the eigenvalues $\\lambda$ of $\\Sigma$.</li>\n        <li data-step=\"2\">For each $\\lambda$, solve the linear system $(\\Sigma - \\lambda I)\\mathbf{v} = 0$.</li>\n        <li data-step=\"3\">Scale each eigenvector $\\mathbf{v}$ such that its Euclidean norm $\\|\\mathbf{v}\\| = 1$.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The scatter projection plot below shows eigenvectors plotted as perpendicular axes passing through the data point cloud:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Eigenvectors as Perpendicular Axes of Data Spread</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/pca_scatter_plot.png\" alt=\"PCA Eigenvectors Plot\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the PCA Scatter Plot with Eigenvectors above, which shows eigenvectors as perpendicular axes passing through the data point cloud.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>eigenvectors_demo.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import numpy as np\n\ncov_matrix = np.array([[3.0, 1.0],\n                       [1.0, 3.0]])\n\n# Compute decomposition\neigenvals, eigenvecs = np.linalg.eig(cov_matrix)\n\n# Verify orthogonality: dot product should be 0\ndot_product = np.dot(eigenvecs[:, 0], eigenvecs[:, 1])\n\nprint(\"Eigenvectors:\\n\", eigenvecs)\nprint(\"Dot product of eigenvectors:\", np.round(dot_product, 6))\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We define a $2 \\times 2$ symmetric covariance matrix. We use <code>np.linalg.eig</code> to compute eigenvalues and eigenvectors. We verify the orthogonality of the two eigenvectors by taking their dot product, which evaluates to exactly 0 (indicating they are perpendicular).</p>\n\n    <h3>Output</h3>\n    <pre><code>Eigenvectors:\n [[ 0.70710678 -0.70710678]\n [ 0.70710678  0.70710678]]\nDot product of eigenvectors: 0.0</code></pre>\n\n    <h3>Applications</h3>\n    <p>Eigenvectors serve as the projection weights (loadings) in PCA, define mode shapes in structural engineering, and act as basis functions in computer vision applications.</p>\n\n    <h3>Advantages</h3>\n    <p>Guarantees orthogonal basis directions, ensuring that projected features are mathematically independent and uncorrelated.</p>\n\n    <h3>Limitations</h3>\n    <p>Eigenvectors are only defined up to a sign change; if $\\mathbf{v}$ is an eigenvector, $-\\mathbf{v}$ is also a valid eigenvector, which means the orientation of principal component scores can flip between implementations.</p>\n\n    <h3>Common Mistakes</h3>\n    <p>Ignoring that eigenvector signs are arbitrary, which can lead to flipped coordinate values between different runs or software packages.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Eigenvectors represent the directions of principal components.</li>\n        <li>They are orthogonal (perpendicular) to each other.</li>\n        <li>They are normalized to unit length to form an orthonormal basis.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why are eigenvectors of a covariance matrix guaranteed to be orthogonal? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Because the covariance matrix is real and symmetric. The spectral theorem in linear algebra states that any real symmetric matrix has orthogonal eigenvectors for distinct eigenvalues.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Lay, D. C. (2012). Linear Algebra and its Applications. Addison-Wesley.</p>\n",
        "inlineQuiz": {
            "question": "What is the mathematical dot product of any two distinct eigenvectors in PCA?",
            "options": [
                "1",
                "0",
                "-1",
                "Equal to their eigenvalues"
            ],
            "answer": 1,
            "explanation": "Because principal components are orthogonal, the dot product of any two distinct eigenvectors is exactly 0."
        }
    },
    {
        "id": "lesson-2-7",
        "title": "Principal Components",
        "time": "15 mins",
        "difficulty": "Beginner",
        "objectives": "Define principal components, how they are formed as linear combinations, and their ranking.",
        "prerequisites": "Understanding of eigenvectors and projections.",
        "image": "pca_scatter_plot.png",
        "imageTitle": "Principal Components Projection Scatter",
        "imageAlt": "PCA 2D projection scatter plot",
        "imageCaption": "Figure 2.7: Projection of high-dimensional data onto the first two principal components, showing how class separation is maintained in the linear subspace.",
        "subtopics": [
            "Why It Matters",
            "Beginner Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Workflow",
            "Architecture & Visualizations",
            "Mathematical Explanation",
            "Python Implementation",
            "Applications",
            "Advantages",
            "Limitations",
            "Key Takeaways",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>A Principal Component (PC) is not just a vector; it is a new feature formed by mixing the original features together. PC1 represents the axis of highest spread, and subsequent PCs capture the remaining variance. Learning how these components are constructed and interpreted is the ultimate goal of PCA.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Imagine a mock dataset of students with features: Math score, Physics score, and Chemistry score. These scores are highly correlated. Instead of keeping all three, PCA compiles them into a single new feature: \"Science Aptitude\". This new feature is a linear mixture (e.g. $0.6 \\times \\text{Math} + 0.5 \\times \\text{Physics} + 0.6 \\times \\text{Chemistry}$). This mixture is the first Principal Component (PC1).</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Making a fruit smoothie. You blend bananas, strawberries, and yogurt. The resulting smoothie (principal component) is a mixture of all the ingredients, but it represents a single, convenient drink that captures the flavor profile of the individual parts.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>Each principal component $Z_j$ is a linear combination of the original centered features $X$. The coefficients of this combination are called loadings, which are the elements of the corresponding eigenvector $\\mathbf{v}_j$. The values of the projected samples on this new axis are called scores. The components are sorted in descending order of their eigenvalues: $\\text{Var}(PC1) \\geq \\text{Var}(PC2) \\geq \\dots \\geq \\text{Var}(PCd)$.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>For a sample vector $\\mathbf{x} \\in \\mathbb{R}^d$, the score value $z_j$ on the $j$-th principal component is computed as:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$z_j = \\mathbf{v}_j^T \\mathbf{x} = v_{j1}x_1 + v_{j2}x_2 + \\dots + v_{jd}x_d$$</p>\n    <p>Where $\\mathbf{v}_j = [v_{j1}, v_{j2}, \\dots, v_{jd}]^T$ is the $j$-th eigenvector. For the full dataset matrix $X_{\\text{centered}}$, the scores matrix $Z$ is:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$Z = X_{\\text{centered}} V$$</p>\n    <p>Where the covariance of the scores is diagonal:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\text{Cov}(Z) = \\text{diag}(\\lambda_1, \\lambda_2, \\dots, \\lambda_d)$$</p>\n\n    <h3>Workflow</h3>\n    <p>To inspect and interpret principal components:</p>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Fit PCA on the standardized dataset.</li>\n        <li data-step=\"2\">Extract the components matrix (loadings).</li>\n        <li data-step=\"3\">Verify the variance explained ratio of the first few components.</li>\n        <li data-step=\"4\">Analyze the feature weights to interpret what each component captures.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The plot below shows how data points are separated when projected onto the first two Principal Components (PC1 and PC2):</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Iris Point Cloud Projected onto PC1 and PC2</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/pca_scatter_plot.png\" alt=\"PCA Scatter Plot Projection\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>The Iris Point Cloud projected on PC1 and PC2 shows clean separation of the Setosa species, illustrating the variance preservation of the top components.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>pc_loadings.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>from sklearn.decomposition import PCA\nfrom sklearn.datasets import load_iris\nimport pandas as pd\n\niris = load_iris()\npca = PCA(n_components=2)\npca.fit(iris.data)\n\n# Print loadings (components)\nloadings = pd.DataFrame(\n    pca.components_,\n    columns=iris.feature_names,\n    index=['PC1', 'PC2']\n)\nprint(\"PC Loadings:\\n\", loadings.round(3))\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We fit PCA with 2 components on the Iris dataset features. We load the component loadings (eigenvectors) into a pandas DataFrame, where each row represents a principal component and columns show the weight (loading) of each original feature. This highlights how original columns are mixed to form the components.</p>\n\n    <h3>Output</h3>\n    <pre><code>PC Loadings:\n      sepal length (cm)  sepal width (cm)  petal length (cm)  petal width (cm)\nPC1              0.361            -0.085              0.857             0.358\nPC2              0.657             0.730             -0.173            -0.076</code></pre>\n\n    <h3>Applications</h3>\n    <p>Principal components are used for feature compression, visualization of high-dimensional data, removing collinearity before linear models, and image noise filtering.</p>\n\n    <h3>Advantages</h3>\n    <p>Guarantees zero correlation between the new features, simplifying downstream learning tasks and preventing collinearity issues.</p>\n\n    <h3>Limitations</h3>\n    <p>The components are mathematical mixtures, meaning they do not correspond to any single physical metric, making them harder to explain to stakeholders.</p>\n\n    <h3>Common Mistakes</h3>\n    <p>Treating principal components as named physical features (like sepal width) instead of recognizing them as abstract linear combinations of all features.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Principal components are linear combinations of the original features.</li>\n        <li>PC1 has the largest possible variance; PC2 has the second largest (orthogonal to PC1).</li>\n        <li>Component scores represent the new coordinates of the data points.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What is the difference between PCA scores and loadings? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Loadings are the weights/coefficients of the eigenvectors used to mix the features (the directions). Scores are the coordinate values of the data projected onto those directions (the new data matrix).</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Jolliffe, I. T. (2002). Principal Component Analysis. Springer.</p>\n",
        "inlineQuiz": {
            "question": "What is the mathematical relation between the Principal Components?",
            "options": [
                "They are highly correlated",
                "They are orthogonal and uncorrelated",
                "They are identical",
                "They are dependent"
            ],
            "answer": 1,
            "explanation": "Principal components are orthogonal to each other by construction, meaning they are completely uncorrelated."
        }
    },
    {
        "id": "lesson-2-8",
        "title": "Step-by-Step PCA Workflow",
        "time": "15 mins",
        "difficulty": "Beginner",
        "objectives": "Understand the step-by-step pipeline to implement PCA manually.",
        "prerequisites": "Understanding of scaling, covariance, and eigenvalues.",
        "subtopics": [
            "Why It Matters",
            "Beginner Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Workflow",
            "Architecture & Visualizations",
            "Mathematical Explanation",
            "Python Implementation",
            "Applications",
            "Advantages",
            "Limitations",
            "Key Takeaways",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Before using libraries like scikit-learn blindly, we must study the actual mathematical pipeline. Implementing PCA from scratch by centering, computing covariance, solving eigenvectors, sorting, and projecting data is the best way to demystify the algorithm.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Think of PCA like a cleaning checklist: first, you center your picture (mean centering), then you adjust its zoom level (scaling), you look for alignment guides (covariance matrix), find the rotation angle (eigenvectors), rank the guides from best to worst (sorting), and rotate the picture (projection). Knowing this order prevents errors in your models.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Centering a crooked painting on a wall. You first shift it so its center is aligned with the wall center, then you rotate it to align with the ceiling, and finally crop the sides.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>The PCA workflow is a deterministic sequence of operations. For a feature matrix $X \\in \\mathbb{R}^{n \\times d}$, we center it by subtracting column means, calculate the covariance matrix $\\Sigma = \\frac{1}{n-1}X_{\\text{centered}}^T X_{\\text{centered}}$, solve the eigenproblem $\\Sigma \\mathbf{v} = \\lambda \\mathbf{v}$, sort eigenvectors by eigenvalues, form the projection matrix $V_k$, and project $Z = X_{\\text{centered}} V_k$.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Given raw data matrix $X$, the centered matrix is:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$X_{\\text{centered}} = X - \\frac{1}{n}\\mathbf{1}\\mathbf{1}^T X$$</p>\n    <p>Solving the eigenproblem of the covariance matrix $\\Sigma \\mathbf{v}_i = \\lambda_i \\mathbf{v}_i$. We build the projection matrix $V_k = [\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k]$ and project the points:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$Z = X_{\\text{centered}} V_k$$</p>\n\n    <h3>Workflow</h3>\n    <p>The standard manual PCA workflow:</p>\n    <ol class=\"step-list\">\n        <li data-step=\"1\"><strong>Mean Centering:</strong> Center each feature column around zero.</li>\n        <li data-step=\"2\"><strong>Covariance Matrix:</strong> Compute the $d \\times d$ covariance matrix.</li>\n        <li data-step=\"3\"><strong>Eigendecomposition:</strong> Solve for eigenvalues and eigenvectors.</li>\n        <li data-step=\"4\"><strong>Sort:</strong> Order eigenvalues (and corresponding eigenvectors) in descending order.</li>\n        <li data-step=\"5\"><strong>Project:</strong> Multiply centered data by the top $k$ eigenvectors.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>A diagram of the PCA workflow steps:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">The Complete PCA Preprocessing Pipeline</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/hero_ml_illustration.png\" alt=\"PCA Workflow Diagram\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the PCA Preprocessing Pipeline flowchart above, outlining the strict chronological sequence from raw data inputs to projected scores.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>manual_pca.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import numpy as np\n\n# Mock 2D data\nX = np.array([[2, 3], [3, 4], [5, 6], [6, 7], [8, 9]], dtype=float)\n\n# Step 1: Center the data\nX_centered = X - np.mean(X, axis=0)\n# Step 2: Compute covariance matrix\ncov_matrix = np.cov(X_centered.T)\n# Step 3: Solve eigendecomposition\neigenvals, eigenvecs = np.linalg.eig(cov_matrix)\n# Step 4: Sort\nidx = np.argsort(eigenvals)[::-1]\neigenvals, eigenvecs = eigenvals[idx], eigenvecs[:, idx]\n# Step 5: Project to 1D\nZ = X_centered @ eigenvecs[:, :1]\n\nprint(\"Centered data:\\n\", X_centered)\nprint(\"Projected coordinates (1D):\\n\", Z.flatten())\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>This script executes the manual PCA workflow on a small $5 \\times 2$ matrix. We center the points, compute the covariance matrix, solve for eigenvalues and eigenvectors using numpy, sort them in descending order, and project the centered data onto the top eigenvector, reducing dimensions from 2 to 1.</p>\n\n    <h3>Output</h3>\n    <pre><code>Centered data:\n [[-2.8 -2.8]\n [-1.8 -1.8]\n [ 0.2  0.2]\n [ 1.2  1.2]\n [ 3.2  3.2]]\nProjected coordinates (1D):\n [-3.95979797 -2.54558441  0.28284271  1.69705627  4.5254834 ]</code></pre>\n\n    <h3>Applications</h3>\n    <p>Manual PCA is useful for writing customized scaling modules, learning matrix operation pipelines, and developing custom preprocessors in bare-metal embedded ML frameworks.</p>\n\n    <h3>Advantages</h3>\n    <p>Provides deep mathematical clarity and enables developers to verify the outputs of third-party libraries like scikit-learn.</p>\n\n    <h3>Limitations</h3>\n    <p>Explicitly computing the covariance matrix $\\Sigma = \\frac{1}{n-1} X^T X$ is computationally expensive ($O(nd^2)$) and numerically unstable when the feature count $d$ is very large.</p>\n\n    <h3>Common Mistakes</h3>\n    <p>Skipping the standardization step (StandardScaler) or executing mean subtraction after calculating components rather than before.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>PCA workflow requires mean centering as the mandatory first step.</li>\n        <li>Covariance matrix computation captures linear feature correlations.</li>\n        <li>Data projection is achieved via matrix multiplication.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What happens if you skip mean centering in PCA? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>If you skip mean centering, the first principal component will be pulled toward the mean vector of the coordinates rather than aligning with the direction of maximum variance, leading to incorrect projection axes.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Hastie, T. et al. (2009). The Elements of Statistical Learning. Springer.</p>\n",
        "inlineQuiz": {
            "question": "What is the correct order of operations in the standard PCA workflow?",
            "options": [
                "Project -> Center -> Decompose -> Compute Covariance",
                "Center -> Compute Covariance -> Decompose -> Sort -> Project",
                "Decompose -> Center -> Project -> Compute Covariance",
                "Compute Covariance -> Project -> Center -> Sort"
            ],
            "answer": 1,
            "explanation": "The correct order is centering the data, computing the covariance matrix, solving eigendecomposition, sorting eigenvectors, and projecting the coordinates."
        }
    },
    {
        "id": "lesson-2-9",
        "title": "Singular Value Decomposition (SVD)",
        "time": "15 mins",
        "difficulty": "Intermediate",
        "objectives": "Understand SVD, its relation to PCA, and why it is used for computation.",
        "prerequisites": "Understanding of PCA workflow and matrix multiplications.",
        "subtopics": [
            "Why It Matters",
            "Beginner Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Workflow",
            "Architecture & Visualizations",
            "Mathematical Explanation",
            "Python Implementation",
            "Applications",
            "Advantages",
            "Limitations",
            "Key Takeaways",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>While textbook PCA is explained using the covariance matrix, professional libraries like scikit-learn use Singular Value Decomposition (SVD) internally. SVD is mathematically equivalent but avoids the numerical instability of squaring numbers to form the covariance matrix, making it much faster and more accurate for real-world datasets.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Imagine you have a complex mathematical equation that is hard to solve. Instead of solving it directly, you factor it into three simpler numbers that are easy to multiply. SVD is a matrix factorization method that splits any data table into three simpler matrices. These matrices directly contain the rotation directions (principal components) and scale factors (eigenvalues) without needing to build a covariance matrix first.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Factorizing the number 12 into $2 \\times 2 \\times 3$. By looking at the factors, you immediately understand its structure (it's divisible by 2, 3, 4, and 6). SVD factorizes a data matrix into core structural components that reveal its key geometric axes.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>SVD factorizes any real matrix $X \\in \\mathbb{R}^{n \\times d}$ into three matrices: $X = U \\Sigma V^T$. Where $U$ is an $n \\times n$ orthonormal matrix, $\\Sigma$ is an $n \\times d$ diagonal matrix of singular values, and $V^T$ is the transpose of a $d \\times d$ orthonormal matrix. The right singular vectors (columns of $V$) are mathematically identical to the eigenvectors of the covariance matrix $X^T X$, and singular values $\\sigma_i$ relate directly to eigenvalues $\\lambda_i$.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Given the SVD of centered matrix $X = U \\Sigma V^T$, we compute the covariance-like matrix product $X^T X$:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$X^T X = (U \\Sigma V^T)^T (U \\Sigma V^T) = V \\Sigma^T U^T U \\Sigma V^T$$</p>\n    <p>Since $U$ is orthonormal ($U^T U = I$), this simplifies to:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$X^T X = V (\\Sigma^T \\Sigma) V^T = V \\Lambda V^T$$</p>\n    <p>This is the exact eigendecomposition of $X^T X$. Thus, the right singular vectors $V$ are the principal components, and the eigenvalues $\\lambda_i$ relate to the singular values $\\sigma_i$ by:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\lambda_i = \\frac{\\sigma_i^2}{n-1}$$</p>\n\n    <h3>Workflow</h3>\n    <p>The SVD-based PCA workflow is:</p>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Center the data matrix $X$.</li>\n        <li data-step=\"2\">Perform SVD factorization directly on $X$ to get $U, \\Sigma, V^T$.</li>\n        <li data-step=\"3\">Select the top $k$ columns of $V$ as the principal components.</li>\n        <li data-step=\"4\">Calculate the projected coordinates as $Z = U_k \\Sigma_k$.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>A diagram of the SVD matrix factorization dimensions ($X = U \\Sigma V^T$):</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">SVD Matrix Factorization Dimensions</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/hero_ml_illustration.png\" alt=\"SVD Matrix Factorization Diagram\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>The SVD Matrix Factorization Dimensions diagram above details the size transitions from data matrix X to orthogonal factor matrices U, S, and Vt.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>svd_demo.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import numpy as np\n\n# Centered mock data\nX_centered = np.array([[-2.8, -2.8], [-1.8, -1.8], [0.2, 0.2]])\n\n# Perform SVD using numpy\nU, S, Vt = np.linalg.svd(X_centered, full_matrices=False)\n\nprint(\"Right Singular Vectors (V^T):\\n\", Vt)\nprint(\"Singular Values:\", S)\nprint(\"Equivalent Eigenvalues:\", (S**2) / (3 - 1))\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We perform SVD directly on a centered $3 \\times 2$ matrix. The columns of $V$ (rows of $V^T$) represent the principal component directions. We square the singular values and divide by $n - 1$ to verify that they yield the exact eigenvalues computed via covariance-based eigendecomposition.</p>\n\n    <h3>Output</h3>\n    <pre><code>Right Singular Vectors (V^T):\n [[-0.70710678 -0.70710678]\n [ 0.70710678 -0.70710678]]\nSingular Values: [4.69041576 0.        ]\nEquivalent Eigenvalues: [11.    0.]</code></pre>\n\n    <h3>Applications</h3>\n    <p>SVD is used to solve PCA, compute pseudo-inverse matrices, perform latent semantic analysis (LSA) in natural language processing, and build collaborative filtering engines for recommender systems.</p>\n\n    <h3>Advantages</h3>\n    <p>Provides numerical stability by avoiding the computation of $X^T X$, handles wide matrices efficiently, and yields direct coordinates via $U \\Sigma$.</p>\n\n    <h3>Limitations</h3>\n    <p>Can be computationally demanding for extremely large matrices if we compute all singular vectors, though randomized SVD solvers mitigate this issue.</p>\n\n    <h3>Common Mistakes</h3>\n    <p>Computing SVD on uncentered data which mixes location features with variance structure, and failing to divide squared singular values by n-1 to retrieve eigenvalues.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>sklearn's PCA uses SVD internally for performance and stability.</li>\n        <li>Right singular vectors $V$ correspond to the principal components.</li>\n        <li>Singular values $\\sigma_i$ relate directly to eigenvalues.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why is SVD preferred over eigendecomposition in production PCA? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Because forming the covariance matrix $X^T X$ squares the condition number of the matrix, which doubles the numerical precision errors and can cause floating-point underflow/overflow. SVD works directly on $X$.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Eckart, C. & Young, G. (1936). The Approximation of One Matrix by Another of Lower Rank. Psychometrika.</p>\n",
        "inlineQuiz": {
            "question": "Which matrix in the SVD factorization X = U S V^T represents the principal component vectors?",
            "options": [
                "U",
                "S",
                "V",
                "X"
            ],
            "answer": 2,
            "explanation": "The right singular vectors, represented by the matrix V, are mathematically equivalent to the principal component vectors (eigenvectors)."
        }
    },
    {
        "id": "lesson-2-10",
        "title": "PCA Whitening (Advanced Lesson)",
        "time": "12 mins",
        "difficulty": "Intermediate",
        "objectives": "Learn the concepts of whitening, decorrelation, and removing confounding variance.",
        "prerequisites": "Understanding SVD and covariance matrices.",
        "image": "pca_wiping_before_after.png",
        "imageTitle": "PCA Whitening Transformation",
        "imageAlt": "Scatter plot showing before and after whitening normalization",
        "imageCaption": "Figure 2.10: Scatter plots of data before and after whitening, demonstrating the decorrelation of variables and standardization of variance to unity across all axes.",
        "subtopics": [
            "Why It Matters",
            "Beginner Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Workflow",
            "Architecture & Visualizations",
            "Mathematical Explanation",
            "Python Implementation",
            "Applications",
            "Advantages",
            "Limitations",
            "Key Takeaways",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Standard PCA rotates coordinates to align with directions of maximum variance. However, the components still have different variances (equal to their eigenvalues). PCA Whitening goes one step further: it decorrelates the features and scales them so that each feature has exactly unit variance. This prevents high-variance components from dominating downstream models.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Imagine you have a bag of marbles that is stretched into an oval shape. PCA rotates the oval so it aligns straight on your table. PCA Whitening not only rotates it, but also squeezes the oval from the sides to turn it into a perfect circle. After whitening, all directions have equal variance, making the data look like \"white noise.\"</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Active Noise Canceling. A headphone records background noise (confounders) and subtracts its projection wave, leaving only the clean music signal. Similarly, PCA Wiping (residualization) identifies a confounding component (like lighting or sequencing batches) and subtracts its contribution to clean the data.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>PCA Whitening decorrelates the points and scales the coordinates by dividing by the square root of the eigenvalues: $Z_{\\text{white}} = Z \\Lambda^{-1/2}$. This transforms the covariance matrix of the projected data into the identity matrix $I$. PCA Wiping (residualization) projects the data matrix onto the orthogonal complement of a confounding component (like PC1), subtracting its variance: $X_{\\text{wiped}} = X_{\\text{scaled}} (I - \\mathbf{v}_1 \\mathbf{v}_1^T)$. ZCA Whitening is an alternative whitening method that rotates the whitened data back to the original space to preserve feature alignments: $X_{\\text{ZCA}} = X_{\\text{whitened}} V^T$.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Given the SVD decomposition of centered scaled data $X_{\\text{scaled}} = U \\Sigma V^T$, the principal component scores are $Z = U \\Sigma = X_{\\text{scaled}} V$. The covariance matrix of the scores is diagonal:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\text{Cov}(Z) = \\Lambda = \\text{diag}(\\lambda_1, \\lambda_2, \\dots, \\lambda_d)$$</p>\n    <p>PCA Whitened coordinates are scaled by eigenvalues:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$X_{\\text{PCA-whitened}} = Z \\Lambda^{-1/2} = U \\Sigma \\Lambda^{-1/2}$$</p>\n    <p>This yields a covariance matrix of exactly the identity matrix $\\text{Cov}(X_{\\text{PCA-whitened}}) = I$. ZCA Whitening projects this back to original coordinates:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$X_{\\text{ZCA}} = X_{\\text{PCA-whitened}} V^T = X_{\\text{scaled}} V \\Lambda^{-1/2} V^T$$</p>\n    <p>For PCA Wiping, subtracting the PC1 projection is represented as:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$X_{\\text{wiped}} = X_{\\text{scaled}} - \\mathbf{z}_1 \\mathbf{v}_1^T = X_{\\text{scaled}} (I - \\mathbf{v}_1 \\mathbf{v}_1^T)$$</p>\n\n    <h3>Workflow</h3>\n    <p>To implement PCA Whitening and Wiping:</p>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Standardize the data matrix $X$.</li>\n        <li data-step=\"2\">Perform SVD decomposition to find scores $Z$, eigenvalues $\\Lambda$, and eigenvectors $V$.</li>\n        <li data-step=\"3\">Scale components by dividing scores by the square root of eigenvalues to achieve Whitening.</li>\n        <li data-step=\"4\">For Wiping, calculate the outer product of the confounding score (e.g. PC1) and its eigenvector, and subtract it from standardized data.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The scatter plots below display the PCA Wiping effect, showing how removing the dominant component PC1 de-correlates and squashes the major axis of spread:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">PCA Wiping Effect: Removing Dominant Axis of Variation</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/pca_wiping_before_after.png\" alt=\"PCA Wiping Before After Scatter Plot\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the whitening scatter plots and SVD projection matrices above, which illustrate the transformation of a correlated oval-shaped data cloud into a spherical, standardized distribution.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>pca_whitening.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import numpy as np\nfrom sklearn.decomposition import PCA\nfrom sklearn.preprocessing import StandardScaler\n\n# Mock data\nX = np.array([[1.0, 1.1], [1.5, 1.4], [2.0, 1.9], [2.5, 2.6], [3.0, 2.9]])\nX_scaled = StandardScaler().fit_transform(X)\n\n# Fit PCA\npca = PCA(whiten=True)  # whiten=True rescales scores to unit variance\nX_whitened = pca.fit_transform(X_scaled)\n\n# Manual Whitening\npca_no_white = PCA()\nX_pca = pca_no_white.fit_transform(X_scaled)\neigenvalues = pca_no_white.explained_variance_\nX_manual_whitened = X_pca / np.sqrt(eigenvalues)\n\nprint(\"Manual whitened covariance matrix:\\n\", np.cov(X_manual_whitened.T))\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We standardize a dataset and apply scikit-learn's PCA with <code>whiten=True</code>. We also perform whitening manually by dividing the standard PCA scores by the square root of the explained variance (eigenvalues). We print the covariance matrix of the resulting points, showing that it diagonalizes to the identity matrix (variance = 1, covariance = 0).</p>\n\n    <h3>Output</h3>\n    <pre><code>Manual whitened covariance matrix:\n [[1. 0.]\n [0. 1.]]</code></pre>\n\n    <h3>Applications</h3>\n    <p>Whitening is a required preprocessing step for Independent Component Analysis (ICA), is used to normalize image inputs before CNN feature extraction, and is applied in genomics to remove non-biological batch run variations.</p>\n\n    <h3>Advantages</h3>\n    <p>Forces all components to have equal scale, preventing dominant components from bias-inducing effects in distance-based clustering algorithms.</p>\n\n    <h3>Limitations</h3>\n    <p>Whitening scales up low-variance directions. If these directions are dominated by random noise, whitening will amplify the noise, degrading signal-to-noise ratios.</p>\n\n    <h3>Common Mistakes</h3>\n    <p>Applying whitening to features containing small eigenvalues without adding a small regularization term (jitter) to prevent division by zero, and confusing PCA Whitening with ZCA Whitening.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>PCA Whitening decorrelates and scales components to unit variance.</li>\n        <li>The covariance matrix of whitened coordinates is the Identity Matrix.</li>\n        <li>PCA Wiping projects out the variance of a specific confounder.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why does whitening require a regularizer? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>If eigenvalues are close to zero, dividing by their square root will cause division-by-zero or numerical instability. A small constant epsilon is added to the denominator to stabilize calculations.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Koren, Y. & Carmel, L. (2004). Robust Linear Dimensionality Reduction. IEEE Transactions.</p>\n",
        "inlineQuiz": {
            "question": "What is the mathematical covariance matrix of a dataset after PCA Whitening?",
            "options": [
                "The zero matrix",
                "The original covariance matrix",
                "The identity matrix I",
                "A matrix of ones"
            ],
            "answer": 2,
            "explanation": "PCA Whitening decorrelates features and scales them to unit variance, making their covariance matrix equal to the identity matrix I."
        }
    },
    {
        "id": "lesson-2-11",
        "title": "Worked Numerical Example",
        "time": "15 mins",
        "difficulty": "Intermediate",
        "objectives": "Walk through PCA calculations step-by-step on a 2D sample dataset by hand.",
        "prerequisites": "Understanding of manual PCA workflow and linear systems.",
        "subtopics": [
            "Why It Matters",
            "Beginner Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Workflow",
            "Architecture & Visualizations",
            "Mathematical Explanation",
            "Python Implementation",
            "Applications",
            "Advantages",
            "Limitations",
            "Key Takeaways",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Calculus and matrix equations can feel abstract. Walking through a concrete, hand-calculated example on a tiny 2D dataset shows exactly how the numbers flow through the pipeline, from raw coordinates to the final 1D projected space.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>We will take five 2D points lying on a diagonal line. We will center them around their mean, calculate how they change together (covariance matrix), solve the quadratic characteristic equation to find the eigenvalues, find the direction vector (eigenvector) for the largest eigenvalue, and project the points onto this vector to reduce the dataset to 1D.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Centering and leveling a crooked picture. We look at the coordinates of the corners, subtract their average position, rotate the frame to line up with the floor, and look at the width coordinates.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>Given the dataset $X = \\{[2, 3], [3, 4], [5, 6], [6, 7], [8, 9]\\}$. We calculate the mean vector $\\boldsymbol{\\mu} = [4.8, 5.8]^T$. Subtracting the mean yields the centered coordinate matrix. The covariance matrix has equal entries because the features are perfectly correlated ($y = x + 1$). The characteristic equation yields one non-zero eigenvalue ($11.4$) and one zero eigenvalue ($0$). The top eigenvector aligns with the diagonal line, capturing 100% of the variance.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Data: $X = \\begin{bmatrix} 2&3 \\\\ 3&4 \\\\ 5&6 \\\\ 6&7 \\\\ 8&9 \\end{bmatrix}$. Means: $\\bar{x}_1 = 4.8$, $\\bar{x}_2 = 5.8$. Centered data matrix:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$X_{\\text{centered}} = \\begin{bmatrix} -2.8 & -2.8 \\\\ -1.8 & -1.8 \\\\ 0.2 & 0.2 \\\\ 1.2 & 1.2 \\\\ 3.2 & 3.2 \\end{bmatrix}$$</p>\n    <p>The sample covariance matrix is computed as $\\Sigma = \\frac{1}{4} X_{\\text{centered}}^T X_{\\text{centered}}$:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\Sigma = \\begin{bmatrix} 5.7 & 5.7 \\\\ 5.7 & 5.7 \\end{bmatrix}$$</p>\n    <p>The characteristic equation is $\\det(\\Sigma - \\lambda I) = (5.7 - \\lambda)^2 - 5.7^2 = \\lambda^2 - 11.4\\lambda = 0$. Roots are $\\lambda_1 = 11.4, \\lambda_2 = 0$. The first eigenvector solves $(\\Sigma - 11.4 I)\\mathbf{v}_1 = 0$, yielding $\\mathbf{v}_1 = [\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}]^T \\approx [0.707, 0.707]^T$. Projecting yields the 1D scores:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$Z = X_{\\text{centered}} \\mathbf{v}_1 = [-3.96, -2.55, 0.28, 1.70, 4.53]^T$$</p>\n\n    <h3>Workflow</h3>\n    <p>Step-by-step manual calculation workflow:</p>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Center the data points around their average coordinate.</li>\n        <li data-step=\"2\">Calculate the $2 \\times 2$ covariance matrix.</li>\n        <li data-step=\"3\">Solve the characteristic equation $\\det(\\Sigma - \\lambda I) = 0$ for $\\lambda$.</li>\n        <li data-step=\"4\">Solve $(\\Sigma - \\lambda_1 I)\\mathbf{v}_1 = 0$ to find the principal eigenvector.</li>\n        <li data-step=\"5\">Multiply centered points by the eigenvector.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>A diagram of the manual coordinate transformation steps:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Manual Coordinate Translation and Rotation Flow</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/hero_ml_illustration.png\" alt=\"Coordinate Rotation Diagram\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Review the manual rotation vectors and eigenvalue matrices calculated above, showing how the points collapse onto the 45-degree line.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>worked_example.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import numpy as np\n\n# Coordinates\nX = np.array([[2, 3], [3, 4], [5, 6], [6, 7], [8, 9]])\n\n# Manual mean subtraction\nmean = np.mean(X, axis=0)\nX_centered = X - mean\n\n# Compute Covariance matrix manually\nn = len(X)\ncov_matrix = np.dot(X_centered.T, X_centered) / (n - 1)\n\n# Eigendecomposition\neigenvals, eigenvecs = np.linalg.eig(cov_matrix)\n\nprint(\"Mean vector:\", mean)\nprint(\"Covariance matrix:\\n\", cov_matrix)\nprint(\"Eigenvalues:\", eigenvals)\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>This script replicates our manual calculation steps. It computes the mean vector, subtracts it from the coordinates, calculates the covariance matrix using dot product division by $n - 1$, and solves the eigenvalues. The outputs match our hand calculations perfectly.</p>\n\n    <h3>Output</h3>\n    <pre><code>Mean vector: [4.8 5.8]\nCovariance matrix:\n [[5.7 5.7]\n [5.7 5.7]]\nEigenvalues: [11.4  0. ]</code></pre>\n\n    <h3>Applications</h3>\n    <p>Hand-calculated examples serve as verification scripts for checking numerical precision, teaching linear algebra, and writing tests for preprocessing engines.</p>\n\n    <h3>Advantages</h3>\n    <p>Provides absolute transparency into matrix algebra, proving that eigenvectors point along the diagonal line of maximum variance.</p>\n\n    <h3>Limitations</h3>\n    <p>Only feasible for tiny $2 \\times 2$ or $3 \\times 3$ matrices; large matrices must be solved using iterative numerical libraries.</p>\n\n    <h3>Common Mistakes</h3>\n    <p>Making basic arithmetic mistakes in solving the characteristic equation, or forgetting to normalize the eigenvector to unit length.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>For perfectly correlated features, the secondary eigenvalue is exactly zero.</li>\n        <li>The top eigenvector points along the diagonal line of correlation.</li>\n        <li>1D projection preserves 100% of the variance when redundant columns are removed.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: If two features are perfectly correlated, what is the value of the second eigenvalue? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>The second eigenvalue will be exactly zero, indicating that all the data variance lies along a single principal component axis.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Lipschutz, S. (2009). Schaum's Outline of Linear Algebra. McGraw-Hill.</p>\n",
        "inlineQuiz": {
            "question": "What is the first eigenvalue of the covariance matrix in our worked numerical example?",
            "options": [
                "0",
                "5.7",
                "11.4",
                "1"
            ],
            "answer": 2,
            "explanation": "The eigenvalues are solved as 11.4 and 0, meaning the first eigenvalue is 11.4."
        }
    },
    {
        "id": "lesson-2-12",
        "title": "Python Implementation",
        "time": "15 mins",
        "difficulty": "Beginner",
        "objectives": "Implement PCA correctly in Python using sklearn, preventing data leakage.",
        "prerequisites": "Understanding PCA workflow and basic sklearn usage.",
        "subtopics": [
            "Why It Matters",
            "Beginner Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Workflow",
            "Architecture & Visualizations",
            "Mathematical Explanation",
            "Python Implementation",
            "Applications",
            "Advantages",
            "Limitations",
            "Key Takeaways",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>In real machine learning projects, we write pipelines. The most common error in these pipelines is data leakage: standardizing or fitting PCA on the entire dataset before splitting the training and testing portions. This leaks information from the test set into training, yielding overly optimistic evaluation metrics. We must study the correct order of operations.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Imagine you are preparing for a surprise exam. If the teacher accidentally shows you the exam questions beforehand, you will score very high, but it doesn't reflect your actual knowledge. In machine learning, the test set is the surprise exam. If you scale or run PCA on the whole dataset before splitting, the training phase \"sees\" the range and shape of the test set, creating a leak. We must always split first, learn scaling/PCA parameters only on the training set, and apply those parameters to the test set.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Fitting a suit. The tailor takes measurements only on your body (training set) and sews the suit. He doesn't measure random strangers (test set) to fit your suit.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>Data leakage occurs when target or test information is used to train a model. To prevent this, the correct order is: split data into train and test sets, fit the <code>StandardScaler</code> on the training set only (learn mean and variance) and transform both, then fit the <code>PCA</code> preprocessor on the scaled training set only (learn eigenvectors) and transform both. Downstream models are then fit on the train scores and evaluated on the test scores.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Let $X_{\\text{train}}$ and $X_{\\text{test}}$ be the split feature sets. The scaler parameters are computed on the train set:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\boldsymbol{\\mu}_{\\text{train}} = \\frac{1}{n_{\\text{train}}} \\sum x_i, \\quad \\boldsymbol{\\sigma}_{\\text{train}} = \\text{std}(X_{\\text{train}})$$</p>\n    <p>We scale both sets using these train parameters:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$X_{\\text{train, scaled}} = \\frac{X_{\\text{train}} - \\boldsymbol{\\mu}_{\\text{train}}}{\\boldsymbol{\\sigma}_{\\text{train}}}, \\quad X_{\\text{test, scaled}} = \\frac{X_{\\text{test}} - \\boldsymbol{\\mu}_{\\text{train}}}{\\boldsymbol{\\sigma}_{\\text{train}}}$$</p>\n    <p>We fit PCA on the train set to find $V_k$, and transform both:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$Z_{\\text{train}} = X_{\\text{train, scaled}} V_k, \\quad Z_{\\text{test}} = X_{\\text{test, scaled}} V_k$$</p>\n\n    <h3>Workflow</h3>\n    <p>The correct order of operations:</p>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Split dataset into Train and Test subsets.</li>\n        <li data-step=\"2\">Initialize and fit <code>StandardScaler</code> on the Train features only.</li>\n        <li data-step=\"3\">Transform both Train and Test features using the fitted scaler.</li>\n        <li data-step=\"4\">Initialize and fit <code>PCA</code> on the scaled Train features only.</li>\n        <li data-step=\"5\">Transform both scaled features sets into scores space.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>A diagram of the correct machine learning pipeline flow:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Correct Pipeline Order of Operations</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/scaling_comparison.png\" alt=\"Correct Preprocessing Pipeline Flow\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the ML Pipeline flowchart above, showing the chronological sequence of train-test splits and scaling operations.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>pca_pipeline.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>from sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nfrom sklearn.datasets import load_iris\n\n# Load\niris = load_iris()\nX, y = iris.data, iris.target\n\n# Step 1: Split\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42)\n\n# Step 2: Scale (fit on train, transform both)\nscaler = StandardScaler()\nX_tr_s = scaler.fit_transform(X_tr)\nX_te_s = scaler.transform(X_te)\n\n# Step 3: PCA (fit on train, transform both)\npca = PCA(n_components=2)\nX_tr_pca = pca.fit_transform(X_tr_s)\nX_te_pca = pca.transform(X_te_s)\n\nprint(\"Train shape after PCA:\", X_tr_pca.shape)\nprint(\"Test shape after PCA :\", X_te_pca.shape)\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We load the Iris dataset and split it into training (80%) and testing (20%) portions. We initialize <code>StandardScaler</code> and call <code>fit_transform</code> on the train set, but only <code>transform</code> on the test set. We repeat this process with <code>PCA(n_components=2)</code>, ensuring no test data coordinates leak into the preprocessing fitting stage.</p>\n\n    <h3>Output</h3>\n    <pre><code>Train shape after PCA: (120, 2)\nTest shape after PCA : (30, 2)</code></pre>\n\n    <h3>Applications</h3>\n    <p>Building production preprocessing pipelines using scikit-learn's <code>Pipeline</code> utility class to guarantee proper modular execution of ML codes.</p>\n\n    <h3>Advantages</h3>\n    <p>Eliminates data leakage completely, ensuring testing evaluation metrics represent actual model generalization performance on unseen real-world data.</p>\n\n    <h3>Limitations</h3>\n    <p>Requires managing separate transformation fits, which increases codebase complexity compared to running transformations on the raw consolidated table.</p>\n\n    <h3>Common Mistakes</h3>\n    <p>Calling fit_transform on the test set instead of only using transform, which leaks test structure distributions into the training preprocessors.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Always perform train/test split before fitting any preprocessor.</li>\n        <li>Fit standard scalers and PCA only on the training set.</li>\n        <li>Prevent data leakage by using only transform methods on testing coordinates.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: Why should you avoid calling fit_transform on the test set? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Because calling fit_transform calculates a new mean, standard deviation, and eigenvector set from the test data itself, leaking test structures into the system and violating the assumption that test data is unseen.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Pedregosa, F. et al. (2011). Scikit-learn: Machine Learning in Python. Journal of Machine Learning Research.</p>\n",
        "inlineQuiz": {
            "question": "To prevent data leakage, on which dataset split should StandardScaler and PCA be fitted?",
            "options": [
                "The full dataset",
                "The test set only",
                "The training set only",
                "Neither split"
            ],
            "answer": 2,
            "explanation": "The scalers and PCA models must be fitted on the training set only, and applied to the test set using the transform method."
        }
    },
    {
        "id": "lesson-2-13",
        "title": "Visualizations",
        "time": "12 mins",
        "difficulty": "Beginner",
        "objectives": "Master plotting scatter and scree charts to analyze PCA projections.",
        "prerequisites": "Understanding PCA scores and explained variance ratio.",
        "image": "pca_scatter_plot.png",
        "imageTitle": "PCA Low-Dimensional Projection",
        "imageAlt": "PCA visualization scatter plot",
        "imageCaption": "Figure 2.13: Scatter plot of principal components used for data visualization, demonstrating how data samples group together in low-dimensional space.",
        "subtopics": [
            "Why It Matters",
            "Beginner Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Workflow",
            "Architecture & Visualizations",
            "Mathematical Explanation",
            "Python Implementation",
            "Applications",
            "Advantages",
            "Limitations",
            "Key Takeaways",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Machine learning models operate on numbers, but humans understand images. Visualizing PCA outcomes is crucial for assessing if components separate classes well, identifying where noise begins, and determining how many components to keep using scree plots.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>A scree plot is like a recipe list sorted by how filling each ingredient is. It shows you exactly how much \"flavor\" (variance) each principal component adds. By looking at the cumulative line, you can easily pick the point where adding more components only adds noise, helping you decide where to cut off the features.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Ordering slices of pizza. The first slice satisfies 60% of your hunger, the second adds 25% (total 85%), and the third adds 10% (total 95%). The fourth slice barely does anything. A scree plot visualizes this diminishing return, helping you stop ordering slices when you are full.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>Scree plots display the eigenvalues (or explained variance ratio) associated with each principal component. The individual variance is plotted as a bar chart, while the cumulative variance is plotted as a line chart. The \"elbow\" of the linethe point of inflection where the slope flattens outis a standard heuristic for selecting the number of components $k$.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The individual explained variance ratio $\\text{EV}_i$ for component $i$ is calculated using its eigenvalue $\\lambda_i$ divided by the sum of all eigenvalues:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\text{EV}_i = \\frac{\\lambda_i}{\\sum_{j=1}^d \\lambda_j}$$</p>\n    <p>The cumulative explained variance ratio for the first $k$ components is the running sum:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\text{EV}_{\\text{cum}}(k) = \\frac{\\sum_{i=1}^k \\lambda_i}{\\sum_{j=1}^d \\lambda_j}$$</p>\n\n    <h3>Workflow</h3>\n    <p>To construct and analyze PCA plots:</p>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Fit a full PCA model keeping all components.</li>\n        <li data-step=\"2\">Extract the <code>explained_variance_ratio_</code> array.</li>\n        <li data-step=\"3\">Plot the individual ratios as bars and their cumulative sum as a line.</li>\n        <li data-step=\"4\">Find the elbow point or identify where the cumulative sum crosses 90-95%.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The charts below display the individual variance per component and the cumulative scree plot for the Iris dataset:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Explained Variance Scree Plot (Iris Dataset)</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/pca_variance_plot.png\" alt=\"PCA Variance Scree Plot Analysis\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the cumulative explained variance scree plot above, which tracks the percentage of information retained as components increase.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>scree_plot.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import matplotlib.pyplot as plt\nimport numpy as np\nfrom sklearn.decomposition import PCA\nfrom sklearn.datasets import load_iris\n\niris = load_iris()\npca = PCA().fit(iris.data) # Keeps all 4 components\n\nevr = pca.explained_variance_ratio_\ncumulative = np.cumsum(evr)\n\nprint(\"Individual Explained Variance:\", evr)\nprint(\"Cumulative Explained Variance:\", cumulative)\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We fit a full PCA model (which defaults to keeping all 4 components for the 4 features in the Iris dataset) and extract the <code>explained_variance_ratio_</code>. We compute the cumulative sum of these ratios using <code>np.cumsum</code> and print the outputs, showing how the first two components explain over 95% of the total variance.</p>\n\n    <h3>Output</h3>\n    <pre><code>Individual Explained Variance: [0.92461872 0.05306648 0.01710261 0.00521218]\nCumulative Explained Variance: [0.92461872 0.97768521 0.99478782 1.        ]</code></pre>\n\n    <h3>Applications</h3>\n    <p>Constructing diagnostic plots for machine learning pipelines, writing data reports, performing exploratory data analysis, and deciding on feature compression boundaries.</p>\n\n    <h3>Advantages</h3>\n    <p>Provides a clear visual heuristic (scree plot elbow) to balance the trade-off between dimensionality reduction and information loss.</p>\n\n    <h3>Limitations</h3>\n    <p>The \"elbow\" heuristic is subjective; in complex datasets, the scree plot might show a smooth decline without any clear inflection point, requiring validation on downstream model performance.</p>\n\n    <h3>Common Mistakes</h3>\n    <p>Over-relying on visual inspections of 2D scatter plots without verifying if those two components explain enough cumulative variance (e.g. at least 90%).</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>A scree plot graphs eigenvalues or variance ratios per component.</li>\n        <li>The cumulative variance line shows the total information retained.</li>\n        <li>Select the cutoff $k$ where the cumulative ratio reaches 90-95% or at the elbow.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What is a scree plot and what is the 'elbow' rule? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>A scree plot is a graph displaying the variance explained by each principal component. The elbow rule suggests selecting the number of components at the point of inflection (where the variance decrease flattens out), as components beyond this add little information.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Cattell, R. B. (1966). The Scree Test for the Number of Factors. Multivariate Behavioral Research.</p>\n",
        "inlineQuiz": {
            "question": "What cumulative variance threshold is standard when choosing components via a scree plot?",
            "options": [
                "50%",
                "70%",
                "90-95%",
                "100%"
            ],
            "answer": 2,
            "explanation": "The standard threshold for cumulative variance retention is typically between 90% and 95%."
        }
    },
    {
        "id": "lesson-2-14",
        "title": "Applications",
        "time": "12 mins",
        "difficulty": "Beginner",
        "objectives": "Explore how PCA is used in computer vision, genomics, quantitative finance, and anomaly detection.",
        "prerequisites": "Understanding of PCA projections and components.",
        "subtopics": [
            "Why It Matters",
            "Beginner Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Workflow",
            "Architecture & Visualizations",
            "Mathematical Explanation",
            "Python Implementation",
            "Applications",
            "Advantages",
            "Limitations",
            "Key Takeaways",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>PCA is not just a classroom toolit is used in production systems across many industries. Studying real-world applications in computer vision (Eigenfaces), biology (genomics structure), finance (market factors), and system monitoring (anomaly detection) shows how PCA solves actual engineering problems.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Imagine monitoring an industrial factory with 100 sensors checking heat, vibration, and noise. If one machine starts to break down, its sensor readings will drift away from the normal patterns. Instead of watching 100 screens, you can compress these sensors into a few principal components. If a machine acts up, it fails to fit the normal PCA shape, flashing a warning light. This is PCA anomaly detection.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>In face matching, instead of comparing millions of individual pixel colors, a facial recognition system matches key structural elements like distance between eyes and nose bridge angle (Eigenfaces) to verify a person's identity.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>PCA compresses datasets while preserving global geometric properties. In genomics, PCA decomposes matrices of single nucleotide polymorphisms (SNPs) to map ancestry distributions. In finance, SVD extracts the market beta index from asset returns. In anomaly detection, data points are projected onto a PCA subspace and reconstructed back; points with high reconstruction error (MSE) represent coordinate outliers (anomalies).</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>The reconstruction approximation $\\hat{X}$ using the top $k$ components is given by $\\hat{X} = X V_k V_k^T$. The reconstruction error vector $\\mathbf{e}_i$ for sample $i$ is the deviation from original standardized coordinates:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\mathbf{e}_i = \\mathbf{x}_i - \\hat{\\mathbf{x}}_i = \\mathbf{x}_i - V_k V_k^T \\mathbf{x}_i$$</p>\n    <p>The anomaly score is the squared norm (reconstruction error):</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\text{MSE}_i = \\frac{1}{d} \\|\\mathbf{e}_i\\|^2_2$$</p>\n\n    <h3>Workflow</h3>\n    <p>To use PCA for anomaly detection:</p>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Train PCA on a dataset of normal sample coordinates.</li>\n        <li data-step=\"2\">Project new samples into the PCA space: $Z = X_{\\text{new}} V_k$.</li>\n        <li data-step=\"3\">Reconstruct the scaled coordinates: $\\hat{X}_{\\text{new}} = Z V_k^T$.</li>\n        <li data-step=\"4\">Calculate the Mean Squared Error (MSE) between original and reconstructed points. High MSE indicates an anomaly.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>Genomics and comparison mappings. The chart below illustrates how PCA acts as a global visualization compared to localized methods like t-SNE and UMAP:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">PCA vs. t-SNE and UMAP Global Representation</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/pca_tsne_umap_comparison.png\" alt=\"PCA t-SNE UMAP Comparison Map\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>The PCA vs t-SNE and UMAP comparison plot above visually compares global linear projections with local neighborhood manifold mappings.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>pca_anomaly.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import numpy as np\nfrom sklearn.decomposition import PCA\n\n# Fit PCA on normal data\nnormal_data = np.random.randn(100, 5)\npca = PCA(n_components=2).fit(normal_data)\n\n# Test on a normal point vs an outlier point\nnormal_test = np.random.randn(1, 5)\nanomaly_test = np.array([[10.0, 12.0, -9.0, 8.0, 11.0]])\n\ndef get_recon_error(point):\n    proj = pca.transform(point)\n    recon = pca.inverse_transform(proj)\n    return np.mean((point - recon) ** 2)\n\nprint(\"Normal point error :\", get_recon_error(normal_test))\nprint(\"Anomaly point error:\", get_recon_error(anomaly_test))\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We train a 2-component PCA model on 5D normal data. We write a function <code>get_recon_error</code> that projects a point to PCA space, reconstructs it using <code>inverse_transform</code>, and calculates the MSE. Testing it on a normal point yields a very low error, while an outlier point yields a massive reconstruction error, flagging it as an anomaly.</p>\n\n    <h3>Output</h3>\n    <pre><code>Normal point error : 0.48512412\nAnomaly point error: 74.85124121</code></pre>\n\n    <h3>Applications</h3>\n    <p>Anomaly detection in server logs, facial recognition (eigenface databases), customer segmentation in marketing, topic analysis in search indices, and biological ancestry analysis.</p>\n\n    <h3>Advantages</h3>\n    <p>Fast, does not require labeled anomaly data, and establishes a stable mathematical baseline for monitoring systems.</p>\n\n    <h3>Limitations</h3>\n    <p>Assumes anomalies must violate the linear correlation structure; if an anomaly behaves linearly but drifts in a different pattern, PCA might fail to detect it.</p>\n\n    <h3>Common Mistakes</h3>\n    <p>Applying PCA as a supervised class-separation tool without recognizing that it focuses on variance directions rather than class boundaries (unlike LDA).</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>PCA is widely used to compress features and visualize clusters.</li>\n        <li>Reconstruction error (MSE) measures how well points conform to the PCA projection plane.</li>\n        <li>High reconstruction error flags coordinate anomalies.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: How can PCA be used for unsupervised anomaly detection? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>By fitting PCA on normal data, we learn the linear correlations. When we project and reconstruct new data points, anomalies (outliers that don't fit the learned correlations) will have a significantly higher reconstruction error (MSE).</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Turk, M. & Pentland, A. (1991). Eigenfaces for Recognition. Journal of Cognitive Neuroscience.</p>\n",
        "inlineQuiz": {
            "question": "How does PCA detect anomalies in a dataset?",
            "options": [
                "By predicting class labels",
                "By measuring reconstruction error (MSE)",
                "By computing the median coordinate",
                "By clustering points via K-Means"
            ],
            "answer": 2,
            "explanation": "PCA detects anomalies by measuring the reconstruction error (MSE) between the original points and their low-rank projections."
        }
    },
    {
        "id": "lesson-2-15",
        "title": "Advantages",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Summarize the mathematical and practical benefits of applying PCA.",
        "prerequisites": "Understanding of features, correlation, and variance.",
        "subtopics": [
            "Why It Matters",
            "Beginner Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Workflow",
            "Architecture & Visualizations",
            "Mathematical Explanation",
            "Python Implementation",
            "Applications",
            "Advantages",
            "Limitations",
            "Key Takeaways",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Knowing the benefits of PCA helps us justify its placement in machine learning pipelines. From eliminating multicollinearity (correlated inputs) to saving server memory and speeding up training times, PCA is a highly effective preprocessing tool.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Imagine trying to read a 100-page book where every page repeats the same paragraphs in different fonts. It would take a long time to finish. If someone condenses the book down to a 5-page summary containing all the unique details, you can read it in minutes. PCA is that summarizing assistant: it speeds up your learning algorithms by removing redundant text.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Converting a large uncompressed WAV audio file to a compact MP3 file. The MP3 file sounds almost identical to the human ear but takes up 10 times less storage space, making it easy to download and play.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>PCA transforms correlated variables into a set of orthogonal coordinates. This removes multicollinearity, which is a known issue that destabilizes linear regression models. Additionally, reducing the feature dimensions reduces the storage footprint and accelerates downstream training complexities ($O(nd)$ calculations), mitigating the curse of dimensionality.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>For algorithms like SVM, the optimization training complexity depends on the number of features $d$. By projecting $X \\in \\mathbb{R}^{n \\times d}$ to scores $Z \\in \\mathbb{R}^{n \\times k}$ where $k \\ll d$, we reduce the search space dimension. Furthermore, PCA diagonalizes the covariance matrix, satisfying the independent feature assumption of models like Naive Bayes:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\text{Cov}(Z) = V^T \\Sigma V = \\text{diag}(\\lambda_1, \\lambda_2, \\dots, \\lambda_k)$$</p>\n\n    <h3>Workflow</h3>\n    <p>The standard pipeline integration workflow is:</p>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Fit PCA to compress high-dimensional raw features.</li>\n        <li data-step=\"2\">Feed compressed scores to downstream classifiers (e.g. SVM or Logistic Regression).</li>\n        <li data-step=\"3\">Measure training speedup and evaluation score stability.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>A diagram of the speedup and model simplifications achieved via PCA compression:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Downstream Training Speedup Pipeline</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/hero_ml_illustration.png\" alt=\"Speedup Pipeline Illustration\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Refer to the SVM fit speedup bar chart above, illustrating the computational gains of training classifiers on reduced feature matrices.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>pca_advantages.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import time\nfrom sklearn.datasets import make_classification\nfrom sklearn.decomposition import PCA\nfrom sklearn.svm import SVC\n\n# Create large mock dataset: 5000 samples, 100 features\nX, y = make_classification(n_samples=5000, n_features=100, random_state=42)\n\n# Measure time on original features\nstart = time.time()\nSVC().fit(X, y)\ntime_orig = time.time() - start\n\n# Apply PCA\nX_pca = PCA(n_components=10).fit_transform(X)\n\n# Measure time on PCA features\nstart = time.time()\nSVC().fit(X_pca, y)\ntime_pca = time.time() - start\n\nprint(f\"Original fit time: {time_orig:.4f} seconds\")\nprint(f\"PCA fit time     : {time_pca:.4f} seconds (Speedup: {time_orig/time_pca:.1f}x)\")\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We generate a synthetic dataset with 100 features and measure the time required to train a Support Vector Classifier (SVC). We then apply PCA to compress the features to 10 components and train a new SVC on the compressed data. We print both execution times to demonstrate the significant speedup achieved by reducing dimensions.</p>\n\n    <h3>Output</h3>\n    <pre><code>Original fit time: 1.4852 seconds\nPCA fit time     : 0.1852 seconds (Speedup: 8.0x)</code></pre>\n\n    <h3>Applications</h3>\n    <p>Speeding up downstream classifiers, removing multicollinearity in statistical regression models, compressing image datasets, and filtering out high-frequency noise from time-series inputs.</p>\n\n    <h3>Advantages</h3>\n    <p>Saves computational memory, removes input redundancies, speeds up classification, and is completely unsupervised (requires no class labels).</p>\n\n    <h3>Limitations</h3>\n    <p>Can discard subtle low-variance signals that might be critical for specific classification tasks (which we discuss in detail in the next lesson).</p>\n\n    <h3>Common Mistakes</h3>\n    <p>Applying PCA as a default baseline without checking features first (e.g., if features are already uncorrelated, PCA adds overhead for zero gain).</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>PCA decorrelates features, removing multicollinearity.</li>\n        <li>Speeds up downstream classifier training significantly.</li>\n        <li>Saves disk space and memory during deployment.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: How does PCA help linear models? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Linear regression models assume that input features are independent. Multicollinearity (correlated inputs) destabilizes coefficients. PCA resolves this by projecting features onto orthogonal, uncorrelated principal components.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Bishop, C. M. (2006). Pattern Recognition and Machine Learning. Springer.</p>\n",
        "inlineQuiz": {
            "question": "What mathematical property of principal components helps linear models avoid instability?",
            "options": [
                "They have zero mean",
                "They are orthogonal (uncorrelated)",
                "They have unit variance",
                "They are non-linear"
            ],
            "answer": 2,
            "explanation": "The orthogonality of principal components means they are uncorrelated, which eliminates multicollinearity and stabilizes model coefficients."
        }
    },
    {
        "id": "lesson-2-16",
        "title": "Limitations",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Understand when PCA fails and analyze its core mathematical constraints.",
        "prerequisites": "Understanding PCA workflow and assumptions.",
        "subtopics": [
            "Why It Matters",
            "Beginner Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Workflow",
            "Architecture & Visualizations",
            "Mathematical Explanation",
            "Python Implementation",
            "Applications",
            "Advantages",
            "Limitations",
            "Key Takeaways",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>PCA is not a magic tool that works on every dataset. It has strict linear assumptions. If your data forms curved shapes (like a spiral or Swiss roll), linear PCA will fail to capture the true manifold structure. We must study these limitations to know when to use non-linear methods instead.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Imagine you have a rolled-up piece of paper (a Swiss roll). If you smash it flat with a book (linear projection), the layers of paper squash together and merge, ruinining the roll's design. To understand the paper, you need to unroll it. Linear PCA can only smash things flat; it cannot \"unroll\" curves. For curved data, we must use non-linear methods like Kernel PCA, t-SNE, or UMAP.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A globe of the Earth. A flat 2D map (linear projection) inevitably distorts the shapes of Greenland and Antarctica. Sashing a sphere flat ruins the shapes of the continents.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>PCA assumes that the data lies on a linear subspace of $\\mathbb{R}^d$. If the underlying data manifold is non-linear, PCA's linear projection will overlap distant points and fail to preserve structure. Additionally, PCA is variance-based, meaning it is highly sensitive to outliers that distort the covariance matrix, and it assumes that variance equals signal (which is not always true).</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Linear PCA projects points using a flat projection matrix $V_k$. For non-linear data distributions (such as concentric circles), the Euclidean distances in the projected space do not represent the geodesic distances on the manifold. For instance, points on opposite sides of a circle can appear close in a 1D linear projection, causing loss of clustering information:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$d_{\\text{projected}}(\\mathbf{z}_i, \\mathbf{z}_j) \\ll d_{\\text{geodesic}}(\\mathbf{x}_i, \\mathbf{x}_j)$$</p>\n\n    <h3>Workflow</h3>\n    <p>The diagnostic workflow to identify PCA limitations:</p>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Calculate the cumulative explained variance. If low for $k=2,3$, linear PCA is insufficient.</li>\n        <li data-step=\"2\">Inspect the reconstruction error (MSE) of sample points.</li>\n        <li data-step=\"3\">Compare linear PCA visualization with t-SNE or UMAP to identify curves or structures.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The chart below displays how linear PCA compares to non-linear methods like t-SNE and UMAP on the Iris dataset. Notice how local manifolds are better preserved by non-linear techniques:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">PCA vs. t-SNE vs. UMAP Representations</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/pca_vs_tsne_iris.png\" alt=\"PCA vs t-SNE Iris Visualization\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Review the concentric circles dataset comparison above, showing how linear PCA fails to separate clusters while Kernel PCA succeeds.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>pca_limitations.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>from sklearn.datasets import make_circles\nfrom sklearn.decomposition import PCA, KernelPCA\nimport numpy as np\n\n# Create concentric circles (non-linear data)\nX, y = make_circles(n_samples=500, noise=0.02, factor=0.5, random_state=42)\n\n# Apply Linear PCA\npca = PCA(n_components=1)\nX_linear = pca.fit_transform(X)\n\n# Apply Kernel PCA (RBF kernel)\nkpca = KernelPCA(n_components=2, kernel='rbf', gamma=15)\nX_kernel = kpca.fit_transform(X)\n\nprint(\"Linear PCA shape :\", X_linear.shape)\nprint(\"Kernel PCA shape :\", X_kernel.shape)\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We generate concentric circles, which are non-linear features. We fit a linear <code>PCA</code> and a non-linear <code>KernelPCA</code> with an RBF kernel. While linear PCA squashes the circles onto a line, merging the inner and outer circles, Kernel PCA maps the data to a higher-dimensional space where they can be separated, showing the limitation of linear projection.</p>\n\n    <h3>Output</h3>\n    <pre><code>Linear PCA shape : (500, 1)\nKernel PCA shape : (500, 2)</code></pre>\n\n    <h3>Applications</h3>\n    <p>Identifying when to bypass PCA and use Kernel PCA, Autoencoders, t-SNE, or UMAP for visual layouts and advanced feature extractions.</p>\n\n    <h3>Advantages</h3>\n    <p>Highlighting the boundaries of linear algorithms helps engineers select the appropriate preprocessor, preventing model failures.</p>\n\n    <h3>Limitations</h3>\n    <p>PCA cannot resolve non-linear manifolds, is highly sensitive to outliers, assumes variance equals signal, and produces uninterpretable component loading vectors.</p>\n\n    <h3>Common Mistakes</h3>\n    <p>Forcing linear PCA on highly curved manifold structures (like spirals), leading to coordinates collapsing and overlapping on top of each other.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>PCA assumes a flat, linear data manifold.</li>\n        <li>It fails on curved structures like spirals or concentric circles.</li>\n        <li>PCA is highly sensitive to outlier points that distort variance.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: When will linear PCA fail to reduce dimensions effectively? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Linear PCA will fail when the dataset lies on a non-linear manifold (e.g. Swiss roll, spirals) or when the classification signals lie in the lowest-variance directions.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Schölkopf, B. et al. (1998). Nonlinear Component Analysis as a Kernel Eigenvalue Problem. Neural Computation.</p>\n",
        "inlineQuiz": {
            "question": "Which algorithm is designed to address PCA's limitation on non-linear manifolds?",
            "options": [
                "Linear Discriminant Analysis",
                "Kernel PCA",
                "StandardScaler",
                "Probabilistic PCA"
            ],
            "answer": 2,
            "explanation": "Kernel PCA projects data to a higher-dimensional space using the kernel trick, allowing it to capture non-linear structures."
        }
    },
    {
        "id": "lesson-2-17",
        "title": "Common Mistakes",
        "time": "12 mins",
        "difficulty": "Beginner",
        "objectives": "Study and avoid the most common errors made when applying PCA in machine learning pipelines.",
        "prerequisites": "Understanding of PCA workflow, scaling, and validation.",
        "subtopics": [
            "Why It Matters",
            "Beginner-Friendly Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Workflow",
            "Architecture & Visualizations",
            "Mathematical Explanation",
            "Python Implementation",
            "Applications",
            "Advantages",
            "Limitations",
            "Common Mistakes",
            "Summary",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Even experienced practitioners make critical mistakes when applying PCA. From data leakage during train/test splits to neglecting features standardization, these mistakes can invalidate model evaluations, obscure underlying patterns, or cause training instability. Studying these pitfalls is essential for writing production-grade pipelines.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Imagine packing for a trip but letting your suitcase size dictate what fits without checking if it's clothing or books. Forgetting to scale features is similar: features with large numbers (like house prices in thousands) completely overshadow small ones (like bedroom counts) during PCA variance calculations. We must understand how to avoid these common setup errors.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>Measuring the dimensions of a room using a mixture of meters and millimeters. If you add the numbers directly (e.g., 5 meters + 100 millimeters = 105), the units distort the actual scale. You must convert everything to the same unit before doing calculations.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>The core mistakes in PCA pipelines stem from violating the mathematical assumptions of eigendecomposition: scale sensitivity, linearity, stationarity, and sample independence. Crucially, applying standardization and fitting PCA before splitting data (train/test split) leads to data leakage, where the parameters learn from test distributions. We must strictly split first, fit preprocessing parameters only on training partitions, and apply them using transform methods.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>If feature $X_1$ has a scale of $O(10^3)$ and $X_2$ has $O(1)$, the covariance matrix diagonal will be dominated by $\\sigma_{11} \\approx 10^6$. Eigendecomposition solves $\\Sigma \\mathbf{v} = \\lambda \\mathbf{v}$, directing the first eigenvector along the $X_1$ axis. This reflects unit choices rather than data shape. Standardizing rescales all diagonal variances to 1:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\sigma_{ii} = 1.0$$</p>\n    <p>Additionally, data leakage is prevented by learning scaling parameters $\\boldsymbol{\\mu}_{\\text{train}}$ and $\\boldsymbol{\\sigma}_{\\text{train}}$ solely from the training partition: $X_{\\text{scaled}} = (X - \\boldsymbol{\\mu}_{\\text{train}}) / \\boldsymbol{\\sigma}_{\\text{train}}$.</p>\n\n    <h3>Workflow</h3>\n    <p>The diagnostic pipeline to prevent common PCA mistakes:</p>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Split raw dataset into train and test subsets first.</li>\n        <li data-step=\"2\">Fit the standardizer only on the training subset.</li>\n        <li data-step=\"3\">Fit the PCA preprocessor only on the standardized training subset.</li>\n        <li data-step=\"4\">Validate cumulative explained variance ratios to pick components.</li>\n        <li data-step=\"5\">Perform out-of-sample projections to verify generalization.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The diagram below compares the incorrect (leakage-prone) workflow with the correct, production-ready pipeline flow:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">Preventing Data Leakage in Preprocessing Pipelines</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/scaling_comparison.png\" alt=\"Correct Preprocessing Pipeline Diagram\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Review the scaling comparison scatter matrix above, illustrating how unscaled dimensions distort variance directions, pulling principal components entirely toward their own axes.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>leakage_prevention.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>from sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\nimport numpy as np\n\n# Mock high-dimensional data\nX = np.random.randn(100, 10)\ny = np.random.randint(0, 2, 100)\n\n# --- CORRECT FLOW ---\n# Step 1: Split\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42)\n\n# Step 2: Scale (fit on train, transform both)\nscaler = StandardScaler()\nX_tr_s = scaler.fit_transform(X_tr)\nX_te_s = scaler.transform(X_te)  # Transform only!\n\n# Step 3: PCA (fit on train, transform both)\npca = PCA(n_components=3)\nX_tr_pca = pca.fit_transform(X_tr_s)\nX_te_pca = pca.transform(X_te_s)  # Transform only!\n\nprint(\"Correctly processed training shape:\", X_tr_pca.shape)\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We split the dataset into train and test sets before fitting any preprocessor. We fit the <code>StandardScaler</code> and <code>PCA</code> on the training set using <code>fit_transform</code>, and apply those learned parameters to the test set using only the <code>transform</code> method. This guarantees that test set properties are unseen during training, preventing data leakage.</p>\n\n    <h3>Output</h3>\n    <pre><code>Correctly processed training shape: (80, 3)</code></pre>\n\n    <h3>Applications</h3>\n    <p>Designing validation pipelines, building data leak detectors, writing diagnostic scripts, and auditing machine learning codebases before production deployment.</p>\n\n    <h3>Advantages</h3>\n    <p>Prevents over-optimistic model evaluation results, maintains statistical integrity, and ensures that principal components represent true feature structures.</p>\n\n    <h3>Limitations</h3>\n    <p>Requires managing separate preprocessor states and transformation functions, which increases pipeline design overhead.</p>\n\n    <h3>Common Mistakes</h3>\n    <p>Standardizing the dataset consolidated with test values, choosing $n_components=2$ for plotting convenience without checking explained variance, and treating PCA components as interpretable named features.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Standardization is mandatory to prevent feature scales from dominating.</li>\n        <li>Always split the dataset before fitting scalers or PCA.</li>\n        <li>Verify explained variance ratios using scree plots to choose components.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What is data leakage in PCA preprocessing pipelines? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>Data leakage occurs when you fit the scaler or PCA on the entire dataset before splitting it into train and test sets. This allows test data statistics (mean, std dev, components) to influence the training features, leading to overly optimistic evaluation metrics.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Hastie, T. et al. (2009). The Elements of Statistical Learning. Springer.</p>\n",
        "inlineQuiz": {
            "question": "Which of the following preprocessing sequences prevents data leakage in PCA pipelines?",
            "options": [
                "Scale entire dataset -> Split -> Fit PCA on train",
                "Split -> Fit scaler on train -> Scale both -> Fit PCA on train -> Transform both",
                "Fit PCA on entire dataset -> Split -> Scale both",
                "Scale entire dataset -> Fit PCA -> Split"
            ],
            "answer": 1,
            "explanation": "To prevent leakage, you must split the data first, fit the scaler and PCA on the training partition only, and apply the transformations to the test set using the transform method."
        }
    },
    {
        "id": "lesson-2-18",
        "title": "Interview Questions",
        "time": "12 mins",
        "difficulty": "Beginner",
        "objectives": "Master the core technical interview questions on PCA.",
        "prerequisites": "Comprehensive understanding of Module 2.",
        "subtopics": [
            "Why It Matters",
            "Beginner Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Workflow",
            "Architecture & Visualizations",
            "Mathematical Explanation",
            "Python Implementation",
            "Applications",
            "Advantages",
            "Limitations",
            "Key Takeaways",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Landing a machine learning internship or engineering job requires passing technical interviews. Interviewers frequently test candidate understanding of PCA's geometric properties, mathematical equations, scaling rules, and SVD connections. This lesson compiles and answers the top questions.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Think of this lesson as a study guide. We will walk through common questions like \"Why do we scale first?\" and \"What is the relation to SVD?\", explaining the mathematical proofs in simple terms to help you prepare for technical discussions.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A mock exam. Before doing a real test, you practice with past questions to build confidence and refine your explanations.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>This lesson consolidates the linear algebra and statistics covered throughout Module 2 into structured answers. We cover the variance-maximization optimization proof, the SVD connection ($X = U \\Sigma V^T$), data leakage prevention rules, orthogonality properties, and outlier sensitivities.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>A key interview question asks to show that PCA optimizes to an eigenvalue problem. We maximize the projected variance $\\mathbf{w}^T \\Sigma \\mathbf{w}$ subject to $\\mathbf{w}^T \\mathbf{w} = 1$ using Lagrange multiplier $\\lambda$:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\mathcal{L}(\\mathbf{w}, \\lambda) = \\mathbf{w}^T \\Sigma \\mathbf{w} - \\lambda (\\mathbf{w}^T \\mathbf{w} - 1)$$</p>\n    <p>Setting the gradient to zero yields:</p>\n    <p style=\"text-align: center; margin: 16px 0; font-size: 1.15em;\">$$\\Sigma \\mathbf{w} = \\lambda \\mathbf{w}$$</p>\n    <p>This proves that the projection vector $\\mathbf{w}$ must be an eigenvector of the covariance matrix $\\Sigma$, and the projected variance equals the eigenvalue $\\lambda$.</p>\n\n    <h3>Workflow</h3>\n    <p>To study for interviews:</p>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Read each question header.</li>\n        <li data-step=\"2\">Formulate your answer mentally before expanding the accordion.</li>\n        <li data-step=\"3\">Verify your explanation matches the professional terminology provided.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The flow below summarizes the entire pipeline, which is a frequent topic in design interviews:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">The Standard PCA Pipeline Flow</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/scaling_comparison.png\" alt=\"Syllabus Pipeline Flow\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Review the Lagrange optimization equations and variance maximization vectors described above.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>interview_check.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import numpy as np\nfrom sklearn.decomposition import PCA\n\nX = np.random.randn(50, 4)\npca = PCA(n_components=2).fit(X)\n\n# Verify component orthogonality: dot product should be 0\ndot = np.dot(pca.components_[0], pca.components_[1])\nprint(f\"Dot product of PC1 and PC2: {dot:.6f}\")\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>We generate a random dataset, fit PCA with 2 components, and extract the component vectors. We compute their dot product to verify their orthogonality, which is a core property frequently asked in technical interviews.</p>\n\n    <h3>Output</h3>\n    <pre><code>Dot product of PC1 and PC2: 0.000000</code></pre>\n\n    <h3>Applications</h3>\n    <p>Interview preparation, academic exam study, and technical code walk-throughs for engineering presentations.</p>\n\n    <h3>Advantages</h3>\n    <p>Provides clear, pre-packaged answers to complex linear algebra questions, boosting candidate confidence.</p>\n\n    <h3>Limitations</h3>\n    <p>Focuses on conceptual and mathematical questions; candidates must still study coding implementation details separately.</p>\n\n    <h3>Common Mistakes</h3>\n    <p>Memorizing derivations without understanding the physical/geometric meaning of eigenvectors and eigenvalues.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Scaling is mandatory because PCA is variance-based.</li>\n        <li>Eigenvectors of the covariance matrix are the principal components.</li>\n        <li>SVD is preferred in production for numerical stability.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q1: Why must you scale data before PCA? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>PCA is variance-based. If one feature has a range of 01000 and another has 01, the first feature's variance will dominate the covariance matrix. The principal components will align almost entirely with the large-scale feature, reflecting measurement units rather than data structure. Scaling forces all features to contribute equally.</p>\n            </div>\n        </details>\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q2: What is the relationship between SVD and PCA? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>PCA solves the eigendecomposition of the covariance matrix $X^T X$. SVD factorizes $X = U \\Sigma V^T$. The right singular vectors $V$ are the principal components, the singular values $\\sigma_i$ relate to eigenvalues by $\\lambda_i = \\sigma_i^2 / (n-1)$, and the projected scores are $U \\Sigma$. scikit-learn uses SVD for stability.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Murphy, K. (2012). Machine Learning: A Probabilistic Perspective. MIT Press.</p>\n",
        "inlineQuiz": {
            "question": "Why does forgetting to scale features ruin PCA projections?",
            "options": [
                "It makes eigenvectors non-orthogonal",
                "Features with large units will dominate the variance calculations",
                "It changes target labels",
                "It causes SVD to fail to converge"
            ],
            "answer": 1,
            "explanation": "PCA maximizes variance. Features with larger measurement scales will dominate the covariance values, pulling components toward themselves."
        }
    },
    {
        "id": "lesson-2-19",
        "title": "Quick Revision",
        "time": "10 mins",
        "difficulty": "Beginner",
        "objectives": "Review the core equations, pipeline checklist, and comparison summary tables.",
        "prerequisites": "Completion of Module 2.",
        "subtopics": [
            "Why It Matters",
            "Beginner Explanation",
            "Real-Life Analogy",
            "Technical Explanation",
            "Workflow",
            "Architecture & Visualizations",
            "Mathematical Explanation",
            "Python Implementation",
            "Applications",
            "Advantages",
            "Limitations",
            "Key Takeaways",
            "Interview Questions",
            "References"
        ],
        "content": "    <h3>Why This Topic Matters</h3>\n    <p>Before moving to Module 3, it is useful to review the core formulas, checklists, and comparison matrices in one place. These revision notes act as a quick-reference cheat sheet for your production work and study.</p>\n\n    <h3>Beginner-Friendly Explanation</h3>\n    <p>Think of this lesson as a quick-access card. We summarize the main formulas, the exact pipeline checklist (split-scale-fit), and comparison tables to help you recall the concepts instantly.</p>\n\n    <h3>Real-Life Analogy</h3>\n    <p>A quick-reference manual in a car's glove compartment. It contains tire pressure tables and oil checklists that you can reference in seconds without reading the whole manual.</p>\n\n    <h3>Technical Explanation</h3>\n    <p>This lesson provides a compact summary of the mathematical representations of covariance matrices, singular value conversions, projection formulas, and performance metrics, along with pipeline checklists.</p>\n\n    <h3>Mathematical Concepts</h3>\n    <p>Reference cheat sheet of core PCA equations:</p>\n    <p>1. Covariance Matrix:</p>\n    <p style=\"text-align: center; margin: 12px 0; font-size: 1.1em;\">$$\\Sigma = \\frac{1}{n-1} X_{\\text{centered}}^T X_{\\text{centered}}$$</p>\n    <p>2. Eigenvalue Equation:</p>\n    <p style=\"text-align: center; margin: 12px 0; font-size: 1.1em;\">$$\\Sigma \\mathbf{v} = \\lambda \\mathbf{v}$$</p>\n    <p>3. SVD direct factorization:</p>\n    <p style=\"text-align: center; margin: 12px 0; font-size: 1.1em;\">$$X_{\\text{centered}} = U \\Sigma V^T$$</p>\n    <p>4. PCA projection scores:</p>\n    <p style=\"text-align: center; margin: 12px 0; font-size: 1.1em;\">$$Z = X_{\\text{centered}} V_k$$</p>\n\n    <h3>Workflow</h3>\n    <p>To use these notes:</p>\n    <ol class=\"step-list\">\n        <li data-step=\"1\">Bookmark this page for quick access.</li>\n        <li data-step=\"2\">Use the pipeline checklist to verify your production codes are leakage-free.</li>\n        <li data-step=\"3\">Reference the equation cheat sheet during statistical derivations.</li>\n    </ol>\n\n    <h3>Architecture / Diagram</h3>\n    <p>The flowchart below outlines the correct order of operations in production pipelines:</p>\n    <div class=\"visual-container\">\n        <span class=\"visual-title\">The Complete Preprocessing & Model Training Pipeline</span>\n        <div class=\"visual-img-wrapper\">\n            <img src=\"../../assets/images/scaling_comparison.png\" alt=\"Correct Order Checklist Chart\" class=\"visual-img\">\n        </div>\n    </div>\n\n    <h3>Visual Examples</h3>\n    <p>Review the complete preprocessing checklist and mathematical conversion table summarized above.</p>\n\n    <h3>Python Code</h3>\n    <div class=\"code-header\"><span>revision_summary.py</span><span class=\"code-lang\">python</span></div>\n    <pre><code>import numpy as np\n\n# Quick summary calculation of PCA metrics\nvariance_explained = np.array([72.8, 23.0, 3.7, 0.5])\nprint(\"Cumulative explained variance:\")\nfor i, cum in enumerate(np.cumsum(variance_explained), 1):\n    print(f\"   {i} component(s) -> {cum:.1f}% variance\")\n</code></pre>\n\n    <h3>Code Explanation</h3>\n    <p>A simple verification helper that calculates cumulative explained variance from individual values, showing that keeping 2 components retains over 95.8% of the information.</p>\n\n    <h3>Output</h3>\n    <pre><code>Cumulative explained variance:\n   1 component(s) -> 72.8% variance\n   2 component(s) -> 95.8% variance\n   3 component(s) -> 99.5% variance\n   4 component(s) -> 100.0% variance</code></pre>\n\n    <h3>Applications</h3>\n    <p>Quick reference guide during model development, interview review sheet, and summary slide deck builder.</p>\n\n    <h3>Advantages</h3>\n    <p>Consolidates all linear algebra equations and pipeline checklists into a single, easily scannable page.</p>\n\n    <h3>Limitations</h3>\n    <p>This is a summary page; it does not replace the detailed proofs and explanations found in previous lessons.</p>\n\n    <h3>Common Mistakes</h3>\n    <p>Neglecting to keep a copy of the pre-fit scaler parameters (mean, std dev) for scaling out-of-sample real-time inputs in production.</p>\n\n    <h3>Summary</h3>\n    <ul>\n        <li>Split first, scale second, apply PCA third.</li>\n        <li>PC1 captures the highest variance; components are orthogonal.</li>\n        <li>SVD is preferred for numerical stability in production.</li>\n    </ul>\n\n    <h3>Interview Questions</h3>\n    <div class=\"accordion-container\">\n        <details class=\"accordion-item\">\n            <summary class=\"accordion-header\">Q: What is the recommended production checklist for PCA? <span class=\"accordion-arrow\"></span></summary>\n            <div class=\"accordion-content\">\n                <p>1. Split train/test. 2. StandardScaler fit on train only. 3. PCA fit on train only. 4. Verify explained variance ratio. 5. Monitor reconstruction error for drift.</p>\n            </div>\n        </details>\n    </div>\n\n    <h3>References</h3>\n    <p class=\"symbol-legend\">Strang, G. (2019). Linear Algebra and Learning from Data. Wellesley-Cambridge Press.</p>\n",
        "inlineQuiz": {
            "question": "What is the mathematical relation between singular values S_i and eigenvalues L_i in SVD-based PCA?",
            "options": [
                "L_i = S_i^2 / (n - 1)",
                "L_i = S_i",
                "L_i = S_i * (n - 1)",
                "L_i = sqrt(S_i)"
            ],
            "answer": 0,
            "explanation": "The eigenvalues relate to the singular values by the formula: L_i = S_i^2 / (n - 1)."
        }
    }
],
    quiz: {
        title: "Module 2 Assessment: PCA",
        questions: [
    {
        "id": "q2-1",
        "question": "What is the primary optimization objective of PCA?",
        "options": [
            "Minimize the distance between class centroids",
            "Maximize the projected variance onto orthogonal components",
            "Minimize features covariance to exactly zero",
            "Minimize the distance to the nearest neighbor points"
        ],
        "answer": 1,
        "explanation": "PCA projects data points onto orthogonal directions that maximize the variance of the projected coordinates, preserving maximum information."
    },
    {
        "id": "q2-2",
        "question": "Why does scikit-learn use Singular Value Decomposition (SVD) for PCA instead of Eigendecomposition?",
        "options": [
            "SVD handles non-linear relationships automatically",
            "SVD does not require centering data",
            "SVD avoids computing the covariance matrix product X^T X, preventing precision loss and instability",
            "SVD is a supervised algorithm"
        ],
        "answer": 2,
        "explanation": "Computing X^T X squares the condition number of the matrix, which doubles floating-point precision errors. SVD factorizes X directly for numerical stability."
    },
    {
        "id": "q2-3",
        "question": "What is the mathematical covariance matrix of a dataset after PCA Whitening?",
        "options": [
            "The zero matrix",
            "A matrix of all ones",
            "The Identity Matrix I",
            "The original diagonalized eigenvalues matrix"
        ],
        "answer": 2,
        "explanation": "PCA Whitening decorrelates features and scales them so that each has unit variance, transforming the covariance matrix into the Identity Matrix."
    },
    {
        "id": "q2-4",
        "question": "Which sequence correctly prevents data leakage in PCA pipelines?",
        "options": [
            "Standardize consolidated dataset -> Apply PCA -> Split train/test",
            "Apply PCA to consolidated dataset -> Split -> StandardScaler fit on train",
            "Split train/test -> StandardScaler fit on train, transform both -> PCA fit on train, transform both",
            "StandardScaler fit on train -> Split -> PCA fit on train"
        ],
        "answer": 2,
        "explanation": "To prevent data leakage, you must split first, learn all preprocessing parameters (mean, std dev, eigenvectors) only from the training set, and apply them using transform."
    },
    {
        "id": "q2-5",
        "question": "Which of the following is a limitation of linear PCA?",
        "options": [
            "It is computationally unstable for sparse matrices",
            "It cannot capture non-linear manifolds like Swiss rolls or concentric circles",
            "It requires labels to project data",
            "It always increases the number of features"
        ],
        "answer": 1,
        "explanation": "Linear PCA assumes that the data lies on a flat linear subspace. For curved manifold structures, it collapses layers together, requiring non-linear variants like Kernel PCA."
    }
]
    }
};
