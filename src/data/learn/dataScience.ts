import { LearnSubject } from "./types";

export const dataScienceSubject: LearnSubject = {
  slug: "data-science",
  title: "Data Science, Statistics & Exploratory Analytics",
  shortTitle: "Data Science",
  domain: "Artificial Intelligence & Data",
  tagline: "Turn noisy tables and raw records into honest insights using Python, clean data habits, statistics, and clear charts.",
  description: "A practical guide to Data Science from start to finish. Learn how to inspect and clean messy datasets with Pandas, avoid misleading averages, run trustworthy A/B experiments, and tell accurate visual stories without falling for deceptive trends.",
  kicker: "Statistical Analysis",
  accentColor: "border-l-violet-600 dark:border-l-violet-400",
  badge: "Curriculum",
  estimatedPace: "~8 min reading · 4 Sections (Self-paced practice optional)",
  totalChapters: 4,
  whatYouWillLearn: [
    "Turning messy raw files into clean analysis tables using Pandas and SQL",
    "Descriptive statistics: Mean vs. Median, Variance, Standard Deviation, and Skewed data",
    "Probability basics and common distributions (Normal bell curve vs. Long-Tail)",
    "How hypothesis testing, p-values, confidence intervals, and A/B tests actually work",
    "Picking honest, readable charts and spotting classic traps like Correlation vs. Causation",
  ],
  prerequisites: [
    "High school arithmetic, percentages, and basic charts",
    "Introductory Python (variables, lists, basic loops) helpful for code examples",
  ],
  realWorldApplications: [
    {
      domain: "Product A/B Testing",
      application: "Product teams test two versions of an onboarding checklist simultaneously to prove with math whether changes genuinely raise signups.",
    },
    {
      domain: "Supply Chain & Demand Planning",
      application: "Retailers analyze seasonal sales patterns and weather data to stock warehouses without massive waste or empty shelves.",
    },
    {
      domain: "Public Health & Clinical Studies",
      application: "Medical researchers compare treatment and control groups carefully to verify whether new medicines reliably beat placebos.",
    },
  ],
  chapters: [
    {
      slug: "statistical-inference-eda",
      subjectSlug: "data-science",
      chapterNumber: "01",
      title: "The Data Science Workflow & Exploratory Analysis (EDA)",
      subtitle: "How working data scientists inspect, question, and clean messy spreadsheets before drawing conclusions.",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "Walk through the end-to-end Data Science lifecycle and learn how Exploratory Data Analysis catches silent data bugs early.",
      sections: [
        {
          heading: "1. What Data Science Actually Does",
          id: "scientific-method-data",
          content: [
            "Many beginners picture Data Science as feeding a spreadsheet straight into an AI model. In reality, predictive models sit at the very end—and often aren't even necessary! Most real-world data work asks clear business or scientific questions, hunts down messy records across databases, cleans errors, and uncovers honest answers.",
            "Every solid investigation follows a five-step cycle: **1. Define a Clear Question** -> **2. Collect & Load Data** -> **3. Clean & Explore (EDA)** -> **4. Analyze or Model** -> **5. Communicate Decisions Clearly**."
          ]
        },
        {
          heading: "2. Why Exploratory Data Analysis (EDA) Saves Projects",
          id: "eda-workflow",
          content: [
            "Before calculating averages or building charts, always inspect the raw table with **Exploratory Data Analysis (EDA)**. Real data hides surprising quirks: duplicate customer rows, missing fields saved as `-999`, mixed currencies (`USD` vs `INR` in one column), or sudden flatlines when a tracking script broke last Tuesday.",
            "Checking `.info()`, missing counts, minimum/maximum ranges, and quick histograms in Python catches bugs in five minutes that could otherwise embarrass a whole quarterly presentation."
          ],
          codeSnippet: {
            language: "python",
            code: `import pandas as pd

df = pd.read_csv("orders.csv")

# 1. Inspect column types and missing counts first
print(df.info())
print(df.isna().sum())

# 2. Drop duplicate order IDs and fix extreme impossible values
df = df.drop_duplicates(subset=["order_id"])
df = df[df["price"] > 0]

# 3. Compare average vs middle order size by customer tier
summary = df.groupby("tier")["price"].agg(["count", "mean", "median"])
print(summary)`,
            caption: "A typical 10-line EDA sanity check using Pandas before trusting any dashboard metric."
          },
          keyTakeaways: [
            "Good Data Science starts with a clear question and thorough **EDA** before any advanced modeling.",
            "Always check duplicates, impossible negative numbers, missing values, and unit mismatches first."
          ]
        }
      ]
    },
    {
      slug: "descriptive-statistics-distributions",
      subjectSlug: "data-science",
      chapterNumber: "02",
      title: "Descriptive Statistics & Data Distributions",
      subtitle: "Why the Mean average can mislead you, and how Median, Spread, and Shape reveal the real story.",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "Master centers (Mean, Median, Mode), spread (Range, IQR, Standard Deviation), and why skewed real-world numbers behave differently from bell curves.",
      sections: [
        {
          heading: "1. Mean vs. Median: Do Not Get Fooled by One Billionaire",
          id: "mean-vs-median",
          content: [
            "Imagine nine neighborhood cafe regulars earning `$50,000` a year, and one billionaire walking in for espresso. Suddenly, the **Mean (arithmetic average)** income in the cafe shoots past `$100 million`! Anyone quoting that average describes nobody actually sitting there.",
            "That is why careful analysts always check both **Center** and **Spread**:",
            "• **Mean (Average):** Add all numbers and divide by how many you have. Helpful when values cluster evenly without giant extremes (like exam scores or heights).",
            "• **Median (Middle Value):** Line values up from smallest to largest and pick the center one. Completely unfazed by extreme billionaires or typos—making it essential for salaries, home prices, and webpage load times.",
            "• **Standard Deviation & IQR:** Saying 'average temperature is 20°C' hides whether it is 20°C all year (San Diego) or swinging from `-10°C` winters to `+45°C` summers! **Standard Deviation** measures typical distance from the Mean; **IQR (Interquartile Range)** measures the spread of the middle 50% of values cleanly."
          ]
        },
        {
          heading: "2. Normal Bell Curves vs. Skewed Long Tails",
          id: "distributions-shape",
          content: [
            "Plotting values in a **Histogram** shows the overall shape (**distribution**) of your data:",
            "• **Normal Distribution (Bell Curve):** Symmetric around the middle—like adult heights or manufacturing measurements. Roughly **68%** of values fall within 1 standard deviation of the average, and **95%** within 2.",
            "• **Right-Skewed (Long-Tail) Data:** Most entries cluster low while a small fraction stretches very high—like social media follower counts, website session lengths, or company revenues. On skewed charts, Mean sits noticeably higher than Median."
          ],
          keyTakeaways: [
            "Report **Median + IQR** on skewed data like incomes or response latency; report **Mean + Standard Deviation** on symmetric data.",
            "Always look at a histogram or box plot—two completely different datasets can share identical averages."
          ]
        }
      ]
    },
    {
      slug: "inferential-statistics-ab-testing",
      subjectSlug: "data-science",
      chapterNumber: "03",
      title: "Inferential Statistics, Hypothesis Testing & A/B Tests",
      subtitle: "How to tell genuine improvements apart from random luck using samples, p-values, and confidence intervals.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Learn how random sampling works, demystify the Null Hypothesis and p-value in plain English, and avoid classic A/B testing mistakes.",
      sections: [
        {
          heading: "1. Sampling, Confidence Intervals & Hypothesis Testing",
          id: "ab-testing-basics",
          content: [
            "Suppose you change your checkout button wording and sales nudge up 4% on Tuesday. Did your copy change work, or did Tuesday simply bring slightly higher-intent shoppers by random chance?",
            "Because we cannot test every future human in advance, **Inferential Statistics** uses a fair **random sample** to make measured claims about the broader world. Think of a soup pot: stirring well and tasting one spoonful tells you how the whole pot tastes; tasting only a tomato off the top misleads you (**Sampling Bias**).",
            "To test a product idea cleanly, teams run a randomized **A/B Test**: randomly showing 50% of visitors Version A (Control) and 50% Version B (Variant) during the exact same days and hours.",
            "We frame two competing stories: the **Null Hypothesis (`H₀`)** says *'Nothing changed; any gap is pure coincidence,'* while the **Alternative Hypothesis (`H₁`)** says *'Version B genuinely performs differently.'*"
          ]
        },
        {
          heading: "2. What `p-value` and Confidence Intervals Actually Mean",
          id: "p-value-confidence",
          content: [
            "• **p-value (Surprise Meter):** Asks: *Assuming Version A and B truly had ZERO real difference, what is the chance random luck alone gave us a gap at least this big?* A small p-value (typically under `0.05`, or 5%) means pure luck looks unlikely, though it does **not** prove 100% certainty or tell you whether the gain is big enough to matter commercially.",
            "• **Confidence Interval:** Shows the plausible range of the true improvement—say *'+1.2% to +4.8% lift'*. Even with a tiny `p-value`, if your 95% confidence interval is `'+0.01% to +0.05%'`, the effect might be statistically real yet practically tiny.",
            "• **Watch Out for 'Peeking':** Stopping an A/B test early the first hour `p < 0.05` flashes green causes high false positives. Pick your sample size upfront and wait until it finishes."
          ],
          keyTakeaways: [
            "Run randomized **A/B tests** simultaneously so day-of-week or weather changes hit both groups equally.",
            "Pair **p-values** with **Confidence Intervals** so you check both *likelihood* and *practical size* of an improvement."
          ]
        }
      ]
    },
    {
      slug: "visual-storytelling-pitfalls",
      subjectSlug: "data-science",
      chapterNumber: "04",
      title: "Data Visualization & Avoiding Analytical Traps",
      subtitle: "Choosing clear charts, spotting misleading axes, and remembering why Correlation is not Causation.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Pick the right chart type for every comparison, inspect visual honesty rules, and recognize confounding variables behind tricky correlations.",
      sections: [
        {
          heading: "1. Picking the Right Chart for the Question",
          id: "choosing-charts",
          content: [
            "A clear chart reveals in two seconds what takes ten minutes to read in a table. Match the chart to what you want readers to compare:"
          ],
          table: {
            title: "Quick Chart Selection Guide",
            headers: ["What You Want to Show", "Best Chart Choice", "Avoid This Mistake"],
            rows: [
              ["Comparing categories (e.g. Revenue by Country)", "Horizontal or Vertical **Bar Chart**", "Do not use Pie Charts with 7+ slices (human eyes judge angles poorly)."],
              ["Change smoothly over time (e.g. Daily Users)", "**Line Chart**", "Keep y-axis scale clear; do not connect unrelated categories with lines."],
              ["Spread & shape of numbers (e.g. Wait Times)", "**Histogram** or **Box Plot**", "Do not show only one Mean bar when outliers distort averages."],
              ["Relationship between two numeric values", "**Scatter Plot**", "Always check visually for curves or outlier clusters before trusting a correlation score."]
            ]
          }
        },
        {
          heading: "2. Correlation Does Not Equal Causation (Confounders & Axes)",
          id: "correlation-causation",
          content: [
            "Ice cream sales and sunburn rates climb together strongly every July. Does eating vanilla ice cream cause sunburns? Of course not! A hidden third variable (**Confounding Variable**)—hot sunny summer weather—drives both upward together.",
            "Similarly, beware **Truncated Y-Axes** (zooming a bar chart from `98%` to `100%` so a tiny `1%` lead looks visually ten times taller) and **Survivorship Bias** (only studying surviving successful companies while ignoring thousands of failed firms missing from your dataset)."
          ],
          keyTakeaways: [
            "Prefer clean Bar, Line, Scatter, and Histogram charts over cluttered 3D graphics or crowded Pie Charts.",
            "When two numbers move together, look for hidden **confounding variables** and missing groups (**Survivorship Bias**) before claiming cause and effect."
          ]
        }
      ]
    }
  ],
  comparisons: [
    {
      title: "Data Analyst vs. Data Scientist vs. ML Engineer",
      headers: ["Role", "Main Focus", "Daily Tools", "Typical Output"],
      rows: [
        ["Data Analyst", "Explaining what happened and why.", "SQL, Excel/Sheets, Tableau/Power BI, Python basics.", "Clear dashboards, trend reports, KPI answers."],
        ["Data Scientist", "Testing ideas, forecasting & experimentation.", "Python (Pandas, SciPy), SQL, Statistics, Scikit-Learn.", "A/B experiment readouts, statistical forecasts, prototypes."],
        ["ML Engineer", "Shipping reliable predictive models into live apps.", "Python, PyTorch/Scikit-Learn, Docker, Cloud APIs.", "Fast, monitored production inference endpoints."]
      ]
    }
  ],
  exercises: [
    {
      title: "Exercise 01: Clean and Summarize a Messy Retail CSV",
      difficulty: "Beginner",
      objective: "Take a small sample order table containing missing prices, negative quantities, and duplicate rows, clean it with Pandas, and compute Mean vs. Median order spend.",
      steps: [
        "Load the CSV and inspect `.describe()` and `.isna().sum()`.",
        "Remove impossible negative prices/quantities and document how many rows changed.",
        "Plot a histogram of `order_total`—observe whether the distribution is right-skewed.",
        "Report both Mean and Median side by side and explain in two sentences which represents a typical shopper better."
      ]
    },
    {
      title: "Exercise 02: Audit a Real-World Chart or Headline",
      difficulty: "Intermediate",
      objective: "Pick a viral statistic or company growth chart online and check it for truncated axes, missing baselines, or confounding causes.",
      steps: [
        "Check whether the vertical axis starts at `0` on bar charts.",
        "Ask: What happened to the comparison group or denominator (e.g., per-capita rate vs. raw count)?",
        "Write one possible alternative explanation (confounder) for any claimed correlation."
      ]
    }
  ],
  faqs: [
    {
      question: "Do I need advanced calculus to start learning Data Science?",
      answer: "No. Strong everyday math—averages, medians, percentages, ratios, basic probability, and reading charts honestly—alongside SQL and Python Pandas carries you through 80% of real Data Science and analytics work."
    },
    {
      question: "Should I learn SQL or Python first for Data Science?",
      answer: "Start with **SQL** if you want quick wins querying real company tables in a few days, then add **Python (Pandas)** to clean messy outputs, run statistical tests, and visualize results cleanly. Almost every role uses both."
    }
  ],
  externalReferences: [
    { title: "Pandas Official User Guide", type: "Official Docs" },
    { title: "Seeing Theory: A Visual Introduction to Probability & Statistics", type: "Tool" },
    { title: "Think Stats (Allen B. Downey)", type: "Book" }
  ]
};
