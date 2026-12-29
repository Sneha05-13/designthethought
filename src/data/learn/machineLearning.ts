import { LearnSubject } from "./types";

export const machineLearningSubject: LearnSubject = {
  slug: "machine-learning",
  title: "Machine Learning Engineering & Statistical Foundations",
  shortTitle: "Machine Learning",
  domain: "Artificial Intelligence & Data",
  tagline: "Understand how computers spot patterns in data, fix their own mistakes, and make useful predictions.",
  description: "A friendly, step-by-step guide to how Machine Learning actually works. Learn how models improve through trial and error (Gradient Descent), compare core algorithms, prepare messy datasets, measure real accuracy, and stop models from memorizing noise.",
  kicker: "Algorithms & Intelligence",
  accentColor: "border-l-purple-600 dark:border-l-purple-400",
  badge: "Primary Guide",
  estimatedPace: "~16 min reading · 6 Chapters (Self-paced practice optional)",
  totalChapters: 6,
  whatYouWillLearn: [
    "Why traditional step-by-step code breaks down on messy tasks, and how Machine Learning learns from examples instead",
    "How models make guesses, measure mistakes (Loss Functions), and adjust themselves step by step (Gradient Descent)",
    "The difference between Supervised, Unsupervised, and Reinforcement Learning",
    "Everyday algorithms: Linear Regression, Logistic Regression, Decision Trees, Random Forests, and K-Means",
    "How to clean messy real-world data—filling blanks, encoding text, and scaling numbers fairly",
    "Why simple accuracy can fool you, and when to use Precision, Recall, F1-Score, and cross-validation",
    "How to spot and fix Underfitting (too simple) and Overfitting (memorizing noise) with L1 and L2 Regularization",
  ],
  prerequisites: [
    "Basic Python skills (variables, loops, lists, and functions)",
    "High school algebra (plotting a straight line like `y = mx + b`)",
    "Basic familiarity with averages, percentages, and spread of numbers",
  ],
  realWorldApplications: [
    {
      domain: "Credit Card Fraud Detection",
      application: "Every time you tap your credit card, a Machine Learning model checks location, amount, and spending habits in under 10 milliseconds to decide whether the charge is really yours or likely stolen.",
    },
    {
      domain: "Streaming & Shopping Recommendations",
      application: "Apps like Spotify, YouTube, and Netflix compare what millions of similar users watched or skipped to suggest songs or shows you will likely enjoy next.",
    },
    {
      domain: "Medical Scan Screening",
      application: "Hospitals use trained vision models to highlight tiny suspicious spots on X-rays and CT scans, helping doctors catch diseases early without missing faint warning signs.",
    },
  ],
  chapters: [
    {
      slug: "fundamentals-working-loop",
      subjectSlug: "machine-learning",
      chapterNumber: "01",
      title: "How Machine Learning Works & The Learning Loop",
      subtitle: "How computers move from guessing randomly to making reliable predictions.",
      readTime: "4 min read",
      difficulty: "Beginner",
      summary: "See how Machine Learning flips regular programming upside down, and walk through the 4-step feedback loop models use to learn from their mistakes.",
      sections: [
        {
          heading: "1. Regular Programming vs. Machine Learning",
          id: "programming-vs-ml",
          content: [
            "In ordinary software development, a human programmer writes every rule by hand. If you want to build a bank loan checker, you might write: `if income > 50000 and credit_score > 700: approve()`. The computer simply obeys the rules you typed.",
            "That works wonderfully when rules are clean and fixed. However, imagine trying to write `if/else` rules to tell whether a photo shows a golden retriever or a fluffy cat. How many rules would it take to describe fur shading, camera angles, lighting, and ear shapes? Nobody can write those rules by hand.",
            "Machine Learning turns the process around. Instead of writing rules first, we give the computer thousands of real examples paired with the right answers—for instance, house sizes paired with their actual sale prices. The computer tries formulas, sees how far off it is, and adjusts until it discovers the pattern on its own."
          ],
          diagram: {
            title: "Two Ways to Solve a Problem",
            content: `  Traditional Coding:   [ Your Hand-Written Rules ] + [ New Data ]  --->  [ Answers ]
  Machine Learning:     [ Historical Examples ]     + [ Answers ]   --->  [ Discovered Rules (Model) ]`,
            caption: "Traditional code requires human rules upfront; Machine Learning learns the rules from past examples."
          },
          callout: {
            type: "key-concept",
            title: "Arthur Samuel's Classic Idea (1959)",
            text: "Computer pioneer Arthur Samuel described Machine Learning as giving computers 'the ability to learn without being explicitly programmed.'"
          }
        },
        {
          heading: "2. The 4-Step Learning Loop (Gradient Descent)",
          id: "learning-loop",
          content: [
            "Think about adjusting the hot water knob in an unfamiliar hotel shower. You turn the knob halfway, feel the water, realize it is way too cold, turn it a bit warmer, test again, and make smaller tweaks until the temperature feels just right.",
            "Almost every Machine Learning model learns the exact same way, repeating four steps thousands of times:",
            "• **1. Make a Guess (Forward Pass):** Start with random internal settings (called **weights** `w` and **bias** `b`). Feed in input numbers (**features** `x`) and calculate a prediction `y_pred`.",
            "• **2. Measure the Mistake (Loss Function):** Compare the model's guess `y_pred` against the real answer `y`. One common error score is **Mean Squared Error (MSE)**—squaring how far off each guess was and taking the average so bigger errors count more.",
            "• **3. Check Which Way to Nudge (Gradient):** Using calculus derivatives, the algorithm checks whether turning a weight slightly up or down makes the error smaller. This slope pointing toward less error is called the **gradient**.",
            "• **4. Update the Settings (Learning Rate):** Nudge the weights in the direction that shrinks the mistake. The **Learning Rate (`α`)** controls how big each nudge is. Too tiny, and learning crawls forever; too huge, and the model keeps overshooting the right answer."
          ],
          codeSnippet: {
            language: "python",
            code: `import numpy as np

# Simple example: teach a line y = w*x + b to fit real data
def train_line(x, y, learning_rate=0.01, rounds=1000):
    w, b = 0.0, 0.0  # Start with zero guesses
    n = float(len(x))

    for step in range(rounds):
        # 1. Make guesses with current w and b
        y_pred = w * x + b

        # 2. Measure average squared mistake (Loss)
        loss = (1 / n) * np.sum((y - y_pred) ** 2)

        # 3. Find which direction shrinks the mistake
        dw = (-2 / n) * np.sum(x * (y - y_pred))
        db = (-2 / n) * np.sum(y - y_pred)

        # 4. Take one careful step toward less error
        w -= learning_rate * dw
        b -= learning_rate * db

    return w, b, loss`,
            caption: "Gradient Descent in pure Python: guessing, measuring error, and nudging weights step by step."
          },
          keyTakeaways: [
            "Machine Learning discovers patterns directly from labeled examples rather than relying on hand-coded `if/else` rules.",
            "Models improve by repeating a 4-step loop: predict, measure error (**Loss**), calculate slope (**Gradient**), and take a controlled step (**Learning Rate**).",
            "Choosing the right **Learning Rate** matters: too small is slow, while too large makes the model bounce past the answer."
          ]
        }
      ]
    },
    {
      slug: "supervised-unsupervised-reinforcement",
      subjectSlug: "machine-learning",
      chapterNumber: "02",
      title: "Supervised, Unsupervised & Reinforcement Learning",
      subtitle: "Three ways machines learn—with flashcards, by spotting groups, or through trial and error.",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "Learn how Machine Learning tasks fall into three major groups depending on whether your dataset includes answers or relies on exploration.",
      sections: [
        {
          heading: "1. Three Everyday Styles of Learning",
          id: "three-paradigms",
          content: [
            "Not every dataset comes packaged the same way. Sometimes you already have thousands of correct answers saved in a spreadsheet. Other times you just have raw customer behavior with zero labels, or a robot trying to walk without falling. Because of that, Machine Learning splits into three main approaches."
          ],
          table: {
            title: "The Three Types of Machine Learning",
            headers: ["Style", "How It Learns", "Everyday Comparison", "Common Uses"],
            rows: [
              [
                "Supervised Learning",
                "Learns from examples that already include the right answers (labels).",
                "Studying with flashcards that have the question on front and answer on back.",
                "Spam filters, house price estimates, medical image detection, credit approval."
              ],
              [
                "Unsupervised Learning",
                "Looks at raw data without any labels and groups similar items together.",
                "Dumping mixed Lego bricks on a table and sorting them by color and size without instructions.",
                "Grouping shoppers by buying habits, spotting unusual server glitches, summarizing themes."
              ],
              [
                "Reinforcement Learning (RL)",
                "An agent tries actions inside an environment and earns points (rewards) or penalties.",
                "Training a puppy with treats—rewarding sitting on command and ignoring wrong moves.",
                "Game-playing AI (Chess, Go), robotic arms, self-driving routing, tuning chatbots."
              ]
            ]
          }
        },
        {
          heading: "2. Inside Supervised Learning: Regression vs. Classification",
          id: "regression-vs-classification",
          content: [
            "Supervised learning is by far the most common type used in jobs and business apps today. Before building one, ask a simple question: *What kind of answer do I want back?*",
            "• **Regression (Predicting a Number):** Use Regression when the answer can be any smooth number on a scale—such as predicting a house price (`$325,000`), tomorrow's temperature (`24.5°C`), or how many minutes a delivery will take.",
            "• **Classification (Picking a Category):** Use Classification when the answer belongs to a fixed list of choices. When there are only two options (such as *Spam vs. Not Spam* or *Fraud vs. Normal*), we call it **Binary Classification**. When there are three or more choices (such as sorting customer emails into *Billing*, *Tech Support*, or *Refunds*), we call it **Multi-Class Classification**."
          ],
          keyTakeaways: [
            "**Supervised learning** learns from labeled examples; **Unsupervised learning** finds hidden groups in unlabeled data.",
            "**Reinforcement learning** learns good strategies over time using rewards and penalties.",
            "Pick **Regression** to predict continuous numbers, and **Classification** to predict discrete categories."
          ]
        }
      ]
    },
    {
      slug: "core-algorithms-regression-trees-forests",
      subjectSlug: "machine-learning",
      chapterNumber: "03",
      title: "Core Algorithms: Regression, Trees & Forests",
      subtitle: "How the most trusted beginner and industry models actually make decisions.",
      readTime: "3 min read",
      difficulty: "Intermediate",
      summary: "Walk through Linear Regression, Logistic Regression, Decision Trees, Random Forests, and K-Means Clustering in simple terms without drowning in heavy formulas.",
      sections: [
        {
          heading: "1. Linear & Logistic Regression",
          id: "linear-logistic",
          content: [
            "Before jumping straight to complex neural networks, experienced engineers almost always test simple linear models first. They run fast, require less data, and make it easy to explain *why* a prediction happened.",
            "• **Linear Regression:** Draws the straightest possible best-fit line (or flat plane when you have many inputs) through your data points. For example, if every extra square foot adds `$200` to a home price starting from a `$50,000` base, you immediately see how each feature pushes the price up or down.",
            "• **Logistic Regression:** Despite the word 'regression' in its name, Logistic Regression is actually a **classification** tool used for Yes/No choices. It adds up your input signals, then pushes that total through a smooth S-shaped curve called the **Sigmoid function** (`σ(z) = 1 / (1 + e^-z)`). That curve squeezes any huge positive or negative score cleanly between `0.0` (0% chance) and `1.0` (100% chance)."
          ]
        },
        {
          heading: "2. Decision Trees, Random Forests & K-Means",
          id: "trees-and-forests",
          content: [
            "Real life is rarely a neat straight line. What if buying an umbrella depends on *if it is raining* AND *if you are walking instead of driving*? That is where tree models shine.",
            "• **Decision Trees:** Work just like a flowchart of Yes/No questions. At each step, the algorithm searches for the single question that splits mixed data into the cleanest, purest groups (measured by metrics like **Gini Impurity** or **Information Gain**). A single Decision Tree is wonderfully clear to read, yet it is also fragile—changing five training rows can completely alter the whole tree.",
            "• **Random Forests (Strength in Crowds):** Instead of trusting one picky tree, a Random Forest builds hundreds of slightly different trees. Each tree looks at a random sample of rows (called **bootstrapping** or **Bagging**) and only a random handful of features at each split. When predicting, every tree gets one vote, and the majority wins—making errors cancel out while accuracy stays high.",
            "• **K-Means Clustering (Unsupervised):** When you have zero labels and want to group users into `K` clusters, K-Means drops `K` center markers onto your data map, assigns every dot to its nearest marker, moves each marker to the average middle of its group, and repeats until the groups settle down."
          ],
          keyTakeaways: [
            "**Linear Regression** predicts numbers with a straight line; **Logistic Regression** predicts Yes/No probabilities using the Sigmoid curve.",
            "One **Decision Tree** is easy to read but overfits easily; a **Random Forest** averages hundreds of varied trees to make much steadier predictions.",
            "**K-Means** sorts unlabeled points into `K` natural groups based on closeness."
          ]
        }
      ]
    },
    {
      slug: "data-preprocessing-feature-engineering",
      subjectSlug: "machine-learning",
      chapterNumber: "04",
      title: "Cleaning & Preparing Data for Learning",
      subtitle: "Why messy spreadsheets break good models, and how engineers turn raw data into clean inputs.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Learn how to handle blank cells, turn text categories into numbers safely, and scale numbers so huge salaries do not drown out smaller features.",
      sections: [
        {
          heading: "1. Why Data Cleaning Matters More Than Fancy Models",
          id: "data-hygiene",
          content: [
            "In classroom exercises, spreadsheets arrive tidy and complete. On real projects, engineers spend most of their week fixing messy data: blank age fields, typos like `'NYC'` vs `'New York'`, dates formatted two different ways, and numbers on wildly different scales.",
            "Suppose a bank model looks at both **Age** (18 to 80) and **Annual Salary** (`$20,000` to `$500,000`). If you feed those numbers straight into an algorithm that measures distance between points, Salary is thousands of times bigger than Age. Without adjustment, the model nearly ignores Age completely simply because its numbers look smaller.",
            "Another critical rule: always split your dataset into **Training** and **Test** sets *before* calculating averages or scales. If you use test data statistics to clean your training data, information leaks across—making your model look smarter on paper than it really is."
          ],
          table: {
            title: "Everyday Data Preparation Fixes",
            headers: ["Problem", "Fix Name", "What It Does", "When to Use It"],
            rows: [
              [
                "Blank / Missing Numbers",
                "Median or Mean Imputation",
                "Fills empty cells with the column's middle value (median handles extreme outliers well).",
                "When only a small share of rows have missing numbers."
              ],
              [
                "Words Like 'Red' or 'Tokyo'",
                "One-Hot Encoding",
                "Turns one text column into separate `0` or `1` yes/no columns for each category.",
                "When categories have no natural order (colors, cities, job titles)."
              ],
              [
                "Different Number Scales",
                "Standardization (Z-Score)",
                "Centers values around `0` with spread `1` using `z = (x - mean) / std_dev`.",
                "Linear models, Logistic Regression, Neural Networks, and PCA."
              ],
              [
                "Need Strict `0` to `1` Bounds",
                "Min-Max Scaling",
                "Squishes every value neatly between `0` and `1` using `(x - min) / (max - min)`.",
                "Image pixels (`0–255`) or models expecting bounded inputs."
              ]
            ]
          },
          keyTakeaways: [
            "Clean, consistent data boosts model accuracy more reliably than swapping in a fancier algorithm.",
            "Always **encode text** into numbers (`One-Hot Encoding`) and **scale numbers** so large columns do not overwhelm small ones.",
            "Always split out your Test set *before* computing averages or scalers to prevent data leakage."
          ]
        }
      ]
    },
    {
      slug: "evaluation-metrics-model-validation",
      subjectSlug: "machine-learning",
      chapterNumber: "05",
      title: "How to Measure Model Accuracy Properly",
      subtitle: "Why 99.9% accuracy can still be useless, and how Precision, Recall, and F1-Score show the truth.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Discover the Accuracy Paradox on rare events, read a Confusion Matrix clearly, and choose the right metric for spam filters vs. medical screening.",
      sections: [
        {
          heading: "1. The 99.9% Accuracy Trap",
          id: "accuracy-paradox",
          content: [
            "Imagine building a fraud detector for a bank where 1 out of every 1,000 transactions is stolen—so 99.9% of charges are completely honest. Suppose a lazy programmer writes a model that ignores every feature and always guesses `'Not Fraud'`.",
            "How accurate is that useless model? **99.9% accurate!** Yet it caught zero thieves and failed its entire purpose. Whenever one outcome is rare (like fraud, disease, or equipment failure), plain accuracy hides catastrophic mistakes.",
            "To see clearly what a classifier gets right and wrong, we organize predictions into a **Confusion Matrix** with four counts: **True Positives** (`TP`: caught fraud correctly), **True Negatives** (`TN`: approved honest users), **False Positives** (`FP`: blocked an honest shopper by mistake), and **False Negatives** (`FN`: missed a real thief)."
          ],
          table: {
            title: "Precision vs. Recall vs. F1-Score",
            headers: ["Metric", "Formula", "In Plain English", "Focus on This When..."],
            rows: [
              [
                "Precision",
                "`TP / (TP + FP)`",
                "When the model sounds an alarm, how often is it actually right?",
                "False alarms are very annoying (like a spam folder trapping your job offer email)."
              ],
              [
                "Recall",
                "`TP / (TP + FN)`",
                "Out of all real cases that happened, how many did we manage to catch?",
                "Missing a real case is dangerous (like cancer screening or credit card fraud)."
              ],
              [
                "F1-Score",
                "`2 * (Precision * Recall) / (Precision + Recall)`",
                "A balanced score combining Precision and Recall (penalizes if either drops low).",
                "You want one balanced number on uneven datasets where both alarms and misses matter."
              ]
            ]
          },
          callout: {
            type: "tip",
            title: "Why Engineers Use Cross-Validation",
            text: "Testing a model on one lucky split of data can mislead you. **K-Fold Cross-Validation** slices training data into `K` chunks (often 5), trains 5 separate times holding out a different chunk each round, and averages the scores so you get a trustworthy measure."
          },
          keyTakeaways: [
            "Plain accuracy can trick you on imbalanced datasets where 99% of cases belong to one class.",
            "Improve **Precision** when false alarms hurt most; improve **Recall** when missing real cases is unacceptable.",
            "Use **K-Fold Cross-Validation** to be sure your score holds up across different slices of data."
          ]
        }
      ]
    },
    {
      slug: "bias-variance-overfitting-regularization",
      subjectSlug: "machine-learning",
      chapterNumber: "06",
      title: "Overfitting, Underfitting & Generalization",
      subtitle: "Why memorizing study sheets fails on the real exam, and how Regularization keeps models honest.",
      readTime: "3 min read",
      difficulty: "Advanced",
      summary: "Understand the Bias-Variance tradeoff with an intuitive exam analogy, spot overfitting early, and apply L1 (Lasso) and L2 (Ridge) constraints.",
      sections: [
        {
          heading: "1. Memorizing vs. Understanding (Bias & Variance)",
          id: "bias-variance-tradeoff",
          content: [
            "Picture two students preparing for a math final. Student A barely reads the chapter summary and decides every problem can be solved by adding two numbers together—failing both homework and the final exam. Student B memorizes the exact numbers of all 50 practice problems word for word, gets 100% on practice sheets, then panics on test day when the numbers change.",
            "In Machine Learning, those exact same two failure modes are measured as **Bias** and **Variance**:",
            "• **Underfitting (High Bias):** Your model is too simple to learn the real pattern—like trying to draw a straight ruler line through curved temperature changes. It performs poorly on both training data and brand-new data.",
            "• **Overfitting (High Variance):** Your model is overly flexible relative to how much data you gave it. It twists itself to hit every quirk, typo, and random blip in the training set. Training accuracy looks amazing (near 100%), yet test accuracy crashes on real users."
          ],
          diagram: {
            title: "Finding the Sweet Spot Between Simple and Complex",
            content: `  Error ^
        | \\                                 /  Test Error (Real World)
        |  \\                               /
        |   \\         Sweet Spot          /
        |    \\            *              /
        |     \\         *   *           /
        |      \\-------*-----*---------/---->  Training Error (Practice Data)
        +-----------------------------------------> Model Complexity
           Underfitting             Overfitting
           (Too Simple)         (Memorized Noise)`,
            caption: "As complexity grows, training error keeps falling while real-world test error eventually climbs back up."
          }
        },
        {
          heading: "2. Taming Overfitting with Regularization (L1 & L2)",
          id: "regularization-techniques",
          content: [
            "How do we keep a powerful model from memorizing random noise? Besides gathering more training examples, engineers add a mild penalty to the loss function called **Regularization**. It rewards the model for staying simple and keeping weights small unless a feature truly helps predictions.",
            "• **L2 Regularization (Ridge):** Adds the sum of squared weights (`λ * Σ w²`) to the mistake score. This gently shrinks overly large weights down toward zero without erasing any feature completely—making predictions smoother and steadier.",
            "• **L1 Regularization (Lasso):** Adds the sum of absolute weight values (`λ * Σ |w|`) to the mistake score. Because of how absolute-value penalties behave mathematically, L1 pushes useless features all the way to *exact zero*—automatically throwing out noisy columns for you."
          ],
          keyTakeaways: [
            "**Underfitting (High Bias)** fails on both practice and real tests because the model is too rigid; **Overfitting (High Variance)** shines on practice data yet fails on new cases because it memorized noise.",
            "**L2 (Ridge)** gently shrinks all weights to prevent extreme predictions.",
            "**L1 (Lasso)** shrinks weak feature weights to exact zero, acting as automatic feature cleanup."
          ]
        }
      ]
    }
  ],
  comparisons: [
    {
      title: "Parametric vs. Non-Parametric Models",
      headers: ["Trait", "Parametric Models (Linear & Logistic Reg)", "Non-Parametric Models (Decision Trees, KNN)"],
      rows: [
        ["Shape Assumption", "Assumes data follows a specific shape (like a line)", "Makes very few assumptions about data shape"],
        ["Model Size", "Fixed number of settings, even if data doubles", "Grows more detailed as you feed in more data"],
        ["Speed", "Fast to train and ultra-fast to make predictions", "Can take more memory or time on large datasets"],
        ["Main Risk", "May underfit if the real pattern is complex", "May overfit noise if not constrained carefully"]
      ]
    }
  ],
  exercises: [
    {
      title: "Exercise 01: Predict Customer Cancellations with Scikit-Learn",
      difficulty: "Beginner",
      objective: "Write a clean Python script that prepares messy subscription data, trains a Random Forest classifier, and reports Precision and Recall instead of only plain accuracy.",
      steps: [
        "Load a CSV of customer usage stats using `pandas` and separate the `churn` column (`0` or `1`).",
        "Split data with `train_test_split(..., stratify=y)` so both sets keep the same percentage of churned users.",
        "Build a `ColumnTransformer` that fills blank numbers (`SimpleImputer`), scales numeric values (`StandardScaler`), and converts plan names (`OneHotEncoder`).",
        "Wrap preprocessing and a `RandomForestClassifier` inside one Scikit-Learn `Pipeline` so test data stays isolated.",
        "Print `classification_report` and inspect Precision, Recall, and ROC-AUC on your held-out test set."
      ]
    },
    {
      title: "Exercise 02: Build K-Means Grouping From Scratch",
      difficulty: "Intermediate",
      objective: "Code the K-Means clustering loop using only Python and NumPy so you see exactly how unsupervised grouping converges.",
      steps: [
        "Pick `K` random data points from your dataset as starting cluster centers (centroids).",
        "Measure the straight-line (Euclidean) distance from every point to each of the `K` centers.",
        "Assign each point to whichever center is closest.",
        "Move each center to the average position of all points assigned to it.",
        "Repeat steps 2–4 until the centers stop moving noticeably."
      ]
    }
  ],
  faqs: [
    {
      question: "How are AI, Machine Learning, and Deep Learning related?",
      answer: "Think of nested Russian dolls. Artificial Intelligence (AI) is the biggest circle—any computer program that does smart tasks usually linked with human thinking. Machine Learning (ML) sits inside AI: systems that learn rules from data instead of fixed hand-written `if/else` code. Deep Learning (DL) sits inside ML: multi-layer Neural Networks especially skilled at learning directly from raw images, audio, and language."
    },
    {
      question: "Why can we never grade a model on the same data it trained on?",
      answer: "Grading on training data is like letting a student write their own exam using answers they already memorized. A heavily overfitted model can score 100% on training examples simply by memorizing quirks, then fail badly on real customers. Keeping an untouched test split proves your model genuinely learned the underlying idea."
    }
  ],
  relatedArticleSlugs: [
    "ai-vs-machine-learning-vs-deep-learning",
    "why-do-ai-models-hallucinate",
    "how-to-write-better-ai-prompts"
  ],
  externalReferences: [
    { title: "Scikit-Learn User Guide & Tutorials", type: "Official Docs" },
    { title: "An Introduction to Statistical Learning (James, Witten, Hastie, Tibshirani)", type: "Book" },
    { title: "Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow", type: "Book" },
  ]
};
