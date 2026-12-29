import { LearnSubject } from "./types";

export const deepLearningSubject: LearnSubject = {
  slug: "deep-learning",
  title: "Deep Learning & Neural Network Architectures",
  shortTitle: "Deep Learning",
  domain: "Artificial Intelligence & Data",
  tagline: "See how artificial neurons stack into layers to recognize faces, understand speech, and learn complex patterns directly from raw data.",
  description: "A structured, plain-English guide to Deep Learning. Learn what happens inside an artificial neuron, why non-linear activations matter, how Backpropagation adjusts millions of weights, how CNNs read pixels, and how engineers train deep models reliably.",
  kicker: "Neural Networks",
  accentColor: "border-l-indigo-600 dark:border-l-indigo-400",
  badge: "Curriculum",
  estimatedPace: "~10 min reading · 4 Sections (Self-paced practice optional)",
  totalChapters: 4,
  whatYouWillLearn: [
    "How an artificial neuron weighs inputs, adds a bias, and fires through an activation function",
    "Why stacking linear layers collapses without non-linear switches like ReLU and GELU",
    "How Backpropagation passes mistake signals backward using the chain rule",
    "How Convolutional Neural Networks (CNNs) scan images using filters and pooling",
    "How Transfer Learning lets you reuse giant pre-trained models on small datasets",
    "Practical training habits: Dropout, Batch Normalization, Adam, and preventing overfitting",
  ],
  prerequisites: [
    "Basic Python skills and familiarity with Machine Learning loops (Loss & Gradient Descent)",
    "Basic algebra (understanding slopes and multiplying small lists of numbers)",
  ],
  realWorldApplications: [
    {
      domain: "Computer Vision & Healthcare",
      application: "Convolutional networks scan skin photos, X-rays, and factory parts to flag tiny anomalies faster and more consistently than tired human eyes alone.",
    },
    {
      domain: "Speech Recognition & Translation",
      application: "Deep sequence and Transformer models convert noisy spoken audio into accurate captions across dozens of languages in real time.",
    },
    {
      domain: "Self-Driving Perception",
      application: "Multi-camera vision networks label lanes, cyclists, pedestrians, and traffic lights every few milliseconds on onboard vehicle chips.",
    },
  ],
  chapters: [
    {
      slug: "neural-network-foundations",
      subjectSlug: "deep-learning",
      chapterNumber: "01",
      title: "Artificial Neurons, Layers & Activations",
      subtitle: "How simple math units combine weighted clues—and why activation functions unlock complex shapes.",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "Look inside a single artificial neuron, see how multiple neurons stack into Multi-Layer Perceptrons (MLPs), and learn why non-linear activation functions are mandatory.",
      sections: [
        {
          heading: "1. Inside One Artificial Neuron",
          id: "neuron-anatomy",
          content: [
            "Imagine deciding whether to pack an umbrella before walking outside. Three clues come to mind: *How dark are the clouds?* (big clue), *Did the weather app predict rain?* (helpful clue), and *Is it Wednesday?* (useless clue). Without realizing it, your brain assigns a different importance **weight** to each clue.",
            "An **artificial neuron** works the exact same way. It takes each input value `x`, multiplies it by a learned importance **weight** `w`, adds an adjustable starting offset called a **bias** `b`, and passes that total through an **activation function** `f`: `output = f(w₁x₁ + w₂x₂ + ... + b)`.",
            "When we arrange dozens or hundreds of these neurons side by side into **Input**, **Hidden**, and **Output** layers, we create a **Multi-Layer Perceptron (MLP)**."
          ]
        },
        {
          heading: "2. Why Non-Linear Activation Functions Are Essential",
          id: "activation-functions",
          content: [
            "Suppose you skipped the activation function `f` and stacked 50 layers of plain multiplication and addition. Algebraically, multiplying linear steps together still equals *one single straight line*. A 50-layer network without non-linearity cannot even learn a curved circle or a basic `XOR` switch!",
            "Adding a bendy **non-linear activation function** after each layer gives the network expressive power:"
          ],
          table: {
            title: "Common Neural Network Activation Functions",
            headers: ["Activation", "What It Does", "Where Used Most", "Key Advantage / Watch-Out"],
            rows: [
              ["ReLU (`max(0, x)`)", "Turns negative numbers into `0`; leaves positive values untouched.", "Hidden layers of most CNNs and classic MLPs.", "Super fast and avoids shrinking gradients, though dead `0` units can occur."],
              ["GELU", "Smooth, gentle curve closely related to ReLU.", "Modern Transformers (GPT, BERT, ViT).", "Smooth transitions help very deep language models train slightly cleaner."],
              ["Sigmoid", "Squeezes any number cleanly between `0.0` and `1.0`.", "Final output layer for Yes/No binary probabilities.", "Great for probabilities; rarely used in deep hidden layers due to slow gradients."],
              ["Softmax", "Turns a list of raw scores into percentages summing to `100%`.", "Final output layer for picking 1 winner from multiple classes.", "Gives crisp multi-class confidence scores (e.g., Cat 82%, Dog 15%, Fox 3%)."]
            ]
          },
          keyTakeaways: [
            "Each neuron computes a weighted sum plus bias, then runs it through an **activation function**.",
            "Without non-linear activations (**ReLU**, **GELU**), stacking deep layers collapses mathematically into a plain linear line."
          ]
        }
      ]
    },
    {
      slug: "backpropagation-optimizers-training",
      subjectSlug: "deep-learning",
      chapterNumber: "02",
      title: "Backpropagation & Optimizers (How Networks Learn)",
      subtitle: "Tracing error backward through layers using the chain rule, and why optimizers like Adam replaced plain steps.",
      readTime: "3 min read",
      difficulty: "Intermediate",
      summary: "Demystify Backpropagation step by step, understand vanishing gradients, and see how momentum and Adam speed up neural network training.",
      sections: [
        {
          heading: "1. The Forward Pass vs. Backward Coach (Backpropagation)",
          id: "backprop-mechanics",
          content: [
            "In a large neural network, millions of weights sit stacked across dozens of hidden layers. When the network looks at an X-ray and wrongly predicts `'Healthy'` instead of `'Pneumonia'`, every connected weight contributed slightly differently to that final mistake.",
            "Training alternates cleanly between two trips through the network:",
            "• **Forward Pass:** Input numbers flow from left to right through every layer until a prediction pops out, and the **Loss Function** scores how wrong it was.",
            "• **Backward Pass (Backpropagation):** Using the calculus **Chain Rule**, the algorithm starts at the Loss score on the far right and sends a correction signal backward, layer by layer. Each layer asks: *'If I nudge my local weights up a tiny bit, does the final mistake go up or down—and how strongly?'*"
          ],
          diagram: {
            title: "One Training Step in a Deep Neural Network",
            content: `  Forward Pass  --->  [ Input ] -> [ Hidden Layer 1 ] -> [ Hidden Layer 2 ] -> [ Prediction vs Answer = Loss ]
                                                                                            |
  Backward Pass <---  [ Update W1 ] <-- [ Gradients ]  <--  [ Gradients ]  <---- [ Loss Gradient ]`,
            caption: "Information predicts left-to-right; error feedback travels right-to-left so every layer learns together."
          }
        },
        {
          heading: "2. Vanishing Gradients & Modern Optimizers (Adam)",
          id: "optimizers-vanishing-gradients",
          content: [
            "Early deep networks hit a frustrating snag called the **Vanishing Gradient problem**: as error feedback multiplied backward through 10 or 20 Sigmoid layers, fractions like `0.2 x 0.2 x 0.2...` shrank close to `0.00001`. Early layers barely changed at all!",
            "Modern networks fix this using **ReLU/GELU activations**, smart weight initialization, residual skip connections, and better step updaters. Instead of plain Stochastic Gradient Descent (`SGD`) taking identical tiny steps everywhere, **Adam (Adaptive Moment Estimation)** keeps a smooth running sense of momentum (like rolling a heavy ball down a hill past small bumps) and automatically scales step sizes per weight—making training much faster and steadier."
          ],
          codeSnippet: {
            language: "python",
            code: `import torch
import torch.nn as nn

# Define a tiny 2-layer neural network in PyTorch
model = nn.Sequential(
    nn.Linear(10, 32),  # 10 input features -> 32 hidden neurons
    nn.ReLU(),          # Non-linear switch
    nn.Linear(32, 2)    # Output scores for 2 categories
)

optimizer = torch.optim.Adam(model.parameters(), lr=0.001)
loss_fn = nn.CrossEntropyLoss()

# Inside one training iteration:
# 1. Clear old gradients  2. Forward pass  3. Measure error  4. Backprop  5. Step weights
optimizer.zero_grad()
predictions = model(torch.randn(16, 10))
loss = loss_fn(predictions, torch.randint(0, 2, (16,)))
loss.backward()
optimizer.step()`,
            caption: "PyTorch captures the exact same 5-line rhythm: clear, predict, measure loss, `backward()`, and `step()`."
          },
          keyTakeaways: [
            "**Backpropagation** uses the Chain Rule to pass exact error responsibility backward to every layer.",
            "**Vanishing Gradients** happen when backward signals shrink near zero across many layers; **ReLU** and **skip connections** prevent them.",
            "Modern **Adam** combines momentum with per-weight step sizing for smoother convergence."
          ]
        }
      ]
    },
    {
      slug: "convolutional-neural-networks-vision",
      subjectSlug: "deep-learning",
      chapterNumber: "03",
      title: "Convolutional Neural Networks (CNNs) & Vision",
      subtitle: "Why regular networks choke on high-resolution images, and how sliding filters spot edges, textures, and objects.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Discover why regular fully-connected layers blow up on photo pixels, how Convolutional filters and Pooling compress visual cues, and why ResNet skip connections unlocked ultra-deep vision.",
      sections: [
        {
          heading: "1. Why Images Need Filters Instead of Plain Connections",
          id: "cnn-motivation",
          content: [
            "Suppose you want a regular Multi-Layer Perceptron to classify a small `200 x 200` pixel color photo. That image holds `200 x 200 x 3 = 120,000` numbers! Connecting every pixel to just 1,000 hidden neurons creates **120 million weights in the very first layer**—memorizing the training photos instantly and running painfully slowly. Worse, if a cat shifts two pixels to the left, a rigid grid forgets what it learned.",
            "**Convolutional Neural Networks (CNNs)** solve both problems cleanly with a sliding magnifying glass called a **Kernel (or Filter)**—often just a tiny `3 x 3` grid of numbers that slides across the whole image, checking for the same small pattern everywhere."
          ]
        },
        {
          heading: "2. From Simple Edges to Whole Faces (Hierarchy + ResNets)",
          id: "cnn-layers",
          content: [
            "A CNN builds understanding cleanly from tiny details upward:",
            "• **Early Convolution Layers:** Detect simple vertical lines, corners, and color contrasts.",
            "• **Pooling Layers (e.g., Max Pooling):** Shrink feature maps (say replacing each `2 x 2` square with its largest signal), trimming memory and helping the model stay calm even when an object shifts slightly.",
            "• **Deeper Layers + ResNet Skip Connections:** Combine earlier patterns into eyes, wheels, feathers, and whole objects. Because stacking 50–100 layers used to make training degrade, **ResNets** added highway **skip connections** (`output = Layer(x) + x`) so signals and gradients cruise cleanly across deep architectures without fading."
          ],
          keyTakeaways: [
            "CNNs reuse tiny sliding **filters** across entire images, cutting weight counts dramatically and recognizing objects anywhere in the frame.",
            "**Pooling** shrinks spatial size gradually while **ResNet skip connections** let very deep vision models train reliably."
          ]
        }
      ]
    },
    {
      slug: "training-practice-transfer-learning",
      subjectSlug: "deep-learning",
      chapterNumber: "04",
      title: "Training Deep Models in Practice & Transfer Learning",
      subtitle: "Regularization with Dropout and BatchNorm, reusing giant pre-trained models, and real hardware tradeoffs.",
      readTime: "2 min read",
      difficulty: "Advanced",
      summary: "Learn practical engineering techniques that make deep networks train stably on real projects—and know when Deep Learning is actually overkill compared to simpler ML.",
      sections: [
        {
          heading: "1. Keeping Deep Models Stable: Dropout, BatchNorm & Data Augmentation",
          id: "training-stabilizers",
          content: [
            "Deep models have millions of weights, making them eager to memorize training examples if left unchecked. Engineers rely on three dependable guardrails:",
            "• **Dropout:** During each training round, randomly switches off a share (say 20–30%) of neurons. Since no single neuron can rely on one specific neighbor always being present, the network spreads knowledge evenly and generalizes much better.",
            "• **Batch Normalization / Layer Normalization:** Keeps activation numbers nicely centered and scaled between layers so deep training does not blow up into gigantic numbers.",
            "• **Data Augmentation:** Gently flips, crops, or shifts brightness on training photos so a 500-photo dataset teaches the model many safe variations."
          ]
        },
        {
          heading: "2. Transfer Learning—And Knowing When NOT to Use Deep Learning",
          id: "transfer-learning-tradeoffs",
          content: [
            "You almost never need a million-dollar GPU cluster to build useful deep learning apps. **Transfer Learning** lets you download an open model already trained on millions of photos or billions of text pages, keep its visual or language knowledge frozen, and simply fine-tune the last layer on your own 500 examples—often finishing in minutes on a single cloud GPU.",
            "• **Where Deep Learning Excels:** Images, audio, video, natural language text, and massive unlabeled datasets.",
            "• **Where Deep Learning Has Limits:** Clean spreadsheet/tabular business tables (where **Random Forests** or **XGBoost** frequently win with 10x less tuning and cost), low-data tasks needing crystal-clear human explanations (harder in 'black-box' deep weights), and strict low-battery edge devices unless models are shrunk (**quantized**)."
          ],
          keyTakeaways: [
            "Use **Dropout**, **Normalization**, and **Data Augmentation** to stop deep networks from memorizing small datasets.",
            "Start with **Transfer Learning** on images or text instead of training giant models from zero—and stick with tree models on ordinary spreadsheet tables."
          ]
        }
      ]
    }
  ],
  comparisons: [
    {
      title: "Comparing Deep Learning Architectures",
      headers: ["Architecture", "Built For", "How It Processes Input", "Key Advantage"],
      rows: [
        ["MLP (Fully Connected)", "Fixed-length numeric vectors & simple patterns.", "Every neuron connects to every feature in the previous layer.", "Simple building block; pairs well inside larger architectures."],
        ["CNN (Convolutional)", "Images, video frames & spatial grids.", "Tiny sliding filters reuse weights across width and height.", "Captures visual patterns efficiently with far fewer parameters."],
        ["Transformer", "Text, code, audio & multi-modal sequences.", "Self-Attention compares all tokens simultaneously.", "Parallelizable on GPUs with strong long-range memory."]
      ]
    }
  ],
  exercises: [
    {
      title: "Exercise 01: Classify Handwritten Digits with Transfer or Small CNN",
      difficulty: "Beginner",
      objective: "Train a small PyTorch or Keras CNN on MNIST or Fashion-MNIST clothing images and inspect which digits or shirts get confused most.",
      steps: [
        "Load the built-in Fashion-MNIST dataset (`28 x 28` grayscale clothing thumbnails) and normalize pixels from `0–255` down to `0.0–1.0`.",
        "Build a tiny 2-layer ConvNet with `ReLU` and `MaxPool2d`, followed by a `Linear` output layer with 10 classes.",
        "Train for 5 rounds (`epochs`) using the `Adam` optimizer and record accuracy on the unseen test split.",
        "Print 5 misclassified images—notice whether mistakes look genuinely ambiguous (like Shirt vs. T-Shirt)."
      ]
    },
    {
      title: "Exercise 02: Spot the Impact of Dropout",
      difficulty: "Intermediate",
      objective: "Train two versions of a medium network on a small subset (1,000 samples)—one without regularization and one with `Dropout(0.3)`—and watch training vs. validation loss.",
      steps: [
        "Run 25 epochs without Dropout and note where validation loss starts rising even while training loss drops near `0`.",
        "Add `nn.Dropout(0.3)` between hidden layers and re-run.",
        "Compare the final gap between training accuracy and validation accuracy."
      ]
    }
  ],
  faqs: [
    {
      question: "How much data do I need for Deep Learning?",
      answer: "Training a deep network completely from scratch usually needs tens of thousands to millions of examples. However, using **Transfer Learning** (starting from an existing pre-trained model), you can often get strong results on a custom image or text task with just 200 to 2,000 clean labeled examples."
    },
    {
      question: "Why do deep learning models need GPUs instead of normal CPUs?",
      answer: "A standard CPU has a handful of very fast cores built to run complex logic steps one after another. A Graphics Processing Unit (**GPU**) packs thousands of smaller cores designed to multiply giant grids of numbers (**matrices**) simultaneously—speeding up neural training by 20x to 100x."
    }
  ],
  relatedArticleSlugs: [
    "ai-vs-machine-learning-vs-deep-learning",
    "how-do-large-language-models-generate-responses",
    "can-ai-actually-reason",
    "how-to-write-better-ai-prompts"
  ],
  externalReferences: [
    { title: "PyTorch Official Tutorials", type: "Official Docs" },
    { title: "Deep Learning (Ian Goodfellow, Yoshua Bengio, Aaron Courville)", type: "Book" },
    { title: "Fast.ai Practical Deep Learning for Coders", type: "Official Docs" }
  ]
};
