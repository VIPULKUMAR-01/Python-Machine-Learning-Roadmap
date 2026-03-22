const CHAPTERS = [
  {
    id: "ch0",
    num: "00",
    title: "Mindset + Setup",
    time: "1 week",
    phase: "foundation",
    phaseLabel: "Foundation",
    accent: "#7C6FF7",
    tag: "Non-negotiable",
    intro: "Before a single line of code — this is the chapter most people skip, and why most people quit.",
    sections: [
      {
        label: "Core Principles",
        topics: [
          { text: "ML is math + logic + code. Not magic, not a shortcut.", subs: [] },
          { text: "Projects on GitHub beat certificates on LinkedIn", subs: [] },
          { text: "Consistency at 2 hrs/day beats cramming weekends", subs: [] },
          { text: "Build to solve real problems — not to 'complete the course'", subs: [] },
        ]
      },
      {
        label: "Environment Setup",
        topics: [
          { text: "Python 3.11 + VS Code + Git installed", subs: [] },
          { text: "Google Colab for GPU access (free)", subs: [] },
          { text: "Kaggle account created — your future competition arena", subs: [] },
          { text: "GitHub profile setup — this is your portfolio", subs: [] },
        ]
      }
    ],
    projects: [
      {
        name: "Personal learning tracker",
        desc: "Build a Python script that logs daily study hours to a CSV and prints a weekly summary. Forces you to use Python from Day 1 for something personal and useful.",
        tags: ["Python basics", "File I/O", "Day 1"]
      },
      {
        name: "GitHub portfolio setup",
        desc: "Create a well-structured GitHub profile with a README, pinned repos, and an 'About me' that positions you as an ML engineer building real solutions. Recruiters check this first.",
        tags: ["Git", "Portfolio", "Career"]
      }
    ],
    resources: [
      { text: "cs50.harvard.edu/python — Harvard CS50P, best free project-based Python starter", url: "https://cs50.harvard.edu/python" },
      { text: "TechWorld with Nana — Git for Beginners (YouTube, free)", url: null },
    ]
  },
  {
    id: "ch1",
    num: "01",
    title: "Python Foundations",
    time: "3 weeks",
    phase: "foundation",
    phaseLabel: "Foundation",
    accent: "#7C6FF7",
    tag: "Already started",
    intro: "The syntax is secondary. The goal here is to think like a programmer — using Python as the language, real problems as the driver.",
    sections: [
      {
        label: "1.1 — Core Python",
        topics: [
          { text: "Variables, data types, type conversion", subs: [] },
          { text: "Conditions (if/elif/else), loops (for/while)", subs: [] },
          { text: "Functions — args, *args, **kwargs, return values", subs: [] },
          { text: "Lists, tuples, dicts, sets — when to use which", subs: [] },
          { text: "List comprehensions — Python's most-used trick", subs: [] },
          { text: "File handling — read/write CSV, JSON", subs: [] },
        ]
      },
      {
        label: "1.2 — OOP Basics",
        topics: [
          { text: "Classes and objects — what they actually are", subs: [] },
          { text: "__init__, self, methods", subs: [] },
          { text: "Inheritance — why sklearn models all share the same API", subs: [] },
        ]
      },
      {
        label: "1.3 — Data Libraries",
        topics: [
          { text: "NumPy — arrays, vectorized math, broadcasting", subs: ["np.array, reshape, slicing, dot product", "Broadcasting rules — the hardest numpy concept"] },
          { text: "Pandas — the most important ML library after numpy", subs: ["DataFrame, Series, read_csv, groupby, merge, loc/iloc", "apply, map, lambda functions on columns"] },
          { text: "Matplotlib + Seaborn — visualising everything", subs: ["line, bar, scatter, histogram, heatmap, pairplot"] },
        ]
      }
    ],
    projects: [
      {
        name: "Mandi price tracker for farmers",
        desc: "Fetch daily crop mandi prices from data.gov.in API, store in CSV, and generate a weekly trend chart. Real utility — helps farmers decide when to sell. Covers API calls, file I/O, pandas, matplotlib.",
        tags: ["Pandas", "Matplotlib", "Real-world", "Impact"]
      },
      {
        name: "Air quality analysis — top 10 Indian cities",
        desc: "Download PM2.5 + AQI data (Kaggle/CPCB), use NumPy + Pandas to find worst hours, days, and seasons. Visualise with Seaborn heatmaps. Your first real EDA — messy data, real insights.",
        tags: ["NumPy", "Seaborn", "EDA preview"]
      }
    ],
    resources: [
      { text: "cs50.harvard.edu/python — best free project-based Python course", url: "https://cs50.harvard.edu/python" },
      { text: "kaggle.com/learn — Pandas micro-course (free, interactive)", url: "https://kaggle.com/learn" },
      { text: "YouTube: Keith Galli — Complete Pandas Tutorial (real datasets)", url: null },
      { text: "futurecoder.io — interactive Python in browser, zero setup", url: "https://futurecoder.io" },
    ]
  },
  {
    id: "ch2",
    num: "02",
    title: "Math for ML — only what you actually need",
    time: "3 weeks (parallel with Ch.01)",
    phase: "data",
    phaseLabel: "Data",
    accent: "#2CC98B",
    tag: "Intuition only — no proofs",
    intro: "You don't need a math degree. You need intuition for why algorithms work. These are the only math concepts that actually appear in ML practice.",
    sections: [
      {
        label: "2.1 — Linear Algebra",
        topics: [
          { text: "Vectors — what they represent in ML (a data point is a vector)", subs: [] },
          { text: "Matrix multiplication — why neural networks are just matrix math", subs: [] },
          { text: "Dot product, transpose, inverse (conceptual)", subs: [] },
          { text: "Eigenvalues / PCA — intuition only", subs: [] },
        ]
      },
      {
        label: "2.2 — Statistics + Probability",
        topics: [
          { text: "Mean, median, mode, variance, standard deviation", subs: [] },
          { text: "Distributions — normal, binomial, Poisson", subs: [] },
          { text: "Probability basics — conditional probability, Bayes theorem", subs: [] },
          { text: "Correlation vs causation — the most important concept in data", subs: [] },
        ]
      },
      {
        label: "2.3 — Calculus (light)",
        topics: [
          { text: "Derivatives — 'rate of change' is all you need to know", subs: [] },
          { text: "Gradient descent — rolling a ball downhill on a loss surface", subs: [] },
          { text: "Chain rule — why backpropagation works", subs: [] },
        ]
      }
    ],
    projects: [
      {
        name: "Gradient descent visualiser from scratch",
        desc: "Build gradient descent using only NumPy — no sklearn. Plot the loss curve decreasing with each iteration. Try different learning rates and see what happens. Makes the math click like nothing else.",
        tags: ["NumPy", "Calculus intuition", "From scratch"]
      },
      {
        name: "Statistical analysis of NFHS-5 health data",
        desc: "Download India's National Family Health Survey data. Use stats to answer: which districts have worst child malnutrition? What correlates with it? Covers distributions, correlation, and real social impact.",
        tags: ["Statistics", "Correlation", "Social impact"]
      }
    ],
    resources: [
      { text: "YouTube: 3Blue1Brown — Essence of Linear Algebra (visual, life-changing)", url: null },
      { text: "YouTube: 3Blue1Brown — Essence of Calculus (stunning visuals)", url: null },
      { text: "YouTube: StatQuest with Josh Starmer — Statistics (essential channel)", url: null },
      { text: "betterexplained.com — intuitive math, no jargon", url: "https://betterexplained.com" },
    ]
  },
  {
    id: "ch3",
    num: "03",
    title: "Data Analysis + EDA",
    time: "3 weeks",
    phase: "data",
    phaseLabel: "Data",
    accent: "#2CC98B",
    tag: "80% of real ML work",
    intro: "Exploratory Data Analysis is where the actual insights live. 80% of time in industry is spent here — not training models. Master this, and you're already ahead of most.",
    sections: [
      {
        label: "3.1 — Data Cleaning",
        topics: [
          { text: "Missing values — drop vs impute vs flag", subs: [] },
          { text: "Outlier detection and treatment", subs: [] },
          { text: "Duplicate rows, inconsistent categories", subs: [] },
          { text: "String cleaning (regex basics)", subs: [] },
        ]
      },
      {
        label: "3.2 — Feature Engineering",
        topics: [
          { text: "Encoding categorical variables — one-hot, label, target encoding", subs: [] },
          { text: "Feature scaling — StandardScaler vs MinMaxScaler", subs: [] },
          { text: "Creating new features from existing ones (interaction terms)", subs: [] },
          { text: "Target leakage — the silent killer of ML models", subs: [] },
        ]
      },
      {
        label: "3.3 — EDA Workflow",
        topics: [
          { text: "Univariate, bivariate, multivariate analysis", subs: [] },
          { text: "Correlation matrix + heatmaps", subs: [] },
          { text: "Pairplots for quick multi-feature overview", subs: [] },
          { text: "Telling a story with data — turning EDA into insights", subs: [] },
        ]
      }
    ],
    projects: [
      {
        name: "School dropout EDA — Madhya Pradesh",
        desc: "Use UDISE+ open data to analyse district-wise dropout rates in MP. Clean the messy government dataset, find the top predictors, create a story-driven report with charts. Real data, real problem, real insight.",
        tags: ["EDA", "Data cleaning", "Social impact", "MP data"]
      },
      {
        name: "IPL player performance analyser",
        desc: "Use the Kaggle IPL dataset. Engineer features like 'runs per ball under pressure,' find which stats best predict match winners. Feature engineering on sports data — clean, fun, and shareable on GitHub.",
        tags: ["Feature engineering", "Pandas", "Portfolio-worthy"]
      }
    ],
    resources: [
      { text: "kaggle.com — read top EDA notebooks on any dataset", url: "https://kaggle.com" },
      { text: "YouTube: Krish Naik — EDA playlist (free, practical)", url: null },
      { text: "medium.com — 'A Complete Guide to Feature Engineering' by Will Koehrsen", url: null },
    ]
  },
  {
    id: "ch4",
    num: "04",
    title: "Core ML Algorithms",
    time: "7 weeks",
    phase: "ml",
    phaseLabel: "ML Core",
    accent: "#F06A3A",
    tag: "Biggest chapter",
    intro: "This is the heart of classical machine learning. Master these algorithms — not just the API calls, but the intuition behind why each one works and when to use it.",
    sections: [
      {
        label: "4.1 — Supervised: Regression",
        topics: [
          { text: "Linear Regression — the foundation of everything", subs: ["Ordinary Least Squares, cost function, assumptions"] },
          { text: "Polynomial Regression, Ridge, Lasso", subs: ["Regularization — what L1 and L2 actually do to weights"] },
        ]
      },
      {
        label: "4.2 — Supervised: Classification",
        topics: [
          { text: "Logistic Regression — classification despite the name", subs: [] },
          { text: "K-Nearest Neighbors — intuitive but slow at scale", subs: [] },
          { text: "Decision Trees — powerful but overfit easily", subs: [] },
          { text: "Random Forest — ensemble of trees, industry workhorse", subs: [] },
          { text: "XGBoost / LightGBM — wins most Kaggle competitions", subs: ["Boosting vs bagging — critical conceptual difference"] },
          { text: "SVM — powerful for high-dimensional data", subs: [] },
          { text: "Naive Bayes — text classification king", subs: [] },
        ]
      },
      {
        label: "4.3 — Unsupervised",
        topics: [
          { text: "K-Means clustering — customer segmentation", subs: [] },
          { text: "Hierarchical clustering — dendrograms", subs: [] },
          { text: "DBSCAN — finds clusters of any shape", subs: [] },
          { text: "PCA — dimensionality reduction intuition", subs: [] },
        ]
      },
      {
        label: "4.4 — Must-Know Concepts",
        topics: [
          { text: "Bias vs Variance tradeoff — the fundamental tension in ML", subs: [] },
          { text: "Overfitting + Underfitting — diagnosing and fixing", subs: [] },
          { text: "When to use which algorithm — decision framework", subs: [] },
          { text: "Imbalanced datasets — SMOTE, class weights, threshold tuning", subs: [] },
        ]
      }
    ],
    projects: [
      {
        name: "Crop yield prediction for Indian agriculture",
        desc: "Use soil pH, rainfall, temperature, and fertilizer data to predict yield per hectare. Compare Linear Regression vs Random Forest vs XGBoost. Real stakes — wrong predictions mean food insecurity.",
        tags: ["Regression", "XGBoost", "Agriculture", "Impact"]
      },
      {
        name: "Disease risk predictor for rural health workers",
        desc: "Build a diabetes/hypertension risk classifier from NFHS-5 data. Deploy as a simple offline HTML page. ASHA workers can enter 5 values and get a risk score — with SHAP explanations so workers understand why.",
        tags: ["Classification", "Healthcare", "SHAP", "Offline app"]
      },
      {
        name: "Customer segmentation for small business",
        desc: "Take a retail transactions dataset. Use K-Means to segment customers into 4–6 clusters. For each cluster, write a 'who they are + what to offer them' summary. Unsupervised learning with a real business output.",
        tags: ["K-Means", "Unsupervised", "Business impact"]
      },
      {
        name: "Loan default prediction (bias-audited)",
        desc: "Train XGBoost on loan data, then use Fairlearn to check if the model discriminates by gender or location. Fix the bias. This separates responsible ML engineers from the rest.",
        tags: ["XGBoost", "Fairlearn", "Ethics", "Responsible AI"]
      }
    ],
    resources: [
      { text: "scikit-learn.org/stable/user_guide — official, best ML API reference", url: "https://scikit-learn.org/stable/user_guide" },
      { text: "YouTube: StatQuest — every algorithm explained visually (essential)", url: null },
      { text: "fast.ai Part 1 — practical ML, project-first approach (free)", url: "https://fast.ai" },
      { text: "kaggle.com/learn — Intro to ML + Intermediate ML (free, hands-on)", url: "https://kaggle.com/learn" },
    ]
  },
  {
    id: "ch5",
    num: "05",
    title: "Model Evaluation + Optimization",
    time: "2 weeks",
    phase: "ml",
    phaseLabel: "ML Core",
    accent: "#F06A3A",
    tag: "Separates amateurs from pros",
    intro: "A model with 99% accuracy that fails on real data is worthless. This chapter is about understanding what your model actually learned, and making it better.",
    sections: [
      {
        label: "5.1 — Evaluation Metrics",
        topics: [
          { text: "Train / val / test split — why you need 3 sets, not 2", subs: [] },
          { text: "Cross-validation — k-fold, stratified k-fold", subs: [] },
          { text: "Confusion matrix — TP, TN, FP, FN", subs: [] },
          { text: "Precision, Recall, F1 — when each one matters", subs: ["In a cancer detector, missing a case (FN) is worse than a false alarm (FP)"] },
          { text: "ROC-AUC — threshold-independent performance", subs: [] },
          { text: "RMSE, MAE, R² for regression problems", subs: [] },
        ]
      },
      {
        label: "5.2 — Hyperparameter Tuning",
        topics: [
          { text: "GridSearchCV — exhaustive but slow", subs: [] },
          { text: "RandomizedSearchCV — smarter, faster", subs: [] },
          { text: "Optuna — Bayesian optimization (2025 standard)", subs: [] },
        ]
      },
      {
        label: "5.3 — Model Explainability",
        topics: [
          { text: "SHAP values — why did the model make this prediction?", subs: [] },
          { text: "Feature importance plots", subs: [] },
          { text: "LIME — local interpretable model explanations", subs: [] },
        ]
      }
    ],
    projects: [
      {
        name: "Model audit — find why your Chapter 04 model is wrong",
        desc: "Take your crop yield or disease predictor. Add SHAP explanations, plot the confusion matrix, and write a 1-page 'model card' explaining what it gets right, wrong, and who it might harm. Industry standard practice.",
        tags: ["SHAP", "Model card", "Responsible AI"]
      },
      {
        name: "Hyperparameter hunt with Optuna",
        desc: "Use Optuna to auto-tune an XGBoost model. Visualise the hyperparameter search process. Compare default vs tuned performance. Shows you understand model optimization, not just model training.",
        tags: ["Optuna", "XGBoost", "Optimization"]
      }
    ],
    resources: [
      { text: "shap.readthedocs.io — official SHAP docs (free)", url: "https://shap.readthedocs.io" },
      { text: "optuna.org — Optuna docs + tutorials (free)", url: "https://optuna.org" },
      { text: "YouTube: StatQuest — ROC and AUC clearly explained", url: null },
    ]
  },
  {
    id: "ch6",
    num: "06",
    title: "Deep Learning + NLP",
    time: "6 weeks",
    phase: "deep",
    phaseLabel: "Deep Learning",
    accent: "#3A9EF0",
    tag: "PyTorch standard",
    intro: "Neural networks, computer vision, natural language processing. This is where ML becomes genuinely powerful — and where unsolved problems in Indian languages are waiting for you.",
    sections: [
      {
        label: "6.1 — Neural Network Foundations",
        topics: [
          { text: "Perceptron → multi-layer network — build intuition first", subs: [] },
          { text: "Activation functions — ReLU, sigmoid, tanh, why they matter", subs: [] },
          { text: "Backpropagation — how networks actually learn", subs: [] },
          { text: "Optimizers — SGD, Adam, AdamW", subs: [] },
          { text: "Batch normalisation, Dropout", subs: [] },
          { text: "PyTorch basics — tensors, autograd, training loop", subs: [] },
        ]
      },
      {
        label: "6.2 — CNNs + Computer Vision",
        topics: [
          { text: "Convolutions — why they work for images", subs: [] },
          { text: "Transfer learning with ResNet / EfficientNet", subs: [] },
          { text: "Object detection — YOLO basics", subs: [] },
          { text: "Data augmentation — making small datasets work", subs: [] },
        ]
      },
      {
        label: "6.3 — NLP + Sequence Models",
        topics: [
          { text: "Text preprocessing, tokenisation, TF-IDF", subs: [] },
          { text: "Word embeddings — Word2Vec, GloVe", subs: [] },
          { text: "RNNs, LSTMs — sequence modelling, time series", subs: [] },
          { text: "BERT + HuggingFace — pre-trained NLP (modern standard)", subs: [] },
        ]
      }
    ],
    projects: [
      {
        name: "Plant disease detector — WhatsApp bot",
        desc: "Train EfficientNet on PlantVillage dataset (54 plant diseases). Deploy as a Flask API. Connect to Twilio WhatsApp API. Farmer sends a leaf photo, gets 'Bacterial Blight — spray Streptocycline.' Real CV + real deployment + real impact.",
        tags: ["CNN", "Transfer learning", "Agriculture", "WhatsApp API"]
      },
      {
        name: "Fake news detector for Hindi WhatsApp",
        desc: "Fine-tune mBERT or IndicBERT on Hindi fake news data. Build a simple web UI where anyone can paste a forward and get a real/fake score. Massive need — misinformation in regional languages is critically underaddressed.",
        tags: ["BERT", "NLP", "Hindi", "Social impact"]
      },
      {
        name: "Dengue outbreak forecasting — MP districts",
        desc: "Use LSTM on historical dengue case counts + IMD rainfall data to forecast next 4-week outbreak risk by district. Districts with predicted spikes get an alert flag. Time series + health impact + government data.",
        tags: ["LSTM", "Time series", "Public health", "MP data"]
      }
    ],
    resources: [
      { text: "fast.ai — Practical Deep Learning for Coders (free, best DL course)", url: "https://fast.ai" },
      { text: "YouTube: Andrej Karpathy — Neural Networks Zero to Hero (free, essential)", url: null },
      { text: "d2l.ai — Dive into Deep Learning (free interactive book)", url: "https://d2l.ai" },
      { text: "huggingface.co/learn — NLP course (free, state of the art)", url: "https://huggingface.co/learn" },
    ]
  },
  {
    id: "ch7",
    num: "07",
    title: "LLMs + AI Frontier",
    time: "4 weeks",
    phase: "frontier",
    phaseLabel: "AI Frontier",
    accent: "#E8B84B",
    tag: "Fastest growing skill 2025",
    intro: "The architecture behind GPT, the skill gap that's widening every month. Understanding transformers and building LLM-powered products is what separates 2025 engineers from 2019 ones.",
    sections: [
      {
        label: "7.1 — Transformers + Attention",
        topics: [
          { text: "Self-attention mechanism — how tokens 'look' at each other", subs: [] },
          { text: "Transformer architecture — encoder, decoder, encoder-decoder", subs: [] },
          { text: "Positional encoding, multi-head attention", subs: [] },
          { text: "Build a tiny GPT from scratch (Karpathy tutorial)", subs: [] },
        ]
      },
      {
        label: "7.2 — LLM Applications + RAG",
        topics: [
          { text: "Prompt engineering — system prompts, few-shot, chain-of-thought", subs: [] },
          { text: "RAG — retrieval augmented generation, vector databases", subs: ["Embeddings → FAISS / Chroma → retrieval → generation"] },
          { text: "LangChain / LlamaIndex — building LLM pipelines", subs: [] },
        ]
      },
      {
        label: "7.3 — Fine-Tuning Open Models",
        topics: [
          { text: "LoRA / QLoRA — fine-tuning on free GPUs", subs: [] },
          { text: "HuggingFace PEFT — the standard fine-tuning library", subs: [] },
          { text: "Llama-3, Mistral, Gemma — open models to know", subs: [] },
        ]
      }
    ],
    projects: [
      {
        name: "Legal aid chatbot for rural land rights (RAG)",
        desc: "Scrape or download MP land rights and tenancy laws. Build a RAG pipeline with Llama-3 + FAISS. User asks 'can my landlord evict me?' — gets a cited, accurate answer from the actual law. Solves real access-to-justice gap.",
        tags: ["RAG", "LlamaIndex", "Legal access", "Impact"]
      },
      {
        name: "Fine-tune Mistral for Hindi medical triage",
        desc: "Use QLoRA on Colab (free GPU) to fine-tune Mistral-7B on a Hindi medical Q&A dataset. ASHA workers ask symptoms in Hindi and get first-response guidance. Fine-tuning a 7B LLM on a free GPU — headline-worthy project.",
        tags: ["LoRA", "Fine-tuning", "Hindi", "Healthcare"]
      }
    ],
    resources: [
      { text: "YouTube: Andrej Karpathy — 'Let's build GPT' (free, 2h, life-changing)", url: null },
      { text: "jalammar.github.io — The Illustrated Transformer (free, visual)", url: "https://jalammar.github.io/illustrated-transformer" },
      { text: "deeplearning.ai/short-courses — LangChain, RAG (free short courses)", url: "https://deeplearning.ai/short-courses" },
      { text: "unsloth.ai — fastest free fine-tuning (Colab notebooks ready)", url: "https://unsloth.ai" },
    ]
  },
  {
    id: "ch8",
    num: "08",
    title: "Deploy + SQL + Git + Get Hired",
    time: "4 weeks",
    phase: "deploy",
    phaseLabel: "Deploy",
    accent: "#E85D5D",
    tag: "Final chapter",
    intro: "A model that doesn't ship doesn't help anyone. This chapter turns your models into real products, prepares you for interviews, and closes the loop from learner to engineer.",
    sections: [
      {
        label: "8.1 — SQL (non-negotiable for jobs)",
        topics: [
          { text: "SELECT, WHERE, GROUP BY, HAVING, ORDER BY", subs: [] },
          { text: "JOINs — INNER, LEFT, RIGHT, FULL OUTER", subs: [] },
          { text: "Window functions — ROW_NUMBER, RANK, LAG, LEAD", subs: [] },
          { text: "Subqueries and CTEs", subs: [] },
        ]
      },
      {
        label: "8.2 — Git + MLOps Basics",
        topics: [
          { text: "Git — commit, branch, merge, pull request", subs: [] },
          { text: "GitHub Actions — basic CI for ML projects", subs: [] },
          { text: "Docker basics — containerise your model", subs: [] },
          { text: "Model monitoring — EvidentlyAI for data drift", subs: [] },
        ]
      },
      {
        label: "8.3 — Deployment Stack",
        topics: [
          { text: "FastAPI — serve your model as a REST API", subs: [] },
          { text: "Streamlit — ML demo apps in 30 lines of code", subs: [] },
          { text: "HuggingFace Spaces — free public deployment", subs: [] },
          { text: "Render / Railway — free backend hosting", subs: [] },
        ]
      },
      {
        label: "8.4 — Interview Prep",
        topics: [
          { text: "ML theory questions — bias-variance, overfitting, metrics", subs: [] },
          { text: "SQL coding rounds — 30 problems on Mode / LeetCode", subs: [] },
          { text: "Case studies — 'design a recommendation system for Swiggy'", subs: [] },
          { text: "System design basics — how would you scale your model?", subs: [] },
          { text: "Portfolio walkthrough — can you explain your projects clearly?", subs: [] },
        ]
      }
    ],
    projects: [
      {
        name: "End-to-end ML pipeline with auto-retraining",
        desc: "Take your best model from earlier chapters. Build a full pipeline: data ingestion → training → evaluation → FastAPI endpoint → GitHub Actions CI that retrains weekly. This is a production ML system. This is what gets you hired.",
        tags: ["FastAPI", "Docker", "CI/CD", "Portfolio centerpiece"]
      },
      {
        name: "Government scheme eligibility checker",
        desc: "Streamlit app where a citizen enters their details (income, caste, land holding, state) and gets all government schemes they qualify for, with links to apply. RAG over scheme PDFs + Streamlit + HuggingFace Spaces. Live, public, useful.",
        tags: ["Streamlit", "RAG", "Social impact", "Live app"]
      }
    ],
    resources: [
      { text: "mode.com/sql-tutorial — free interactive SQL (best practice)", url: "https://mode.com/sql-tutorial" },
      { text: "fastapi.tiangolo.com — official docs (free)", url: "https://fastapi.tiangolo.com" },
      { text: "evidentlyai.com — model monitoring (free tier)", url: "https://evidentlyai.com" },
      { text: "YouTube: Patrick Loeber — FastAPI + ML deployment (free)", url: null },
    ]
  }
];

const PHASE_COLORS = {
  foundation: "#7C6FF7",
  data: "#2CC98B",
  ml: "#F06A3A",
  deep: "#3A9EF0",
  frontier: "#E8B84B",
  deploy: "#E85D5D"
};
