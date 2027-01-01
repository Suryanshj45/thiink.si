export type CompanySource={title:string;url:string;date:string;evidence:string;confidence:string};
export type Company={slug:string;name:string;region:string;focus:string;loop:string;signal:string;path:string[];sources:CompanySource[]};
export type CompanyQuestion={id:string;company:string;title:string;role:string;topic:string;difficulty:string;type:string;recency:string;minutes:number;prompt:string;hints:string[];editorial:string;followups:string[];frequency:string;confidence:string};
export const companies:Company[]=[
 {
  "slug": "google",
  "name": "Google",
  "region": "Global \u00b7 India",
  "focus": "ML fundamentals, coding bar, ML system design",
  "loop": "2 coding \u00b7 ML domain or design \u00b7 Googleyness",
  "signal": "Choose, compute and defend \u2014 definitions alone rarely survive follow-ups.",
  "path": [
   "Probability, metrics, imbalance",
   "ML coding: regression, attention, top-k",
   "Scoped ranking design + experimentation"
  ],
  "sources": [
   {
    "title": "Google ML Engineer interview process",
    "url": "https://www.datainterview.com/blog/google-machine-learning-engineer-interview",
    "date": "reports 2024\u20132026",
    "evidence": "Prep synthesis",
    "confidence": "Medium"
   },
   {
    "title": "Interviewing at Google",
    "url": "https://careers.google.com/interview-tips/",
    "date": "official, accessed 2027-01-01",
    "evidence": "Official guidance",
    "confidence": "High (process)"
   },
   {"title": "Google MLE India reports", "url": "https://www.easylearnspace.com/learn/interview-questions/exp-google-mle-2025", "date": "reports 2025", "evidence": "Report compilation", "confidence": "Medium"}
  ]
 },
 {
  "slug": "meta",
  "name": "Meta",
  "region": "Global \u00b7 London",
  "focus": "Coding speed, ranking/ads/integrity design",
  "loop": "2 coding \u00b7 ML design \u00b7 behavioural",
  "signal": "Design is the differentiator: loss, labels, evaluation, serving.",
  "path": [
   "DSA speed + ML-flavoured coding",
   "Ranking: retrieval, position bias, NDCG",
   "Experimentation and guardrails"
  ],
  "sources": [
   {
    "title": "Meta ML interview guide",
    "url": "https://2daysbeforeinterview.com/companies/meta/guides/machine-learning",
    "date": "updated ~Dec 2026",
    "evidence": "Aggregator, asked-counts",
    "confidence": "Medium"
   },
   {
    "title": "Meta MLE London experience",
    "url": "https://www.jointaro.com/interviews/companies/meta/experiences/machine-learning-engineer-london-england-march-1-2024-no-offer-neutral-212abc8e/",
    "date": "1 Mar 2024",
    "evidence": "First-hand report",
    "confidence": "High (n=1)"
   },
   {"title": "Meta senior MLE experience", "url": "https://experiences.toptechtransition.com/e/meta-facebook-senior-machine-learning-engineer-interview-3dfc5c", "date": "Nov 2024", "evidence": "First-hand report", "confidence": "High (n=1)"}
  ]
 },
 {
  "slug": "amazon",
  "name": "Amazon",
  "region": "Global \u00b7 India",
  "focus": "Breadth + depth, practical ML, Leadership Principles",
  "loop": "DSA \u00b7 ML breadth \u00b7 ML depth \u00b7 scalable ML",
  "signal": "Maths behind algorithms, plus project defence in STAR form.",
  "path": [
   "Breadth: trees, regularisation, metrics",
   "Depth: derive your project's core method",
   "Scale, cost and Pareto trade-offs"
  ],
  "sources": [
   {
    "title": "Amazon Applied Scientist experience",
    "url": "https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-applied-scientist/",
    "date": "Oct 2023",
    "evidence": "First-hand report",
    "confidence": "High (n=1)"
   },
   {
    "title": "Amazon AS intern journey",
    "url": "https://medium.com/@thareeshareddy156/navigating-the-amazon-interview-journey-from-ml-summer-school23-to-applied-scientist-intern-ae855b4ca758",
    "date": "Jan 2024",
    "evidence": "First-hand report",
    "confidence": "High (n=1)"
   },
   {"title": "Amazon AS intern experience", "url": "https://medium.com/@suparna_chakraborty/amazon-applied-scientist-intern-experience-17a8325860bc", "date": "Apr 2024", "evidence": "First-hand report", "confidence": "High (n=1)"}
  ]
 },
 {
  "slug": "microsoft",
  "name": "Microsoft",
  "region": "Global \u00b7 US",
  "focus": "Statistics, experimentation, ML coding without libraries",
  "loop": "OA \u00b7 ML coding \u00b7 ML/LLM depth \u00b7 evaluation",
  "signal": "Prove it, code it from scratch, then question the experiment.",
  "path": [
   "Proofs: convexity, MLE, PCA",
   "From-scratch: k-means, logistic, PR curve",
   "A/B pitfalls, calibration, human eval"
  ],
  "sources": [
   {
    "title": "Microsoft Applied Scientist guide",
    "url": "https://www.educative.io/interview/companies/microsoft/applied-scientist",
    "date": "current ~Dec 2026",
    "evidence": "Aggregator guide",
    "confidence": "Medium"
   },
   {
    "title": "Microsoft AS & DS reports",
    "url": "https://www.easylearnspace.com/learn/interview-questions/exp-microsoft-applied-scientist",
    "date": "Sep\u2013Dec 2025",
    "evidence": "Report compilation",
    "confidence": "Medium"
   },
   {"title": "Research engineer interview patterns", "url": "https://www.datainterview.com/blog/research-engineer-interview-prep", "date": "reviewed Oct 2026", "evidence": "Prep synthesis", "confidence": "Medium"}
  ]
 },
 {
  "slug": "netflix",
  "name": "Netflix",
  "region": "Global",
  "focus": "Personalization, experimentation, production ownership",
  "loop": "Screen \u00b7 practical coding \u00b7 production ML design \u00b7 culture",
  "signal": "Offline win means nothing until members benefit.",
  "path": [
   "Ranking + position bias",
   "Experiment design and long-term metrics",
   "Production failure, drift, rollback"
  ],
  "sources": [
   {
    "title": "Netflix MLE guide",
    "url": "https://www.educative.io/interview/companies/netflix/machine-learning-engineer",
    "date": "current ~Dec 2026",
    "evidence": "Aggregator guide",
    "confidence": "Medium"
   },
   {
    "title": "Netflix MLE process",
    "url": "https://trueinterview.io/study/netflix-machine-learning-engineer-interview-process",
    "date": "reports 2025\u20132026",
    "evidence": "Aggregator, 14 reports claimed",
    "confidence": "Medium"
   },
   {"title": "Spotify & Netflix MLE reports", "url": "https://www.easylearnspace.com/learn/interview-questions/exp-spotify-netflix", "date": "reports 2025", "evidence": "Report compilation", "confidence": "Medium"}
  ]
 },
 {
  "slug": "uber",
  "name": "Uber",
  "region": "Global \u00b7 Bengaluru/Hyderabad",
  "focus": "Marketplace ML: ETA, pricing, ranking, interference",
  "loop": "Coding \u00b7 applied ML \u00b7 ML design \u00b7 collaboration",
  "signal": "The obvious metric is often wrong on a two-sided marketplace.",
  "path": [
   "ETA features, leakage, freshness",
   "Marketplace experimentation",
   "Drift and safe frequent updates"
  ],
  "sources": [
   {
    "title": "Uber MLE reports",
    "url": "https://www.easylearnspace.com/learn/interview-questions/exp-uber-mle",
    "date": "accessed 2027-01-01",
    "evidence": "Report compilation",
    "confidence": "Medium-Low"
   },
   {
    "title": "Uber MLE process",
    "url": "https://leetml.org/company/uber-ml-interview-guide.html",
    "date": "2026 guide",
    "evidence": "Aggregator, free portion",
    "confidence": "Medium"
   },
   {"title": "Feature engineering interview patterns", "url": "https://www.datainterview.com/blog/feature-engineering-interview-questions", "date": "accessed 2027-01-01", "evidence": "Prep synthesis", "confidence": "Medium-Low"}
  ]
 },
 {
  "slug": "airbnb",
  "name": "Airbnb",
  "region": "Global",
  "focus": "Marketplace ranking, trust, embeddings, values",
  "loop": "Coding \u00b7 2 ML design \u00b7 deep dive \u00b7 core values",
  "signal": "Offline vs online disagreement is the interview.",
  "path": [
   "Two-stage retrieval and embeddings",
   "Trust classifiers under imbalance",
   "Skew, drift, A/B design"
  ],
  "sources": [
   {
    "title": "Airbnb MLE guide",
    "url": "https://www.educative.io/interview/companies/airbnb/machine-learning-engineer",
    "date": "current ~Dec 2026",
    "evidence": "Aggregator guide",
    "confidence": "Medium"
   },
   {
    "title": "Airbnb MLE 2026",
    "url": "https://leetml.org/company/airbnb-ml-interview-guide.html",
    "date": "examples Jan\u2013Sep 2026",
    "evidence": "Aggregator, free portion",
    "confidence": "Medium"
   },
   {"title": "ML interview patterns across companies", "url": "https://onsiteday.com/guides/machine-learning-interview-questions/", "date": "reports 2022-2026", "evidence": "Aggregator synthesis", "confidence": "Medium"}
  ]
 },
 {
  "slug": "openai",
  "name": "OpenAI",
  "region": "Global",
  "focus": "Implement, debug, evaluate; research taste",
  "loop": "Coding \u00b7 ML/PyTorch \u00b7 systems \u00b7 research deep dive",
  "signal": "Tensor shapes, numerical stability and capacity maths.",
  "path": [
   "Attention, KV cache, sampling from scratch",
   "Training/inference debugging",
   "Evals, contamination, ablations"
  ],
  "sources": [
   {
    "title": "OpenAI Research Engineer guide",
    "url": "https://codinzhub.com/blog/guides/openai/research-engineer",
    "date": "updated 26 Dec 2026",
    "evidence": "Aggregator synthesis",
    "confidence": "Medium"
   },
   {
    "title": "OpenAI Research Scientist process",
    "url": "https://trueinterview.io/study/openai-research-scientist-interview-process",
    "date": "current Dec 2026",
    "evidence": "Aggregator synthesis",
    "confidence": "Medium"
   },
   {"title": "Research engineer interview prep", "url": "https://www.calibrd.com/interview-prep/research-engineer", "date": "2026 update", "evidence": "Prep synthesis", "confidence": "Medium"}
  ]
 },
 {
  "slug": "anthropic",
  "name": "Anthropic",
  "region": "Global",
  "focus": "Practical building, LLM serving, safety and values",
  "loop": "Progressive coding \u00b7 system design \u00b7 values",
  "signal": "Build the simplest correct thing; defend safety trade-offs.",
  "path": [
   "Progressive practical coding",
   "LLM serving: batching, queues, GPU maths",
   "Eval design and failure honesty"
  ],
  "sources": [
   {
    "title": "Anthropic interview process",
    "url": "https://interviewing.io/anthropic-interview-questions",
    "date": "2026 conversations",
    "evidence": "Aggregator synthesis",
    "confidence": "Medium"
   },
   {
    "title": "Anthropic process guide",
    "url": "https://www.interviewcake.com/anthropic-interview-process",
    "date": "updated Dec 2026",
    "evidence": "Guide, official vs reported",
    "confidence": "Medium-High"
   },
   {"title": "Frontier lab loop synthesis", "url": "https://dev.to/frontierloop/what-the-anthropic-openai-swe-interview-loop-is-actually-like-from-60-reported-accounts-1c3g", "date": "accounts 2024-2026", "evidence": "Synthesis of public accounts", "confidence": "Medium"}
  ]
 },
 {
  "slug": "apple",
  "name": "Apple",
  "region": "Global \u00b7 Cupertino",
  "focus": "Team-specific ML, privacy, on-device constraints",
  "loop": "HM \u00b7 tech screen \u00b7 coding \u00b7 ML design",
  "signal": "Privacy and minimisation are raised early, not as polish.",
  "path": [
   "Embeddings and retrieval basics",
   "On-device latency/memory budgets",
   "Hallucination and eval design"
  ],
  "sources": [
   {
    "title": "Apple MLE guide",
    "url": "https://www.educative.io/interview/companies/apple/machine-learning-engineer",
    "date": "current ~Dec 2026",
    "evidence": "Aggregator guide",
    "confidence": "Medium"
   },
   {
    "title": "Apple & LinkedIn reports",
    "url": "https://www.easylearnspace.com/learn/interview-questions/exp-apple-linkedin",
    "date": "Nov 2025 / Apr 2025",
    "evidence": "Report compilation",
    "confidence": "Medium"
   }
  ]
 },
 {
  "slug": "linkedin",
  "name": "LinkedIn",
  "region": "Global \u00b7 US",
  "focus": "Rapid ML concepts, feed ranking, skills graph",
  "loop": "Phone: coding + theory \u00b7 5 onsite rounds",
  "signal": "Twenty-five minutes of concepts, no hiding behind names.",
  "path": [
   "Rapid-fire fundamentals with derivations",
   "Feed ranking and cold start",
   "Logistic regression debugging"
  ],
  "sources": [
   {
    "title": "LinkedIn AI Engineer screen",
    "url": "https://www.jointaro.com/interviews/companies/linkedin/experiences/ai-engineer-san-francisco-ca-september-18-2024-no-offer-positive-697a5bf5/",
    "date": "18 Sep 2024",
    "evidence": "First-hand report",
    "confidence": "High (n=1)"
   },
   {
    "title": "LinkedIn MLE process",
    "url": "https://trueinterview.io/study/linkedin-machine-learning-engineer-interview-process",
    "date": "current Dec 2026",
    "evidence": "Aggregator synthesis",
    "confidence": "Medium"
   }
  ]
 },
 {
  "slug": "spotify",
  "name": "Spotify",
  "region": "Europe \u00b7 Global",
  "focus": "Recommendations, ML data, experimentation, values",
  "loop": "ML screen \u00b7 assessment day: data, design, depth, values",
  "signal": "Recommenders plus the data underneath them.",
  "path": [
   "Playlist/recsys design",
   "SQL + A/B metrics",
   "Take-home storytelling"
  ],
  "sources": [
   {
    "title": "Spotify MLE offer account",
    "url": "https://www.njordy.com/2025/08/31/ml_engineer_spotify/",
    "date": "31 Aug 2025",
    "evidence": "First-hand report",
    "confidence": "High (n=1)"
   },
   {
    "title": "Spotify DS guide",
    "url": "https://www.educative.io/interview/companies/spotify/data-scientist",
    "date": "current ~Dec 2026",
    "evidence": "Aggregator guide",
    "confidence": "Medium"
   }
  ]
 },
 {
  "slug": "flipkart",
  "name": "Flipkart",
  "region": "India",
  "focus": "Mathematical modelling depth, hands-on modelling",
  "loop": "Project \u00b7 2-hr hands-on \u00b7 maths depth \u00b7 design",
  "signal": "Derive logistic loss, then ship a classifier in two hours.",
  "path": [
   "MLE/MAP, BCE, PCA derivations",
   "End-to-end tabular modelling",
   "Cold-start credit/fraud design"
  ],
  "sources": [
   {
    "title": "Flipkart DS experience",
    "url": "https://www.interviewquery.com/guides/flipkart-data-scientist/experiences/40990",
    "date": "Dec 2026",
    "evidence": "Candidate report",
    "confidence": "Medium"
   },
   {
    "title": "Flipkart DS handbook",
    "url": "https://medium.com/accredian/the-official-handbook-for-data-scientist-interviews-at-flipkart-2022-c4dcfbaf1181",
    "date": "Feb 2022",
    "evidence": "Secondary guide",
    "confidence": "Medium-Low"
   }
  ]
 },
 {
  "slug": "swiggy",
  "name": "Swiggy",
  "region": "India",
  "focus": "SQL, statistics, ETA and allocation cases",
  "loop": "SQL/Python \u00b7 ML+stats \u00b7 product case \u00b7 HM",
  "signal": "India DS bar: SQL fluency plus a product decision.",
  "path": [
   "Window functions and metric SQL",
   "Probability and metrics",
   "ETA / allocation optimisation"
  ],
  "sources": [
   {
    "title": "Swiggy DS guide",
    "url": "https://www.interviewquery.com/guides/swiggy-data-scientist",
    "date": "reports incl. Sep 2025",
    "evidence": "Aggregator, 6 reports",
    "confidence": "Medium"
   },
   {
    "title": "Swiggy DS1 experience",
    "url": "https://devbrainiac.com:443/blogs/146/swiggy-data-scientist-1-interview-experience-python-sql-machine-learning-product-design-selected/",
    "date": "accessed 2027-01-01",
    "evidence": "Candidate account",
    "confidence": "Medium"
   }
  ]
 },
 {
  "slug": "zomato",
  "name": "Zomato",
  "region": "India",
  "focus": "Restaurant recs, ETA, cold start, search ranking",
  "loop": "Project \u00b7 technical \u00b7 case \u00b7 managerial",
  "signal": "CTR is not dinner. Optimise the order, not the click.",
  "path": [
   "Dish/restaurant recommendation",
   "ETA cascade features",
   "Cold start and retraining"
  ],
  "sources": [
   {
    "title": "Zomato DS experience",
    "url": "https://interviewexperiences.in/experience/zomato/zomato-data-scientist-dec22-offer",
    "date": "Dec 2022",
    "evidence": "First-hand report",
    "confidence": "High (n=1)"
   },
   {
    "title": "Zomato MLE prep",
    "url": "https://knok.work/blog/zomato-machine-learning-engineer-interview.html",
    "date": "2026 guide",
    "evidence": "Prep synthesis",
    "confidence": "Low-Medium"
   }
  ]
 },
 {
  "slug": "razorpay",
  "name": "Razorpay",
  "region": "India",
  "focus": "Payments fraud, imbalance, success-rate diagnosis",
  "loop": "Stats/ML/SQL \u00b7 case \u00b7 leadership",
  "signal": "Precision, recall and money: thresholds are business decisions.",
  "path": [
   "Fraud features and imbalance",
   "Incident diagnosis: model vs data",
   "Checkout A/B with dependence"
  ],
  "sources": [
   {
    "title": "Razorpay DS prep",
    "url": "https://knok.work/blog/razorpay-data-scientist-interview.html",
    "date": "2026 guide",
    "evidence": "Prep synthesis",
    "confidence": "Low-Medium"
   },
   {
    "title": "India DS/ML guide",
    "url": "https://interviewprep.cloud/how-to-crack-a-data-science-ml-interview-in-india-2026-guide/",
    "date": "Apr 2026",
    "evidence": "Cross-company guide",
    "confidence": "Low-Medium"
   }
  ]
 }
];
export const companyQuestions:CompanyQuestion[]=[
 {
  "id": "google-1",
  "company": "google",
  "title": "The 99% fraud model",
  "role": "ML Engineer",
  "topic": "Metrics & imbalance",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 25,
  "prompt": "A fraud model reports 99.1% accuracy on 2M daily transactions where fraud is 0.2%. The team wants to auto-block its top 5,000 scores. What do you compute before agreeing, and what threshold policy do you propose?",
  "hints": [
   "Accuracy is dominated by the majority class. Start from capacity: 5,000 auto-blocks per day.",
   "Only ~4,000 fraud/day exist (0.2% of 2M), so precision@5000 has an 80% ceiling even if ranking is perfect.",
   "Set auto-block by expected cost, keep a review band below it, and guardrail false positives by segment."
  ],
  "editorial": "Note the ceiling: only ~4,000 fraud/day exist, so precision@5000 cannot exceed 80%; compute precision@5000, recall at that capacity, expected loss prevented vs good users blocked, and calibration within the top 5,000 scores (top 0.25%). Propose threshold by expected cost, with a review band below auto-block and guardrails on false-positive rate by segment. Accuracy never enters the decision.",
  "followups": [
   "What changes if fraud prevalence doubles during a sale?",
   "How would you validate the threshold if blocked transactions never reveal whether they were fraud?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "google-2",
  "company": "google",
  "title": "Two-stage video ranking, one decision",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Design ranking for a video home feed: 50M-item catalogue, 200ms p95 serving budget per request, watch time is the stated goal. Scope your answer to labels, retrieval, ranking features and evaluation — and name where watch time misleads.",
  "hints": [
   "Business metric → labels/bias → retrieval → ranking → offline/online eval.",
   "Retrieval must recall candidates from the 50M-item catalogue within budget; the ranker then optimises multi-task labels, not watch time alone.",
   "Correct position bias in training, then judge offline NDCG/interleaving against online retention, not clicks alone."
  ],
  "editorial": "Retrieval (two-tower + ANN, recall@k) then ranker with position-bias correction; labels as multi-task (click, watch, satisfaction survey) to avoid clickbait optimum; offline NDCG + interleaving, online A/B with retention guardrail. Watch time rewards outrage and autoplay traps.",
  "followups": [
   "How do you handle a brand-new creator with no history?",
   "What signal would tell you watch time is rewarding outrage or autoplay traps?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "google-3",
  "company": "google",
  "title": "Attention from scratch, shapes first",
  "role": "ML Engineer",
  "topic": "Transformers",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Implement scaled dot-product multi-head attention in NumPy for x of shape (2, 16, 64), 4 heads, with a causal mask. State every intermediate shape and why the scale factor is sqrt(d_k).",
  "hints": [
   "Split heads before transposing; mask before softmax, not after.",
   "d_k = 64/4 = 16; scores are (2,4,16,16) before masking.",
   "Add the -inf causal mask before row-wise softmax, then concat heads back to (2,16,64) before the output projection."
  ],
  "editorial": "Q,K,V projections → reshape (2,4,16,16) → scores (2,4,16,16)/sqrt(16) → add -inf mask → softmax rows → weighted V → concat → output projection. Scaling by 1/sqrt(d_k) keeps score variance ~1 so softmax does not saturate into near-one-hot rows with vanishing gradients.",
  "followups": [
   "What breaks numerically if you mask after softmax?",
   "How does KV caching change inference cost once this is autoregressive?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "meta-4",
  "company": "meta",
  "title": "Location recommendations that repeat",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Design 'places near you' recommendations: sparse check-ins, strong distance decay, new city launch next month. Cover objective, candidate generation, features, loss and evaluation.",
  "hints": [
   "Distance is a feature and a bias. Separate retrieval radius from ranking score.",
   "Generate candidates by geo-index, popularity and social graph; rank visits, not taps, with distance and open-now features.",
   "Check recall@k and NDCG by city slice offline; in the new city start from popularity/category priors plus explore slots."
  ],
  "editorial": "Objective: visits, not taps. Candidates by geo-index + popularity + social graph; features distance, category affinity, freshness, open-now; listwise/pairwise loss with position-bias handling; offline recall@k + NDCG by city slice, online A/B on visit rate with diversity guardrail. Cold city: popularity + category priors, explore slots.",
  "followups": [
   "How do you detect the model just learned 'closest wins'?",
   "How much exploration can a new city afford before visit rate suffers?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "meta-5",
  "company": "meta",
  "title": "Harmful content: loss is the product",
  "role": "ML Engineer",
  "topic": "Classification & calibration",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "A classifier flags harmful posts on 400M posts/day. Prevalence 0.05%, reviewers can see 20k/day, a missed viral post costs far more than a wrong removal — but wrong removals of journalists are a PR incident. Design loss, threshold and evaluation.",
  "hints": [
   "Two error types, two different costs, two different populations.",
   "At 0.05% of 400M posts there are ~200k harmful posts/day, so 20k reviews cover only the top slice — rank the queue by expected harm (score × reach velocity).",
   "Auto-remove only the very-high-precision slice; evaluate precision@20k, viral-subset recall, and news-account slices separately."
  ],
  "editorial": "Cost-sensitive thresholding with separate bands: auto-remove only very high precision slice, review queue ranked by expected harm (score × reach velocity), appeal path. Evaluate precision@capacity, recall on viral subset, slice metrics for news accounts; calibrate scores so thresholds mean probabilities.",
  "followups": [
   "How do adversarial users probing the threshold change your design?",
   "How do you estimate recall when most unflagged posts are never reviewed?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "meta-6",
  "company": "meta",
  "title": "Two coding questions, 40 minutes",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 40,
  "prompt": "Implement top-k frequent items from a stream with bounded memory, then AUC from raw scores and labels including ties. Explain complexity and the tie rule.",
  "hints": [
   "Heap of size k over exact counters; with bounded memory, SpaceSaving with error ≤ N/m. AUC is a ranking probability — ties count half.",
   "Exact top-k needs a counter per distinct item; truly bounded memory means SpaceSaving/Count-Min with a stated error bound, not exactness.",
   "For AUC use average ranks for ties: P(score_pos > score_neg) + 0.5·P(equal)."
  ],
  "editorial": "Exact top-k needs a counter per distinct item (O(m) memory for m distinct items, O(n + m log k) time). With truly bounded memory use SpaceSaving/Count-Min and state the error bound (≤ N/m overestimate); exactness is what you give up. AUC via Mann-Whitney: P(score_pos > score_neg) + 0.5·P(equal), computed by sorted ranks with average ranks for ties.",
  "followups": [
   "Why is AUC insensitive to calibration, and when does that hurt?",
   "What error bound do you report for top-k if the stream length N is unknown in advance?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "amazon-7",
  "company": "amazon",
  "title": "Breadth, but applied: trees vs logistic",
  "role": "Applied Scientist",
  "topic": "Classical ML",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2023–2024",
  "minutes": 25,
  "prompt": "Tabular churn, 40k rows, 60 features, many categoricals. A gradient-boosted tree beats logistic regression offline by 0.03 AUC. When do you still ship logistic, and what do you check first?",
  "hints": [
   "Interrogate the offline win before defending either model.",
   "Check leakage, time-based split and calibration before trusting the 0.03 AUC gap; slice performance across time folds.",
   "Ship logistic if the tree's gain is leakage/unstable or coefficients are needed for intervention; otherwise ship the calibrated tree."
  ],
  "editorial": "Check leakage (post-churn features), time-based split, calibration, slice performance, latency/interpretability needs, and drift sensitivity. Ship logistic if the tree's gain is leakage or unstable across time folds, or if coefficients are needed for intervention. Otherwise ship tree with calibration + monitoring.",
  "followups": [
   "Derive why L2 shrinks coefficients but rarely zeroes them.",
   "What drift would make the tree degrade faster than logistic after launch?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-8",
  "company": "amazon",
  "title": "Regularisation and inference scaling",
  "role": "Applied Scientist",
  "topic": "Neural nets",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2023–2024",
  "minutes": 25,
  "prompt": "Your network uses dropout 0.5 and batch norm. Validation is strong, production scores shifted after deployment with batch size 1. Diagnose both mechanisms and the fix.",
  "hints": [
   "Dropout and batch norm behave differently in train vs eval — and batch norm depends on batch statistics.",
   "With inverted dropout, train-time scaling by 1/(1-p) makes inference the identity; batch norm at batch size 1 must use running statistics.",
   "Check eval mode and stale running stats under drift; consider layer/group norm for small-batch serving."
  ],
  "editorial": "Dropout must be disabled at inference (with inverted dropout, train-time scaling by 1/(1-p) makes inference the identity); batch norm must use running statistics, not batch-1 statistics. Production shift suggests eval mode not set or running stats stale under drift. Fix: model.eval(), freeze BN, monitor activation stats, consider layer/group norm for small-batch serving.",
  "followups": [
   "Why does input scaling change optimisation, not just numerics?",
   "How do you distinguish stale BN running stats from genuine input drift?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-9",
  "company": "amazon",
  "title": "Optimisation with Pareto trade-offs",
  "role": "Applied Scientist",
  "topic": "Optimisation",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "A fulfilment model can cut cost 4% but adds 0.8 days delivery for 6% of orders. Formulate the decision: objective, constraints, validation in production, and how you present the trade-off.",
  "hints": [
   "One scalar objective hides who pays. Make the frontier explicit.",
   "Minimise cost subject to a delivery-promise constraint per segment; show the Pareto frontier, not one point.",
   "Validate with a geo-split experiment and shadow mode, guardrailing late rate and cancellations."
  ],
  "editorial": "Multi-objective: minimise cost subject to delivery-promise constraint per segment; show Pareto frontier, not one point. Validate with geo-split experiment, guardrails on late rate and cancellations, shadow mode first. Present the decision as a priced trade-off: currency saved per additional late order, by segment.",
  "followups": [
   "What if the 6% are your highest-value customers?",
   "Who sets the exchange rate between cost saved and an additional late order?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-10",
  "company": "microsoft",
  "title": "Prove binary cross-entropy is convex",
  "role": "Applied Scientist",
  "topic": "Maths & proof",
  "difficulty": "Hard",
  "type": "Fundamentals",
  "recency": "2025",
  "minutes": 30,
  "prompt": "Prove BCE loss in the logit z is convex, compute its gradient, and explain what convexity does and does not guarantee once the logit comes from a neural network.",
  "hints": [
   "Second derivative of softplus form is p(1-p) ≥ 0.",
   "Write L(z) = log(1+e^z) − yz and differentiate twice.",
   "Convex in the logit z does not imply convex in network parameters once z is a nonlinear function of the weights."
  ],
  "editorial": "L(z)=log(1+e^z)-yz; L'=σ(z)-y; L''=σ(z)(1-σ(z))≥0, so convex in z. Composition with a nonlinear network destroys convexity in parameters — guarantees about global optimum vanish, but the per-example loss geometry still gives clean gradients.",
  "followups": [
   "Where does label smoothing change the optimum?",
   "Is BCE convex jointly in (w, b) for logistic regression? Why?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-11",
  "company": "microsoft",
  "title": "Code the precision–recall curve",
  "role": "Data Scientist",
  "topic": "ML coding",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025",
  "minutes": 30,
  "prompt": "Without sklearn, compute precision and recall at every distinct threshold for scores/labels, then average precision. Handle ties correctly and state complexity.",
  "hints": [
   "Sort once, sweep thresholds, update TP/FP incrementally; ties move together.",
   "Group equal scores into one threshold step before updating TP/FP, or AP is inflated.",
   "AP sums over distinct thresholds in descending order with R_0 = 0; complexity is dominated by the O(n log n) sort."
  ],
  "editorial": "Sort descending O(n log n); group equal scores before updating counts; precision=TP/(TP+FP), recall=TP/P; AP = Σ_n (R_n − R_{n−1})·P_n over distinct thresholds in descending score order, with R_0 = 0; grouping ties into one step avoids inflated AP.",
  "followups": [
   "When is PR-AUC more honest than ROC-AUC?",
   "How do you handle the case with zero positives when computing AP?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-12",
  "company": "microsoft",
  "title": "A/B test that lies three ways",
  "role": "Data Scientist",
  "topic": "Experimentation",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "A feature shows +2.1% clicks, p=0.03, after the team peeked daily for 9 days, ran 14 metrics, and assignment logs show a 52/48 split on 200k users. Give your launch verdict and the analysis you redo.",
  "hints": [
   "Peeking, multiplicity and SRM — each alone can manufacture p=0.03.",
   "At 200k users a 52/48 split is far beyond chance: run the SRM chi-square first, before interpreting p=0.03.",
   "Peeking needs sequential boundaries or a fixed horizon; 14 metrics need a pre-declared primary plus correction."
  ],
  "editorial": "Verdict: do not launch on this. Test the 52/48 split against the intended ratio (SRM chi-square); at this n it is far beyond chance, signalling an assignment/logging bug — investigate first. Peeking inflates false positives; use sequential boundaries or fixed horizon. 14 metrics need a pre-declared primary + correction. Re-run clean with CUPED variance reduction and guardrails.",
  "followups": [
   "How much power did the test actually have for a 1% effect?",
   "What would CUPED fix here, and what would it not fix?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "netflix-13",
  "company": "netflix",
  "title": "Offline NDCG up, members flat",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Homepage ranker improves offline NDCG 1.8% but A/B shows flat viewing and slightly worse retention in new members. List hypotheses in order and the cuts you run.",
  "hints": [
   "Offline logs carry position bias and the old policy's choices.",
   "Order hypotheses: position/selection bias in labels, click-vs-satisfaction mismatch, novelty, new-member harm, feedback-loop narrowing.",
   "Cut by tenure, IPS-weight the offline eval, and compare an exploration bucket on long-term retention."
  ],
  "editorial": "Hypotheses: position/selection bias in training labels, objective mismatch (click vs satisfaction), novelty effect, new-member cold-start slice harm, feedback loop narrowing catalogue. Cuts: IPS-weighted offline eval, slice by tenure, long-term retention metric, exploration bucket comparison.",
  "followups": [
   "What exploration policy keeps future training data honest?",
   "How long must the A/B run before a novelty effect can be ruled out?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "netflix-14",
  "company": "netflix",
  "title": "Streaming counter under memory limits",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Count title plays in a stream too large to store, answer 'plays in last hour' approximately, and bound your error. Then say when exact counting is actually required.",
  "hints": [
   "Sliding window buckets or count-min sketch; error bound is the answer.",
   "Minute buckets expire: error is at most the partial boundary bucket; a sketch needs width ⌈e/ε⌉, depth ⌈ln(1/δ)⌉ per time slice.",
   "A single non-expiring sketch cannot answer 'last hour'; reserve exact counting for billing/royalties."
  ],
  "editorial": "Use per-title minute buckets (60 buckets, expire old): error is at most the partial boundary bucket. Or a sliding-window sketch with width w=⌈e/ε⌉, depth d=⌈ln(1/δ)⌉ per time slice, overcount-only, error ≤ ε·N_window with probability ≥ 1−δ; a single non-expiring sketch cannot answer a window query. Exact needed for billing/royalties — approximate for ranking features.",
  "followups": [
   "How do late-arriving events break the bucket scheme?",
   "What ε do you need if the counts feed ranking features rather than royalty estimates?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "netflix-15",
  "company": "netflix",
  "title": "Attention scaling and LoRA memory",
  "role": "ML Engineer",
  "topic": "Transformers",
  "difficulty": "Hard",
  "type": "Fundamentals",
  "recency": "2025–2026",
  "minutes": 30,
  "prompt": "Why divide attention scores by sqrt(d_k)? Then estimate LoRA trainable parameters and optimizer memory for adapting a 7B model, rank 16, on q and v projections only, for a 32-layer model with hidden size 4096 and full multi-head attention (q, v each 4096×4096).",
  "hints": [
   "Variance of dot product grows with d_k; LoRA params are 2·r·d per matrix.",
   "LoRA per q/v matrix is 2·16·4096 params; 2 matrices × 32 layers ≈ 8.4M trainable.",
   "Adam moments cost 8 bytes/trainable param; ~16 bytes/param is full fine-tuning state including master weights and gradients."
  ],
  "editorial": "Dot product of d_k unit-variance terms has variance d_k; scaling restores unit variance so softmax doesn't saturate. LoRA: per layer 2 matrices × 2·16·4096 ≈ 262k, ×32 layers ≈ 8.4M params; Adam moments cost 8 bytes/trainable param (fp32 m and v); including fp32 master weights and gradients, full fine-tuning state is ~16 bytes/param, i.e. ~112GB for 7B, vs ~67MB of optimiser state for 8.4M LoRA params. Base weights frozen, still stored.",
  "followups": [
   "When does LoRA rank become the bottleneck?",
   "Why does grouped-query attention change the LoRA parameter count for the v projection?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "uber-16",
  "company": "uber",
  "title": "ETA model, monitored like a product",
  "role": "ML Engineer",
  "topic": "Production ML",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Design ETA prediction: GPS pings, traffic, driver behaviour. Cover features without leakage, training labels, serving latency, drift monitoring and safe frequent updates.",
  "hints": [
   "Label is realised trip time; features must exist at prediction time.",
   "Use as-of route/traffic/weather features and completed-trip labels with censoring handled; precompute segment speeds for serving latency.",
   "Monitor residuals and ETA-quantile calibration by city/hour; canary updates with rollback."
  ],
  "editorial": "Features: route segments, time, weather, historical speeds with strict as-of timestamps. Labels from completed trips, censoring handled. Serving: precomputed segment speeds + light model, p95 budget. Monitor input drift, residual by city/hour, calibration of ETA quantiles; canary updates with rollback.",
  "followups": [
   "How does surge pricing contaminate ETA training data?",
   "How do you label trips cancelled mid-route without biasing ETA?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "uber-17",
  "company": "uber",
  "title": "Experiment on a marketplace",
  "role": "Data Scientist",
  "topic": "Experimentation",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "You A/B test a driver incentive by randomising drivers. Treated drivers take trips control drivers would have taken. Design an experiment whose estimate you would defend.",
  "hints": [
   "Interference: units compete for the same riders.",
   "Randomise by geo-zone × time switchbacks or clusters; variance comes from cluster count, not trip count.",
   "Measure marketplace outcomes — completed trips, rider wait, earnings distribution — with washout between switches."
  ],
  "editorial": "Randomise by geo-zone × time blocks (switchback) or cluster randomisation; measure marketplace-level outcomes (completed trips, rider wait, driver earnings distribution), washout between switches, variance from cluster count not trip count.",
  "followups": [
   "Why does interference bias the point estimate itself, not just its standard error?",
   "How long a washout do driver incentives need between switchback blocks?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "uber-18",
  "company": "uber",
  "title": "Logistic regression from scratch",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Implement logistic regression with L2 in NumPy: stable sigmoid, gradient, standardisation, and a convergence check. Then explain calibration of its output.",
  "hints": [
   "Stable sigmoid branches on sign of z; with mean BCE + (λ/2)‖w‖², gradient is Xᵀ(p−y)/n + λw — state your convention.",
   "Standardise using train-only statistics; check gradient norm / loss plateau for convergence.",
   "Verify calibration with reliability bins; fix with Platt/isotonic if the well-specified assumption fails."
  ],
  "editorial": "Standardise features (fit on train only), stable sigmoid, full-batch or SGD with decaying lr, check gradient norm / loss plateau. Output is a probability only if model is well-specified and calibrated — verify with reliability bins, fix with Platt/isotonic.",
  "followups": [
   "Why exclude the intercept from L2 penalty?",
   "What breaks if the classes are separable and L2 is removed?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "airbnb-19",
  "company": "airbnb",
  "title": "Home ranking with no query",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2026",
  "minutes": 45,
  "prompt": "Rank homes on a homepage with no search query: user history, location, dates unknown. Design candidate generation, ranking objective, and how you avoid showing only expensive listings.",
  "hints": [
   "No query means intent must be inferred; objective choice is the design.",
   "Candidates from geo, popularity and personalised embeddings; the objective balances booking probability, revenue and host fairness/diversity.",
   "Correct price and position bias offline; judge online on bookings, not clicks, with a diversity guardrail."
  ],
  "editorial": "Candidates: geo + popularity + personalised embedding retrieval. Objective multi-task: booking probability, revenue, host fairness/diversity constraints; price-bias correction since expensive homes convert differently. Offline: booking-weighted NDCG with position bias correction; online: bookings + host earnings spread guardrail.",
  "followups": [
   "How do you explore new listings without hurting conversion?",
   "How do you stop expensive listings crowding out better-value homes?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "airbnb-20",
  "company": "airbnb",
  "title": "Family-friendly classifier, skewed labels",
  "role": "ML Engineer",
  "topic": "Classification & calibration",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2026",
  "minutes": 30,
  "prompt": "Labels come from host self-declaration, verified for only 3% of listings. Build a classifier for 'family-friendly' and an evaluation you trust.",
  "hints": [
   "Verified subset is not a random sample.",
   "Train on verified plus weak supervision, but the verified 3% is not random: reweight only if verification propensity can be modelled from observed covariates.",
   "Report precision at the operating threshold with confidence intervals from the small verified set, and bound bias with a random audit sample."
  ],
  "editorial": "Treat self-declaration as noisy label; train on verified + weak supervision, evaluate on the verified set, reweighting only if verification propensity can be modelled from observed covariates; otherwise report verified-set metrics as a biased slice and bound the bias with a small random audit sample, audit label noise by segment. Features from photos/amenities/reviews text. Report precision at operating threshold with confidence intervals from the small verified set.",
  "followups": [
   "How large a random audit sample do you need to bound precision to ±2 points?",
   "Which segments would you audit first for label noise?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "airbnb-21",
  "company": "airbnb",
  "title": "Training/serving skew hunt",
  "role": "ML Engineer",
  "topic": "Production ML",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Offline AUC 0.91, online 0.74 from day one. No code change in the model. Walk your skew-hunting checklist in order.",
  "hints": [
   "Same model, different data path. Compare distributions feature by feature.",
   "Compare serving vs training feature distributions: freshness/defaults, join keys, timezone/units, encoding versions, null handling.",
   "Log serving features and replay them offline — the diff localises the bug; also check population and label-definition shift."
  ],
  "editorial": "Check feature freshness/defaults at serving, join keys, timezone/unit mismatches, categorical encoding versions, null handling, label definition drift, population shift (offline filtered, online all traffic). Log serving features and replay offline; the diff localises the bug.",
  "followups": [
   "Which single log would you add first?",
   "How do you tell population shift apart from feature-pipeline skew?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "openai-22",
  "company": "openai",
  "title": "KV cache capacity maths",
  "role": "Research Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 30,
  "prompt": "Estimate KV-cache memory for a 32-layer model, hidden 4096, 32 heads, context 8192, batch 16, fp16. Then decide: halve batch, quantise cache to int8, or use grouped-query attention with 8 KV heads?",
  "hints": [
   "Cache = 2 (K,V) × layers × batch × seq × kv_dim × bytes.",
   "fp16 cache is ~68.7GB; GQA with 8/32 KV heads cuts it ~4× to ~17GB, and int8 halves it again.",
   "Prefer GQA + int8 cache over halving batch if the quality eval holds, since halving batch cuts throughput headroom."
  ],
  "editorial": "2×32×16×8192×4096×2B ≈ 68.7GB. GQA 8/32 KV heads cuts to ~17GB with small quality cost; int8 halves again with dequant overhead; halving batch halves throughput headroom. Prefer GQA + int8 cache, measure quality on eval set.",
  "followups": [
   "How does paged attention change fragmentation, not total bytes?",
   "At what context length does KV cache dominate weight memory here?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-23",
  "company": "openai",
  "title": "Training loss plateaus, throughput fine",
  "role": "Research Engineer",
  "topic": "Debugging",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Loss plateaus 20% above a previous run at same scale. Data pipeline unchanged on paper. Give your debugging order: what you plot, bisect, and ablate first.",
  "hints": [
   "Bisect by reproducing the old run's first 100 steps exactly.",
   "Diff configs, data order/seed and LR schedule; plot gradient norms, activation stats, and loss on a fixed held-out batch.",
   "Check bf16 vs fp32 master weights and mask/padding bugs; ablate one change at a time from the known-good checkpoint."
  ],
  "editorial": "Compare configs diff, data order/seed, LR schedule and warmup, gradient norms per layer, activation stats, loss on a fixed held-out batch, precision (bf16 vs fp32 master weights), mask/padding bugs. Ablate one change at a time from the known-good checkpoint.",
  "followups": [
   "What signature separates LR-too-high from data corruption?",
   "What would you check if the first 100 steps reproduce exactly but the plateau remains?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-24",
  "company": "openai",
  "title": "Design an eval that resists gaming",
  "role": "Research Engineer",
  "topic": "Evals",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Design an eval for a coding agent that vendors cannot trivially game, covering contamination, grader design, variance and reporting.",
  "hints": [
   "If the grader is public and static, it becomes the training set.",
   "Private rotating tasks with execution-based tests and held-out variants, plus canary-string / n-gram contamination checks.",
   "Report multiple seeds with confidence intervals and cost/latency beside score, with a human audit of passes; publish methodology, not items."
  ],
  "editorial": "Private rotating tasks, execution-based tests plus held-out variants, contamination checks (canary strings, n-gram overlap), multiple seeds with confidence intervals, cost/latency reported beside score, human audit sample of passes. Publish methodology, not items.",
  "followups": [
   "How do you detect a model trained on your eval?",
   "How often must tasks rotate before the rotation itself becomes predictable?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-25",
  "company": "anthropic",
  "title": "LLM serving API under load",
  "role": "ML Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2026",
  "minutes": 45,
  "prompt": "Design an LLM inference API for 500 req/s peak, mean 800 input / 300 output tokens, a 70B model on H100s: streaming, batching, queueing, GPU utilisation, fairness between customers, and overload behaviour. Capacity maths first.",
  "hints": [
   "Throughput vs latency is a queueing decision before it is a model decision.",
   "Capacity first: 500 req/s × (800 input / 300 output tokens) for a 70B model on H100s sets tokens/sec/GPU and replica count.",
   "Continuous batching plus prefix caching, admission control with per-customer quotas, honest 429 load-shedding; autoscale on queue depth."
  ],
  "editorial": "Estimate tokens/sec/GPU, continuous batching, prefix caching, admission control with per-customer quotas, priority queues with aging, shed load with honest 429s, stream first token fast. Measure p95 TTFT and tokens/sec separately; autoscale on queue depth not CPU.",
  "followups": [
   "Where does batching hurt tail latency most?",
   "How do you keep one customer from starving others under overload?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-26",
  "company": "anthropic",
  "title": "Progressive coding: transactions ledger",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2026",
  "minutes": 45,
  "prompt": "Build a ledger supporting deposits, withdrawals, transfers and balance-at-time queries, then extend to concurrent transfers without negative balances (withdrawals/transfers that would overdraw are rejected). Clean code, tests as you go.",
  "hints": [
   "Invariants first: money conserved, balances never negative, history immutable.",
   "Append-only paired entries with idempotency keys; balance-at-time via sorted entries and prefix-sum binary search, assuming append-only, commit-timestamped entries.",
   "Concurrency via locking or serialisable transactions; property-test conservation and non-negative balances."
  ],
  "editorial": "Append-only entries, idempotency keys, atomic transfer as paired entries, balance-at-time via per-account sorted entries + binary search over prefix sums, assuming entries are append-only and timestamped at commit; backdated entries require recomputation or a Fenwick tree over time, locking or serialisable transactions for concurrency, property tests for conservation.",
  "followups": [
   "How do you make retries safe after a timeout?",
   "What happens to balance-at-time queries when a backdated entry arrives?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-27",
  "company": "anthropic",
  "title": "Safety eval with honest uncertainty",
  "role": "Research Engineer",
  "topic": "Evals",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "A model passes your refusal eval 98% but red-teamers find a jailbreak family. Design the reporting and release decision process.",
  "hints": [
   "A point estimate without an attack budget is marketing.",
   "Report pass rate by attack family with sample sizes, CIs, attacker-effort budget and severity weighting — not a single 98%.",
   "Every found jailbreak enters a regression suite; staged release with pre-committed monitoring and rollback criteria."
  ],
  "editorial": "Report pass rate by attack family with sample sizes and CIs, attacker effort budget, severity weighting, regression suite from every found jailbreak, staged release with monitoring and rollback criteria pre-committed. Decision memo separates measured risk from residual unknown.",
  "followups": [
   "What would make you block release despite 98%?",
   "How do you estimate residual risk from attack families not yet found?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "apple-28",
  "company": "apple",
  "title": "On-device recommendations, 50MB budget",
  "role": "ML Engineer",
  "topic": "Production ML",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "Personalise an on-device feature with a 50MB model budget, no raw user data leaving the phone. Cover model choice, updates, privacy and evaluation.",
  "hints": [
   "Constraints are the design: memory, battery, privacy.",
   "Distilled/quantised model inside the 50MB budget; on-device embeddings updated locally so no raw user data leaves the phone.",
   "Aggregate/federated telemetry with differential privacy; on-device A/B buckets reporting aggregates, popularity fallback at low confidence."
  ],
  "editorial": "Distilled/quantised small model, on-device embeddings updated locally, federated or aggregate-only telemetry with differential privacy, evaluation via on-device A/B buckets reporting aggregates. Fallback to popularity when confidence low.",
  "followups": [
   "What breaks if the model updates weekly but users update monthly?",
   "How do you measure quality if only aggregate telemetry leaves the device?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "apple-29",
  "company": "apple",
  "title": "TF-IDF to embeddings, honestly",
  "role": "ML Engineer",
  "topic": "NLP & retrieval",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2025–2026",
  "minutes": 25,
  "prompt": "Explain TF-IDF, then when embeddings beat it for search and when they lose. Include a hybrid design and evaluation.",
  "hints": [
   "Exact-match terms (names, codes) are where embeddings lose.",
   "tf is often 1+log count and idf = log(N/df): the log compresses the huge df range so common terms are downweighted smoothly, not zeroed.",
   "Hybrid reciprocal-rank fusion; evaluate recall@k and MRR sliced by navigational vs exploratory queries."
  ],
  "editorial": "TF-IDF: tf (often 1+log count) × idf = log(N/df), sparse exact match; the log compresses the huge df range so common terms are downweighted smoothly, not zeroed. Embeddings: semantic recall, synonymy. Hybrid reciprocal-rank fusion; evaluate recall@k and MRR on judged queries, slice by query type (navigational vs exploratory).",
  "followups": [
   "Why does IDF use a logarithm?",
   "When would pure TF-IDF beat the hybrid on latency or freshness?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "apple-30",
  "company": "apple",
  "title": "Hallucination eval for a summariser",
  "role": "ML Engineer",
  "topic": "Evals",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 30,
  "prompt": "Design evaluation for an on-device note summariser: faithfulness, omission, privacy of eval data, and a ship bar.",
  "hints": [
   "Faithfulness and coverage trade off; measure both.",
   "Claim-level entailment checks for faithfulness plus omission rate on key points; human rating sample with inter-rater agreement.",
   "Synthetic and consented eval sets only; pre-set ship bar per metric with worst-slice reporting, not averages alone."
  ],
  "editorial": "Claim-level entailment checks against source, omission rate on key points, human rating sample with inter-rater agreement, synthetic + consented eval sets only. Ship bar pre-set per metric with worst-slice reporting, not averages alone.",
  "followups": [
   "How do you eval without collecting users' notes?",
   "How do you weight omission of a critical point against a minor detail?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "linkedin-31",
  "company": "linkedin",
  "title": "Rapid fire: Adam vs SGD, with reasons",
  "role": "AI Engineer",
  "topic": "Neural nets",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2024–2025",
  "minutes": 20,
  "prompt": "In five minutes: when does Adam beat SGD, when is SGD+momentum reported to generalise better, and what evidence would you check, and what does weight decay do differently in AdamW?",
  "hints": [
   "Adaptive per-parameter steps vs noise structure of SGD.",
   "Adam's per-coordinate scaling helps sparse/ill-conditioned gradients; SGD+momentum is often reported to generalise better in vision — state the conditions and evidence.",
   "AdamW decouples weight decay from adaptive scaling, so regularisation is uniform across coordinates."
  ],
  "editorial": "Adam: per-coordinate scaling helps sparse/ill-conditioned gradients, fast early progress. SGD+momentum often better final generalisation in vision. AdamW decouples decay from adaptive scaling so regularisation is uniform. Answer with conditions, not slogans.",
  "followups": [
   "Why does Adam need bias correction early?",
   "When would AdamW versus L2-inside-Adam change the result most?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "linkedin-32",
  "company": "linkedin",
  "title": "Feed ranker cold start",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Design feed ranking where new users have no history and new posts have no engagement. Cover objective, features, exploration and integrity guardrails.",
  "hints": [
   "Cold start on both sides; engagement objective invites clickbait.",
   "Cold user: onboarding topics, popularity by segment, explore slots. Cold post: content embeddings, author priors, staged exposure.",
   "Objective is meaningful interactions + dwell + survey satisfaction, demoting clickbait via post-click signals; integrity classifiers as hard filters before ranking."
  ],
  "editorial": "Objective: meaningful interactions + dwell + survey satisfaction, demote clickbait via post-click signals. Cold user: onboarding topics, popularity by segment, explore slots. Cold post: content embeddings, author priors, staged exposure. Integrity classifiers as hard filters before ranking.",
  "followups": [
   "How do you measure long-term value vs session clicks?",
   "How much explore traffic do new posts need for a reliable signal?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "linkedin-33",
  "company": "linkedin",
  "title": "Debug logistic regression that diverges",
  "role": "ML Engineer",
  "topic": "Debugging",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 25,
  "prompt": "Logistic regression training loss goes NaN after 200 steps. Features include income (0–10^7) and one-hot city. Diagnose in order and fix.",
  "hints": [
   "Scale first, then learning rate, then label/feature bugs.",
   "Unstandardised income gives huge logits and overflow in a naive exp; use a stable log-sum-exp loss and standardise.",
   "Lower the LR / clip gradients, check leakage, duplicates and class weights; plot loss and gradient norm per step."
  ],
  "editorial": "Unstandardised income → huge logits → overflow in naive sigmoid/exp; use stable loss (log-sum-exp), standardise, lower LR, gradient clipping, check label leakage/duplicated rows, class weights. Plot loss and gradient norm per step.",
  "followups": [
   "Why is log-loss with logits more stable than with probabilities?",
   "What signature separates numerical overflow from a too-high learning rate?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "spotify-34",
  "company": "spotify",
  "title": "Playlist continuation design",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Given a playlist's first tracks, recommend continuations. Cover candidate generation, sequence features, objective, and evaluation beyond accuracy.",
  "hints": [
   "Co-occurrence, audio content and sequence order all matter.",
   "Candidates from item-item co-occurrence, embedding ANN and artist/genre pools; sequence context weights recent tracks more.",
   "Diversity and artist-cap constraints; offline recall@k on held-out continuations, online saves/skips/session length — a skip is a strong negative."
  ],
  "editorial": "Candidates: item-item co-occurrence, embedding ANN, artist/genre pools. Ranker with sequence context (last tracks weighted), diversity and artist-cap constraints. Offline: recall@k on held-out continuations; online: saves, skips, session length. Skip is a strong negative signal.",
  "followups": [
   "How do you avoid recommending the same artist ten times?",
   "How do you handle a playlist whose mood shifts midway?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "spotify-35",
  "company": "spotify",
  "title": "SQL: A/B metrics per variant",
  "role": "Data Scientist",
  "topic": "SQL & data",
  "difficulty": "Medium",
  "type": "SQL",
  "recency": "2025–2026",
  "minutes": 30,
  "prompt": "Write SQL for per-variant users, conversion, revenue per user and guardrail crash rate, given assignments(user_id, variant, assigned_at) and events(user_id, event_type, revenue, event_at), where conversion = first purchase event; handle users assigned twice.",
  "hints": [
   "Assignment integrity first: first assignment wins, or the experiment is broken.",
   "Dedupe assignments (first timestamp wins), join events inside the experiment window, conversion = first purchase event.",
   "Aggregate per user, then per variant, for correct variance; ratio metrics from user-level sums with an explicit timezone."
  ],
  "editorial": "Dedupe assignments by first timestamp, join events in experiment window, aggregate per user then per variant (not per event) for correct variance, ratio metrics via user-level sums. Window functions/CTEs, explicit timezone.",
  "followups": [
   "Why is per-event aggregation wrong for significance?",
   "How do you define the crash-rate denominator: users, sessions, or events?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "spotify-36",
  "company": "spotify",
  "title": "Take-home: what makes a playlist succeed?",
  "role": "Data Scientist",
  "topic": "Product sense",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Loosely defined take-home: define playlist success, explore data, propose one product change and the experiment to test it. Structure your presentation.",
  "hints": [
   "Define the metric before touching the data.",
   "Success is saves + repeat listens + follower growth, not streams alone; segment by creator type/genre to find leading indicators.",
   "Propose one change and an A/B with primary/guardrail metrics and a power estimate; present decisions and limitations, not chart dumps."
  ],
  "editorial": "Success = saves + repeat listens + follower growth, not streams alone. Segment by creator type/genre, find leading indicators, propose change (e.g. cover/title prompts), design A/B with primary/guardrail metrics and power estimate. Present decisions and limitations, not chart dumps.",
  "followups": [
   "What confound makes popular playlists look 'better made'?",
   "Which leading indicator would you validate before proposing the change?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "flipkart-37",
  "company": "flipkart",
  "title": "Derive logistic loss from Bernoulli",
  "role": "Data Scientist",
  "topic": "Maths & proof",
  "difficulty": "Hard",
  "type": "Fundamentals",
  "recency": "2022–2026",
  "minutes": 30,
  "prompt": "Derive binary cross-entropy from Bernoulli likelihood, add L2 as a Gaussian prior (MAP), and explain calibration and hard negatives in the same breath.",
  "hints": [
   "MLE: maximise product; log turns it into BCE. Prior adds the penalty.",
   "A Gaussian prior adds ‖w‖²/(2σ²) to the summed negative log-likelihood; λ absorbs σ² and any per-example averaging — state the convention.",
   "Hard-negative mining distorts prevalence, so recalibrate afterwards; calibrated probabilities need a large sample and the correct link."
  ],
  "editorial": "p(y|x)=σ(z)^y(1-σ(z))^(1-y); negative log-likelihood = BCE. Gaussian prior w~N(0,σ²I) adds ‖w‖²/(2σ²) to the summed negative log-likelihood (MAP); λ absorbs σ² and any per-example averaging — state the convention. Well-specified logistic outputs calibrated probabilities given a large sample and the correct link; hard-negative mining focuses capacity on boundary cases but distorts prevalence — recalibrate after.",
  "followups": [
   "Where does Bayes' rule enter discriminative training?",
   "How does hard-negative mining change the intercept and calibration?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "flipkart-38",
  "company": "flipkart",
  "title": "Two-hour fraud classifier, narrated",
  "role": "Data Scientist",
  "topic": "Classical ML",
  "difficulty": "Hard",
  "type": "ML coding",
  "recency": "2026",
  "minutes": 45,
  "prompt": "You have two hours and a messy transaction dataset. Walk your end-to-end plan: cleaning, features, split, model, metric, threshold, and what you deliberately skip.",
  "hints": [
   "Time-boxed judgement: split and metric decisions before modelling.",
   "Time-based split, leakage audit, missingness indicators, target encoding with CV; gradient-boosting baseline versus logistic.",
   "PR-AUC plus precision@review-capacity, threshold by cost; skip deep learning and exhaustive tuning, leave a reproducible pipeline."
  ],
  "editorial": "Time-based split, leakage audit, missingness indicators, target encoding with CV, gradient boosting baseline vs logistic, PR-AUC + precision@review-capacity, threshold by cost. Skip deep learning and exhaustive tuning; narrate trade-offs, leave a reproducible pipeline.",
  "followups": [
   "What do you do in the last 15 minutes?",
   "What threshold do you ship if review capacity is unknown?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "flipkart-39",
  "company": "flipkart",
  "title": "Cold-start EMI credit risk",
  "role": "Data Scientist",
  "topic": "Product sense",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Score EMI credit risk for users with no credit history using commerce behaviour. Cover features, labels, bias, rejection inference and launch policy.",
  "hints": [
   "No history is the segment, not missing data.",
   "Labels exist only for the approved cohort — the rejection-inference problem; use a bureau-overlap sample or reject-inference weighting cautiously, with a fairness audit by segment.",
   "Launch with low limits and expand as repayment labels arrive, rather than scoring everyone at full limit on day one."
  ],
  "editorial": "Features: tenure, order frequency/returns, payment method success, address stability. Labels from approved cohort only — rejection inference problem; use bureau overlap sample or reject-inference weighting cautiously. Start with low limits, learn from repayment, fairness audit by segment, manual review band.",
  "followups": [
   "Why is training only on approved users biased?",
   "Which commerce features risk proxying protected attributes?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "swiggy-40",
  "company": "swiggy",
  "title": "SQL: rank restaurants by repeat rate",
  "role": "Data Scientist",
  "topic": "SQL & data",
  "difficulty": "Medium",
  "type": "SQL",
  "recency": "2025–2026",
  "minutes": 30,
  "prompt": "Write SQL: for each city, top 5 restaurants by the fraction of first-time buyers (first order at that restaurant) who order again there within 30 days; require ≥500 first-time buyers. Window functions expected.",
  "hints": [
   "Define cohort, denominator and minimum support before ranking.",
   "Build one row per user-restaurant: first order there, repeat-within-30-days flag, HAVING COUNT(*) ≥ 500 first-time buyers.",
   "ROW_NUMBER() partitioned by city, ordered by repeat rate with a stated tie-break (e.g. higher denominator first), filter to top 5."
  ],
  "editorial": "CTE one row per user-restaurant: first order there, repeat flag within 30 days; aggregate repeat rate with HAVING COUNT(*) ≥ 500 first-time buyers, ROW_NUMBER() OVER (PARTITION BY city ORDER BY rate DESC) with a stated tie-break (e.g. higher denominator first), filter ≤5. State timezone and cancelled-order handling.",
  "followups": [
   "How does Simpson's paradox appear across cities?",
   "How do cancelled orders change the repeat definition?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "swiggy-41",
  "company": "swiggy",
  "title": "ETA features without leakage",
  "role": "Data Scientist",
  "topic": "Production ML",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 30,
  "prompt": "Build ETA features for food delivery: prep time, rider assignment, traffic, weather. Which features leak, and how do you validate honestly?",
  "hints": [
   "Anything not known at prediction time (order placement) is leakage, even if known before delivery.",
   "Use as-of, order-time features: historical prep-time distributions by restaurant-hour, not realised prep, realised route, or final assignment.",
   "Validate with a time split by week, error by distance band, and quantile loss for the promise time."
  ],
  "editorial": "Leak: actual prep completion, rider's realised route, final assignment if reassigned. Use as-of features at order time, historical prep-time distributions by restaurant-hour. Validate time-split by week, error by distance band, quantile loss for promise time.",
  "followups": [
   "Why predict a quantile, not the mean ETA?",
   "Which feature would you drop if its timestamp provenance were unclear?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "swiggy-42",
  "company": "swiggy",
  "title": "Allocate delivery partners at peak",
  "role": "Data Scientist",
  "topic": "Optimisation",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Dinner peak: demand exceeds partners in 3 zones. Design allocation/incentive policy and the experiment to evaluate it without starving one zone.",
  "hints": [
   "Optimise marketplace outcome, not one zone's fill rate.",
   "Forecast demand by zone-hour; price repositioning incentives by marginal value with a fairness floor per zone.",
   "Evaluate with a switchback experiment by zone-time: completed orders, wait p90, partner-earnings variance, cancellation rate."
  ],
  "editorial": "Forecast demand by zone-hour, repositioning incentives priced by marginal value, fairness floor per zone, switchback experiment by zone-time. Metrics: completed orders, wait p90, partner earnings variance, cancellation rate.",
  "followups": [
   "When does a bigger incentive reduce total completions?",
   "How do you price the incentive when zones have different order values?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "zomato-43",
  "company": "zomato",
  "title": "Dish recommender with cold start",
  "role": "Data Scientist",
  "topic": "Ranking & recsys",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2022–2026",
  "minutes": 35,
  "prompt": "Recommend dishes to a user opening the app at 8pm: history, location, dietary constraints, restaurant availability. Cover cold start and evaluation.",
  "hints": [
   "Hard constraints first (dietary, open, deliverable), then ranking.",
   "Filter hard constraints first (dietary, open, deliverable), then rank by taste embeddings, popularity and prep time.",
   "Cold user: segment popularity plus onboarding; cold dish: content features plus an explore slot. Evaluate order completion and repeat rate, not clicks."
  ],
  "editorial": "Candidate filter by constraints/geo, rank by taste embeddings + popularity + prep time; cold user: segment popularity + onboarding; cold dish: content features + explore slot. Evaluate order completion and repeat rate, not clicks; retrain cadence with drift checks.",
  "followups": [
   "Why can CTR optimisation reduce orders?",
   "How do dietary constraints interact with exploration?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "zomato-44",
  "company": "zomato",
  "title": "Word2Vec, then bagging vs boosting",
  "role": "Data Scientist",
  "topic": "Classical ML",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2022",
  "minutes": 25,
  "prompt": "Explain how Word2Vec learns embeddings, then contrast bagging and boosting with bias-variance reasoning and a case for each.",
  "hints": [
   "Negative sampling turns co-occurrence into classification.",
   "Bagging typically pairs with deep, low-bias trees and mainly cuts variance; boosting typically pairs with shallow, high-bias trees and mainly cuts bias — conventional, not definitional.",
   "Boosting is sensitive to noise/label errors; choose by data size, noise and latency."
  ],
  "editorial": "Skip-gram predicts context, negative sampling makes it tractable; embeddings capture co-occurrence geometry. Bagging: parallel, mainly variance reduction, typically paired with deep, low-bias trees. Boosting: sequential, mainly bias reduction, typically paired with shallow, high-bias trees, sensitive to noise/label errors — the pairing is conventional, not definitional. Choose by data size, noise, latency.",
  "followups": [
   "Why does boosting overfit label noise faster?",
   "When would bagged shallow trees or boosted deep trees make sense?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "zomato-45",
  "company": "zomato",
  "title": "Search ranking: CTR vs order value",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2026",
  "minutes": 35,
  "prompt": "Search ranker optimised for CTR lifts clicks 6% but orders flat and average order value down. Redesign objective and evaluation.",
  "hints": [
   "Click is a proxy; order is the product.",
   "Objective: P(click) × P(order|click) × E[order value | order], with position-bias correction and query-intent slices.",
   "Offline order-weighted NDCG; online A/B with orders/session primary and AOV/cancellation guardrails; check clickbait listings gaming photos/titles."
  ],
  "editorial": "Multi-task objective: P(click) × P(order|click) × E[order value | order], with position-bias correction, query-intent slices. Offline: order-weighted NDCG; online A/B primary orders/session, guardrails AOV and cancellation. Investigate clickbait listings gaming photos/titles.",
  "followups": [
   "What label delay problem hits order-based training?",
   "How do you detect listings gaming photos and titles for clicks?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "razorpay-46",
  "company": "razorpay",
  "title": "Fraud flags: precision, recall, money",
  "role": "Data Scientist",
  "topic": "Classification & calibration",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2026",
  "minutes": 30,
  "prompt": "Payment fraud 0.1% of transactions. Model flags 2% for review; precision 3.5%, recall 70%. Should you tighten or loosen? Answer with costs.",
  "hints": [
   "Convert percentages to counts and money before deciding.",
   "Per 100k transactions: 100 fraud, 2,000 flags, 70 caught, 1,930 false alarms — precision 3.5%, recall 70%.",
   "Rank by expected loss (score × amount); review top capacity, auto-approve the low band, step-up auth in the middle band."
  ],
  "editorial": "Per 100k txns: 100 fraud, 2,000 flags, 70 caught, 1,930 false alarms. Decision by cost ratio: fraud loss vs review cost + good-user friction. Rank by expected loss (score×amount), review top capacity, auto-approve low band, step-up auth middle band.",
  "followups": [
   "How does amount change the optimal threshold per transaction?",
   "At what fraud-loss to review-cost ratio does loosening the threshold pay?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "razorpay-47",
  "company": "razorpay",
  "title": "Success rate dropped overnight",
  "role": "Data Scientist",
  "topic": "Debugging",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2026",
  "minutes": 35,
  "prompt": "Payment success rate falls 3 points overnight. Model unchanged. Walk diagnosis: data, banks, traffic mix, instrumentation — in order, with the cut that proves each.",
  "hints": [
   "Mix shift can fake a model failure. Segment before concluding.",
   "Diagnose in order: instrumentation/logging change, bank/issuer downtime, traffic-mix shift, feature-pipeline freshness, then score distribution.",
   "Simpson check: within-segment rates stable while mix changed means a composition effect; communicate a timeline with an owner per hypothesis."
  ],
  "editorial": "Check instrumentation/logging change, bank/issuer downtime, traffic mix shift (new merchant, payment method mix), feature pipeline freshness, then model scores distribution. Simpson check: within-segment rates stable + mix changed = composition effect. Communicate with timeline and owner per hypothesis.",
  "followups": [
   "What single chart do you send leadership first?",
   "How quickly can you rule out an instrumentation change?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "razorpay-48",
  "company": "razorpay",
  "title": "Checkout A/B with dependent transactions",
  "role": "Data Scientist",
  "topic": "Experimentation",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2026",
  "minutes": 35,
  "prompt": "A/B test a checkout change randomising transactions, but users transact repeatedly and merchants differ wildly. Redesign randomisation and analysis.",
  "hints": [
   "Unit of randomisation must match unit of analysis.",
   "Randomise by user (or merchant cluster), analyse user-level aggregates with cluster-robust errors, stratify by merchant size.",
   "Power comes from user count and intra-cluster correlation, not transaction count; primary metric success rate, guardrail fraud."
  ],
  "editorial": "Randomise by user (or merchant cluster if merchant-level effect), analyse user-level aggregates, cluster-robust errors, stratify by merchant size, pre-declare primary metric success rate and guardrail fraud. Power from user count and intra-cluster correlation, not transaction count.",
  "followups": [
   "When is merchant-level randomisation unavoidable?",
   "How does repeated transacting inflate naive significance?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "google-49",
  "company": "google",
  "title": "Rare hazards, fixed alert budget",
  "role": "ML Engineer",
  "topic": "Metrics & imbalance",
  "difficulty": "Easy",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "A campus-safety model is 99% accurate but misses rare hazards. Reviewers can inspect 500 alerts/day. Choose metric, threshold policy and human-review rule.",
  "hints": [
   "Start from capacity and cost of a miss, not accuracy.",
   "Rank alerts by expected harm so the 500 daily reviews cover the highest-risk hazards first.",
   "Report recall at 500 alerts/day, precision in the auto-alert band, missed-hazard rate by slice, and exploration reviews to estimate false negatives."
  ],
  "editorial": "Accuracy hides the rare class. Rank by expected harm, set threshold from review capacity, report recall at capacity, precision in auto-alert band and missed-hazard rate by slice; reserve exploration reviews to estimate false negatives.",
  "followups": [
   "How do you estimate hazards the model never surfaced?",
   "How does the threshold change if review capacity halves during an incident while hazard prevalence spikes in one location?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "google-50",
  "company": "google",
  "title": "Warehouse robot routes that change",
  "role": "ML Engineer",
  "topic": "Optimisation",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Implement shortest-path routing for a warehouse robot where corridor risk changes hourly. Compare BFS, Dijkstra and A*, and say when cached routes become unsafe.",
  "hints": [
   "Separate graph search from changing edge weights.",
   "Version cached routes by map/risk update and bound staleness before reusing them.",
   "Test unreachable goals, equal-cost paths, and a risk update that makes the cached route unsafe."
  ],
  "editorial": "Model cells as graph nodes, Define each non-negative edge cost as travel_time + λ·risk_cost, with λ and the risk unit stated; use Dijkstra, or A* only with a heuristic proved never to overestimate that same cost. BFS only unweighted. Replan on risk updates, invalidate cache by map version and bound staleness; test unreachable and equal-cost paths.",
  "followups": [
   "What if risk estimates are probabilities, not costs?",
   "If risk changes mid-route, what triggers an immediate replan rather than continuing on the current route?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "google-51",
  "company": "google",
  "title": "Correlated features under L1 and L2",
  "role": "Applied Scientist",
  "topic": "Maths & proof",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "For squared-error regression with standardized features and an unpenalized intercept, two features are almost identical. Derive how the L1 and L2 coefficient paths differ as the penalty grows, including the exactly-identical-feature case and the large-penalty limit.",
  "hints": [
   "Draw penalty contours against loss ellipses.",
   "Use KKT/subgradient conditions to see when an L1 coefficient hits exactly zero while L2 only shrinks smoothly.",
   "Bootstrap or stability-select before calling the surviving feature important; check whether the choice flips under resampling."
  ],
  "editorial": "L2 spreads weight across correlated features due quadratic penalty; L1 diamond corners select sparse representative, choice can flip with noise. Show KKT/subgradient intuition and stability selection/bootstrap before interpreting selected feature causally. If the features are exactly identical, L2 splits weight equally while L1 has a non-unique optimum (any same-sign split with the same total); for a sufficiently large penalty both coefficients are zero under either penalty.",
  "followups": [
   "Why can prediction stay stable while coefficients jump?",
   "How would a grouped penalty change the answer for two almost identical features?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "google-52",
  "company": "google",
  "title": "Next-lecture ranking at 120 ms",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Design next-lecture recommendations for 50M learners: cold start, freshness, diversity, 120 ms p95. Cover candidates, features, loss, serving and evaluation.",
  "hints": [
   "Objective is learning progress, not clicks.",
   "Split retrieval (course graph, popularity, embedding ANN) from a ranker predicting completion plus mastery gain, inside the 120 ms budget.",
   "Measure NDCG/recall on the cold-start slice offline and completion/retention guardrails online, not clicks alone."
  ],
  "editorial": "Two-stage retrieval (course graph, popularity, embedding ANN) then ranker predicting completion+mastery gain, diversity re-rank. Features point-in-time, cache user/course embeddings, fallback popular. Offline NDCG/recall by cold slice; online completion and retention guardrails.",
  "followups": [
   "How do you avoid recommending only easy lectures?",
   "How do you keep freshness and diversity re-ranking from pushing prerequisites out of order?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "google-53",
  "company": "google",
  "title": "Near-duplicate uploads, false takedowns",
  "role": "ML Engineer",
  "topic": "NLP & retrieval",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Detect near-duplicate pirated lecture videos at upload scale. Adversaries re-encode and crop. Balance recall, false takedowns and appeals.",
  "hints": [
   "Retrieval finds candidates; verification decides.",
   "Use fingerprint ANN for candidates, then sequence-alignment verification before assigning block, review, or allow bands.",
   "Evaluate recall on re-encoded/cropped copies, false positives on legitimate similar lectures, and appeal overturn rate."
  ],
  "editorial": "Fingerprint audio/video segments, ANN candidate matching, sequence alignment verification, confidence bands: block, review, allow. Evaluate recall on transformed copies, false-positive rate on legitimate similar lectures, appeal overturn rate; adversarial test set refreshed.",
  "followups": [
   "What evidence should an uploader see in appeal?",
   "What confidence band sends a borderline match to human review instead of auto-takedown?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "google-54",
  "company": "google",
  "title": "NDCG up, clicks flat",
  "role": "Data Scientist",
  "topic": "Experimentation",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "A search ranking change raises offline NDCG by 4% relative but online clicks are flat. Diagnose position bias, label leakage and novelty effects before deciding.",
  "hints": [
   "Offline labels may encode old ranker exposure.",
   "Check position-bias correction, query-mix shift, SRM, and whether offline labels encode the old ranker's exposure.",
   "Segment head/tail queries and test novelty by time since exposure and new vs returning users."
  ],
  "editorial": "Check label definition vs click logging, train/test time split, features available at serving, position-bias correction, query-mix shift and experiment SRM. Use interleaving or unbiased logged bandit evaluation; segment head/tail queries. Test novelty by effect over time since exposure and by new vs returning users; use logged-bandit evaluation only if propensities were logged and the new policy has support in the logging policy.",
  "followups": [
   "Which single diagnostic would you run first?",
   "If interleaving favours the new ranker but A/B clicks stay flat, which do you trust for the ship decision and why?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "google-55",
  "company": "google",
  "title": "Pipeline change, validation collapses",
  "role": "ML Engineer",
  "topic": "Debugging",
  "difficulty": "Easy",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "After a feature-pipeline change training loss falls but validation AUC drops. Build a leakage and drift investigation with decisive tests.",
  "hints": [
   "A too-good training signal is a clue.",
   "Freeze data versions; compare feature distributions/nulls, point-in-time joins, and entity overlap across splits.",
   "Ablate the new features on the same frozen split and label version, and retrain a simple model to isolate the pipeline effect."
  ],
  "editorial": "Freeze data versions, compare feature distributions/nulls, point-in-time joins, duplicated entities across splits, target-derived fields. Ablate new features, time-split validation, train simple model; fix contract tests and feature lineage. First rule out overfitting and split/label-definition change by comparing the same frozen split and label version before/after; leakage is proved only by a feature unavailable at prediction time or entity overlap across splits.",
  "followups": [
   "How do you prove leakage rather than drift?",
   "How do you distinguish a target-derived field from a genuinely predictive new feature?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "google-56",
  "company": "google",
  "title": "Ship the GenAI tutor before exams?",
  "role": "AI Engineer",
  "topic": "Evals",
  "difficulty": "Easy",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "A GenAI tutor helps most students but hallucination rate is uncertain before exams. Write launch decision, guardrails and rollback triggers.",
  "hints": [
   "Uncertainty itself is a launch input.",
   "Segment tutor risk by subject; require citations/retrieval and abstention on low confidence for factual answers.",
   "Gate a limited rollout on a human-reviewed eval set and wrong-answer reports, with predefined rollback thresholds."
  ],
  "editorial": "Segment by subject/risk, require citations/retrieval for factual answers, abstain on low confidence, human-reviewed eval set, monitor wrong-answer reports. Limited rollout with predefined rollback thresholds; do not trade exam harm for engagement.",
  "followups": [
   "What hallucination rate is acceptable, and who decides?",
   "Which subjects or question types stay blocked even if the average hallucination rate passes?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "google-57",
  "company": "google",
  "title": "SQL: ranking experiment health",
  "role": "Data Scientist",
  "topic": "SQL & data",
  "difficulty": "Medium",
  "type": "SQL",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Write SQL for daily experiment health: assigned users, exposure rate, SRM check inputs, primary metric and guardrail by variant, excluding bots and duplicate assignments. Assume assignments(user_id, variant, assigned_at), exposures(user_id, exposed_at), outcomes(user_id, primary_value, guardrail_value, event_at), and bots(user_id, valid_from, valid_to); use standard SQL and state any dialect-specific functions.",
  "hints": [
   "Assignment unit and analysis unit must match.",
   "Dedupe to the first assignment, join exposures point-in-time, and aggregate users rather than events for the primary metric.",
   "Output expected split counts for the SRM chi-square, a versioned bot filter, and null/late-data counts per variant."
  ],
  "editorial": "Dedupe first assignment, join exposures point-in-time, aggregate users not events for primary metric, compute expected split counts for SRM chi-square, bot filter versioned. Show nulls and late-arriving data handling.",
  "followups": [
   "How do late events change yesterday's readout?",
   "How do you handle users assigned before the experiment window who are first exposed inside it?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "meta-58",
  "company": "meta",
  "title": "Trending events in a sliding hour",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Maintain top 50 trending community events from RSVP stream over sliding 1-hour window with expiries. Implement and analyse memory/time.",
  "hints": [
   "Expiry is the hard part, not counting.",
   "Use per-event queues or second-level buckets with a versioned lazy heap; discard stale count/version entries when they surface.",
   "Test expiry exactly at the 1-hour boundary, late/out-of-order RSVPs, and ties at rank 50."
  ],
  "editorial": "For exact results keep per-event timestamp queues (or second-level buckets if second precision is specified) and a versioned lazy heap whose entries are discarded when their count/version is stale; memory is O(events in window). For bounded memory use a heavy-hitters structure such as SpaceSaving, not count-min alone, and state its error guarantee. Handle out-of-order/late events and tie stability.",
  "followups": [
   "When is approximate top-k acceptable?",
   "What error guarantee would SpaceSaving give if memory is capped below the number of events in the window?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "meta-59",
  "company": "meta",
  "title": "Neighbourhood feed for trust",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Rank a neighbourhood-help feed for long-term trust, not clicks. Define candidates, multi-task predictions, value function and integrity constraints.",
  "hints": [
   "Clicks can reward outrage; choose value explicitly.",
   "Predict helpful reply, report risk, and repeat participation, then combine them in an explicit trust value function.",
   "Evaluate retention, successful help, and reports; reserve exploration for cold creators without relaxing the integrity pre-filter."
  ],
  "editorial": "Candidates from locality, groups, freshness; predict helpful reply, report risk, repeat participation. Value function weights trust outcomes minus harm, diversity/locality constraints, integrity pre-filter. Evaluate retention, successful help, reports; explore cold creators.",
  "followups": [
   "How do you measure trust without gaming it?",
   "How do you set the value weights when helpful replies rise but reports rise faster in one neighbourhood?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "meta-60",
  "company": "meta",
  "title": "Batch norm helps, then hurts",
  "role": "Research Engineer",
  "topic": "Neural nets",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Explain why batch norm can help optimisation yet hurt when serving uses batch statistics (train mode or test-time adaptation) with small/nonstationary batches, and why frozen running statistics can still mismatch under domain shift. Propose an alternative and test.",
  "hints": [
   "Ask which statistics are used at serving.",
   "Separate optimisation effects from train/eval statistic mismatch.",
   "Compare layer/group norm, frozen BN, and EMA statistics, sliced by batch size and domain shift."
  ],
  "editorial": "Normalisation smooths scale and allows larger LR, but serving with batch statistics makes outputs depend on small/nonstationary batches, and frozen running statistics can mismatch under domain shift. Compare layer/group norm, frozen BN, EMA stats; slice by batch size/domain shift.",
  "followups": [
   "Why does BN interact badly with dropout sometimes?",
   "How would you test whether the harm comes from small batches specifically or from nonstationary batches?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "meta-61",
  "company": "meta",
  "title": "Notifications open, retention falls",
  "role": "Data Scientist",
  "topic": "Experimentation",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "A notification change raises opens by 6% relative but lowers 28-day retention by 0.4 percentage points. Design experiment readout and ship decision.",
  "hints": [
   "Short-term proxy can cannibalise long-term value.",
   "Predeclare 28-day retention as primary and opens as diagnostic; check SRM, novelty, fatigue, opt-outs, and uninstalls.",
   "Segment by prior activity and use a longer horizon or holdout before shipping on the opens gain."
  ],
  "editorial": "Predeclare retention primary, opens diagnostic; check SRM, novelty, notification fatigue, segments by prior activity, opt-outs/uninstalls guardrails. Longer horizon or holdout; ship only if long-term value net positive.",
  "followups": [
   "How long must you wait before deciding?",
   "How do you convert a 6% relative opens gain against a 0.4 percentage-point retention loss into net long-term value?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "meta-62",
  "company": "meta",
  "title": "Coordinated fake sellers",
  "role": "ML Engineer",
  "topic": "Classification & calibration",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Detect coordinated fake seller accounts with delayed labels and adaptive adversaries. Combine graph, behaviour and content signals.",
  "hints": [
   "Coordination is a graph pattern, not one account.",
   "Combine entity-graph overlap (device/payment), burst behaviour, and listing similarity; do not rely on any single account.",
   "Rank the review queue by expected harm; measure precision@capacity, time-to-detect, evasion, and guilt-by-association slices."
  ],
  "editorial": "Entity graph features, device/payment overlap, burst behaviour, listing text/image similarity; semi-supervised and anomaly signals, review queue by expected harm. Evaluate precision@capacity, time-to-detect, adversarial evasion; avoid guilt-by-association slices.",
  "followups": [
   "How do you avoid punishing shared households?",
   "How do delayed labels change the threshold when adversaries adapt before labels mature?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "meta-63",
  "company": "meta",
  "title": "RL eval without memorising private code",
  "role": "Research Engineer",
  "topic": "Evals",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Design RL post-training evaluation for coding assistant that must not memorise private code. Specify data, rewards, red-teaming and utility.",
  "hints": [
   "Utility and leakage need separate scores.",
   "Separate pass@k utility from canary/private-code extraction probes and decontamination checks.",
   "Rotate held-out tasks, audit training lineage, and penalise leakage or unsafe code in the reward."
  ],
  "editorial": "Held-out tasks, canary/private-code probes, decontamination, reward for tests passed minus leakage/unsafe code, human review. Measure pass@k, regression, memorisation extraction rate; rotate evals and audit training lineage.",
  "followups": [
   "How can reward hacking hide memorisation?",
   "How do you detect memorisation when the model paraphrases private code instead of reproducing it verbatim?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "meta-64",
  "company": "meta",
  "title": "Weighted reservoir sampling",
  "role": "ML Engineer",
  "topic": "Maths & proof",
  "difficulty": "Easy",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Implement weighted reservoir sampling for unbounded training stream and prove inclusion probability for unweighted case.",
  "hints": [
   "Induction on stream length proves fairness.",
   "For the weighted case keep the top-k A-Res keys u^(1/w); for the unweighted case prove inclusion by induction on stream length.",
   "Test empirical inclusion frequencies, seed reproducibility, and rejection of zero or negative weights."
  ],
  "editorial": "Algorithm R: fill k, i-th item enters with k/i replacing uniform slot; induction gives k/n. Weighted A-Res uses key u^(1/w), keep top-k keys. Test distribution and seed reproducibility. Require w > 0 and draw u ∈ (0,1]; in Algorithm R, for i > k the i-th item enters with probability k/i, replacing a uniformly chosen slot.",
  "followups": [
   "What changes with duplicate examples?",
   "What breaks if weights are extremely large or small floats and u^(1/w) underflows or loses precision?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "meta-65",
  "company": "meta",
  "title": "Group posts suddenly drop",
  "role": "Data Scientist",
  "topic": "SQL & data",
  "difficulty": "Easy",
  "type": "SQL",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Diagnose sudden drop in group-post creation from event logs. Write funnel queries separating instrumentation, seasonality and ranking causes. Assume events(user_id, event_name, event_time, platform, app_version, country) with event_name in ('eligible','composer_open','submit','publish'); use standard SQL and define each funnel denominator explicitly.",
  "hints": [
   "Find first funnel step that breaks.",
   "Build the eligible to composer_open to submit to publish funnel with cohort denominators, not raw counts.",
   "Slice by platform, version, and country against a same-weekday baseline; check event completeness and release markers."
  ],
  "editorial": "Compare eligible users→composer open→submit→publish by platform/version/country, event completeness, release markers, same weekday baseline. SQL with cohort denominators, not raw counts; check logging schema changes.",
  "followups": [
   "What if only Android drops after release?",
   "How do you separate a ranking change reducing eligible users from instrumentation dropping submit events?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "meta-66",
  "company": "meta",
  "title": "Engagement up, new creators harmed",
  "role": "ML Engineer",
  "topic": "Product sense",
  "difficulty": "Easy",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 20,
  "prompt": "Your launch improves engagement but harms new creators. Present decision, dissent handling and metric you would sacrifice.",
  "hints": [
   "Averages hide who pays.",
   "Segment by creator tenure and quantify long-term supply risk, not just average engagement.",
   "Use a capped rollout or exploration slots with a new-creator reach guardrail and a predefined rollback trigger."
  ],
  "editorial": "Segment creator tenure, quantify long-term supply risk, propose capped rollout/exploration slots, guardrail new-creator reach. Document dissent, decision owner, rollback trigger; sacrifice short-term engagement if ecosystem health declines.",
  "followups": [
   "How much engagement loss is worth creator diversity?",
   "Who owns the decision if the engagement and creator teams disagree on the sacrifice?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-67",
  "company": "amazon",
  "title": "Bagging, boosting or small neural net",
  "role": "Applied Scientist",
  "topic": "Classical ML",
  "difficulty": "Easy",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "For tabular return-risk prediction compare bagging, boosting and small neural net. State when each wins and evidence that changes choice.",
  "hints": [
   "Model choice is evidence plus operating cost.",
   "State dataset size, feature types, and operating constraints before choosing a model.",
   "Compare on a time split with PR-AUC, calibration, latency, and slice stability; pick the simplest model within uncertainty."
  ],
  "editorial": "Boosting often strong tabular interactions; bagging stable noisy/high-variance; NN needs data/embeddings/tuning and calibration. Use time split, PR-AUC/calibration, latency, slice stability, cost; choose simplest within uncertainty.",
  "followups": [
   "Why can AUC winner be worse for decisions?",
   "When would a small neural net beat boosting on tabular data, and what embedding or cardinality evidence would show it?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-68",
  "company": "amazon",
  "title": "Logistic regression, stable and calibrated",
  "role": "Applied Scientist",
  "topic": "ML coding",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Implement logistic regression from scratch with L2, class weights and stable loss, then check calibration on imbalanced data.",
  "hints": [
   "Class weights change probability meaning.",
   "Use log-sum-exp and a stable sigmoid with feature scaling; remember class weights shift the intercept and calibration.",
   "Recalibrate with Platt or isotonic on validation; report Brier score and PR metrics on the imbalanced data."
  ],
  "editorial": "Use log-sum-exp/stable sigmoid, feature scaling. For mean weighted loss, the gradient is Xᵀ(c⊙(p−y))/Σc + λw, where c is the per-example class weight; do not penalize the intercept, and state whether λ is per-example or total-loss scaled. Class weights alter intercept/calibration. Recalibrate Platt/isotonic on validation, report Brier/PR metrics.",
  "followups": [
   "How do you choose threshold after calibration?",
   "How do you check the gradient by finite differences before trusting the calibration results?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-69",
  "company": "amazon",
  "title": "Warehouse robots with precedence",
  "role": "ML Engineer",
  "topic": "Optimisation",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Given m identical robots and nonpreemptive picking tasks with known durations and precedence constraints (a DAG), schedule tasks to minimise makespan. Choose structures, give a heuristic, and analyse worst case.",
  "hints": [
   "Precedence makes greedy order matter.",
   "Topologically sort the DAG, compute the critical-path lower bound, and list-schedule by priority across the m robots.",
   "Test cycles, robot idle time and starvation, and instances where greedy list scheduling misses the lower bound badly."
  ],
  "editorial": "DAG topological order, critical-path lower bound, list scheduling by priority; makespan minimisation is NP-hard in this identical-machine nonpreemptive model generally, heuristics/approx. Detect cycles, update dynamically, test starvation and robot idle time.",
  "followups": [
   "When would exact optimisation be worth it?",
   "How does the heuristic change if a robot fails mid-task and its nonpreemptive task must be reassigned?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-70",
  "company": "amazon",
  "title": "Review summaries without invented claims",
  "role": "Applied Scientist",
  "topic": "NLP & retrieval",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Summarise thousands of product reviews into aspect pros/cons without inventing claims. Design extraction, faithfulness checks and refresh.",
  "hints": [
   "Generation must be grounded in extracted evidence.",
   "Extract aspect-sentiment spans with citations first; generate only from supported spans.",
   "Audit faithfulness with entailment checks and human review; refresh incrementally as aspects drift."
  ],
  "editorial": "Extract aspect-sentiment spans with citations, aggregate counts, generate only from supported spans, entailment/faithfulness eval, human audit. Refresh incremental, handle fake reviews and aspect drift.",
  "followups": [
   "How do you show disagreement among reviewers?",
   "How do you stop a fake-review burst from dominating the aspect counts in the summary?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-71",
  "company": "amazon",
  "title": "Catalogue search with sponsored results",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Design search ranking for 300M products with sponsored results. Connect relevance, revenue, latency and cost/query.",
  "hints": [
   "Revenue cannot override relevance floor.",
   "Combine lexical and ANN retrieval with a relevance/conversion ranker; sponsored results need a relevance floor in the auction.",
   "Evaluate NDCG, conversion, ad revenue, latency and cost per query, and trust guardrails; cache head queries."
  ],
  "editorial": "Retrieval lexical+ANN, ranker relevance/conversion, ads auction with relevance floor, blending constraints. Features point-in-time, cache head queries, degrade gracefully. Evaluate NDCG, conversion, ad revenue, latency/cost and user trust guardrails.",
  "followups": [
   "How do you detect sponsored cannibalisation?",
   "How do you degrade ranking when the ANN index is stale but the lexical index is fresh during a catalogue update?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-72",
  "company": "amazon",
  "title": "Defend your model with half compute",
  "role": "Applied Scientist",
  "topic": "Debugging",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Defend a model you built: baseline, ablations, failure slices, offline-online gap and next experiment with half compute.",
  "hints": [
   "Ablations separate contribution from complexity.",
   "Structure the defence as claim, baseline, ablation, failure slices, production evidence, then risk.",
   "With half the compute, pick the cheapest decisive experiment and state power, sample size, and stopping rule upfront."
  ],
  "editorial": "Structure claim→baseline→ablation→slices→production evidence→risk. Prioritise cheapest decisive experiment, power/sample, stopping rule. Admit unknowns and what would falsify approach.",
  "followups": [
   "Which result would make you abandon it?",
   "Which ablation do you drop first under half compute, and what claim becomes untestable?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-73",
  "company": "amazon",
  "title": "Conversion up, returns up",
  "role": "Data Scientist",
  "topic": "Experimentation",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Recommendation change lifts conversion but raises returns. Design A/B test and customer-impact metric deciding launch.",
  "hints": [
   "Conversion alone externalises return cost.",
   "Make the primary metric net value per customer: margin minus return and logistics cost over a mature returns window.",
   "Randomise by user, segment by product category, guardrail satisfaction and repeat purchase, and account for inventory interference."
  ],
  "editorial": "Primary net value per customer: margin minus return/logistics cost, delayed returns window, segment product categories, guardrails satisfaction/repeat. Randomise user, account interference/inventory, predeclare horizon.",
  "followups": [
   "How long before returns data is mature?",
   "How do you handle categories with very different return lags in a single launch readout?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-74",
  "company": "amazon",
  "title": "Fraud precision collapses after sale",
  "role": "ML Engineer",
  "topic": "Production ML",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Fraud precision collapses after holiday sale. Dive into label delay, drift and threshold policy under review capacity.",
  "hints": [
   "Holiday shift can be benign mix change.",
   "Check traffic mix, feature freshness, label maturity, and calibration by segment before retraining.",
   "Rank reviews by expected loss within capacity and monitor precision@capacity as labels mature."
  ],
  "editorial": "Check traffic mix, feature freshness, label maturity, score calibration by segment, attack patterns. Rank review by expected loss, temporary threshold with guardrails, retrain with mature labels, monitor precision@capacity.",
  "followups": [
   "What do you change before retraining?",
   "How do you tell a benign holiday mix shift from a coordinated attack using score and calibration slices?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-75",
  "company": "amazon",
  "title": "Vendor API or in-house model",
  "role": "Data Scientist",
  "topic": "Product sense",
  "difficulty": "Easy",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 20,
  "prompt": "Choose costly in-house model vs vendor API under deadline/privacy constraints. Quantify cost, risk and shadow-test plan.",
  "hints": [
   "Unit price is not total cost.",
   "Compare total cost per query, latency, data residency, accuracy slices, lock-in, and fallback, not unit price alone.",
   "Shadow-test the vendor on representative traffic and stage the decision reversibly with exit and data-deletion terms."
  ],
  "editorial": "Compare total cost/query, latency, data residency, accuracy slices, vendor lock-in, failure fallback. Shadow test on representative traffic, contract exit/data deletion, decision reversible stages.",
  "followups": [
   "What privacy fact would veto vendor?",
   "What shadow-test result would justify paying the in-house cost despite the deadline risk?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-76",
  "company": "microsoft",
  "title": "K-means without empty-cluster traps",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Easy",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Implement k-means in NumPy, vectorise it, handle empty clusters, scaling and deterministic seeding.",
  "hints": [
   "Empty clusters need explicit policy.",
   "Use the matmul distance identity or chunked broadcasting, with deterministic k-means++ seeding.",
   "Test duplicate points, outliers, and empty clusters; report O(nkdT) time and chunked memory use."
  ],
  "editorial": "Assign/update until tolerance with deterministic k-means++ seeding. State whether features are standardized and why, since scaling defines the distance objective; reinitialise empty clusters to a farthest point but handle duplicate points where a cluster can remain empty; chunk distance computation to avoid O(nk) memory. Complexity O(nkdT), test duplicates/outliers.",
  "followups": [
   "Why can lower inertia be worse clustering?",
   "How do you choose k and restarts when inertia keeps falling but clusters are unstable across seeds?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-77",
  "company": "microsoft",
  "title": "Enterprise Copilot with permissions",
  "role": "Applied Scientist",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Build Copilot drafting board slides from enterprise documents with permissions, citations, freshness and human approval.",
  "hints": [
   "ACL filtering must happen before retrieval exposure.",
   "Use permission-aware retrieval with ACLs in the index, chunk citations, and freshness/version checks.",
   "Test citation faithfulness and permission leakage explicitly; keep audit logs and human approval before slides are sent."
  ],
  "editorial": "Permission-aware retrieval/index ACLs, chunk citations, freshness/version, generation constrained to sources, human approval workflow, audit logs. Evaluate citation faithfulness, permission leakage tests, latency/cost.",
  "followups": [
   "How do you test permission leakage?",
   "What happens when document permissions are revoked after slides are drafted but before approval?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-78",
  "company": "microsoft",
  "title": "AI assistant rolled out team by team",
  "role": "Data Scientist",
  "topic": "Experimentation",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Measure productivity impact of AI coding assistant rolled out team-by-team with interference and self-selection.",
  "hints": [
   "Team rollout breaks individual independence.",
   "Map spillover between teams and measure outcome quality, not just coding speed.",
   "Check pre-trends, adoption-definition sensitivity, and Hawthorne effects before trusting diff-in-diff."
  ],
  "editorial": "Cluster randomisation/stepped wedge, pre-trends, diff-in-diff/synthetic control, spillover mapping, outcome quality not just speed. Sensitivity to adoption definition and Hawthorne effects. If rollout order can be randomized, use a stepped-wedge/cluster-randomized design; if teams self-select timing, diff-in-diff is credible only under parallel pre-trends and no anticipation, so test pre-trends and report sensitivity to adoption definition.",
  "followups": [
   "Which productivity metric can be gamed?",
   "How do you handle teams that adopt early because they are struggling versus high-performing teams self-selecting in?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-79",
  "company": "microsoft",
  "title": "Autosuggest under 50 ms",
  "role": "ML Engineer",
  "topic": "NLP & retrieval",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Design personalised code-editor autosuggest under 50 ms with privacy-preserving personalisation and cold start.",
  "hints": [
   "Latency budget shapes model size.",
   "Use a prefix trie/cache plus a small ranker, keeping personalisation context on device where possible.",
   "Measure acceptance and p95 latency against the 50 ms budget; degrade to lexical or global popularity when uncertain or cold."
  ],
  "editorial": "Prefix trie/cache, local personalisation, small ranker, context features on device, global popularity fallback. Measure acceptance, latency p95, privacy leakage; degrade to lexical when uncertain.",
  "followups": [
   "What personal data should never leave device?",
   "How do you update on-device personalisation without leaking code through telemetry?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-80",
  "company": "microsoft",
  "title": "Metric drop: release, logging or users?",
  "role": "Data Scientist",
  "topic": "SQL & data",
  "difficulty": "Medium",
  "type": "SQL",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Using telemetry tables determine whether metric drop is client release, logging change or real behaviour. Write queries/checks. Assume telemetry(user_id, event_name, event_time, app_version, platform, region) and releases(app_version, released_at, platform); the metric is daily active users performing event_name='core_action' divided by daily active users; use standard SQL.",
  "hints": [
   "Instrumentation breaks usually have sharp version boundaries.",
   "Segment by app_version, platform, and region, and compare event volume per active user around release timestamps.",
   "Check schema and null rates plus unaffected control metrics, using cohort denominators and change-point comparison."
  ],
  "editorial": "Segment version/platform/region, event volume per active user, schema/null rates, release timestamps, unaffected control metrics. SQL cohort denominators and change-point comparison.",
  "followups": [
   "What control metric proves logging issue?",
   "How do you distinguish a logging drop in core_action from denominator inflation by the new release?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-81",
  "company": "microsoft",
  "title": "Human eval harness for enterprise agent",
  "role": "Applied Scientist",
  "topic": "Evals",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Create human-evaluation harness: rubric, rater agreement, hallucination severity and release thresholds.",
  "hints": [
   "Average score hides severe failures.",
   "Sample tasks by risk and use blind rubric scoring with rater calibration and adjudication.",
   "Gate release on severity-weighted errors by slice, inter-rater agreement, and a regression set, not the average score."
  ],
  "editorial": "Task sampling by risk, blind pairwise/absolute rubric, rater calibration, adjudication, inter-rater agreement, severity-weighted errors. Release gates by slice, regression set, drift monitoring.",
  "followups": [
   "How do you handle rater disagreement?",
   "How do you refresh harness tasks so teams cannot overfit to a known eval set?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-82",
  "company": "microsoft",
  "title": "Transformer debugging in one scenario",
  "role": "ML Engineer",
  "topic": "Transformers",
  "difficulty": "Easy",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "A small transformer trains poorly. Explain vanishing/exploding gradients, attention scores and GELU vs sigmoid through debugging steps.",
  "hints": [
   "Measure gradients before redesigning architecture.",
   "Separate optimisation, attention, and activation causes with one ablation each.",
   "Inspect gradient norms by layer, learning rate and warmup, and residual/LN placement; overfit a tiny batch as a sanity check."
  ],
  "editorial": "Inspect gradient norms by layer, LR/warmup, residual/LN placement, attention entropy/scale, activation saturation. Ablate one change at time, overfit tiny batch sanity check. Check attention logits are scaled by 1/√d_k and inspect attention entropy; sigmoid saturates with near-zero gradients in both tails, whereas GELU is near-linear for large positive inputs and smooth near zero, so compare activation/gradient histograms before swapping.",
  "followups": [
   "Why can attention become uniform?",
   "Which single ablation separates an attention-scaling bug from activation saturation?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-83",
  "company": "microsoft",
  "title": "Experiment disproves favourite hypothesis",
  "role": "Data Scientist",
  "topic": "Product sense",
  "difficulty": "Easy",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Your experiment disproves team's favoured hypothesis before launch review. Write recommendation and stakeholder communication.",
  "hints": [
   "Null result is information, not embarrassment.",
   "Lead with the decision, effect size and confidence interval, guardrails, what was learned, and cost of delay.",
   "Document dissent and the decision owner plus the next alternative test; separate hypothesis failure from team failure."
  ],
  "editorial": "Lead decision, effect size/CI, guardrails, what was learned, alternative next test, cost of delay. Separate hypothesis failure from team failure; document dissent and decision owner.",
  "followups": [
   "What evidence would reopen launch?",
   "How do you prevent the team from re-running variants until one passes by chance?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-84",
  "company": "microsoft",
  "title": "Calibration after prevalence shift",
  "role": "Applied Scientist",
  "topic": "Classification & calibration",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "A risk model calibrated last quarter now overpredicts after prevalence halves. Diagnose and recalibrate without leaking future labels.",
  "hints": [
   "Intercept shift often follows base-rate shift.",
   "Check label maturity, prevalence by slice, and calibration intercept/slope before recalibrating.",
   "Recalibrate on a mature recent window, validate forward in time, and monitor Brier/ECE and threshold impact."
  ],
  "editorial": "Check label maturity, prevalence by slice, calibration intercept/slope, feature drift. Recalibrate on mature recent window, validate forward in time, monitor Brier/ECE and decision threshold impact.",
  "followups": [
   "When is Platt enough vs isotonic?",
   "How do you avoid recalibrating to a prevalence dip that reverses next quarter?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "netflix-85",
  "company": "netflix",
  "title": "Evaluate recommender beyond accuracy",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Easy",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "How do you evaluate a title recommender beyond accuracy? Cover diversity, novelty, satisfaction and long-term retention.",
  "hints": [
   "Accuracy can reward familiar titles only.",
   "Define the relevance label and time horizon before choosing a metric.",
   "Combine offline NDCG/recall with coverage, diversity, novelty, and popularity bias; validate completion, retention, churn, and satisfaction online."
  ],
  "editorial": "Offline NDCG/recall plus calibration, coverage, diversity, novelty, popularity bias; online completion, retention, churn, member satisfaction. Slice new vs tenured, catalogue regions; guardrail against clickbait thumbnails.",
  "followups": [
   "Which metric would you sacrifice first?",
   "How do you detect thumbnail clickbait inflating plays while satisfaction falls?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "netflix-86",
  "company": "netflix",
  "title": "Hit counter for last five minutes",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Easy",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Design hit counter for last 5 minutes at high throughput. Implement bucketed version and discuss precision/memory.",
  "hints": [
   "Approximation tolerance determines bucket size.",
   "Use circular per-second or per-minute buckets and choose bucket size from the stated error tolerance for the 5-minute window.",
   "Test bucket-boundary expiry, clock skew, late events, and hot-key sharding under throughput."
  ],
  "editorial": "Circular buckets per second/minute, aggregate window, expire old; exact timestamps memory heavy. Shard hot keys, clock skew, late events; choose bucket size from error tolerance.",
  "followups": [
   "What breaks across distributed servers?",
   "What precision do you lose if buckets widen from 1 second to 10 seconds at the window edge?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "netflix-87",
  "company": "netflix",
  "title": "Homepage row ranking with artwork",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Design homepage row ranking including artwork personalisation, position bias and catalogue constraints.",
  "hints": [
   "Artwork affects click, not necessarily satisfaction.",
   "Use multi-task play, completion, and satisfaction ranking with position-bias correction and diversity constraints.",
   "Treat artwork as a contextual bandit and validate retention/completion online, not clicks; keep editorial fallback rows."
  ],
  "editorial": "Candidate rows/titles, multi-task play/completion/satisfaction, artwork contextual bandit, position-bias correction, diversity/business constraints. Offline replay limits, online A/B retention and completion; fallback editorial rows.",
  "followups": [
   "How do you separate title quality from thumbnail effect?",
   "How do you cap artwork exploration so misleading thumbnails do not train click bias into the ranker?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "netflix-88",
  "company": "netflix",
  "title": "Sparse matrix multiplication",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Implement sparse matrix × dense vector efficiently. Discuss formats, memory and when dense wins.",
  "hints": [
   "Format follows access pattern.",
   "Use CSR for row-wise sparse matrix-vector products, iterating only nonzeros in O(nnz); CSC when column access dominates.",
   "Benchmark sparse against dense across densities and shapes; test empty rows, shape mismatch, and numeric types."
  ],
  "editorial": "CSR rows indices/values, iterate nonzeros O(nnz), cache locality; CSC for column ops. Sparse CSR wins at low density by touching only nonzeros; dense BLAS can win at higher density despite extra flops, with the crossover depending on shape and hardware, so benchmark rather than assume a universal threshold. Test empty rows, shapes, numeric types.",
  "followups": [
   "How would you parallelise skewed rows?",
   "When does CSR index overhead exceed dense storage even though the matrix looks sparse?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "netflix-89",
  "company": "netflix",
  "title": "Experiment with delayed churn",
  "role": "Data Scientist",
  "topic": "Experimentation",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "A homepage change lifts viewing now but churn effect takes months. Design experiment/holdout and interim decision rules.",
  "hints": [
   "Surrogates need validation, not hope.",
   "Validate the viewing surrogate against churn before using it for interim ship decisions.",
   "Use a long-term holdout with sequential monitoring and tenure slices; predeclare interim criteria and reversal cost."
  ],
  "editorial": "Long-term holdout, surrogate metrics validated against churn, sequential monitoring, segment tenure, guardrails satisfaction/cancel starts. Predeclare interim ship criteria and reversal cost.",
  "followups": [
   "When is viewing lift enough to ship?",
   "How far must the cancel-start guardrail move to pause rollout before churn data matures?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "netflix-90",
  "company": "netflix",
  "title": "Ads targeting with privacy budget",
  "role": "ML Engineer",
  "topic": "Production ML",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Design ads targeting/lookalike modelling with low latency, privacy constraints and advertiser value.",
  "hints": [
   "Targeting value cannot justify sensitive inference.",
   "Use contextual, consented, and cohort signals with frequency caps and a relevance floor; audit for sensitive inference.",
   "Measure incremental conversions, member experience, and latency/cost; apply the privacy budget or noise where claimed."
  ],
  "editorial": "Contextual+consented signals, on-device/cohort features, frequency caps, auction relevance floor, privacy budget/noise where appropriate. Evaluate incremental conversions, member experience, latency/cost; audit sensitive inference.",
  "followups": [
   "How do you measure incrementality?",
   "How do you prove a lookalike model is not reconstructing a sensitive attribute from cohort features?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "netflix-91",
  "company": "netflix",
  "title": "Rotating title selector",
  "role": "ML Engineer",
  "topic": "Optimisation",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Given candidates with id, predicted_satisfaction, genre, exposure_count, and last_shown_at, plus page_size and current time, implement a deterministic selector that penalizes recent/repeated exposure, caps any genre at ceil(page_size/3), and returns the ordered page. State complexity.",
  "hints": [
   "Fatigue is state, not static score.",
   "Penalise score by exposure_count and recency of last_shown_at, and enforce the genre cap while filling the page.",
   "Simulate sessions for repeat rate, coverage, and starvation; test page_size smaller than the genre count and deterministic ties."
  ],
  "editorial": "Score penalized by exposure_count and recency of last_shown_at, exploration bonus, genre cap ceil(page_size/3), deterministic tie-breaking for reproducibility. Simulate member sessions, measure repeat rate/coverage; avoid starvation.",
  "followups": [
   "How do you test selector offline?",
   "How do you tune the fatigue penalty so fresh titles surface without rotating out high-satisfaction staples too fast?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "netflix-92",
  "company": "netflix",
  "title": "Forecast viewing demand by region",
  "role": "Data Scientist",
  "topic": "SQL & data",
  "difficulty": "Medium",
  "type": "SQL",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Write SQL/features to forecast weekly viewing demand by region/title age, handling launches, holidays and missing days. Assume viewing_daily(region, title_id, date, views) and titles(title_id, launch_date); a missing row means no data, not zero views; use standard SQL.",
  "hints": [
   "Missing days are not zero demand automatically.",
   "Build a calendar spine with point-in-time lag and rolling features, launch/holiday flags, and the region hierarchy.",
   "Backtest with rolling origin and report WAPE or MASE by slice plus interval coverage; a missing row is not zero views."
  ],
  "editorial": "Calendar spine, lag/rolling features point-in-time, launch/holiday flags, region hierarchy, backtest rolling origin. SQL aggregates with complete date dimension; evaluate with WAPE or MASE by slice (not MAPE, which breaks at zero actuals), plus prediction-interval coverage.",
  "followups": [
   "How do global launches leak future info?",
   "How do you forecast a title with no viewing history in a region where it launches next week?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "netflix-93",
  "company": "netflix",
  "title": "Model rollback during premiere night",
  "role": "ML Engineer",
  "topic": "Debugging",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Recommendation model degrades during premiere night traffic spike. Decide rollback, diagnosis and member communication internally.",
  "hints": [
   "Premiere traffic is distribution shift plus load.",
   "Check serving errors and latency, feature freshness, traffic mix, cache hit rate, and model version before blaming the model.",
   "Roll back on guardrail breach, preserve logs, shadow-compare versions, and canary the postmortem fixes."
  ],
  "editorial": "Check serving errors/latency, feature freshness, traffic mix, cache hit, model version. Rollback if guardrails breach, preserve logs, shadow compare, postmortem with blast radius and canary improvements.",
  "followups": [
   "What threshold triggers automatic rollback?",
   "How do you separate a premiere demand spike from model degradation when both move completion?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "uber-94",
  "company": "uber",
  "title": "ETA features: distance, traffic, prep",
  "role": "Data Scientist",
  "topic": "Production ML",
  "difficulty": "Easy",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Choose ETA features for rides/food and identify leakage, freshness and missingness risks.",
  "hints": [
   "Feature must exist at prediction time.",
   "For each feature, state when it becomes known relative to prediction time.",
   "Use point-in-time joins, freshness SLAs, and missingness indicators; report MAE by horizon and city plus ETA interval calibration."
  ],
  "editorial": "Distance/route, live traffic, time, weather, driver/restaurant prep, historical segment speeds. Point-in-time joins, freshness SLA, missing indicators; evaluate MAE by horizon/city and calibration of ETA intervals.",
  "followups": [
   "Which feature looks predictive but leaks outcome?",
   "How do you handle restaurant prep estimates that are updated after the dispatch decision?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "uber-95",
  "company": "uber",
  "title": "Surge pricing without harming trust",
  "role": "ML Engineer",
  "topic": "Optimisation",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Design surge/pricing model balancing driver supply, rider conversion, fairness and trust.",
  "hints": [
   "Price is allocation mechanism and trust signal.",
   "Forecast the supply-demand gap and price elasticity, and consider driver incentives as an alternative to rider price.",
   "Experiment by geo cluster with guardrails on cancellation, complaints, and earnings distribution, plus caps and clear communication."
  ],
  "editorial": "Forecast supply-demand gap, price elasticity, caps/communication, segment geography/time, driver incentives alternative. Experiment geo clusters, guardrails cancellation, complaints, earnings distribution.",
  "followups": [
   "How do you test fairness across neighbourhoods?",
   "How do you cap surge in an emergency or low-supply area without collapsing the driver supply response?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "uber-96",
  "company": "uber",
  "title": "Real-time ETA from GPS stream",
  "role": "ML Engineer",
  "topic": "Production ML",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Design real-time ETA service from GPS streams: map matching, feature freshness, latency, fallback and monitoring.",
  "hints": [
   "Freshness and fallback are product features.",
   "Stream GPS through map matching into segment-speed aggregates, then cached model serving with a stale-data fallback.",
   "Monitor MAE by city and horizon, GPS dropout, drift, and p95 latency; replay incidents to validate."
  ],
  "editorial": "Stream ingestion, map matching, segment speed aggregates, model serving cache, stale-data fallback, p95 latency. Monitor MAE by city/horizon, GPS dropout, drift; replay incidents.",
  "followups": [
   "What if GPS stream lags 2 minutes?",
   "When GPS is stale, how do you widen the ETA interval versus falling back to historical segment speeds?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "uber-97",
  "company": "uber",
  "title": "Eats ranking: relevance vs delivery time",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Rank restaurants balancing relevance, prep/delivery time, price, reliability and courier supply.",
  "hints": [
   "Fastest restaurant is not always best order.",
   "Define the ranking objective in currency units (λ₁ per lateness minute, λ₂ per cancellation probability) and how courier supply constrains the re-rank, before naming retrieval or model components.",
   "Evaluate offline with NDCG plus order simulation, then online on conversion with ETA accuracy and cancellation as guardrails."
  ],
  "editorial": "Two-stage retrieval geo/open, ranker multi-objective rank by expected completed-order value minus λ₁·expected lateness minutes minus λ₂·cancellation probability, with λ₁ and λ₂ stated in currency units and tuned under courier-supply constraints, supply-aware re-rank. Offline NDCG/order simulation, online conversion/ETA accuracy guardrails.",
  "followups": [
   "How does courier scarcity change ranking?",
   "If the ranking latency budget halves, do you shrink the geo candidate pool or drop supply-aware re-ranking first, and what conversion or ETA loss would you expect?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "uber-98",
  "company": "uber",
  "title": "Driver acceptance prediction",
  "role": "Data Scientist",
  "topic": "Classification & calibration",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Predict driver acceptance of trip offers. Address selection bias, feedback loops and calibration by city.",
  "hints": [
   "Model influences which offers get labels.",
   "Labels exist only for shown offers, so use point-in-time distance/pay/traffic/driver-state features with inverse-propensity weighting or controlled exploration to break the feedback loop.",
   "Check log loss and calibration by city offline, then acceptance lift online with driver earnings and rider wait time as guardrails."
  ],
  "editorial": "Labels only for shown offers, features distance/pay/traffic/driver state point-in-time; inverse propensity/exploration, calibration slices. Evaluate log loss, acceptance lift, earnings and wait-time impact.",
  "followups": [
   "How do you explore without harming drivers?",
   "What pattern in exploration traffic would show your propensity correction is failing rather than acceptance genuinely improving?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "uber-99",
  "company": "uber",
  "title": "Marketplace interference in experiments",
  "role": "Data Scientist",
  "topic": "Experimentation",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "A rider discount experiment affects driver supply in control zones. Design geo experiment and analysis.",
  "hints": [
   "Users interfere through shared supply.",
   "Pick one primary estimand: geo clusters for total marketplace effect including equilibrium response, or switchbacks for short-run within-geo effects with time-period effects and washout.",
   "Predeclare primary marketplace value, guardrail driver earnings and wait time, and run sensitivity by cluster size and buffer width."
  ],
  "editorial": "Cluster/geo randomisation, buffer zones, switchback design, measure spillover, supply-demand equilibrium. Predeclare primary marketplace value, guardrails driver earnings/wait; sensitivity by cluster size. Choose one primary design: geo clusters estimate total marketplace effect including equilibrium response; switchbacks estimate short-run effects within a geo and need time-period effects and washout handling — do not report both as the same estimand.",
  "followups": [
   "When is switchback better than geo split?",
   "How large must measured spillover into control zones be before you abandon user-level randomisation entirely?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "uber-100",
  "company": "uber",
  "title": "Implement calibration check",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Easy",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Implement reliability bins, ECE and Brier score from predicted probabilities/labels. Handle empty bins and ties. Signature: `calibration(p, y, n_bins=10, strategy='equal_width')` with p∈[0,1], y∈{0,1}; return per-bin count, mean p, mean y, ECE and Brier score.",
  "hints": [
   "ECE without bin counts misleads.",
   "Compare equal-width vs quantile bins and define ECE as the count-weighted absolute calibration gap; keep tied probabilities in one quantile bin and return empty bins with count 0.",
   "End with deterministic unit tests for perfect, constant, empty-bin and tied predictions, plus O(n + n_bins) time and O(n_bins) extra memory."
  ],
  "editorial": "Equal-width vs quantile bins, weighted absolute calibration gap, Brier decomposition intuition. Return bin counts; test perfect/constant predictions and prevalence. Empty bins contribute 0 to ECE but are returned with count 0; for quantile bins, tied probabilities are kept in the same bin even if bin sizes become unequal.",
  "followups": [
   "Why can ECE hide slice miscalibration?",
   "How do you validate or reject adversarial inputs with p outside [0,1] or y outside {0,1} when this runs over 100× more predictions?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "uber-101",
  "company": "uber",
  "title": "SQL: supply-demand gap by zone-hour",
  "role": "Data Scientist",
  "topic": "SQL & data",
  "difficulty": "Medium",
  "type": "SQL",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Write SQL for zone-hour supply-demand gap: requests, completed trips, online driver minutes, wait time and cancellation rate. Tables: `requests(request_id, zone_id, requested_at, status, wait_seconds)` and `driver_online(driver_id, zone_id, online_start, online_end)`; cancellation rate is cancelled requests divided by all requests in the zone-hour; report median and p90 wait for completed trips.",
  "hints": [
   "Driver minutes require interval clipping.",
   "Clip each driver_online interval to the zone-hour before summing online minutes, and count distinct requests and drivers at the zone-hour grain.",
   "Validate timezone/DST handling, late-event restatement and zero-denominator zone-hours against a hand-checked hour."
  ],
  "editorial": "Time bucket, zone mapping version, distinct requests/drivers, online minutes from intervals clipped to hour, percentiles. Handle timezone/DST, late events, denominator zero.",
  "followups": [
   "How do cross-zone trips count?",
   "If a driver_online interval arrives a day late, how do you restate the affected zone-hours without double-counting online minutes?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "uber-102",
  "company": "uber",
  "title": "Demand forecast for new city",
  "role": "ML Engineer",
  "topic": "Product sense",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Forecast demand for new city launch with no local history. Use transfer, uncertainty and launch staffing decisions.",
  "hints": [
   "Point forecast hides launch risk.",
   "Build similar-city priors from demographics, POI, airport and events in a hierarchical Bayesian/transfer model rather than copying one analogue city's curve.",
   "Report prediction intervals and their calibration, and set launch staffing under asymmetric shortage cost, updating rapidly with early local data."
  ],
  "editorial": "Similar-city priors, demographics/POI/airport/events, hierarchical Bayesian/transfer model, prediction intervals. Update rapidly with early data, staffing under asymmetric shortage cost, monitor calibration.",
  "followups": [
   "Which similar city is misleading?",
   "Which early launch signal would tell you the chosen similar-city prior is misleading, and how fast do you down-weight it?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "airbnb-103",
  "company": "airbnb",
  "title": "Listing quality classifier",
  "role": "ML Engineer",
  "topic": "Classification & calibration",
  "difficulty": "Easy",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Classify low-quality listings from photos/text/reviews. Address label subjectivity, imbalance and host appeals.",
  "hints": [
   "Quality label needs rubric before model.",
   "Define the quality rubric and multi-rater labelling first, then calibrate the classifier into auto-action, human-review and pass bands with a host appeal path.",
   "Measure precision at review capacity and slice errors by region and property type, watching drift in photography styles."
  ],
  "editorial": "Define rubric, multi-rater labels, image/text features, calibration, review bands and host feedback/appeal. Evaluate precision@review, slice by region/property type, drift in photography styles.",
  "followups": [
   "How do you avoid penalising budget listings?",
   "If host appeals overturn a large share of flags in one region, is that label subjectivity, calibration drift, or a rubric problem — how do you tell?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "airbnb-104",
  "company": "airbnb",
  "title": "Embeddings for similar homes",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Design listing embeddings for similar-home retrieval. Cover training signals, cold listings and evaluation.",
  "hints": [
   "Similarity must respect location/price intent.",
   "State your assumptions and notation explicitly: which co-view/co-book and content signals define similarity, and which location/price constraints are hard filters rather than embedding dimensions; derive the training objective symbolically.",
   "End with a limiting case that tests the explanation: a cold listing with no co-view history, or identical content in the wrong location that must not rank as similar."
  ],
  "editorial": "Co-view/co-book sequences, content features, contrastive/two-tower, ANN index, cold content tower. Offline recall@k, online booking/search success, diversity/price/location constraints.",
  "followups": [
   "When are embeddings worse than filters?",
   "What offline recall@k gain would you distrust if online booking and search success stay flat?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "airbnb-105",
  "company": "airbnb",
  "title": "Policy-grounded support assistant",
  "role": "AI Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Design support assistant grounded in policies, with citations, escalation, privacy and hallucination evaluation.",
  "hints": [
   "Policy version is part of answer correctness.",
   "Retrieve current policy chunks with their version, cite them, and abstain or escalate when evidence is weak; redact PII and keep conversation state explicit.",
   "Evaluate citation faithfulness, resolution rate and escalation precision, with regression tests that rerun whenever a policy version changes."
  ],
  "editorial": "Retrieve current policy chunks with version, cite, abstain/escalate, PII redaction, conversation state. Eval faithfulness, resolution, escalation precision, policy-change regression tests.",
  "followups": [
   "What if policies conflict by region?",
   "Under half the latency budget, do you cut the reranker or the faithfulness verifier first, and which failure would users see?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "airbnb-106",
  "company": "airbnb",
  "title": "Offline-online metric disagreement",
  "role": "Data Scientist",
  "topic": "Experimentation",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Ranking model improves offline NDCG but online booking flat. Diagnose logging bias, candidate set and metric mismatch.",
  "hints": [
   "Ranker cannot rank candidates retrieval missed.",
   "Check candidate-generation recall, logged position bias, feature skew, label delay/cancellation and query mix before blaming the ranker — it cannot rank listings retrieval missed.",
   "Use interleaving or an A/B test sliced by market and device, and inspect the listings whose ranks changed most."
  ],
  "editorial": "Compare candidate generation recall, logged position bias, feature skew, label delay/cancellation, query mix. Interleaving/A/B, slice by market/device; inspect top changed listings.",
  "followups": [
   "Which diagnostic distinguishes skew from bias?",
   "If NDCG improves but booking is flat in only one market, which diagnostic separates logging bias from a genuine metric mismatch there?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "airbnb-107",
  "company": "airbnb",
  "title": "Trust risk with delayed chargebacks",
  "role": "ML Engineer",
  "topic": "Classification & calibration",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Predict fraudulent bookings with delayed chargebacks and rare positives. Design labels, threshold and review operations.",
  "hints": [
   "Delayed labels make recent data look clean.",
   "Train on a mature label window with censoring for not-yet-charged-back bookings, rank by expected loss, and set review/step-up bands to match review capacity.",
   "Measure precision at review capacity, recall on realised loss and calibration by market and payment method, with adversarial monitoring."
  ],
  "editorial": "Mature label window, censoring, expected loss ranking, review capacity, step-up verification bands. Precision@capacity, recall on loss, calibration by market/payment; adversarial monitoring.",
  "followups": [
   "How do you train before labels mature?",
   "If chargeback delay doubles, how do you keep thresholds calibrated on labels that are now twice as censored?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "airbnb-108",
  "company": "airbnb",
  "title": "Search ranking with map movement",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Design search ranking as user pans map: geo retrieval, price, availability, personalisation and latency.",
  "hints": [
   "Viewport is intent and bias.",
   "Combine a geo index and availability filters with a booking-probability/value ranker, treating map viewport as both intent and bias; cache tiles and debounce pan requests.",
   "Evaluate booking rate, search refinement and latency, with a popularity fallback when personalisation or availability data is stale."
  ],
  "editorial": "Geo index, availability filters, ranker booking probability/value, map viewport bias, cache tiles, debounce requests. Evaluate booking, search refinement, latency; fallback popularity.",
  "followups": [
   "How do you avoid empty-map frustration?",
   "When pan latency must halve, do you cut tile-cache freshness or personalisation features first, and what happens to empty-map results?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "airbnb-109",
  "company": "airbnb",
  "title": "Implement two-tower retrieval scoring",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Easy",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Implement user/listing embedding normalisation, cosine top-k retrieval and in-batch negative loss calculation.",
  "hints": [
   "In-batch negatives are biased by popularity.",
   "Keep the diagonal as each row's positive and mask only off-diagonal duplicates of the same listing; remember in-batch negatives are popularity-biased.",
   "End with deterministic unit tests for identical vectors and duplicate listings, plus O(B²d) scoring and O(Nd) exact top-k complexity before ANN approximation."
  ],
  "editorial": "Normalise embeddings, form the similarity matrix, keep the diagonal as the positive for each row, and mask only off-diagonal duplicates of the same listing before temperature-scaled softmax cross-entropy; scoring is O(B²d) for batch B and dimension d, and exact top-k retrieval is O(Nd) before ANN approximation. test identical vectors and duplicate listings.",
  "followups": [
   "How do you correct sampling bias?",
   "At 100× batch size the B×B similarity matrix dominates memory — how do you chunk the loss without changing its value?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "airbnb-110",
  "company": "airbnb",
  "title": "SQL: host response and booking funnel",
  "role": "Data Scientist",
  "topic": "SQL & data",
  "difficulty": "Medium",
  "type": "SQL",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Write SQL for inquiry→host response→booking funnel by market, response-time bucket and host tenure, avoiding duplicate inquiries. Tables: `inquiries(inquiry_id, guest_id, listing_id, market, created_at, host_tenure_days)`, `responses(inquiry_id, responded_at)`, `bookings(booking_id, inquiry_id, booked_at, status)`; deduplicate to the first inquiry per (guest_id, listing_id) within 30 days, count a booking only if booked within 14 days of inquiry, and bucket response time as ≤1h, 1–24h, >24h, or no response.",
  "hints": [
   "Funnel denominators must be explicit.",
   "Deduplicate to the first inquiry per guest-listing within the stated window, fix each funnel stage's denominator, and state the booking attribution window before joining.",
   "Check censoring for unanswered inquiries, market timezone boundaries and response-time percentiles against a hand-traced cohort."
  ],
  "editorial": "First inquiry per guest-listing-trip, response timestamp, booking attribution window, denominators per stage, market/timezone. Percentiles and censoring for unanswered inquiries.",
  "followups": [
   "How do cancelled bookings count?",
   "How do a late-arriving host response and a late booking restate an already-published funnel bucket without double-counting the inquiry?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "airbnb-111",
  "company": "airbnb",
  "title": "Dynamic pricing suggestions",
  "role": "Data Scientist",
  "topic": "Optimisation",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Suggest nightly prices to hosts balancing occupancy, revenue, fairness and market shocks.",
  "hints": [
   "Suggested price changes supply behaviour.",
   "Forecast demand from comparable listings, seasonality and events, estimate price elasticity, and present suggestions as uncertainty ranges within host constraints.",
   "Experiment at host-cluster level with occupancy, revenue and complaint guardrails, and explain the drivers behind each suggestion."
  ],
  "editorial": "Demand forecast, comparable listings, seasonality/events, price elasticity, host constraints, uncertainty ranges. Experiment host clusters, guardrails occupancy/revenue/complaints; explain drivers.",
  "followups": [
   "How do you avoid race-to-bottom pricing?",
   "During a one-off event shock, how do you stop elasticity estimates from normal weekends producing prices that empty the market?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "spotify-112",
  "company": "spotify",
  "title": "One song per user per day",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Easy",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Recommend exactly one song per user daily. Design objective, exploration, repetition control and evaluation.",
  "hints": [
   "One slot makes opportunity cost explicit.",
   "Score candidates by predicted delight/save/repeat with fatigue and cooldown for recently played tracks, mixing familiar and discovery candidates for the single daily slot.",
   "Evaluate save/skip and 28-day retention plus catalogue diversity, exploring with a bandit under explicit guardrails."
  ],
  "editorial": "Predict delight/save/repeat, candidate familiar+discovery, fatigue/cooldown, context time/device. Evaluate save/skip, 28-day retention, diversity; explore with bandit guardrails.",
  "followups": [
   "When should familiar beat discovery?",
   "How much short-term save rate would you trade for discovery exploration in the one daily slot, and over what horizon do you judge it?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "spotify-113",
  "company": "spotify",
  "title": "Popular artists per country pipeline",
  "role": "Data Scientist",
  "topic": "SQL & data",
  "difficulty": "Easy",
  "type": "SQL",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Build daily pipeline ranking popular artists per country. Handle bots, timezone, late streams and ties. Table: `streams(stream_id, user_id, artist_id, country, started_at, ms_played, is_bot_flagged)`; popularity is distinct non-bot listeners per artist-country-day in the listener’s local timezone, ties share a rank, and late events restate the affected day idempotently.",
  "hints": [
   "Popularity definition precedes pipeline.",
   "Deduplicate stream events, filter bots, attribute country and local-timezone day, and rank distinct listeners with ties sharing a rank.",
   "Make backfills idempotent, publish a completeness SLA, and add data-quality checks on bot share and late-event volume per country-day."
  ],
  "editorial": "Stream events dedupe, bot filters, country attribution, rolling windows, rank with ties, data quality checks. SQL/window functions, backfill idempotence, publish completeness SLA.",
  "followups": [
   "How do viral bots distort charts?",
   "When late streams change yesterday's artist ranking, how do you restate that day idempotently without rewriting unaffected countries?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "spotify-114",
  "company": "spotify",
  "title": "Forecast monthly active users",
  "role": "Data Scientist",
  "topic": "Product sense",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Forecast MAU for next quarter with seasonality, marketing, churn and uncertainty. Present decision use.",
  "hints": [
   "MAU is stock-flow, not just time series.",
   "Model MAU as cohort retention plus new users, with seasonality, holidays and marketing-campaign scenarios, rather than extrapolating the MAU series alone.",
   "Backtest prediction intervals, separate the forecast from the target, and monitor leading indicators that move before MAU does."
  ],
  "editorial": "Cohort retention/new user model, seasonality/holiday, campaign scenarios, prediction intervals, backtest. Separate forecast from target; monitor leading indicators.",
  "followups": [
   "Which assumption dominates uncertainty?",
   "If marketing spend is cut mid-quarter, which cohort assumption changes first and how does the interval widen?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "spotify-115",
  "company": "spotify",
  "title": "Recommender backend serving",
  "role": "ML Engineer",
  "topic": "Production ML",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Design backend serving personalised recommendations with candidate generation, ranking, caching and fallback.",
  "hints": [
   "Fallback quality matters during incidents.",
   "Precompute embeddings and candidates, rank online with fresh context, cache by user/context, and keep a popularity fallback for incidents.",
   "Canary releases while monitoring latency, cost, skip/save and stale-model signals, not just ranking quality offline."
  ],
  "editorial": "Precompute embeddings/candidates, online context ranker, cache by user/context, feature freshness, fallback popularity. Latency/cost, canary, monitoring skip/save and stale model.",
  "followups": [
   "What can be precomputed safely?",
   "How stale can cached candidates get before fallback popularity beats personalised-but-stale recommendations?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "spotify-116",
  "company": "spotify",
  "title": "Playlist success take-home",
  "role": "Data Scientist",
  "topic": "Product sense",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Analyse what makes playlists succeed. Define success, confounders, features and recommendation for creators.",
  "hints": [
   "Success definition changes answer.",
   "Define success as retention, saves or listening per exposure, cohort by creation context, and control confounders like follower count and genre before crediting playlist features.",
   "Validate on a temporal split, report uncertainty, and separate creator-actionable insights from causal claims the data cannot support."
  ],
  "editorial": "Define retention/saves/listening per exposure, cohort by creation context, confounders follower count/genre, causal caution. Validate temporal split, creator-actionable insights, uncertainty.",
  "followups": [
   "How do you avoid survivorship bias?",
   "How do you handle playlists the platform itself promoted, where exposure — not quality — drove the saves?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "spotify-117",
  "company": "spotify",
  "title": "Podcast search ranking",
  "role": "ML Engineer",
  "topic": "NLP & retrieval",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Design podcast search ranking for episodes/shows with transcripts, freshness, explicit content and personalisation.",
  "hints": [
   "Episode relevance differs from show popularity.",
   "Retrieve hybrid lexical/embedding candidates over transcript chunks, rank by episode relevance and completion, and apply freshness and explicit-content filters.",
   "Evaluate NDCG, play/completion and query reformulation, with content features carrying cold episodes that have no listening history."
  ],
  "editorial": "Hybrid lexical/embedding retrieval, transcript chunks, ranker relevance/completion, freshness, safety filters, personalisation. Evaluate NDCG, play/completion, reformulation; cold episodes content features.",
  "followups": [
   "How do transcripts create false matches?",
   "Under half the indexing budget, do you drop transcript chunks or embedding refresh first, and which queries degrade?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "spotify-118",
  "company": "spotify",
  "title": "Sampling without repeats",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Easy",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Implement weighted sampling without replacement for playlist generation and test distribution.",
  "hints": [
   "Weights change after each draw if sequential.",
   "Use A-Res keys u^(1/w) with u∈(0,1], exclude zero-weight items, and state whether duplicate entries are distinct items or deduplicated first.",
   "End with seeded deterministic tests plus simulation of inclusion probabilities, and state O(n log k) heap time and O(k) extra memory."
  ],
  "editorial": "A-Res keys u^(1/w) top-k or sequential renormalisation; handle zero weights/duplicates. Complexity and reproducibility, simulation tests for inclusion probabilities. Exclude zero-weight items before sampling (error if fewer than k positive-weight items remain), draw u∈(0,1] to avoid 0^(1/w) pathologies in floating point, and treat duplicate entries as distinct items unless the caller deduplicates first.",
  "followups": [
   "Why is shuffle-then-sort by weight wrong?",
   "With one weight a billion times the others, or k = n, where does floating-point key computation break first?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "spotify-119",
  "company": "spotify",
  "title": "A/B test playlist feature",
  "role": "Data Scientist",
  "topic": "Experimentation",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "A playlist feature raises streams but lowers saves. Design readout, guardrails and ship decision.",
  "hints": [
   "Streams can mean passive listening.",
   "Make retained listening/saves primary and streams diagnostic, and check novelty plus free/premium/new-user segments and cannibalisation of other playlists.",
   "Run a longer holdout with skip and unsubscribe guardrails, and decide on long-term value rather than the stream lift alone."
  ],
  "editorial": "Primary retained listening/saves, streams diagnostic, novelty, segment free/premium/new users, cannibalisation. Longer holdout, guardrails skips/unsubscribes; decision by long-term value.",
  "followups": [
   "How do you measure discovery quality?",
   "If streams rise and saves fall only for new users, do you ship, segment the rollout, or kill the feature — and why?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "spotify-120",
  "company": "spotify",
  "title": "Entity disambiguation for artists",
  "role": "ML Engineer",
  "topic": "Debugging",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Same-name artists are merged in catalogue, polluting recommendations. Design detection, correction and prevention.",
  "hints": [
   "Identity errors corrupt every downstream feature.",
   "Use release, label, genre and audience-overlap graph signals to detect merged same-name artists, with a human review queue and split/merge provenance.",
   "Measure precision of corrections and downstream recommender impact, and add ingestion validation so bad merges stop recurring."
  ],
  "editorial": "Graph signals releases/labels/genre/audience overlap, anomaly detection, human review queue, split/merge provenance. Evaluate precision of corrections, downstream recsys impact, ingestion validation.",
  "followups": [
   "How do you undo a bad merge?",
   "After splitting a wrongly merged artist, how do you repair listening-history features already computed from the merged identity?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-121",
  "company": "openai",
  "title": "Tokeniser from scratch",
  "role": "Research Engineer",
  "topic": "ML coding",
  "difficulty": "Easy",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Implement byte-pair encoding training/encoding for small corpus. Handle arbitrary Unicode input via UTF-8 bytes (there are no unknown tokens), merges, and round-trip tests.",
  "hints": [
   "Bytes avoid unknown tokens.",
   "Count adjacent byte pairs, merge the most frequent iteratively, and encode by repeatedly applying the lowest-rank applicable merge — UTF-8 bytes mean no unknown tokens.",
   "End with deterministic round-trip tests for Unicode, empty input and repeated bytes, plus training/encoding complexity and the vocab-size vs compression tradeoff."
  ],
  "editorial": "Start bytes, count adjacent pairs, merge most frequent iteratively, encode by repeatedly applying the lowest-rank applicable merge until no learned merge remains. Test round-trip, unicode bytes, empty, performance; discuss vocab size/compression tradeoff.",
  "followups": [
   "Why can BPE hurt numbers/code?",
   "On a corpus 100× larger, where does pair counting blow up memory, and how do you bound it without changing merge order?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-122",
  "company": "openai",
  "title": "LRU cache under perturbation",
  "role": "Research Engineer",
  "topic": "ML coding",
  "difficulty": "Easy",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Implement LRU cache, then extend to TTL expiry and a total byte capacity where each entry has a size; an entry larger than total capacity is rejected, otherwise evict LRU entries until it fits. Analyse complexity and edge cases.",
  "hints": [
   "Extension changes invariants.",
   "Maintain hashmap plus doubly linked list invariants under TTL lazy expiry with version stamps and total-byte size accounting; reject entries larger than capacity.",
   "End with deterministic unit tests for expiration, recency update on access, oversized-item rejection and eviction-until-fits, plus O(1) amortised complexity."
  ],
  "editorial": "Hashmap+doubly linked list O(1), TTL lazy heap/version stamps, size accounting/eviction loop. Test expiration, update recency, oversized item, concurrency assumptions.",
  "followups": [
   "What if TTL cleanup must be exact?",
   "If TTL cleanup must be exact rather than lazy, what data structure replaces the heap and what does it cost per operation?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-123",
  "company": "openai",
  "title": "Transformer block shapes and residuals",
  "role": "Research Engineer",
  "topic": "Transformers",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Walk through transformer block tensor shapes, residual/LN placement, attention/MLP params and gradient path.",
  "hints": [
   "Count parameters and activations separately.",
   "State assumptions and notation explicitly (batch×seq×d_model, head split, MLP ratio, pre-LN vs post-LN), then derive shapes and the ≈12d²/block parameter count symbolically.",
   "End with a limiting case that tests the explanation: sequence length large enough that attention activations, not parameters, dominate memory — or GQA changing the count."
  ],
  "editorial": "Batch×seq×d_model, heads split, MLP expansion; assuming standard multi-head attention, 4× MLP expansion, and ignoring biases, LayerNorm and embeddings, parameters are ≈4d² (attention) + 8d² (MLP) = 12d² per block; state how GQA or a different MLP ratio changes this. Pre-LN stability, residual identity path, activation memory; diagnose shape mismatch and attention entropy.",
  "followups": [
   "Where does memory blow up with sequence length?",
   "If d_model doubles at fixed sequence length, which grows faster in your accounting: parameters, activations, or attention scores?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-124",
  "company": "openai",
  "title": "Sampling temperature, top-p, repetition",
  "role": "Research Engineer",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Explain and implement temperature/top-k/top-p sampling. How do they interact with repetition penalty and eval determinism?",
  "hints": [
   "Top-p adapts candidate set size.",
   "State assumptions and notation explicitly, fixing the order — temperature first, then top-k/top-p truncation, renormalise, sample — and define the repetition-penalty formula.",
   "End with limiting cases that test the explanation: temperature → 0 collapsing to argmax, and top-p = 1 recovering the full distribution."
  ],
  "editorial": "Scale logits, truncate sorted cumulative mass, renormalise, sample; repetition penalty modifies logits. Seed determinism limits, batching nondeterminism; evaluate diversity vs task success. Apply temperature first, then top-k and/or top-p truncation on the resulting distribution, renormalise, and sample; state this order explicitly because truncating before temperature gives a different distribution, and define the repetition-penalty formula used (divide positive logits / multiply negative logits by the penalty, or subtract a constant — they are not equivalent).",
  "followups": [
   "Why can temperature hurt reasoning evals?",
   "Why can a fixed seed still give different eval outputs under batching, and what do you pin down to make results comparable?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-125",
  "company": "openai",
  "title": "Distributed training straggler",
  "role": "Research Engineer",
  "topic": "Debugging",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Distributed training throughput drops 30% with one slow worker. Diagnose data loading, communication, checkpointing and hardware.",
  "hints": [
   "Synchronous training waits for slowest rank.",
   "Break step time down per rank — all-reduce wait, dataloader queue, GPU utilisation/memory, network and checkpoint overlap — before guessing the bottleneck.",
   "Isolate by disabling components and running a synthetic batch, then add straggler mitigation and fault tolerance for the slow rank."
  ],
  "editorial": "Per-rank step time breakdown, all-reduce wait, dataloader queue, GPU util/memory, network, checkpoint overlap. Isolate by disabling components, synthetic batch, straggler mitigation and fault tolerance.",
  "followups": [
   "How do you prove network vs compute?",
   "If the slow worker is intermittent rather than consistently slow, which per-rank signal distinguishes network jitter from thermal throttling?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-126",
  "company": "openai",
  "title": "Long-horizon agent eval",
  "role": "Research Engineer",
  "topic": "Evals",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Design eval for long-horizon coding/research agent: tasks, scoring, contamination, variance and human review.",
  "hints": [
   "Final answer alone hides process failures.",
   "Use representative tasks with verifiable milestones and partial credit, tool-use traces, cost/time limits, contamination controls and multiple seeds with confidence intervals.",
   "Human-audit failures, maintain a regression suite, and guard against benchmark overfitting as tasks leak into training data."
  ],
  "editorial": "Representative tasks with verifiable milestones, partial credit, tool-use traces, cost/time limits, contamination controls, multiple seeds/CI. Human audit failures, regression suite, avoid benchmark overfitting.",
  "followups": [
   "How many runs before difference is real?",
   "When run-to-run variance exceeds the gap between two agents, how many seeds do you need before claiming one is better?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-127",
  "company": "openai",
  "title": "RAG system that cites correctly",
  "role": "AI Engineer",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Design RAG assistant with chunking, hybrid retrieval, reranking, citations and freshness. Evaluate answer faithfulness.",
  "hints": [
   "Retrieval recall caps answer quality.",
   "Use structure-aware chunks, BM25+embedding hybrid retrieval and a reranker, verify citation spans against sources, abstain on low evidence, and version the index.",
   "Evaluate retrieval recall separately from answer faithfulness, plus latency/cost and adversarial stale-document cases."
  ],
  "editorial": "Structure-aware chunks, BM25+embedding, reranker, citation span verification, abstain low evidence, index versioning. Eval retrieval recall, faithfulness, latency/cost; adversarial stale docs.",
  "followups": [
   "When is fine-tuning better than RAG?",
   "Under half the latency budget, do you cut the reranker or chunk overlap first, and which faithfulness failure appears?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-128",
  "company": "openai",
  "title": "Probability: restart or continue",
  "role": "Research Engineer",
  "topic": "Maths & proof",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Each attempt takes a random time T with a stated distribution and succeeds with probability p independently of T, with success revealed only at attempt completion. For a restart policy that abandons an attempt after τ, derive expected time to success as a function of τ and state the hazard-rate condition under which restarting helps.",
  "hints": [
   "Restart value depends on hazard shape.",
   "State assumptions and notation explicitly — attempt time T with a stated distribution, success probability p independent of T, success revealed at completion — then derive expected time under restart-at-τ symbolically.",
   "End with a limiting case that tests the explanation: exponential T is memoryless, so restarting cannot help; decreasing hazard (heavy tails) is where it can."
  ],
  "editorial": "Renewal/Wald reasoning, expected remaining time equations, compare hazard rate; restart helps heavy-tail/decreasing hazard. Simulate and state independence assumptions.",
  "followups": [
   "What if attempts learn from failure?",
   "If each restart itself costs setup time, how does the optimal τ shift and when does restarting stop helping altogether?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-129",
  "company": "openai",
  "title": "Inference batching and latency",
  "role": "Research Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Design LLM inference batching balancing throughput, p95 latency, KV memory and fairness across users.",
  "hints": [
   "Prefill and decode have different bottlenecks.",
   "Use continuous batching with separate prefill/decode scheduling, KV paging, admission control and priority/fairness across users.",
   "Do capacity maths in tokens/sec with queueing delay, and define SLO degradation modes when KV memory saturates."
  ],
  "editorial": "Continuous batching, prefill/decode scheduling, KV paging, admission control, priority/fairness, speculative decoding optional. Capacity maths tokens/sec, queueing, SLO degradation modes.",
  "followups": [
   "How do long prompts starve short requests?",
   "If KV memory halves, do you preempt running sequences or tighten admission first, and who bears the latency cost?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-130",
  "company": "anthropic",
  "title": "Progressive ledger, level by level",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Easy",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Implement account ledger supporting deposits, withdrawals, transfers, then scheduled payments and rollback. Keep invariants clear. Amounts are integer minor units; overdrafts are rejected; rollback means appending a compensating entry that reverses a named completed transaction (history is never deleted), and scheduled payments not yet executed can be cancelled but not rolled back.",
  "hints": [
   "Append-only history simplifies rollback.",
   "Model balances and transactions atomically in integer minor units, validate funds and idempotency keys, queue scheduled payments, and roll back only via compensating entries.",
   "End with deterministic unit tests for overdraft rejection, duplicate requests, scheduled-payment cancellation and partial failure, plus per-operation complexity."
  ],
  "editorial": "Model balances/transactions atomically, validate funds/idempotency, scheduled queue, rollback via compensating entries not deletion. Tests overdraft, duplicate request, partial failure.",
  "followups": [
   "What changes under concurrency?",
   "Under concurrent transfers between the same two accounts, what locking or ordering prevents deadlock and lost updates?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-131",
  "company": "anthropic",
  "title": "Black-box model API investigation",
  "role": "Research Engineer",
  "topic": "Evals",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Given black-box model API, design experiments to infer strengths, failure modes and calibration without training data.",
  "hints": [
   "Behavioural evidence is not mechanism proof.",
   "Use stratified probes, paraphrase consistency, confidence elicitation and adversarial slices with cost-aware sampling — behavioural evidence is not mechanism proof.",
   "Report uncertainty, replicate across seeds/settings, and avoid overclaiming internals from black-box behaviour."
  ],
  "editorial": "Stratified probes, paraphrase consistency, confidence elicitation, adversarial slices, cost-aware sampling. Report uncertainty, avoid overclaiming internals; replicate with seeds/settings.",
  "followups": [
   "How do you avoid probe overfitting?",
   "If probe results flip with decoding temperature, which setting's failure modes do you report as the model's?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-132",
  "company": "anthropic",
  "title": "Constitutional feedback data quality",
  "role": "Research Engineer",
  "topic": "Evals",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Design data pipeline for AI feedback/critique training: principles, rater/model disagreement, bias and evaluation.",
  "hints": [
   "Feedback model can encode its own biases.",
   "Write a principle rubric, generate diverse prompts and critique-revision pairs, adjudicate rater/model disagreement, and audit the feedback model for its own biases.",
   "Validate on held-out human preference while monitoring sycophancy, verbosity and the safety-utility tradeoff."
  ],
  "editorial": "Principle rubric, diverse prompts, critique-revision pairs, disagreement adjudication, bias audits, held-out human preference. Monitor sycophancy/verbosity, safety-utility tradeoff.",
  "followups": [
   "How do you detect principle gaming?",
   "When two principles in the rubric conflict on the same response, how is the critique labelled and who adjudicates?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-133",
  "company": "anthropic",
  "title": "Rate limiter for model API",
  "role": "ML Engineer",
  "topic": "Production ML",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Design rate limiter/queue for LLM API with token-based limits, fairness, abuse and graceful degradation.",
  "hints": [
   "Requests differ wildly in token cost.",
   "Use token buckets per key/org with queue priorities, admission by estimated tokens, retry-after responses and abuse signals, since requests differ wildly in token cost.",
   "Track latency, rejection rate and GPU utilisation, and check small users are protected from other tenants' bursts."
  ],
  "editorial": "Token bucket per key/org, queue priority, admission by estimated tokens, retry-after, abuse signals. Metrics latency, rejection, GPU utilisation; protect small users from bursts.",
  "followups": [
   "How do you estimate output tokens fairly?",
   "How do you stop users gaming admission by under-declaring expected output tokens?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-134",
  "company": "anthropic",
  "title": "Interpretability claim defence",
  "role": "Research Engineer",
  "topic": "Debugging",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "A probe claims model represents a concept. Design controls to test whether representation is causal or correlational.",
  "hints": [
   "Decodable does not mean used.",
   "Run held-out generalisation, random-label/control probes, activation patching/ablation and counterfactual inputs to separate decodability from causal use.",
   "Preregister predictions and report effect sizes, not just probe accuracy, before claiming the concept is represented and used."
  ],
  "editorial": "Held-out generalisation, random-label/control probes, activation patching/ablation, counterfactual inputs, effect size. Separate decodability from use; preregister predictions.",
  "followups": [
   "What intervention would falsify claim?",
   "If patching the representation changes behaviour in only one layer, does that support or undermine the causal claim?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-135",
  "company": "anthropic",
  "title": "Safe completion vs refusal calibration",
  "role": "Research Engineer",
  "topic": "Evals",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Assistant refuses benign requests too often while missing harmful variants. Design eval and threshold/policy tuning.",
  "hints": [
   "Over-refusal is a safety-product failure.",
   "Build paired benign/harmful prompts with a severity taxonomy, measure refusal precision/recall and partial safe-completion quality, sliced by language and domain.",
   "Tune policy thresholds with human review against a fixed regression set so over-refusal and missed harm are traded explicitly."
  ],
  "editorial": "Paired benign/harmful prompts, severity taxonomy, refusal precision/recall, partial safe completion quality, slice languages/domains. Tune policy with human review and regression set.",
  "followups": [
   "How do you score partial compliance?",
   "How do you score a response that safely completes half a request but refuses the benign remainder?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-136",
  "company": "anthropic",
  "title": "Implement gradient clipping and Adam",
  "role": "Research Engineer",
  "topic": "ML coding",
  "difficulty": "Easy",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Implement Adam update and global-norm gradient clipping. Explain bias correction and failure if clipping after optimiser step.",
  "hints": [
   "Clipping must precede optimiser update.",
   "Track moments m/v with bias correction, state epsilon placement and global vs per-parameter step counts for sparse gradients, and clip by global norm before the optimiser step.",
   "End with deterministic unit tests on a scalar trajectory, sparse-gradient updates and clipping order, plus O(n) time and memory in parameter count."
  ],
  "editorial": "Moments m/v, bias correction, epsilon placement, clip grads before step by global norm. Test scalar trajectory, sparse grads, LR interaction. State epsilon placement explicitly — m̂/(√v̂+ε) vs m̂/√(v̂+ε) give different updates — and state whether bias correction uses a global step count or per-parameter update counts for sparse gradients.",
  "followups": [
   "Why can Adam amplify tiny gradients?",
   "When one layer's gradient norm dominates the global norm, how does clipping distort the other layers' Adam updates?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-137",
  "company": "anthropic",
  "title": "Research project deep dive",
  "role": "Research Engineer",
  "topic": "Product sense",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Present research project: question, baseline, ablations, negative results, safety implications and next experiment.",
  "hints": [
   "Negative results reveal judgement.",
   "Structure the talk as claim-evidence: strongest baseline, ablation table, failure analysis, limitations and reproducibility, including negative results.",
   "Propose the cheapest decisive next experiment with explicit stopping criteria, and state safety implications of the finding."
  ],
  "editorial": "Claim-evidence structure, strongest baseline, ablation table, failure analysis, limitations, reproducibility. Next experiment cheapest decisive test with stopping criteria.",
  "followups": [
   "What would change your conclusion?",
   "If your key ablation removes the entire gain, what is the honest revised claim and next experiment?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-138",
  "company": "anthropic",
  "title": "Agent tool-use sandbox",
  "role": "AI Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Design agent tool-use sandbox with permissions, audit, prompt-injection defence and rollback.",
  "hints": [
   "Tool output is untrusted input.",
   "Give tools least-privilege allowlists, require human approval for high-impact actions, isolate untrusted tool output, and log structured calls for audit and rollback.",
   "Red-team prompt injection and measure task success against unsafe-action rate, not task success alone."
  ],
  "editorial": "Least-privilege tools, allowlists, human approval high-impact, untrusted content isolation, structured calls, audit/rollback. Red-team injection, eval task success vs unsafe actions.",
  "followups": [
   "Which actions require human approval?",
   "Which tool actions require human approval even when the agent is confident, and how do you keep approval from becoming rubber-stamping?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "apple-139",
  "company": "apple",
  "title": "Privacy-preserving personalisation",
  "role": "ML Engineer",
  "topic": "Production ML",
  "difficulty": "Easy",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Personalise recommendations while minimising data collection. Compare on-device, federated and server approaches.",
  "hints": [
   "Collect less before encrypting more.",
   "State assumptions and notation explicitly — threat model, what leaves the device, and privacy budget — then compare on-device, federated and server designs symbolically on utility vs leakage.",
   "End with a limiting case that tests the explanation: a tiny aggregate cohort where federated/DP updates still leak one user's behaviour."
  ],
  "editorial": "On-device features/model updates, differential privacy/federated aggregates, data minimisation, consent, secure enclave where relevant. Evaluate utility/privacy leakage, cold start, battery.",
  "followups": [
   "What can still leak from aggregates?",
   "For a brand-new user with no on-device history, what personalisation is possible without collecting server-side data?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "apple-140",
  "company": "apple",
  "title": "Vector search on device",
  "role": "ML Engineer",
  "topic": "NLP & retrieval",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Design on-device semantic search over photos/notes within memory/battery budget. Cover embeddings, index, updates and privacy.",
  "hints": [
   "Index size and battery are first-class metrics.",
   "Use a small embedding model with quantised vectors, choose ANN vs flat search by corpus size, index incrementally while idle/charging, and encrypt stored vectors.",
   "Evaluate recall, latency and energy on device, including deletion handling when photos or notes are removed."
  ],
  "editorial": "Small embedding model, quantised vectors, ANN/flat search by corpus size, incremental indexing idle/charging, encrypted storage. Eval recall/latency/energy, deletion handling.",
  "followups": [
   "When is exact search better than ANN?",
   "As the on-device corpus grows 100×, when does exact flat search stop beating an ANN index on energy per query?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "apple-141",
  "company": "apple",
  "title": "Model compression tradeoff",
  "role": "ML Engineer",
  "topic": "Optimisation",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Compress an fp32 model to one quarter of its current size for phone with minimal quality loss (state the size arithmetic if you assume a different baseline precision). Compare quantisation, pruning, distillation and architecture change.",
  "hints": [
   "Size reduction is not latency reduction automatically.",
   "Profile latency, memory and energy first, then compare PTQ/QAT int8, structured pruning, distillation and a smaller architecture against the fp32 size arithmetic.",
   "Slice quality by language and device, test thermal throttling, and state the privacy tradeoff of any cloud fallback."
  ],
  "editorial": "Profile latency/memory/energy, PTQ/QAT int8, structured pruning, distillation, smaller architecture. Slice quality by language/device, thermal throttling, fallback cloud privacy tradeoff.",
  "followups": [
   "Which layer should stay high precision?",
   "If int8 meets the size target but latency barely improves on the target chip, which technique do you switch to and why?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "apple-142",
  "company": "apple",
  "title": "Speech recognition error slices",
  "role": "Data Scientist",
  "topic": "Evals",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Speech model WER improves overall but worsens accents/noisy environments. Design evaluation and mitigation.",
  "hints": [
   "Average WER hides who is excluded.",
   "Slice WER by accent, noise, device, age and language with confidence intervals, then target data augmentation/collection with consent and acoustic/language-model adaptation.",
   "Set per-slice release gates rather than one average WER gate, and handle user-correction feedback privately."
  ],
  "editorial": "Slice accent, noise, device, age, language; confidence intervals, targeted data augmentation/collection consent, acoustic/language model adaptation. Release gates per slice, user correction feedback privacy.",
  "followups": [
   "How do you collect representative data ethically?",
   "For an accent slice too small for a tight WER interval, what evidence is enough to block or allow release?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "apple-143",
  "company": "apple",
  "title": "Federated learning failure modes",
  "role": "ML Engineer",
  "topic": "Production ML",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Design federated learning for keyboard suggestions: client selection, poisoning, privacy, stragglers and evaluation.",
  "hints": [
   "Non-IID clients break naive averaging.",
   "Use secure aggregation with per-update norm clipping and DP noise, accepting per-client robust aggregation is unavailable under secure aggregation; handle non-IID client drift and stragglers explicitly.",
   "Evaluate utility per language, participation bias, attack resilience and battery/network cost across sampled clients."
  ],
  "editorial": "Secure aggregation with per-update norm clipping and DP noise, accepting that per-client robust aggregation (median/trimmed mean) is unavailable under secure aggregation unless a secure-computation protocol for it is specified; client sampling and on-device validation. Evaluate utility, participation bias, attack resilience, battery/network.",
  "followups": [
   "How do you detect poisoned updates privately?",
   "If dropout is biased toward one language's devices, how does the aggregated keyboard model drift and how do you detect it privately?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "apple-144",
  "company": "apple",
  "title": "Implement TF-IDF search",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Easy",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 20,
  "prompt": "Implement TF-IDF indexing/query ranking for small document set. Handle tokenisation, IDF smoothing and cosine similarity.",
  "hints": [
   "IDF smoothing keeps weights positive and defines behaviour for unseen query terms; state the exact formula you use.",
   "Build vocabulary and df/idf as log((1+N)/(1+df))+1, use sparse normalised vectors with an inverted index, and define unseen-query-term behaviour explicitly.",
   "End with deterministic unit tests for empty documents, repeated terms and unseen query terms, plus indexing and per-query posting-list complexity."
  ],
  "editorial": "Vocabulary, df/idf log((1+N)/(1+df))+1, sparse vectors, norm, inverted index. Test empty docs, repeated terms, unseen query terms; compare BM25.",
  "followups": [
   "When does TF-IDF beat embeddings?",
   "As the corpus grows 100×, how do you update IDF without reindexing everything, and what ranking error does stale IDF cause?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "apple-145",
  "company": "apple",
  "title": "Health signal anomaly detection",
  "role": "Data Scientist",
  "topic": "Classification & calibration",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Detect health anomalies from wearable signals with false alarms costly and labels scarce. Design model/evaluation.",
  "hints": [
   "Personal baseline beats population threshold often.",
   "Use personal baselines with activity and sleep context before setting alert bands.",
   "Validate prospectively on sensitivity at a fixed false-alarm rate, sliced by device and demographic group."
  ],
  "editorial": "Personal baselines, robust statistics, context activity/sleep, alert bands, clinician/user feedback, prospective validation. Sensitivity at false-alarm rate, slice devices/demographics, safety escalation.",
  "followups": [
   "How do you validate without many labels?",
   "Which subgroup would you check first for unequal false-alarm rates?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "apple-146",
  "company": "apple",
  "title": "SQL: app crash-free sessions",
  "role": "Data Scientist",
  "topic": "SQL & data",
  "difficulty": "Medium",
  "type": "SQL",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Given sessions(session_id, user_id, app_version, device, os, started_at) and crashes(session_id, crashed_at, event_id), write SQL for crash-free session rate by app version/device/OS for sessions starting in the last 30 days; a session is crash-free if no deduplicated crash event joins to it.",
  "hints": [
   "Session definition drives metric.",
   "Deduplicate crashes by event_id and keep sessions, not crash events, in the denominator.",
   "Attribute version/device/OS from session start, and state how late-arriving crashes revise already-reported days."
  ],
  "editorial": "Dedupe session start/crash, denominator sessions, version attribution at start, confidence intervals, late crash reports. Segment device/OS; attribute version/device/OS from session start and state how late-arriving crashes revise already-reported days.",
  "followups": [
   "How do late crashes revise history?",
   "How do confidence intervals change for small device/OS segments?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "apple-147",
  "company": "apple",
  "title": "On-device LLM assistant",
  "role": "AI Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Design on-device LLM assistant with small model, retrieval, tool calls, privacy and cloud fallback decision.",
  "hints": [
   "Cloud fallback is privacy decision.",
   "Route to cloud only on low confidence, with consent and redaction, after local retrieval and constrained tool calls.",
   "Evaluate latency, energy, faithfulness and offline behaviour separately for tasks that stay on device."
  ],
  "editorial": "Quantised small model, local retrieval, constrained decoding/tool schema, confidence/router to cloud with consent/redaction. Eval latency/energy/faithfulness, offline behaviour, safety filters.",
  "followups": [
   "What tasks must never leave device?",
   "How would you prove redaction works before any cloud fallback?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "linkedin-148",
  "company": "linkedin",
  "title": "Linear regression assumptions",
  "role": "AI Engineer",
  "topic": "Classical ML",
  "difficulty": "Easy",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "State linear regression assumptions, closed form, and what breaks with multicollinearity/heteroscedasticity.",
  "hints": [
   "Prediction can survive assumption violations; inference may not.",
   "Separate assumptions needed for unbiasedness from those needed only for standard errors and tests.",
   "End by stating which conclusions survive each violation: point estimates, standard errors, or neither."
  ],
  "editorial": "Linearity, independent errors, homoscedasticity, exogeneity; normal equations/pseudoinverse. Multicollinearity inflates variance, heteroscedasticity invalidates SEs; use robust SE/regularisation/diagnostics. With full column rank, β̂ = (XᵀX)⁻¹Xᵀy; under rank deficiency the pseudoinverse gives the minimum-norm solution, and individual coefficients are not identified. Normal errors are needed for exact t/F inference, not for unbiasedness.",
  "followups": [
   "When is closed form numerically unstable?",
   "When do robust standard errors help, and when do they not?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "linkedin-149",
  "company": "linkedin",
  "title": "Skills graph recommendations",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Recommend skills/courses from profile, jobs and learning history. Address cold start, taxonomy drift and outcome evaluation.",
  "hints": [
   "Clicks are not skill acquisition.",
   "Combine graph/content signals with job-skill demand and prerequisites, and explore for cold-start users.",
   "Judge course completion, skill assessment and application quality, not clicks alone."
  ],
  "editorial": "Graph embeddings/content features, job-skill demand, prerequisites, exploration. Evaluate course completion, skill assessment, job application quality; avoid credential inflation.",
  "followups": [
   "How do you validate skill learned?",
   "How do you detect taxonomy drift making old skill labels stale?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "linkedin-150",
  "company": "linkedin",
  "title": "Job matching fairness audit",
  "role": "Data Scientist",
  "topic": "Evals",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Audit job recommendation/matching for disparate impact while preserving relevance. Design metrics and mitigations.",
  "hints": [
   "Equal exposure is not always equitable outcome.",
   "Decompose exposure, application and interview stages before choosing a mitigation.",
   "Test mitigations such as biased-label fixes, exploration and constraints against both disparity and relevance."
  ],
  "editorial": "Slice exposure/application/interview by protected proxies carefully/legal review, relevance-adjusted fairness, feedback loops, feature ablation. Mitigate biased labels, exploration, constraints; monitor utility. Pre-register one primary criterion (e.g. exposure share among equally qualified candidates) and report unadjusted stage-by-stage rates alongside any relevance-adjusted view, since adjustment on biased relevance labels can hide the disparity being audited. Measure protected attributes only where there is a lawful basis and access control; otherwise state the proxy error explicitly.",
  "followups": [
   "Which stage introduces disparity?",
   "How would you audit disparity when protected attributes cannot be measured directly?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "linkedin-151",
  "company": "linkedin",
  "title": "Feed ranking integrity",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Feed engagement rises but low-quality viral posts increase. Design value function, integrity signals and experiment.",
  "hints": [
   "Engagement bait optimises proxy.",
   "Score meaningful interaction and dwell alongside reports and engagement-bait classifiers.",
   "Guard trust, survey quality and long-term retention, with transparent demotion and appeals."
  ],
  "editorial": "Multi-task meaningful interaction, dwell, reports, creator diversity, misinformation/engagement bait classifiers. Guardrails trust/survey, long-term retention; demotion transparency/appeals.",
  "followups": [
   "How do you define quality without editorial bias?",
   "How do you stop creator diversity from becoming a quota that hides low quality?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "linkedin-152",
  "company": "linkedin",
  "title": "Implement k-nearest neighbours",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Easy",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Implement kNN classifier/regressor with scaling, distance weighting and efficient query discussion.",
  "hints": [
   "Scaling decides neighbours.",
   "Fit scaling on training data only, then use chunked distances, a heap for top-k and distance-weighted votes.",
   "Test ties, k>n, empty training set, and constant features before discussing approximate neighbours."
  ],
  "editorial": "Fit the scaler on training data only. Store train, chunk distance computation, heap top-k, vote/weighted average. Exact query costs O(nd) distance work plus O(n log k) heap selection; storage is O(nd). Define ties by a stated rule (e.g. smaller index wins) and either clamp k to n or raise — pick one and test it. ANN trades recall for latency.",
  "followups": [
   "When does kNN fail in high dimensions?",
   "What recall/latency trade-off would you accept from approximate neighbours?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "linkedin-153",
  "company": "linkedin",
  "title": "Gradient descent rapid fire",
  "role": "AI Engineer",
  "topic": "Neural nets",
  "difficulty": "Easy",
  "type": "Fundamentals",
  "recency": "2025–2026",
  "minutes": 20,
  "prompt": "Explain gradient descent, momentum, Adam and learning-rate schedules through a loss-curve debugging scenario.",
  "hints": [
   "Loss curve is diagnostic evidence.",
   "Read the curve first: divergence, oscillation, and plateau point to different fixes.",
   "State what each method changes — direction, step size per coordinate, or schedule — and what it does not fix."
  ],
  "editorial": "Gradient direction, curvature, momentum smoothing, Adam adaptive scaling, warmup/decay. Diagnose divergence/plateau/oscillation from curves and gradient norms. Adam keeps bias-corrected first/second moment estimates m̂, v̂ and steps by −η·m̂/(√v̂+ε); omitting bias correction shrinks early steps.",
  "followups": [
   "Why can larger batch need LR change?",
   "How do gradient norms distinguish a bad learning rate from bad data?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "linkedin-154",
  "company": "linkedin",
  "title": "People-you-may-know graph",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Design people-you-may-know recommendations with graph signals, privacy, spam and feedback loops.",
  "hints": [
   "Graph proximity can expose sensitive ties.",
   "Generate candidates from common connections, workplace/school and interactions, then rank by acceptance quality.",
   "Measure accepted connections against dismissals, reports and cold-user performance."
  ],
  "editorial": "Candidate generation graph neighbourhoods, common connections, workplace/school, interaction; rank acceptance quality, privacy controls, anti-spam. Evaluate accepted connections, dismissals/reports, cold users.",
  "followups": [
   "How do you avoid recommending blocked/unsafe people?",
   "How do feedback loops make already-popular people dominate suggestions?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "linkedin-155",
  "company": "linkedin",
  "title": "SQL: creator funnel retention",
  "role": "Data Scientist",
  "topic": "SQL & data",
  "difficulty": "Medium",
  "type": "SQL",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Write SQL for creator cohort retention: first post week, active weeks 1/2/4, follower growth and post quality guardrails. Given creators(creator_id, first_post_at), posts(creator_id, posted_at, quality_flag) and follower_snapshots(creator_id, snapshot_at, followers), report, per first-post week cohort, the share active in weeks 1/2/4 after first post, median follower change from first post to week 4, and the share of posts with quality_flag = 'low'.",
  "hints": [
   "Recent cohorts are censored.",
   "Cohort by first-post week and left-join distinct active creators in weeks 1, 2 and 4.",
   "Exclude cohorts too recent to have reached week 4 from the week-4 denominator rather than counting them inactive."
  ],
  "editorial": "Cohort by first post, left join activity weeks, distinct creators, censoring recent cohorts, median follower growth. Segment creator size/topic; avoid survivorship.",
  "followups": [
   "What defines active creator?",
   "How do creator size and topic segments change the retention picture?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "linkedin-156",
  "company": "linkedin",
  "title": "Search typeahead ranking",
  "role": "ML Engineer",
  "topic": "NLP & retrieval",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Design people/company/job typeahead with prefix matching, personalisation, spelling and latency.",
  "hints": [
   "Typeahead intent changes per keystroke.",
   "Combine a prefix trie/inverted index with fuzzy correction, entity disambiguation and personal-graph signals.",
   "Measure success@k and latency by entity type, including cold entities with only content features."
  ],
  "editorial": "Prefix trie/inverted index, popularity+personal graph, fuzzy correction, entity disambiguation, cache. Eval success@k, latency, privacy; cold entities content features.",
  "followups": [
   "How do you rank same-name people?",
   "How do you stop spelling correction from surfacing the wrong person?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "flipkart-157",
  "company": "flipkart",
  "title": "ROC vs PR AUC under imbalance",
  "role": "Data Scientist",
  "topic": "Metrics & imbalance",
  "difficulty": "Easy",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Fraud prevalence 0.2%. Compare ROC-AUC, PR-AUC, precision@k and calibration for model selection.",
  "hints": [
   "Metric must match operating capacity.",
   "Compare PR-AUC against the 0.2% prevalence baseline and precision@k against review capacity.",
   "Check calibration and slice/time stability before using scores for thresholds."
  ],
  "editorial": "ROC can look high with many false positives; PR focuses positives, precision@k matches review capacity, calibration supports thresholds. Report prevalence baseline and slice/time stability.",
  "followups": [
   "Why can PR-AUC change with prevalence alone?",
   "How would review capacity change which model you pick?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "flipkart-158",
  "company": "flipkart",
  "title": "PCA derivation and limits",
  "role": "Data Scientist",
  "topic": "Maths & proof",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Derive PCA via variance maximisation/eigen decomposition. When does PCA hurt classification?",
  "hints": [
   "High variance is not high relevance.",
   "Maximising variance needs a constraint, or the optimum is unbounded.",
   "Check downstream: reconstruction error and classification accuracy need not move together."
  ],
  "editorial": "Centre data, covariance eigenvectors, projection variance; scaling sensitivity, linear/global structure, class signal in low-variance directions. Validate downstream, reconstruction vs discrimination. Maximise wᵀΣw subject to ‖w‖=1; the solution is the top eigenvector of the covariance Σ, later components are the next eigenvectors in descending eigenvalue order, mutually orthogonal.",
  "followups": [
   "Why must PCA fit only on train?",
   "How does feature scaling change which components PCA finds?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "flipkart-159",
  "company": "flipkart",
  "title": "Search ranking for sale event",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Design e-commerce search ranking for sale spike: inventory, price, delivery promise, sponsored items and latency.",
  "hints": [
   "Unavailable product ranking wastes intent.",
   "Apply inventory, delivery-promise and sponsored-relevance constraints inside retrieval and ranking, not after.",
   "Evaluate NDCG with conversion, cancellation, latency/cost and stock/price freshness during the sale spike."
  ],
  "editorial": "Retrieval lexical/ANN, ranker relevance/conversion, inventory/delivery constraints, ads relevance floor, cache/degrade. Eval NDCG, conversion, cancellation, latency/cost; freshness of stock/price.",
  "followups": [
   "How do you handle stock changing mid-session?",
   "What relevance floor should sponsored items have to clear?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "flipkart-160",
  "company": "flipkart",
  "title": "Recommendation A/B with cannibalisation",
  "role": "Data Scientist",
  "topic": "Experimentation",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "New recommendation model lifts clicks but total orders flat. Measure incrementality and cannibalisation.",
  "hints": [
   "Click lift can move demand, not create it.",
   "Decompose click lift into category substitution, position bias and novelty, split by new versus returning users.",
   "Guard returns and margin while inspecting query/session paths for where orders moved."
  ],
  "editorial": "Primary orders/revenue per user, category substitution, position bias, novelty, segment new/returning. Use a user-level holdout (not interleaving, which only compares click preference) with orders/revenue per user as primary; decompose any click lift into category substitution vs genuinely new orders. Guardrails returns/margin; inspect query/session paths.",
  "followups": [
   "Which metric proves incremental value?",
   "How long must a holdout run to separate novelty from durable incrementality?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "flipkart-161",
  "company": "flipkart",
  "title": "Contrastive learning for product images",
  "role": "Data Scientist",
  "topic": "Neural nets",
  "difficulty": "Hard",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Explain contrastive image-text learning, hard negatives, temperature and evaluation for product search.",
  "hints": [
   "Hard negatives teach fine distinctions.",
   "Name what a positive pair is, and what counts as a negative, before discussing the loss.",
   "Evaluate recall@k by category, including duplicate listings and zero-shot versus fine-tuned retrieval."
  ],
  "editorial": "Align matched pairs, in-batch/hard negatives, temperature sharpness, false negatives same product. Eval recall@k by category, zero-shot vs fine-tuned, duplicate listings. Lower temperature sharpens the softmax over negatives and penalises hard negatives more; higher temperature softens it.",
  "followups": [
   "Why do false negatives hurt?",
   "How would you mine hard negatives without labelling the same product as a negative?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "flipkart-162",
  "company": "flipkart",
  "title": "End-to-end classifier in 35 minutes",
  "role": "Data Scientist",
  "topic": "Classical ML",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Given messy tabular dataset, build binary classifier in 35 minutes narrating EDA, leakage, features, model, evaluation and next steps.",
  "hints": [
   "Narrated decisions matter as much as score.",
   "Decide the split (time/group) and leakage checks before touching features or models.",
   "Compare a baseline pipeline with imputation/encoding, then check calibration, threshold and error slices."
  ],
  "editorial": "Timebox EDA, target/leakage audit, time/group split, baseline, pipeline impute/encode, model comparison, calibration/threshold, error slices. Communicate assumptions and reproducibility.",
  "followups": [
   "What do you cut when time runs low?",
   "What do you do if you discover leakage halfway through the 35 minutes?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "flipkart-163",
  "company": "flipkart",
  "title": "SQL: cohort repeat purchase",
  "role": "Data Scientist",
  "topic": "SQL & data",
  "difficulty": "Easy",
  "type": "SQL",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Given orders(order_id, customer_id, ordered_at, status), for each monthly first-valid-order cohort report the cumulative share of customers with a second valid order within 30, 60 and 90 days of the first; exclude cohorts younger than the horizon from that horizon's denominator. Exclude cancelled orders.",
  "hints": [
   "Recent cohorts cannot have 90-day outcome yet.",
   "Anchor each cohort on the first valid order and count distinct customers, not repeat orders.",
   "Count each customer once per horizon, however many repeat orders they place."
  ],
  "editorial": "First valid order cohort, left join second valid orders within each cumulative horizon, distinct customers, mature cohort filters. Segment acquisition channel/category; handle refunds.",
  "followups": [
   "How do partial refunds count?",
   "How do acquisition channel and first category change repeat rates?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "flipkart-164",
  "company": "flipkart",
  "title": "Price elasticity experiment",
  "role": "Data Scientist",
  "topic": "Optimisation",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Estimate price elasticity for category and design pricing experiment without harming trust/margin.",
  "hints": [
   "Revenue optimum is not demand optimum.",
   "Allow for competitor pricing, seasonality, inventory limits and heterogeneous response by segment.",
   "Report an elasticity confidence interval with margin, returns and fairness/complaint guardrails."
  ],
  "editorial": "Randomise price at a non-arbitrageable unit, demand/margin/returns, competitor/seasonality confounders, heterogeneity. Guardrails complaints/fairness, inventory constraints; elasticity CI not point. Define elasticity as %Δquantity / %Δprice actually paid, not %Δdiscount. Randomise at a unit users cannot arbitrage or compare within (e.g. geo or category-time), cap the price spread, and pre-specify the fairness guardrail.",
  "followups": [
   "How do stockouts bias elasticity?",
   "Which segment's elasticity would you trust least, and why?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "flipkart-165",
  "company": "flipkart",
  "title": "GenAI alignment: PPO vs DPO",
  "role": "Data Scientist",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Compare PPO and DPO for aligning shopping assistant. Cover data, stability, reward hacking and evaluation.",
  "hints": [
   "Simpler training can still overfit preferences.",
   "Compare what each method needs: a reward model and rollouts, or only preference pairs.",
   "Evaluate on held-out human preferences for helpfulness, faithfulness, refusal and reward hacking."
  ],
  "editorial": "PPO online RL reward model complexity/instability; DPO offline preference pairs simpler but distribution shift. Eval helpfulness, faithfulness, refusal, reward hacking; human preference held-out. DPO optimises chosen-vs-rejected log-probability margins relative to a frozen reference model, with β controlling how far the policy may drift from it.",
  "followups": [
   "When is PPO worth complexity?",
   "How does distribution shift hurt DPO once the assistant's outputs change?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "swiggy-166",
  "company": "swiggy",
  "title": "L1 vs L2 in ETA model",
  "role": "Data Scientist",
  "topic": "Classical ML",
  "difficulty": "Easy",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Explain L1/L2 regularisation for ETA regression with correlated distance/time features. How choose penalty?",
  "hints": [
   "Correlated features make selection unstable.",
   "Correlated distance/time features are exactly where L1 selection becomes unstable — say what L2 does instead.",
   "Choose the penalty by time-based cross-validation and check MAE by horizon and city."
  ],
  "editorial": "L1 sparsity/feature selection unstable correlated; L2 shrinkage stable. Time-based CV, scale features, MAE by horizon/city, interpretability vs performance.",
  "followups": [
   "Why scale before penalising?",
   "How would you explain the chosen penalty's effect to operations?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "swiggy-167",
  "company": "swiggy",
  "title": "Dynamic search filters",
  "role": "Data Scientist",
  "topic": "Product sense",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Design dynamic search filters for food/grocery based on intent, inventory and user context. Evaluate success.",
  "hints": [
   "More filters can reduce success.",
   "Make facets availability-aware, rank filter chips by predicted usefulness and give cold users sensible defaults.",
   "Measure search success and time-to-order while guarding against choice overload."
  ],
  "editorial": "Predict useful facets, availability-aware filters, ranking of filter chips, cold user defaults. Eval search success, time-to-order, filter usage quality, guardrail choice overload.",
  "followups": [
   "How do you personalise without hiding options?",
   "What happens when inventory changes make a shown filter return nothing?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "swiggy-168",
  "company": "swiggy",
  "title": "Instamart demand forecast",
  "role": "Data Scientist",
  "topic": "Product sense",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Forecast Instamart demand by store-SKU-hour with promotions, weather, stockouts and perishability.",
  "hints": [
   "Observed sales censor true demand.",
   "Forecast hierarchically by store-SKU-hour, treating stockout sales as censored demand and using quantiles for cost asymmetry.",
   "Backtest on rolling windows and report the waste-versus-stockout trade-off, not accuracy alone."
  ],
  "editorial": "Hierarchical forecast, promo/weather/event features, censored demand during stockouts, quantile forecast for inventory cost asymmetry. Backtest rolling, waste/stockout tradeoff.",
  "followups": [
   "Which quantile should inventory use?",
   "How do promotions cannibalise demand from neighbouring stores?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "swiggy-169",
  "company": "swiggy",
  "title": "Cross-entropy from scratch",
  "role": "Data Scientist",
  "topic": "ML coding",
  "difficulty": "Easy",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Implement binary/multiclass cross-entropy and gradient wrt logits stably. Test extreme logits.",
  "hints": [
   "Stability comes from subtracting max logit.",
   "Use log-sum-exp for stability and state how label smoothing, class weights and reduction change the gradient.",
   "Test logits like ±1000 for overflow/underflow and check the gradient numerically on a small case."
  ],
  "editorial": "Log-sum-exp, softmax stable, For unweighted cross-entropy with sum reduction the logit gradient is p−y; divide by N for mean reduction, and recompute it under class weights or label smoothing rather than reusing p−y. Test large positive/negative logits, class weights, reduction mean/sum.",
  "followups": [
   "Why gradient simplifies to p-y?",
   "How would you finite-difference-check the gradient in a test?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "swiggy-170",
  "company": "swiggy",
  "title": "Delivery partner allocation optimisation",
  "role": "Data Scientist",
  "topic": "Optimisation",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Allocate delivery partners at peak balancing wait, earnings fairness, batching and cancellations.",
  "hints": [
   "Greedy nearest can starve future orders.",
   "Use assignment optimisation or min-cost flow with predicted prep/travel, batching constraints and earnings fairness.",
   "Simulate peak load and guard partner utilisation, customer wait and cancellations."
  ],
  "editorial": "Assignment optimisation/min-cost flow, predicted prep/travel, batching constraints, fairness earnings, dynamic reoptimisation. Simulate peak, guardrails partner utilisation/customer wait.",
  "followups": [
   "How do you price batching delay?",
   "What fairness constraint on partner earnings would you impose, and at what cost?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "swiggy-171",
  "company": "swiggy",
  "title": "SQL: funnel by city and hour",
  "role": "Data Scientist",
  "topic": "SQL & data",
  "difficulty": "Medium",
  "type": "SQL",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Write SQL for order funnel search→cart→checkout→delivered by city/hour, with cancellation reasons and denominators. Given events(session_id, user_id, city, event_type, event_at) with event_type in (search, cart, checkout, delivered, cancelled), report per city and hour (city-local time) distinct sessions reaching each stage in order, stage-to-stage conversion with the previous stage as denominator, and cancellations as a share of checkout sessions.",
  "hints": [
   "Funnel stages need consistent grain.",
   "Use city-local time, deduplicate events and order stages by their timestamps within a session.",
   "A session counts at a stage only if it reached every earlier stage first."
  ],
  "editorial": "Session denominators (previous stage for each conversion), ordered stage timestamps, city-local timezone, duplicate events; cancellations are a share of checkout sessions. Percentiles delivery time, mature orders only.",
  "followups": [
   "How do retries count?",
   "How do you handle delivered orders whose checkout event is missing?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "swiggy-172",
  "company": "swiggy",
  "title": "A/B test delivery fee",
  "role": "Data Scientist",
  "topic": "Experimentation",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Delivery-fee change lifts order value but reduces frequency. Design experiment and long-term decision.",
  "hints": [
   "Order value can rise while habit dies.",
   "Randomise by user or cluster and account for partner-supply interference between arms.",
   "Judge contribution per user over a long horizon with frequency, retention, complaints and cancellations."
  ],
  "editorial": "User/cluster randomisation, primary contribution per user over horizon, frequency/retention, partner supply interference. Segment price sensitivity/city, guardrails complaints/cancellations.",
  "followups": [
   "How long to measure frequency?",
   "Which price-sensitive segment would you pre-specify before launching?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "swiggy-173",
  "company": "swiggy",
  "title": "Restaurant prep-time prediction",
  "role": "ML Engineer",
  "topic": "Production ML",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Predict restaurant prep time with noisy timestamps, peak load and missing data. Address leakage and calibration.",
  "hints": [
   "Prep timestamp labels are noisy.",
   "Use point-in-time kitchen load, order size and restaurant history, with missing indicators and robust/quantile loss.",
   "Evaluate MAE and interval coverage at peak, and monitor drift as the forecast feeds ETA."
  ],
  "editorial": "Features order size/items, kitchen load, time, restaurant history point-in-time; robust loss/quantiles, missing indicators. Eval MAE/coverage by peak, feedback to ETA, drift.",
  "followups": [
   "Which feature leaks actual completion?",
   "How do you define a prep-time label when timestamps are noisy?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "swiggy-174",
  "company": "swiggy",
  "title": "Search ranking with availability",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Design food search ranking with real-time availability, delivery time, relevance, offers and courier supply.",
  "hints": [
   "Unavailable relevance is zero value.",
   "Retrieve by geography, filter on real-time availability, then re-rank by order value, ETA and courier supply.",
   "Measure conversion, cancellation, ETA accuracy and latency, with a nearby-popular fallback."
  ],
  "editorial": "Geo retrieval, open/availability filters, ranker order probability/value, ETA/supply re-rank, cache invalidation. Eval conversion, cancellation, ETA accuracy, latency; fallback nearby popular.",
  "followups": [
   "How fresh must availability be?",
   "How does ranking itself change courier supply in a zone?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "zomato-175",
  "company": "zomato",
  "title": "Bagging vs boosting for ETA",
  "role": "Data Scientist",
  "topic": "Classical ML",
  "difficulty": "Easy",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Compare bagging and boosting for restaurant ETA/order prediction. Cover bias-variance, outliers and tuning.",
  "hints": [
   "Boosting can chase noisy labels.",
   "Ask which error dominates ETA here — bias, variance, or label noise — before picking a family.",
   "Use a time split and compare MAE/quantile loss, calibration and slice stability."
  ],
  "editorial": "Bagging mainly reduces variance; it does not by itself confer outlier robustness, which comes from the base learner and loss (e.g. absolute-error criteria). boosting sequential bias reduction sensitive noise/outliers. Time split, MAE/quantile, calibration, feature leakage; choose by slice stability.",
  "followups": [
   "Why use MAE over MSE for ETA?",
   "How do boosting depth and learning rate interact with noisy ETA labels?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "zomato-176",
  "company": "zomato",
  "title": "Cold-start restaurant ranking",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Rank new restaurants with no orders/reviews fairly without hurting user experience.",
  "hints": [
   "Exploration needs bounded user cost.",
   "Start from content/location/cuisine priors and add bounded exploration slots with an uncertainty bonus.",
   "Cap exploration risk while measuring conversion, complaints and new-restaurant survival."
  ],
  "editorial": "Content/location/cuisine priors, exploration slots, uncertainty bonus, quality checks, gradual exposure. Eval conversion, complaints, new-restaurant survival; cap exploration risk.",
  "followups": [
   "How much traffic should new restaurants get?",
   "How strong should the cuisine-location prior be for a brand-new outlet?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "zomato-177",
  "company": "zomato",
  "title": "Fake review detection",
  "role": "Data Scientist",
  "topic": "Classification & calibration",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Detect fake reviews with coordinated accounts, text patterns and rating manipulation. Design labels/threshold/appeals.",
  "hints": [
   "Coordination signals beat text alone.",
   "Combine graph/account behaviour, text similarity, burst timing and reviewer history rather than text alone.",
   "Use review bands with appeals, judging precision at review capacity by restaurant size and language."
  ],
  "editorial": "Graph/account behaviour, text similarity, burst timing, reviewer history; review bands, appeal, precision@capacity. Eval by restaurant size/language, adversarial adaptation, false accusation harm.",
  "followups": [
   "How do genuine viral reviews differ?",
   "Where would you set the auto-remove versus human-review bands?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "zomato-178",
  "company": "zomato",
  "title": "Zone-hour partner demand forecast",
  "role": "Data Scientist",
  "topic": "Product sense",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Forecast delivery-partner demand by zone-hour for incentives. Cover weather/events, uncertainty and cost.",
  "hints": [
   "Forecast drives incentive spend.",
   "Forecast hierarchically by zone-hour with weather, events, promotions and incentive elasticity, using quantiles.",
   "Backtest calibration by zone against the asymmetric cost of over- versus under-staffing."
  ],
  "editorial": "Hierarchical time series, weather/events/promotions, quantile forecasts, incentive elasticity. Backtest, staffing cost asymmetry, monitor calibration by zone.",
  "followups": [
   "Which error is costlier: over or under?",
   "How uncertain is the incentive elasticity your forecast feeds?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "zomato-179",
  "company": "zomato",
  "title": "A/B lift 2%, p=0.08",
  "role": "Data Scientist",
  "topic": "Experimentation",
  "difficulty": "Easy",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "An A/B test on order conversion (baseline 10%) shows a +2% relative lift (≈+0.2pp), p=0.08, 95% CI [−0.05pp, +0.45pp]; the minimum worthwhile effect is +0.1pp. Ship, extend or kill? Explain power, practical significance and guardrails.",
  "hints": [
   "p-value alone is not decision rule.",
   "Check power/MDE, peeking and sample-ratio mismatch before interpreting p=0.08.",
   "Weigh the value of extending against delay cost and guardrail risk."
  ],
  "editorial": "The CI includes both zero and effects above the +0.1pp worthwhile threshold, so the test is inconclusive rather than negative; any posterior claim needs a stated prior. Check power/MDE, peeking, SRM, guardrails, cost/risk. Extend if value of information exceeds delay; ship only if low risk and expected value is positive under a stated prior.",
  "followups": [
   "What prior evidence changes decision?",
   "How much more sample would make the interval decisive?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "zomato-180",
  "company": "zomato",
  "title": "Dish embeddings and menu search",
  "role": "ML Engineer",
  "topic": "NLP & retrieval",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Design dish/menu search with synonyms, regional names, dietary filters and restaurant availability.",
  "hints": [
   "Allergen filters are constraints, not ranking hints.",
   "Combine lexical and embedding retrieval with a synonym taxonomy, keeping dietary/allergen filters as hard constraints.",
   "Require zero filter violations while measuring NDCG and order success."
  ],
  "editorial": "Hybrid lexical/embedding retrieval, synonym taxonomy, dietary/allergen filters hard constraints, availability/geo rank. Eval NDCG, order success, filter violation zero tolerance.",
  "followups": [
   "How do regional dish names map?",
   "How do you catch errors in the allergen taxonomy itself?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "zomato-181",
  "company": "zomato",
  "title": "SQL: rating drop detection",
  "role": "Data Scientist",
  "topic": "SQL & data",
  "difficulty": "Medium",
  "type": "SQL",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Write SQL to find restaurants rating drop >0.5 stars last 30 days vs previous 30, with minimum reviews and fake-review flags. Given reviews(restaurant_id, rating, created_at, is_flagged_fake), flag restaurants with ≥50 unflagged reviews in each 30-day window whose raw mean rating fell by more than 0.5 stars versus the previous 30 days; report shrunk ratings only as a sensitivity column.",
  "hints": [
   "Small samples create fake drops.",
   "Aggregate both 30-day windows with review counts and confidence intervals before ranking drops.",
   "State the timezone and whether windows are [start, end) before aggregating."
  ],
  "editorial": "Window aggregates, review counts, raw-mean drop as the flag, Bayesian shrinkage only as a sensitivity column, flagged reviews excluded, timezone. Rank by drop×volume, confidence intervals.",
  "followups": [
   "Why shrink ratings toward prior?",
   "How does excluding flagged reviews change which restaurants are flagged?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "zomato-182",
  "company": "zomato",
  "title": "Home feed personalisation",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Design home-feed restaurant recommendations balancing taste, distance, offers, diversity and new restaurants.",
  "hints": [
   "Distance and taste trade off explicitly.",
   "Generate candidates from geography, cuisine and history, then re-rank for diversity and new-restaurant exploration.",
   "Measure conversion, retention and complaints for cold users and cold cities separately."
  ],
  "editorial": "Candidate geo/cuisine/history, multi-objective ranker order value/satisfaction, diversity/exploration re-rank, real-time availability. Eval conversion/retention/complaints, cold user/city.",
  "followups": [
   "How do offers distort taste learning?",
   "How much diversity re-ranking can the feed tolerate before conversion drops?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "zomato-183",
  "company": "zomato",
  "title": "Implement Word2Vec negative sampling",
  "role": "Data Scientist",
  "topic": "ML coding",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Implement skip-gram negative sampling update for dish co-occurrence. Explain objective and frequent-item subsampling.",
  "hints": [
   "Negative distribution shapes embedding geometry.",
   "The update pushes true context pairs together via sigmoid(v·u) and sampled negatives apart, with unigram^0.75 sampling.",
   "Test on a toy co-occurrence set that true pairs' dot products rise and sampled negatives' fall."
  ],
  "editorial": "Positive dot product sigmoid, k negatives from unigram^0.75, gradient updates, subsample frequent items. Test learning on toy co-occurrence, embedding similarity. Maximise log σ(v·u) for the true context plus Σ log σ(−v·uₙ) over k negatives sampled ∝ count^0.75; discard frequent items with probability 1−√(t/f) for threshold t and relative frequency f.",
  "followups": [
   "Why exponent 0.75?",
   "How does frequent-item subsampling change rare-dish embeddings?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "razorpay-184",
  "company": "razorpay",
  "title": "Precision/recall for fraud flags",
  "role": "Data Scientist",
  "topic": "Metrics & imbalance",
  "difficulty": "Easy",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Fraud flags reviewed manually. Explain precision, recall, threshold and monetary cost with prevalence 0.1%.",
  "hints": [
   "Threshold is economic decision.",
   "At 0.1% prevalence, compare expected loss prevented against review and false-decline cost at review capacity.",
   "Use the PR curve, precision@k and recall on high-value fraud to set the threshold by marginal value."
  ],
  "editorial": "Confusion matrix at capacity, expected loss prevented vs review/false decline cost, calibration. PR curve, precision@k, recall on high-value fraud; threshold by marginal value.",
  "followups": [
   "Why accuracy is useless here?",
   "How does calibration change the threshold you would set?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "razorpay-185",
  "company": "razorpay",
  "title": "Real-time fraud features",
  "role": "ML Engineer",
  "topic": "Production ML",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Design real-time payment fraud scoring: velocity features, device/IP, merchant risk, latency and fallback.",
  "hints": [
   "Velocity features need exact windows.",
   "Compute velocity features point-in-time in streaming, with feature-store freshness checks and step-up bands.",
   "Judge precision at review capacity with latency, drift and adversarial adaptation."
  ],
  "editorial": "Streaming aggregates point-in-time, feature store freshness, model score+rules, step-up authentication bands, fallback conservative. Eval precision@capacity, latency, drift/adversarial.",
  "followups": [
   "What if feature store is stale?",
   "What does the conservative fallback cost when features are stale?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "razorpay-186",
  "company": "razorpay",
  "title": "Merchant churn root cause",
  "role": "Data Scientist",
  "topic": "Product sense",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Merchant churn rises in one segment. Diagnose product, pricing, support, success-rate and competitor causes.",
  "hints": [
   "Churn definition and cohort maturity first.",
   "Decompose by cohort and segment, then check payment success, support tickets, pricing changes and interviews.",
   "Separate leading indicators from causes before proposing an intervention experiment."
  ],
  "editorial": "Cohort/segment decomposition, survival analysis, payment success/support tickets/pricing changes, interviews. Causal caution, leading indicators, intervention experiment.",
  "followups": [
   "Which segment comparison is unfair?",
   "What evidence would point to a competitor rather than product or pricing?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "razorpay-187",
  "company": "razorpay",
  "title": "SQL: payment failure-rate change",
  "role": "Data Scientist",
  "topic": "SQL & data",
  "difficulty": "Easy",
  "type": "SQL",
  "recency": "2024–2026",
  "minutes": 20,
  "prompt": "Write SQL for payment failure rate by method/bank/hour vs previous week, handling retries and duplicate attempts. Given attempts(attempt_id, order_id, method, bank, status, attempted_at), report attempt-level failure rate by method/bank/hour for today versus the same weekday and hour last week, deduplicating on attempt_id; also report order-level eventual success so retries are visible rather than hidden.",
  "hints": [
   "Retries inflate failure denominator.",
   "Decompose the change into mix shift versus within-segment rate change by method and bank.",
   "Retries belong in the attempt denominator and must not be deduplicated away; only exact duplicate attempt_ids are."
  ],
  "editorial": "Attempt-level failure rate (denominator: deduplicated attempts, retries included) by method/bank/hour versus same weekday/hour last week, plus order-level eventual success. Change decomposition mix vs within-segment rate.",
  "followups": [
   "How separate mix shift from bank outage?",
   "How does order-level eventual success change the story versus attempt failure?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "razorpay-188",
  "company": "razorpay",
  "title": "Credit model: XGBoost vs logistic",
  "role": "Data Scientist",
  "topic": "Classical ML",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Choose XGBoost vs logistic for merchant credit risk with sparse history, explainability and calibration.",
  "hints": [
   "Credit decisions need reasons.",
   "Use a time split with PR and calibration, monotonic constraints and reason codes for adverse decisions.",
   "Check stability and fairness slices, and plan for reject inference on declined merchants."
  ],
  "editorial": "Time split, PR/calibration, monotonic constraints, reason codes, stability/fairness slices, reject inference. Logistic baseline, tree if gain stable and explainable enough.",
  "followups": [
   "How handle applicants with no history?",
   "What gain would justify XGBoost's explainability cost over logistic regression?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "razorpay-189",
  "company": "razorpay",
  "title": "Anomaly detection for transactions",
  "role": "Data Scientist",
  "topic": "Classification & calibration",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Detect anomalous transactions per merchant with seasonality, growth and few labels. Design alerting without fatigue.",
  "hints": [
   "Global threshold fails heterogeneous merchants.",
   "Build merchant-level seasonal baselines with amount, velocity and device features, ranking alerts by expected loss.",
   "Measure precision at alert capacity and time-to-detect as merchants grow and drift."
  ],
  "editorial": "Merchant baselines, robust seasonal models, amount/velocity/device features, alert ranking expected loss, feedback labels. Eval precision@alerts, time-to-detect, drift/growth adaptation.",
  "followups": [
   "How do festivals change baselines?",
   "How do you use analyst feedback without training on alert fatigue?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "razorpay-190",
  "company": "razorpay",
  "title": "Checkout experiment interference",
  "role": "Data Scientist",
  "topic": "Experimentation",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Checkout A/B test has repeat merchants/customers and network effects. Design randomisation/analysis.",
  "hints": [
   "Randomisation unit must match interference.",
   "Cluster by merchant or customer to match interference, define exposure, and power with intracluster correlation.",
   "Use pre-period CUPED and guard fraud and support load alongside success/revenue per merchant."
  ],
  "editorial": "Cluster by merchant/customer as appropriate, exposure definition, spillover, primary success/revenue per merchant, guardrails fraud/support. Power with intracluster correlation, pre-period CUPED.",
  "followups": [
   "Why user randomisation may be wrong?",
   "How do you define exposure for merchants active in both arms?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "razorpay-191",
  "company": "razorpay",
  "title": "Implement rolling velocity features",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Implement rolling counts/sums per card/device over 10m/1h/24h windows for streaming transactions. For a transaction at time t, count prior transactions of the same entity in (t−10m, t], (t−1h, t] and (t−24h, t], excluding the current transaction; state how events arriving later than the watermark are handled.",
  "hints": [
   "Window boundaries and duplicates matter.",
   "Keep a deque per entity, expire old events, handle out-of-order arrivals with a watermark and deduplicate by event ID.",
   "Test events exactly on each window boundary and duplicate event IDs."
  ],
  "editorial": "Deque per entity/window, expire old, out-of-order handling watermark, memory bounds, idempotency duplicate events. Test boundary timestamps and late events.",
  "followups": [
   "How scale hot entities?",
   "How do you bound memory for a hot card with constant transactions?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "razorpay-192",
  "company": "razorpay",
  "title": "Drift monitoring for risk model",
  "role": "Data Scientist",
  "topic": "Production ML",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Design drift monitoring for fraud/credit model: feature, score, label, calibration and business metrics with alert thresholds.",
  "hints": [
   "Drift alert without action is noise.",
   "Track feature/score drift with PSI/KS cautiously, plus calibration by slice once labels mature.",
   "Tie alert severity to a runbook: retrain triggers and champion-challenger before rollback."
  ],
  "editorial": "PSI/KS with sample-size caution, score/calibration by slice, label delay maturity, outcome/business guardrails. Alert severity/runbook, retrain triggers, champion-challenger.",
  "followups": [
   "Which drift requires immediate rollback?",
   "How does label delay change when you can trust calibration drift?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "company": "google",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Generate candidates with a SymSpell-style delete index, score with a calibrated classifier using edit distance, query frequency, and intent probability, and only rewrite when P(correction intended) exceeds a threshold tuned per intent class. Keep the original query always retrievable and blend results when confidence is intermediate. Evaluate offline on logged rewrites with human labels and online with CTR, reformulation rate, and brand-rewrite guardrails. Roll out by locale because morphology differs sharply.",
  "followups": [
   "How do you handle a newly launched product name with zero history?",
   "What if correction helps English but harms Hindi transliteration queries?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Separate correction confidence from query intent: navigational queries need a much higher bar.",
   "Use character and phonetic features plus click co-occurrence, but cap candidates from an edit-distance index.",
   "Guardrail metric: brand-query rewrite rate and zero-result rate, sliced by locale."
  ],
  "id": "google-193",
  "minutes": 40,
  "prompt": "Google Search sees 8.5B queries/day and a new spell-corrector lifts overall CTR 0.3% but rewrites 1.2% of navigational brand queries to competitors. Design the correction policy, model, and guardrails. Latency budget is 12ms p95 added.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Search spell-correction that must not rewrite brand queries",
  "topic": "Ranking & recsys",
  "type": "System design"
 },
 {
  "company": "google",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Use Thompson sampling over a Beta posterior for completion rate with niche-level priors, allocating exploration impressions proportional to posterior uncertainty. Run a creator-level randomised experiment, powered for 28-day re-upload rate. Creator-level randomisation estimates the supply-side effect; viewer overlap remains, so treat watch-time guardrails as diluted and power the study on creator-level variance. Guardrail on total watch time and hide/report rate. If exploration finds winners earlier, the gain compounds through creator supply, not just per-video CTR.",
  "followups": [
   "How do you detect gaming via purchased early engagement?",
   "Given baseline 28-day re-upload of 20%, what sample size detects a 1pp lift at 80% power?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Frame as a bandit: early impressions are noisy, so shrink estimates toward niche priors.",
   "Stratify by niche; a cooking Short and a dance Short have different completion baselines.",
   "Primary metric should pair viewer satisfaction with 28-day creator upload retention."
  ],
  "id": "google-194",
  "minutes": 35,
  "prompt": "Shorts ranking gives new creators a median of 40 impressions before deciding distribution, and 70% never get a second push. Propose an exploration policy and experiment to improve creator retention without hurting watch time. You have 2% of traffic for exploration.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "YouTube Shorts cold-start for creators with under 100 subscribers",
  "topic": "Experimentation",
  "type": "Case"
 },
 {
  "company": "google",
  "confidence": "Medium-High",
  "difficulty": "Hard",
  "editorial": "Estimate logging propensity by position and device from pre-change data, then weight training examples by inverse propensity, clipping extreme weights. Recalibrate with isotonic regression on a held-out unbiased sample collected via a small full-logging holdout. Validate with expected calibration error by slice and downstream auction revenue simulation. Fix logging and add a data-contract alert on impression volume by position.",
  "followups": [
   "How large must the full-logging holdout be?",
   "What if propensity depends on unobserved user intent?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Missingness depends on position, which correlates with the label: this is not missing at random.",
   "Inverse propensity weighting by position can reweight the surviving sample.",
   "Check calibration by position slice, not just globally."
  ],
  "id": "google-195",
  "minutes": 45,
  "prompt": "A logging change drops 15% of negative ad impressions, mostly low-position ones, and predicted CTR now overestimates by 22% in calibration plots. Diagnose the bias and fix training and calibration without discarding a month of data.",
  "recency": "2025–2026",
  "role": "Applied Scientist",
  "title": "Calibrating ad click probabilities after a logging change",
  "topic": "Classification & calibration",
  "type": "Case"
 },
 {
  "company": "google",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "SpaceSaving keeps m counters; on a miss, replace the minimum counter and inherit its count plus one, guaranteeing any item above N/m is retained and overestimation is at most N/m. With m=10,000 and threshold 0.1% of N, all true heavy hitters are found. Shards merge by summing counters for shared items and adding each shard's minimum counter as an error offset for items absent from that shard, then pruning to m; state the resulting error bound rather than claiming the single-stream guarantee carries over unchanged. Test on Zipf-distributed synthetic streams against exact counts.",
  "followups": [
   "How do you support sliding-window decay?",
   "What changes if you need exact counts for the top 100?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Count-Min Sketch or SpaceSaving: SpaceSaving gives candidate heavy hitters directly.",
   "With m counters, SpaceSaving error is at most N/m.",
   "Discuss mergeability across shards."
  ],
  "id": "google-196",
  "minutes": 35,
  "prompt": "Implement a streaming estimator that finds queries occurring more than 0.1% of the time in a 1B-event/day log using at most 10,000 counters. Report counts with bounded error and explain the guarantee.",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Implement streaming top-k heavy hitters for query logs",
  "topic": "ML coding",
  "type": "ML coding"
 },
 {
  "company": "google",
  "confidence": "Medium-High",
  "difficulty": "Hard",
  "editorial": "Build a claim-level eval: extract atomic claims, label support via NLI plus human audit on a stratified sample, and report unsupported-claim rate by length and claim type. Mitigate with retrieval of source spans during generation and a verifier that flags unsupported claims for local rewrite rather than full regeneration. Track helpfulness on the same set to ensure faithfulness gains are not bought by vagueness. Gate launch on numeric-claim accuracy specifically.",
  "followups": [
   "How do you calibrate an LLM judge against human labels?",
   "What is your launch threshold and why?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Decompose summaries into atomic claims and verify each against source spans.",
   "Stratify eval by document length and claim type: numbers and dates fail most.",
   "Mitigation: citation-constrained decoding or a verifier pass with targeted regeneration."
  ],
  "id": "google-197",
  "minutes": 45,
  "prompt": "A Gemini summary feature scores 4.6/5 helpfulness but 3% of summaries contain an unsupported claim, concentrated in long documents over 20 pages. Design an evaluation suite and a mitigation that does not simply make summaries shorter.",
  "recency": "2025–2026",
  "role": "Research Engineer",
  "title": "Gemini summarisation evals: faithfulness vs helpfulness tradeoff",
  "topic": "Evals",
  "type": "Case"
 },
 {
  "company": "google",
  "confidence": "Medium-High",
  "difficulty": "Easy",
  "editorial": "With y~N(Xw, sigma^2 I) and w~N(0, tau^2 I), log posterior is -||y-Xw||^2/(2sigma^2) - ||w||^2/(2tau^2), so MAP minimises Σ(y−Xw)² + λ‖w‖² with λ = σ²/τ² (divide by n if using mean loss). A Laplace prior yields an L1 penalty and MAP sparsity (the posterior itself is not sparse), useful when most of 50M features are irrelevant, at the cost of non-differentiability handled by proximal methods. Choose based on whether true weights are dense-small or sparse-large.",
  "followups": [
   "What prior corresponds to elastic net?",
   "How does the MAP view change with a non-Gaussian likelihood?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Write the log-posterior: Gaussian likelihood plus Gaussian prior gives a quadratic penalty.",
   "Penalty strength maps to noise variance over prior variance.",
   "Laplace prior gives L1, whose geometry produces exact zeros."
  ],
  "id": "google-198",
  "minutes": 20,
  "prompt": "Derive the connection between ridge regression and MAP estimation with a Gaussian prior. Then explain what changes with a Laplace prior and when you would prefer it for a sparse ads feature set of 50M features.",
  "recency": "2024–2026",
  "role": "Research Engineer",
  "title": "Why does L2 regularisation correspond to a Gaussian prior?",
  "topic": "Maths & proof",
  "type": "Fundamentals"
 },
 {
  "company": "google",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "First slice residuals by hour, city, and road class and check feature pipeline freshness and missingness for Monday mornings. Separate day-of-week effects from the nightly-retrain timing (e.g. compare Mondays before/after retrain and other weekdays after weekend maintenance). Likely causes are day-of-week feature interactions underweighted by weekend-heavy training data or stale incident feeds. Fixes include day-type-specific models or sample weighting for weekday rush hours and freshness alerts. Validate with a backtest holding out Mondays specifically, not random days.",
  "followups": [
   "How would you distinguish data staleness from true behaviour change?",
   "What monitoring would have caught this earlier?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Weekend traffic patterns in the trailing window dilute Monday rush features.",
   "Check feature freshness: live traffic feed may lag after weekend maintenance.",
   "Slice error by road type and city before theorising."
  ],
  "id": "google-199",
  "minutes": 35,
  "prompt": "Google Maps ETA MAPE rises from 10% to 11.8% (18% relative) on Monday 7–9am but is normal other weekdays. The model retrains nightly on the trailing 28 days. Diagnose likely causes and propose fixes with validation.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Maps ETA model degrades every Monday morning",
  "topic": "Debugging",
  "type": "Case"
 },
 {
  "company": "google",
  "confidence": "Medium-High",
  "difficulty": "Easy",
  "editorial": "Build a distinct user-day CTE, left join users to searches on the exact day-7 date, group by DATE_TRUNC week of signup, and compute COUNT DISTINCT matched users divided by COUNT DISTINCT cohort users. Exact-day retention differs from rolling 7-day retention; state which you chose. Exclude cohorts with signup_date > CURRENT_DATE − 7 to avoid censoring bias.",
  "followups": [
   "How would you compute rolling D7 retention instead?",
   "How do you handle timezone of signup_date?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Deduplicate to distinct user-days first.",
   "Join on search_date = signup_date + 7, then aggregate by cohort week.",
   "Use COUNT DISTINCT in numerator and denominator carefully."
  ],
  "id": "google-200",
  "minutes": 25,
  "prompt": "In PostgreSQL, given users(user_id, signup_date DATE) and searches(user_id, search_date DATE) and a report date of CURRENT_DATE, write SQL for weekly signup cohorts and the fraction who searched on day 7 after signup. Handle users with multiple searches per day.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "SQL: 7-day retained searchers by signup cohort",
  "topic": "SQL & data",
  "type": "SQL"
 },
 {
  "company": "google",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Budget: int8 weights ⇒ at most ~40M parameters total, so the shared encoder plus active adapters must fit under that ceiling. Train a multilingual Conformer distilled from a large teacher, quantise to int8 with per-channel scales, and ship language-specific adapter heads downloaded on demand. Use confidence-based routing: low-confidence or long utterances go to cloud when online. Evaluate WER per language, especially low-resource ones, plus latency and battery on target devices. Roll out with per-language quality gates so one language cannot regress silently.",
  "followups": [
   "How do you update the model without an app release?",
   "What if a language has only 100 hours of training audio?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Shared multilingual encoder with language adapters beats 30 separate models.",
   "Quantisation to int8 and distillation from a large teacher are your main levers.",
   "Route to cloud by confidence and utterance complexity, not just language."
  ],
  "id": "google-201",
  "minutes": 50,
  "prompt": "Design an on-device speech recogniser fitting 40MB, running under 300ms for a 5-second utterance on a mid-range phone, covering 30 languages; the 40MB cap includes any downloaded adapters. Cloud fallback exists but adds 800ms. Decide architecture, compression, and routing.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "On-device speech model: 40MB budget, 30 languages",
  "topic": "Production ML",
  "type": "System design"
 },
 {
  "company": "google",
  "confidence": "Medium",
  "difficulty": "Easy",
  "editorial": "k-NN with small k has low bias and high variance, and distance in 40 dimensions concentrates, making neighbours less meaningful. Standardise features, tune k by cross-validation, and consider feature selection or learned embeddings. For logistic regression, add regularisation and interaction terms or splines. Compare learning curves to see whether more data would flip the ranking.",
  "followups": [
   "How does the curse of dimensionality show up in distances?",
   "When would k-NN still be the right production choice?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "k-NN memorises training points; small k means high variance.",
   "Feature scaling and irrelevant features hurt distance metrics badly.",
   "Try regularised logistic with interactions, and tuned k with scaling."
  ],
  "id": "google-202",
  "minutes": 20,
  "prompt": "On a 200k-row tabular dataset with 40 features, k-NN (k=5, Euclidean, unscaled features) beats logistic regression in training accuracy but loses by 6 points on validation. Explain why, and what you would try before abandoning either model.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "Bias-variance in a k-NN vs logistic regression comparison",
  "topic": "Classical ML",
  "type": "Fundamentals"
 },
 {
  "company": "google",
  "confidence": "Medium-High",
  "difficulty": "Hard",
  "editorial": "Interference inflates control prices, so advertiser-level ROI differences are biased away from zero in treatment's favour, while platform revenue effects are understated; state the direction for your chosen primary metric. Prefer geo-split experiments with matched regions or switchback designs alternating treatment by time blocks with washout. If neither is feasible, use auction-level structural simulation to estimate counterfactual prices. Report both naive and corrected estimates with the interference mechanism stated.",
  "followups": [
   "How do you choose switchback block length?",
   "What if advertisers operate nationally and geos leak?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "SUTVA violation: treatment spills into control through auction prices.",
   "Geo-randomisation or time-based switchbacks break the interference.",
   "Model-based correction using auction logs is a fallback, not first choice."
  ],
  "id": "google-203",
  "minutes": 45,
  "prompt": "A bidding-strategy experiment randomises advertisers, but treated and control advertisers compete in the same auctions, so control prices rise 4%. Estimate the true effect and redesign the experiment.",
  "recency": "2025–2026",
  "role": "Data Scientist",
  "title": "Experiment interference in a marketplace-style ads auction",
  "topic": "Experimentation",
  "type": "Case"
 },
 {
  "company": "google",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "First check comparability: offline AUC and online CTR lift measure different things; recompute offline ranking quality on served features before attributing the whole gap to skew. Log serving-time feature vectors with event IDs, replay them through the training pipeline, and diff per feature. Monitor distribution drift with PSI and null-rate alerts. Common culprits are point-in-time leakage in training joins and different default handling in streaming. Fix by sharing feature code between paths or using a feature store with point-in-time correctness, then re-validate offline using served features.",
  "followups": [
   "How do you test point-in-time correctness?",
   "What skew is acceptable vs launch-blocking?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Log served feature values and join them back to training rows for the same events.",
   "Compare distributions per feature: mean, null rate, and quantiles.",
   "Classic culprits: timezone handling, late-arriving joins, default values."
  ],
  "id": "google-204",
  "minutes": 35,
  "prompt": "A ranking model's offline AUC is 0.91 but online CTR lift is zero. Features are computed in batch for training and streaming for serving. Build a skew-detection plan and rank likely culprits.",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Detecting training-serving skew in a ranking feature pipeline",
  "topic": "Production ML",
  "type": "Case"
 },
 {
  "company": "meta",
  "confidence": "Medium-High",
  "difficulty": "Hard",
  "editorial": "Score candidates with a value model combining predicted watch, comments between friends, shares, and hide probability, with weights set by long-term retention experiments. Apply a blending layer enforcing recommended-share caps and diversity constraints. Measure with holdouts tracking friend interactions, session quality surveys, and 28-day retention. Tune weights via small weight-sweep experiments rather than intuition.",
  "followups": [
   "How do you avoid filter bubbles in recommended content?",
   "What if Reels lift retention but erode friend posting?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Multi-objective value model: weight meaningful social interaction above passive watch.",
   "Blending is a constrained optimisation, not a single score sort.",
   "Survey-based satisfaction needs careful sampling to avoid bias."
  ],
  "id": "meta-205",
  "minutes": 50,
  "prompt": "Facebook Feed must blend friends' posts with recommended Reels; engagement rises with more Reels but survey satisfaction and friend interaction fall after 35% recommended share. Design ranking, blending, and measurement.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Feed ranking when friends' posts compete with recommended reels",
  "topic": "Ranking & recsys",
  "type": "System design"
 },
 {
  "company": "meta",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "At 0.1% prevalence there are 1M violating posts; 60% recall catches 600k, and 92% precision implies about 52k false positives. Use two thresholds: auto-remove above high precision, send the uncertain band to the 200k review queue prioritised by expected harm (reach times violation probability), and allow below. Size the bands so the review band fits 200k/day: e.g. auto-remove the top slice at ≥99% precision, review the next 200k by expected harm, and report the precision/recall of the combined policy, which will differ from the single-threshold 92%/60%. Re-estimate precision/recall from reviewed samples with sampling weights to avoid feedback bias.",
  "followups": [
   "How do you handle appeals overturning removals?",
   "What changes for low-resource languages?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Compute absolute numbers: prevalence times volume gives true positives available.",
   "Route by uncertainty: auto-action high confidence, review the middle band.",
   "Precision on reviewed band differs from overall precision."
  ],
  "id": "meta-206",
  "minutes": 40,
  "prompt": "A hate-speech classifier has 92% precision and 60% recall on 1B daily posts with 0.1% prevalence. Human review capacity is 200k/day. Choose thresholds and a review policy, and quantify errors.",
  "recency": "2024–2026",
  "role": "Applied Scientist",
  "title": "Integrity classifier precision at 1B posts/day scale",
  "topic": "Classification & calibration",
  "type": "Case"
 },
 {
  "company": "meta",
  "confidence": "Medium",
  "difficulty": "Easy",
  "editorial": "Store tokens and last timestamp per key; on request, add elapsed times rate capped at capacity, then consume if tokens suffice. Guard per-key state with striped locks or atomic operations. Bound memory by expiring keys idle beyond a TTL using periodic sweep or LRU; eviction bounds memory only for idle keys, so impose a hard entry cap and state the at-cap policy (e.g. evict least-recently-used, accepting that an evicted active key regains a full burst). Test burst behaviour, refill accuracy, and concurrency with parallel requests.",
  "followups": [
   "How do you distribute this across 100 servers?",
   "Token bucket vs leaky bucket: when does it matter?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Token bucket: refill rate, capacity, last-refill timestamp per key.",
   "Use lazy refill computed on access, no background thread.",
   "Evict idle keys with TTL or LRU to bound memory."
  ],
  "id": "meta-207",
  "minutes": 25,
  "prompt": "Implement a token-bucket rate limiter allowing 100 requests/sec per API key with bursts to 150, thread-safe, and memory-bounded for 10M keys. Discuss eviction of idle keys.",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Implement a rate limiter for ML inference endpoints",
  "topic": "ML coding",
  "type": "ML coding"
 },
 {
  "company": "meta",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Run a mixture sweep at small scale holding total tokens fixed, evaluating code, chat quality via human or calibrated judge ratings, and general benchmarks. Mitigations include replay buffers of chat data, lower learning rate with more steps, and LoRA adapters merged with tuned weight. Check whether regression is style (terseness) rather than capability by inspecting samples. Choose the mix on the Pareto frontier, not a single metric.",
  "followups": [
   "How do you detect benchmark contamination in code data?",
   "When is a separate code model better than one mixed model?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Catastrophic forgetting vs format interference: check whether chat format tokens are diluted.",
   "Mixture-ratio sweep with fixed compute isolates the tradeoff curve.",
   "Add replay of high-quality chat data and KL regularisation options."
  ],
  "id": "meta-208",
  "minutes": 45,
  "prompt": "Fine-tuning Llama on 30% code data improves HumanEval by 8 points but drops multi-turn chat quality ratings by 0.4/5. Diagnose the tradeoff and propose a data-mix and eval plan to recover both.",
  "recency": "2025–2026",
  "role": "Research Engineer",
  "title": "Llama fine-tuning data mix: code vs chat regression",
  "topic": "Evals",
  "type": "Case"
 },
 {
  "company": "meta",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Decompose lift by days since first exposure; novelty shows high initial effect decaying with exposure count, while genuine value persists for fresh cohorts. Run a holdout for 6-8 weeks and compare cohort curves. Ship only if steady-state effect clears the bar, since week-1 numbers overstate annual impact. Report the decay model and projected steady state with uncertainty.",
  "followups": [
   "How do you handle users who churn during the holdout?",
   "What if the effect is negative novelty (learning cost)?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Plot effect by user exposure cohort: new users vs repeatedly exposed users.",
   "A long-term holdout separates novelty from durable lift.",
   "Pre-register the decision metric and minimum duration."
  ],
  "id": "meta-209",
  "minutes": 35,
  "prompt": "A new Stories tray layout lifts clicks 3% in week 1, decaying to 0.8% by week 4. Leadership wants to ship. Analyse novelty vs genuine effect and design a confirmatory test.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "A/B test reads positive but novelty effect is suspected",
  "topic": "Experimentation",
  "type": "Case"
 },
 {
  "company": "meta",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "First diff feature distributions between backfill and normal partitions, checking nulls, duplicates, and scale shifts. Instrument gradient norm, batch-norm running stats, and loss-scale in mixed precision to localise the spike. Add input validation gates, gradient clipping, and NaN guards that checkpoint before divergence. Reproduce by replaying the backfill partition in a sandbox run.",
  "followups": [
   "How do you make training resilient to one bad partition?",
   "When would you switch batch norm to layer norm here?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Backfills can inject duplicated or mis-scaled feature values.",
   "Check gradient norms and activation statistics per layer before NaN.",
   "Mixed precision overflow and stale optimiser moments are candidates."
  ],
  "id": "meta-210",
  "minutes": 40,
  "prompt": "A recommendation model training job diverges roughly weekly, always after a data pipeline backfill. Loss spikes to NaN within 200 steps. Build a debugging plan covering data, numerics, and optimiser state.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Gradient descent diverges only on Tuesdays: batch-norm statistics",
  "topic": "Debugging",
  "type": "Case"
 },
 {
  "company": "meta",
  "confidence": "Medium",
  "difficulty": "Easy",
  "editorial": "Join posts to comments on post_id with commenter different from creator and comment time within 24 hours, then group by post date counting distinct creators. Watch for timestamp vs date types and timezone. Self-comments must be excluded or creators can inflate their own numbers. Consider whether deleted posts should count and state the assumption.",
  "followups": [
   "How would you compute median time to first comment?",
   "How does this change at 10B rows?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Join comments to posts on post_id and filter commenter != creator.",
   "Time window: comment timestamp between post time and post time + 1 day.",
   "Count distinct creators per day."
  ],
  "id": "meta-211",
  "minutes": 25,
  "prompt": "Given posts(post_id, user_id, created_date) and comments(comment_id, post_id, user_id, created_date), write SQL for daily count of creators who posted that day and received at least one comment from another user within 24 hours.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "SQL: daily active creators who posted and received comments",
  "topic": "SQL & data",
  "type": "SQL"
 },
 {
  "company": "meta",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Expected clicks equal p*a + (1-p)*b. Variance follows from total variance: average Bernoulli variance plus variance of conditional means, p(1-p)(a-b)^2. IPS reweights observed rewards by inverse logging propensity, so rare actions get huge weights and variance scales like 1/p. Clipping or self-normalised IPS reduces variance at some bias cost, and doubly robust estimators combine a reward model with IPS correction.",
  "followups": [
   "Derive the doubly robust estimator for this setup.",
   "How do you choose the clipping threshold?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Law of total expectation over the randomisation.",
   "Variance decomposition: within-policy plus between-policy terms.",
   "IPS weights 1/p explode as p shrinks; clipping trades bias for variance."
  ],
  "id": "meta-212",
  "minutes": 30,
  "prompt": "A ranking policy shows item A first with probability p and item B otherwise; clicks are Bernoulli with rates a and b. Derive expected clicks and variance, and explain why inverse propensity scoring has high variance for small p.",
  "recency": "2024–2026",
  "role": "Applied Scientist",
  "title": "Expected value and variance of a randomised ranking policy",
  "topic": "Maths & proof",
  "type": "Fundamentals"
 },
 {
  "company": "meta",
  "confidence": "Medium-High",
  "difficulty": "Hard",
  "editorial": "Build server models on behavioural metadata and report signals, plus optional on-device classifiers that send only aggregate risk scores with user consent. Use graph features to find coordinated spam rings. Enforce gradually: rate limits, warnings, then bans, with appeal flows feeding labels. Evaluate via report rates, ban overturn rate, and sampled human review of reported content only.",
  "followups": [
   "How do you detect spam rings that rotate numbers?",
   "What privacy review would you expect for on-device signals?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Metadata graph features: fan-out, account age, report rate, forwarding patterns.",
   "On-device models can flag locally without sending content.",
   "False bans are costly: graduated enforcement with appeals."
  ],
  "id": "meta-213",
  "minutes": 50,
  "prompt": "Design spam detection for WhatsApp where message content is end-to-end encrypted and unavailable server-side. You have metadata, user reports, and on-device signals. Balance detection, privacy, and false bans.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "WhatsApp spam detection with end-to-end encryption constraints",
  "topic": "Production ML",
  "type": "System design"
 },
 {
  "company": "meta",
  "confidence": "Medium",
  "difficulty": "Easy",
  "editorial": "Start with class weights or focal-style reweighting plus threshold tuning on PR curves, since ranking quality is what matters. SMOTE can help small tabular data but distorts distributions and leaks if applied before splitting. Evaluate with PR-AUC, precision at operational recall, and calibration after reweighting. Choose the operating point from business costs of false positives vs false negatives.",
  "followups": [
   "Why must resampling happen inside cross-validation folds?",
   "How do you recalibrate after class weighting?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Accuracy is useless; use PR-AUC and precision at fixed recall.",
   "SMOTE in high dimensions can create unrealistic synthetic points.",
   "Threshold moving on a well-ranked model is often enough."
  ],
  "id": "meta-214",
  "minutes": 20,
  "prompt": "For a 1:500 imbalanced classification problem with 2M rows, compare SMOTE, class weights, and threshold moving. Which do you try first and how do you evaluate?",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "Class imbalance: SMOTE vs class weights vs threshold moving",
  "topic": "Classical ML",
  "type": "Fundamentals"
 },
 {
  "company": "meta",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Use a PID controller comparing actual spend to a value-weighted target trajectory, adjusting a bid multiplier per campaign. Smooth measurements with exponential averaging and cap multiplier changes to avoid oscillation. Simulate on logged auctions before live tests. Measure budget utilisation, cost per conversion, and spend-curve deviation. Handle new campaigns with conservative priors until spend data accumulates.",
  "followups": [
   "How do you pace when conversion value is delayed by days?",
   "What happens during a viral demand spike?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "PID controller on spend rate vs target curve, adjusting bid multipliers.",
   "Target curve should follow expected conversion value by hour, not uniform.",
   "Feedback delay and auction competition make naive control oscillate."
  ],
  "id": "meta-215",
  "minutes": 40,
  "prompt": "Advertisers set daily budgets but delivery exhausts by noon on high-demand days, missing evening conversions. Design a pacing controller that smooths spend while respecting budget and targeting quality.",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Ads delivery pacing: spend smoothing across the day",
  "topic": "Production ML",
  "type": "System design"
 },
 {
  "company": "meta",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Re-rank top candidates with maximal marginal relevance using content embeddings, penalising similarity to already-selected items, or use determinantal point processes for a principled diversity-relevance tradeoff. Tune the penalty by experiment measuring session length, saves, and hide rate. Slice by topic since some intents want depth. Guard against diversifying away from a user's strong niche interest.",
  "followups": [
   "How do you set diversity strength per user?",
   "What if duplicates are actually the best content?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "MMR or DPP re-ranking trades relevance against similarity.",
   "Embeddings define similarity; near-duplicates cluster tightly.",
   "Evaluate with session metrics, not just per-item CTR."
  ],
  "id": "meta-216",
  "minutes": 35,
  "prompt": "Explore surfaces near-duplicate posts from the same trend, and session length falls when the top 20 contain over 5 similar items. Design a diversification method and its evaluation.",
  "recency": "2025–2026",
  "role": "Applied Scientist",
  "title": "Instagram Explore diversity: avoiding near-duplicate clusters",
  "topic": "Ranking & recsys",
  "type": "Case"
 },
 {
  "company": "amazon",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Rank by expected long-term value: P(purchase) × (margin − P(return|purchase) × return cost), with quality features like rating distribution and review authenticity. Constrain with relevance thresholds so cheap irrelevant items cannot win. Evaluate with experiments tracking conversion, return rate, and repeat purchase over 90 days. Show price-quality tradeoff transparently via badges rather than hiding it in ranking.",
  "followups": [
   "How do you handle sponsored placements in this objective?",
   "What if sellers game return-rate signals?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Conversion alone ignores return rate and review quality.",
   "Expected value: P(purchase) × (margin − P(return|purchase) × return cost).",
   "Trust metrics need long-horizon experiments."
  ],
  "id": "amazon-217",
  "minutes": 40,
  "prompt": "Amazon search for 'wireless earbuds' ranks a $19 low-rated product above a $79 4.8-star one because predicted conversion is higher. Design the ranking objective balancing conversion, returns, and long-term trust.",
  "recency": "2025–2026",
  "role": "Applied Scientist",
  "title": "Search ranking when price and relevance conflict",
  "topic": "Ranking & recsys",
  "type": "Case"
 },
 {
  "company": "amazon",
  "confidence": "Medium-High",
  "difficulty": "Hard",
  "editorial": "Use gradient-boosted quantile regression or a temporal model with price, promotion, and traffic features, training with a censored loss: on stockout periods observed sales are a lower bound on demand, so penalise only predictions below observed sales (one-sided loss); on uncensored periods use standard pinball loss. Evaluating only on uncensored periods understates peak error, so also report simulated stockout cost. Forecast at multiple quantiles so inventory can choose service level per ASIN margin. Backtest on previous Prime Day with features available at forecast time only.",
  "followups": [
   "How do you forecast a brand-new ASIN with no history?",
   "What breaks if promotions are decided after forecasting?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Stockout periods understate true demand: treat as censored observations.",
   "Quantile forecasts matter more than point forecasts for inventory.",
   "Price elasticity and promotion flags are key features."
  ],
  "id": "amazon-218",
  "minutes": 45,
  "prompt": "Forecast hourly demand for 50k ASINs during Prime Day. Historical sales are censored by stockouts, and promotions change hourly. Propose a model, features, and evaluation that accounts for censoring.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "Demand forecasting for Prime Day with censored sales data",
  "topic": "Classical ML",
  "type": "Case"
 },
 {
  "company": "amazon",
  "confidence": "Medium",
  "difficulty": "Easy",
  "editorial": "Combine a hash map from key to node with a doubly linked list ordered by recency; on get, check expiry, move to front, return value. On put, insert or update, evict tail beyond capacity. Lazy expiry is simple but stale entries count toward capacity, so add sampled cleanup. Strict global LRU order plus thread safety needs a single lock (or sharding by key, accepting per-shard LRU); striped locks give approximate recency. Sampled expiry is amortised O(1), not worst-case.",
  "followups": [
   "How would you shard this across services?",
   "LFU vs LRU for product metadata: which wins?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "HashMap plus doubly linked list gives O(1) operations.",
   "Store expiry timestamp; check lazily on get.",
   "Lazy expiry leaves dead entries occupying capacity: consider periodic cleanup."
  ],
  "id": "amazon-219",
  "minutes": 25,
  "prompt": "Implement an LRU cache with per-entry TTL, capacity 100k, O(1) get/put. Expired entries must not be returned. Discuss thread safety and memory overhead.",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Implement LRU cache with TTL for product metadata",
  "topic": "ML coding",
  "type": "ML coding"
 },
 {
  "company": "amazon",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Build stratified eval sets by noise condition and speaker type using consented data, and report intent accuracy per slice. Augment training with noise mixing, reverberation, and pitch perturbation; add a rejection class for non-directed speech. Use on-device speaker verification to personalise thresholds. Privacy: process locally where possible, minimise retention, and get explicit consent for any human review.",
  "followups": [
   "How do you evaluate without collecting children's voice data?",
   "What latency budget applies to intent classification?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Slice eval by speaker age band, SNR, and overlapping speech.",
   "Augment training with simulated noise and child-like pitch shifts.",
   "On-device wake-word and speaker ID can gate cloud processing."
  ],
  "id": "amazon-220",
  "minutes": 35,
  "prompt": "Alexa misclassifies intents when children speak or TV audio plays, with error rate 3x baseline. Design data collection, model improvements, and eval slices without violating household privacy.",
  "recency": "2025–2026",
  "role": "AI Engineer",
  "title": "Alexa intent classification under household noise",
  "topic": "Evals",
  "type": "Case"
 },
 {
  "company": "amazon",
  "confidence": "Medium-High",
  "difficulty": "Hard",
  "editorial": "Measure category-level revenue and margin as primary metrics, since brand switching is not incremental. Use geo-randomised pricing or switchbacks at category level where feasible. Estimate cross-price elasticities from historical price variation to simulate portfolio effects. Report incremental margin net of discount cost, with substitution explicitly decomposed.",
  "followups": [
   "How do you handle competitor price responses?",
   "What if the discount pulls forward future purchases?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Substitution means product-level lift overstates category incrementality.",
   "Randomise at category or region level, or model cross-elasticities.",
   "Margin impact matters more than unit lift."
  ],
  "id": "amazon-221",
  "minutes": 45,
  "prompt": "A 10% discount experiment on one detergent brand lifts its sales 25% but category sales only 2%. Estimate true incremental effect and redesign measurement for pricing decisions.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "Price experiment cannibalisation across substitutable products",
  "topic": "Experimentation",
  "type": "Case"
 },
 {
  "company": "amazon",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Use prioritised planning with space-time reservation tables, ordering robots by task urgency, plus congestion pricing on edges to spread load. Replan incrementally when delays occur rather than globally. Validate in high-fidelity simulation with failure injection, and enforce hard safety stops independent of the planner. Measure throughput, deadlock rate, and tail latency of shelf delivery.",
  "followups": [
   "How do you handle a robot breaking down mid-aisle?",
   "Centralised vs decentralised planning tradeoffs?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Multi-agent pathfinding: prioritised planning with reservation tables.",
   "Congestion-aware edge costs that update with traffic density.",
   "Simulation must validate before any physical deployment."
  ],
  "id": "amazon-222",
  "minutes": 50,
  "prompt": "Design path planning for 2,000 warehouse robots moving shelves, where naive shortest paths cause gridlock at intersections. Throughput target is 15% above current. Cover algorithms, simulation, and safety fallbacks.",
  "recency": "2025–2026",
  "role": "Research Engineer",
  "title": "Warehouse robot path planning with congestion",
  "topic": "Production ML",
  "type": "System design"
 },
 {
  "company": "amazon",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Compute first order per customer and category, left join subsequent orders in the same category within 90 days, and aggregate distinct repeat buyers over distinct first buyers, filtering first purchases older than 90 days to avoid censoring. Use EXISTS or COUNT DISTINCT to avoid double counting multiple repeats.",
  "followups": [
   "How would you compute median days to second purchase?",
   "How do returns affect this metric?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Find first purchase per customer-category with MIN or ROW_NUMBER.",
   "Self-join for a later order within the window.",
   "Censoring: exclude recent first buyers from denominator."
  ],
  "id": "amazon-223",
  "minutes": 30,
  "prompt": "Given orders(order_id, customer_id, category, order_date), write SQL for each category's fraction of first-time buyers who purchase again in the same category within 90 days inclusive, where same-day second orders count as repeats; exclude customers whose first purchase is within 90 days of CURRENT_DATE.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "SQL: repeat purchase rate within 90 days by category",
  "topic": "SQL & data",
  "type": "SQL"
 },
 {
  "company": "amazon",
  "confidence": "Medium-High",
  "difficulty": "Easy",
  "editorial": "With prior mean 4.2 and strength 50 pseudo-reviews, the new seller scores (50*4.2+15)/53=4.25 while the established seller scores about 4.59, so the established seller ranks higher. Increasing prior strength shrinks new sellers more toward the mean. This pseudo-count shrinkage approximates a Normal-Normal posterior mean under equal-variance assumptions; it is not Beta-binomial, which would require binarising reviews (e.g. 4–5 stars = positive). Tune strength by validating ranking against future return and complaint rates.",
  "followups": [
   "How do you choose prior strength empirically?",
   "What changes with time-decayed reviews?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Posterior mean: (prior weight times prior mean plus data sum) over total weight.",
   "Choose prior mean from category average.",
   "Prior strength acts as pseudo-review count."
  ],
  "id": "amazon-224",
  "minutes": 20,
  "prompt": "A new seller has 3 reviews averaging 5 stars; an established seller has 2,000 reviews averaging 4.6. Show with Bayesian shrinkage which ranks higher and how the prior strength changes the answer.",
  "recency": "2024–2026",
  "role": "Applied Scientist",
  "title": "Bayesian updating for seller quality scores",
  "topic": "Maths & proof",
  "type": "Fundamentals"
 },
 {
  "company": "amazon",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Slice false positives by product age; launch bursts share features with incentivised review campaigns. Add product-age and marketing-event features, weight reviewer history and verified status more heavily, and use age-specific thresholds. Evaluate on held-out launch products specifically. Add an appeal path for sellers with fast human review during launch windows.",
  "followups": [
   "How do adversaries exploit launch exemptions?",
   "What labels do you trust for fake reviews?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Training data skew: launches look like review-bombing campaigns in feature space.",
   "Verified purchase and reviewer history should outweigh rating distribution.",
   "Add launch-phase features or separate thresholds for new ASINs."
  ],
  "id": "amazon-225",
  "minutes": 35,
  "prompt": "A fake-review model suppresses reviews for a newly launched product because 80% of early reviews are 5-star from verified buyers. Diagnose why the model misfires on launches and fix it.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Review authenticity model flags a launch-day product",
  "topic": "Debugging",
  "type": "Case"
 },
 {
  "company": "amazon",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Start with content embeddings from titles, specs, and images for similar-item recommendations, plus popularity within refurbished grade tiers. Transfer user affinity from new-electronics browsing with discounting. Allocate exploration impressions via bandits to estimate product quality. Graduate to collaborative filtering as interaction data accumulates, blending by data volume per item.",
  "followups": [
   "How do you signal refurbished quality grades in ranking?",
   "When do you switch from content to collaborative models?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Content-based similarity from attributes and embeddings bootstraps item-item links.",
   "Borrow signals from the parent electronics category with domain adaptation.",
   "Exploration budget to learn CTR per product quickly."
  ],
  "id": "amazon-226",
  "minutes": 40,
  "prompt": "Amazon launches a refurbished-electronics category with 20k products and no interaction history. Design recommendations for homepage and product pages for the first 90 days.",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Recommendation cold start for a new marketplace category",
  "topic": "Ranking & recsys",
  "type": "System design"
 },
 {
  "company": "amazon",
  "confidence": "Medium",
  "difficulty": "Easy",
  "editorial": "Compare mean predicted probability (above 80% for promised orders) with the 71% observed on-time rate; the gap is at least 9 points, indicating overconfidence. Recalibrate with Platt or isotonic regression, sliced by carrier and region, and monitor drift weekly. Set the promise threshold by expected cost: conversion gain versus late-delivery contact and refund cost. Report calibration alongside accuracy so thresholds stay meaningful.",
  "followups": [
   "How often should recalibration run in peak season?",
   "What if calibration differs by product size?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Reliability diagram: predicted vs actual by probability bin.",
   "Overpromising causes contacts and refunds; underpromising loses conversion.",
   "Recalibrate with isotonic regression on recent data."
  ],
  "id": "amazon-227",
  "minutes": 25,
  "prompt": "Amazon promises 'arrives Friday' when predicted on-time probability exceeds 80%, but actual on-time rate for those orders is 71%. Explain calibration checking and the business cost of miscalibration.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "Calibration of delivery-date promise probabilities",
  "topic": "Classification & calibration",
  "type": "Case"
 },
 {
  "company": "amazon",
  "confidence": "Medium-High",
  "difficulty": "Hard",
  "editorial": "Index structured attributes and document chunks per product; retrieve with hybrid search, then generate answers constrained to retrieved spans with citations, abstaining when evidence is absent. Cache frequent question-answer pairs and invalidate on spec changes. Evaluate with a golden set measuring correctness, citation accuracy, and abstention appropriateness. Monitor hallucination rate via sampled human review and user feedback.",
  "followups": [
   "How do you handle conflicting specs across sources?",
   "What is your abstention threshold tradeoff?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Retrieval over structured specs first, unstructured reviews second.",
   "Constrain generation to retrieved evidence with citations; abstain when missing.",
   "Cache answers for common questions per product."
  ],
  "id": "amazon-228",
  "minutes": 45,
  "prompt": "Design a Q&A assistant answering product questions from specifications, manuals, and reviews for 100M products. It must not invent specs, must cite sources, and answer within 2 seconds.",
  "recency": "2025–2026",
  "role": "AI Engineer",
  "title": "LLM product Q&A grounded in specifications",
  "topic": "Evals",
  "type": "System design"
 },
 {
  "company": "microsoft",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Track acceptance, post-acceptance edit retention, task completion time in experiments, and dismissal latency as a distraction proxy. Gate suggestions by calibrated confidence and context type, suppressing in comments or strings where value is low. Evaluate policy changes with developer-level experiments measuring merged PR throughput and satisfaction surveys. Latency matters disproportionately for inline completion; measure acceptance and dismissal as a function of latency in your own population rather than assuming a universal cutoff.",
  "followups": [
   "How do you measure long-term skill effects on junior developers?",
   "What if acceptance rises but code quality falls?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Acceptance rate alone rewards trivial completions.",
   "Measure time-to-complete-task and edit distance after acceptance.",
   "Trigger only when confidence and expected value exceed interruption cost."
  ],
  "id": "microsoft-229",
  "minutes": 35,
  "prompt": "GitHub Copilot suggestions are accepted 30% of the time, but developers report distraction from low-quality ghost text. Design metrics and a triggering policy balancing acceptance, latency, and flow.",
  "recency": "2025–2026",
  "role": "AI Engineer",
  "title": "Copilot code completion acceptance vs interruption cost",
  "topic": "Evals",
  "type": "Case"
 },
 {
  "company": "microsoft",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Rank answer blocks and web results jointly with value models for user task success and publisher referral value, requiring citations to sources used. Experiment with citation placement and answer length, measuring satisfaction, publisher clicks, and content freshness over months. Set guardrails on referral traffic to original reporting. Use query-type segmentation: navigational queries should rarely get generated answers.",
  "followups": [
   "How do you compensate publishers fairly?",
   "What queries should never get AI answers?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Two-sided marketplace: users and publishers both need value.",
   "Citation prominence and click-through design affect publisher incentives.",
   "Long-term content supply is a lagging metric needing proxies."
  ],
  "id": "microsoft-230",
  "minutes": 45,
  "prompt": "Bing shows an AI-generated answer above web results; user satisfaction rises but publisher clicks fall 25%, threatening content supply. Design ranking, attribution, and measurement balancing both sides.",
  "recency": "2025–2026",
  "role": "Applied Scientist",
  "title": "Bing ranking with LLM-generated answer cannibalisation",
  "topic": "Ranking & recsys",
  "type": "System design"
 },
 {
  "company": "microsoft",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Project vectors onto random hyperplanes, hash sign patterns into buckets across multiple tables, gather candidates, and re-rank by exact cosine similarity. Tune bits and tables on a validation set measuring recall at 10 versus latency and memory — e.g. sweep 12–16 bits/table across 8–16 tables, report expected candidates/query for each setting, and pick the smallest configuration whose measured recall@10 and p95 latency meet the target; the target is a measurement to verify, not a property of LSH. Normalise vectors first for cosine geometry. Compare against HNSW and discuss when graph methods win.",
  "followups": [
   "How do you update the index with new vectors?",
   "What breaks with skewed vector distributions?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Random hyperplane LSH: hash by sign of projections.",
   "Multiple tables raise recall; more bits per table raise precision.",
   "Candidate generation then exact re-ranking."
  ],
  "id": "microsoft-231",
  "minutes": 45,
  "prompt": "Implement an LSH-based approximate nearest neighbour search for 1M vectors of dimension 384, targeting 90% recall at 10 with sub-10ms queries on a single modern CPU core, in-memory; state the candidate-set size your parameters imply. Explain parameters and evaluate recall-latency tradeoff.",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Implement approximate nearest neighbours with random projection",
  "topic": "ML coding",
  "type": "ML coding"
 },
 {
  "company": "microsoft",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Measure diarisation error rate by component and slice by overlap fraction, turn length, and participant count. Improvements include better speaker embeddings, overlap-aware segmentation, and using calendar/voice-profile priors with consent. Evaluate downstream summary quality, not just DER. Provide confidence indicators in transcripts so users can correct attribution, feeding labelled data.",
  "followups": [
   "How do you handle anonymous guest speakers?",
   "What privacy constraints apply to voice profiles?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Diarisation error rate decomposes into miss, false alarm, and confusion.",
   "Overlapping speech needs multi-label handling, not single assignment.",
   "Speaker embeddings degrade with similar voices and short turns."
  ],
  "id": "microsoft-232",
  "minutes": 35,
  "prompt": "Teams transcripts attribute speech to the wrong speaker 12% of the time in meetings with overlapping talk, corrupting summaries. Diagnose diarisation failure modes and propose improvements and metrics.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Teams meeting transcription diarisation errors",
  "topic": "Debugging",
  "type": "Case"
 },
 {
  "company": "microsoft",
  "confidence": "Medium-High",
  "difficulty": "Hard",
  "editorial": "Cluster-randomise by tenant, stratifying by size and industry, and power the study using intra-cluster correlation to inflate sample size. Primary metrics: feature adoption, task time, and file collaboration quality; guardrails on support tickets. Analyse with cluster-robust standard errors or tenant-level aggregation. Handle admin-driven rollout timing with intention-to-treat analysis.",
  "followups": [
   "How do you handle tenants that disable the feature mid-test?",
   "What if only 200 tenants are available?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Randomise at tenant level to avoid collaboration contamination.",
   "Intra-cluster correlation inflates variance: design effect matters.",
   "Admin opt-in creates selection bias to address."
  ],
  "id": "microsoft-233",
  "minutes": 45,
  "prompt": "A new Excel AI feature must be tested across enterprise tenants where admins control rollout and users collaborate on shared files. Design randomisation, metrics, and analysis handling clustering and contamination.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "Experiment design for Office feature with enterprise tenants",
  "topic": "Experimentation",
  "type": "Case"
 },
 {
  "company": "microsoft",
  "confidence": "Medium",
  "difficulty": "Easy",
  "editorial": "Aggregate distinct active days per user and month in a CTE, filter to at least 3, then count users by month. Distinct dates handle duplicate events. State the dialect's month-truncation function (e.g. DATE_TRUNC('month', activity_date)); if activity_date were a timestamp, timezone would need stating. State whether app = 'Teams' matching is exact/case-sensitive. For large tables, partition pruning on activity_date keeps the query efficient.",
  "followups": [
   "How would you compute this as a rolling 28-day metric?",
   "How do you exclude bots and service accounts?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Count distinct activity_date per user-month first.",
   "Filter app = 'Teams' before aggregating.",
   "Then count users meeting the threshold per month."
  ],
  "id": "microsoft-234",
  "minutes": 25,
  "prompt": "In PostgreSQL, given activity(user_id, activity_date DATE, app TEXT), write SQL for monthly count of users active on at least 3 distinct days in Teams, by month. Handle duplicate events per day.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "SQL: monthly active users with 3+ active days",
  "topic": "SQL & data",
  "type": "SQL"
 },
 {
  "company": "microsoft",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "PCA reconstruction error is a strong, cheap baseline with interpretable component loadings; autoencoders help when metric relationships are nonlinear but need more data and tuning. Train on cleaned periods, use robust scaling, and set thresholds from held-out quantiles matched to on-call alert capacity. Evaluate with labelled incidents measuring detection delay and false alerts per week. Ensemble both if they catch different incident types.",
  "followups": [
   "How do you handle seasonality in telemetry?",
   "What if anomalies are the majority during an outage?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "PCA is linear, fast, interpretable; autoencoders capture nonlinear structure.",
   "Contaminated training data teaches the model anomalies are normal.",
   "Threshold from validation quantiles plus alert budget."
  ],
  "id": "microsoft-235",
  "minutes": 30,
  "prompt": "Azure telemetry has 500 metrics per service. Compare PCA reconstruction error vs autoencoder approaches for anomaly detection, covering training data contamination and threshold setting.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "PCA vs autoencoders for anomaly detection on telemetry",
  "topic": "Classical ML",
  "type": "Fundamentals"
 },
 {
  "company": "microsoft",
  "confidence": "Medium-High",
  "difficulty": "Easy",
  "editorial": "With 10M features into 1M buckets, average load is 10 per bucket, so almost every bucket collides; probability a given feature shares its bucket is near 1 minus exp(-10), about 99.995%. Signed feature hashing keeps inner-product estimates unbiased, and models often tolerate collisions because frequent features dominate. Increase buckets for high-cardinality important features or use embeddings for the top categories.",
  "followups": [
   "How many buckets for collision probability under 1%?",
   "Why does signed hashing help?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Birthday-paradox style approximation for collisions.",
   "Expected features per bucket is 10: collisions are guaranteed and frequent.",
   "Signed hashing makes collision noise zero-mean."
  ],
  "id": "microsoft-236",
  "minutes": 20,
  "prompt": "You hash 10M categorical features into 1M buckets for a linear model. Estimate collision probability per feature and expected collisions, and explain the effect on model quality.",
  "recency": "2024–2026",
  "role": "Research Engineer",
  "title": "Probability a hash collision occurs in feature hashing",
  "topic": "Maths & proof",
  "type": "Fundamentals"
 },
 {
  "company": "microsoft",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Capacity maths first: 500 req/s × 200 output tokens = 100k output tokens/sec to sustain within the latency SLO, which sets replica count once per-GPU decode throughput is measured. Use continuous batching with paged attention, quantise weights to FP8 after quality validation, and autoscale replicas on queue depth and latency SLO. Cache common prompts and route simple requests to a smaller model. Load-test to find the batch-size latency knee. Fallback to queued or degraded responses during spikes rather than failing. Track cost per 1k requests as a first-class metric.",
  "followups": [
   "How do you handle cold starts when scaling up?",
   "What quality eval gates quantisation?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Continuous batching raises throughput dramatically for LLM serving.",
   "Int8/FP8 quantisation cuts memory and cost with small quality loss.",
   "Autoscale on queue depth, not just CPU/GPU utilisation."
  ],
  "id": "microsoft-237",
  "minutes": 40,
  "prompt": "Serve a 7B-parameter model at 500 requests/sec peak, mean 500 input / 200 output tokens, p95 end-to-end latency under 1.5s, minimising GPU cost. Cover batching, quantisation, autoscaling, and fallback.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Azure ML model serving: GPU cost vs latency SLO",
  "topic": "Production ML",
  "type": "System design"
 },
 {
  "company": "microsoft",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Build a value model weighting professional interactions above passive engagement, with classifiers demoting engagement-bait patterns. Measure with member surveys, 28-day retention, and job-application activity alongside CTR. Segment by member intent: job seekers versus passive browsers. Use holdouts to verify professional-value weights improve long-term outcomes, not just survey scores.",
  "followups": [
   "How do you avoid penalising legitimate industry news?",
   "What if creators leave due to demotion?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Define professional value: job-relevant interactions, profile views, connections.",
   "Engagement bait features: outrage, unrelated viral video.",
   "Surveys plus long-term retention guard against short-term CTR."
  ],
  "id": "microsoft-238",
  "minutes": 35,
  "prompt": "LinkedIn feed engagement rises with viral non-professional content, but member surveys say the feed feels less useful for careers. Design ranking objectives and measurement to protect professional value.",
  "recency": "2024–2026",
  "role": "Applied Scientist",
  "title": "LinkedIn feed: professional relevance vs engagement bait",
  "topic": "Ranking & recsys",
  "type": "Case"
 },
 {
  "company": "microsoft",
  "confidence": "Medium",
  "difficulty": "Easy",
  "editorial": "Track reliability diagrams on labelled samples from sandbox detonation, recognising label delay. Recalibrate with isotonic regression on a recent-but-mature labelled window (old enough for detonation labels to have arrived), monitor the immature window separately for drift signals, and retrain with new-family samples emphasised. Set block thresholds by false-positive budget, since blocking clean software is extremely costly. Use canary deployment and rapid rollback if false positives spike.",
  "followups": [
   "How do you get labels fast for a new family?",
   "What if attackers probe your thresholds?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Monitor calibration on delayed labels from detonation and telemetry.",
   "Concept drift: new family shifts feature distribution.",
   "Recalibrate frequently; thresholds tied to false-positive cost on clean files."
  ],
  "id": "microsoft-239",
  "minutes": 25,
  "prompt": "A malware classifier's scores drift so that files scored 0.9 are malicious only 70% of the time after a new malware family emerges. Explain detection, recalibration, and threshold policy.",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Calibration drift in Windows malware detection scores",
  "topic": "Classification & calibration",
  "type": "Case"
 },
 {
  "company": "microsoft",
  "confidence": "Medium-High",
  "difficulty": "Hard",
  "editorial": "Index documents with ACL metadata, filter retrieval by the requesting user's permissions before ranking, and keep ACL sync near-real-time with revocation handling. Generate answers only from permitted chunks with citations. Evaluate with leakage red-team tests, answer quality on permitted sets, and freshness lag metrics. Log retrievals for audit. Cache must be permission-scoped, never shared across users with different access.",
  "followups": [
   "How do you handle documents shared via groups that change daily?",
   "What if the model memorised restricted text in fine-tuning?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Permission trimming at retrieval time, not post-filtering generated text.",
   "ACLs must propagate to the vector index and stay fresh.",
   "Test leakage with adversarial queries from low-privilege accounts."
  ],
  "id": "microsoft-240",
  "minutes": 50,
  "prompt": "Design Copilot RAG over 10M enterprise documents where each user may access only a subset. Answers must never leak restricted content, including via summarisation, and must cite sources.",
  "recency": "2025–2026",
  "role": "AI Engineer",
  "title": "RAG over enterprise documents with permission trimming",
  "topic": "Evals",
  "type": "System design"
 },
 {
  "id": "netflix-241",
  "company": "netflix",
  "title": "Cold-start rows for a profile with three watches",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Easy",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 25,
  "prompt": "A new Netflix profile has watched three titles in 48 hours, while 70 percent of comparable profiles watch nothing in week one. You must rank 40 candidate rows on the home screen without using another household member's history. How do you combine popularity, the three watches, and uncertainty so early personalization does not collapse into one genre?",
  "hints": [
   "Start with a prior over genres rather than treating three watches as a complete taste profile.",
   "Weight each watch by completion and recency, then shrink the profile vector toward the population mean.",
   "Reserve some row slots for exploration and measure regret separately for new and mature profiles."
  ],
  "editorial": "Use a Bayesian or shrinkage estimate such as (sum of weighted genre evidence plus alpha times prior) divided by (total weight plus alpha), with alpha tuned by cohort age. Rank rows by P(play) × E[watch time | play], i.e. expected watch time, then apply diversity caps so one inferred genre cannot fill the page. Evaluate with interleaving or a profile-level experiment using 7-day retention, qualified plays, and genre entropy as guardrails. The main tradeoff is faster apparent relevance against locking a sparse profile into a false preference.",
  "followups": [
   "How would you change alpha after 10, 50, and 200 watches?",
   "What signal would tell you a shared profile is polluting personalization?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium-High"
 },
 {
  "id": "netflix-242",
  "company": "netflix",
  "title": "Did a new artwork ranker help or just move clicks",
  "role": "Data Scientist",
  "topic": "Experimentation",
  "difficulty": "Easy",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 25,
  "prompt": "A Netflix artwork ranker raises title clicks by 4 percent but total hours watched are flat and starts per member fall 1 percent in a 14-day test. Product wants to ship because the click lift is highly significant. What analysis decides whether this is real member value or click shifting toward weaker matches?",
  "hints": [
   "Separate click-through from post-click satisfaction such as completion, early abandonment, and hours per start.",
   "Check whether gains concentrate in already-popular titles or in members with many sessions.",
   "Predefine a primary metric that cannot be improved by misleading artwork alone."
  ],
  "editorial": "Treat clicks as a diagnostic, not the objective, and compare qualified plays, completion rate, hours per member, and 28-day retention by intent segment. Decompose hours into starts multiplied by hours per start to show whether extra clicks offset weaker matches. Use member-level randomization and CUPED with pre-period viewing to reduce variance without conditioning on post-treatment clicks. Ship only if the primary value metric is non-inferior and abandonment does not rise in low-intent sessions.",
  "followups": [
   "How would you detect artwork that overpromises a title's genre?",
   "What guardrail would you set for children's profiles?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium-High"
 },
 {
  "id": "netflix-243",
  "company": "netflix",
  "title": "Implement decayed watch-history embeddings",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Easy",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 30,
  "prompt": "Given title embeddings and a member's watch events with timestamps and completion fractions, implement a profile embedding for Netflix ranking. Events older than 180 days should be ignored, recent completions should matter most, and a 2-minute accidental play should not dominate. Return a unit-normalized vector for a non-empty history. The function takes half_life_days as a parameter, ignores events with under 5 minutes watched, and returns the zero vector for empty history.",
  "hints": [
   "Define each event weight from completion, recency decay, and a minimum watch threshold.",
   "Use exponential decay with a half-life parameter rather than a hard cutoff inside 180 days.",
   "Accumulate weighted embeddings, then normalize only after checking the norm is nonzero."
  ],
  "editorial": "A clean solution weights event i by completion_i times 0.5 raised to age_days divided by half_life, after ignoring events with under 5 minutes watched. Sum weight times embedding, divide by total weight if a mean is desired, then L2-normalize for cosine retrieval. Complexity is O(n d) time and O(d) extra memory. Test empty history, all-zero embeddings, one dominant recent completion, and events exactly at the 180-day boundary. Weight by completion only after applying the minimum-watch filter, and return the zero vector (not a normalized vector) when total weight is zero.",
  "followups": [
   "How would you update this embedding incrementally in streaming?",
   "How would you stop bingeing one franchise from erasing long-term taste?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "netflix-244",
  "company": "netflix",
  "title": "Homepage ranking across rows, titles, and devices",
  "role": "Applied Scientist",
  "topic": "Ranking & recsys",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Design Netflix homepage ranking for 100 million daily sessions across TV, mobile, and web, with a 120 millisecond p95 budget for the ranking service. The page has 30 rows and 12 titles per row, and a title may appear in several candidate rows. How do you generate candidates, score jointly, avoid duplicates, and log decisions for offline learning?",
  "hints": [
   "Split retrieval, row construction, title scoring, and page-level re-ranking into separate stages with latency budgets.",
   "Model position and row context explicitly because the same title performs differently by slot.",
   "Log propensities or use randomized exploration slices if you want unbiased offline evaluation."
  ],
  "editorial": "Retrieve a few thousand titles from taste, popularity, new-release, and contextual generators, then score with a model using member, title, device, time, and row features. A page optimizer should maximize sum of expected qualified watch value minus duplicate and diversity penalties under row-type constraints. Cache member features and title embeddings, precompute row templates, and keep online inference to a compact model with feature-store lookups in parallel. Log candidate set, scores, positions, model version, and exploration propensity so counterfactual evaluation is possible.",
  "followups": [
   "What changes when the TV app can only refresh the page once per session?",
   "How would you rank for a profile that switches language mid-session?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium-High"
 },
 {
  "id": "netflix-245",
  "company": "netflix",
  "title": "Household sharing breaks your experiment unit",
  "role": "Data Scientist",
  "topic": "Experimentation",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Netflix tests a recommendation change randomized by profile, but profiles in the same household share a TV and influence each other's viewing. Treated profiles gain 2 percent hours while control profiles in mixed households also gain 1 percent. How do you estimate the true effect and redesign the experiment?",
  "hints": [
   "Define interference through shared devices, shared rows, and conversation within the household.",
   "Compare pure-treated, pure-control, and mixed households instead of pooling all profiles.",
   "Consider household-level randomization and its variance cost."
  ],
  "editorial": "The profile-level contrast is biased toward zero if control profiles receive spillover, so estimate direct and spillover effects by household exposure composition. A cleaner design randomizes households, stratifies by household size and baseline viewing, and uses cluster-robust standard errors. Power falls because effective sample size is households rather than profiles, so use pre-period CUPED at household level. Report total household hours and per-profile hours separately to avoid hiding substitution between members.",
  "followups": [
   "How would you handle households that merge or split during the test?",
   "When is profile randomization still acceptable despite spillover?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "netflix-246",
  "company": "netflix",
  "title": "Probability a member churns after a silent month",
  "role": "Data Scientist",
  "topic": "Maths & proof",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 30,
  "prompt": "Suppose 8 percent of Netflix members churn in a month, a silent month occurs for 60 percent of churners, and a silent month occurs for 15 percent of non-churners. A member has now been silent for one month. Compute the churn probability, then explain why two silent months are not simply independent evidence.",
  "hints": [
   "Write Bayes' rule with churn as the prior and silence as the likelihood.",
   "Compute both numerator terms before normalizing.",
   "Think about latent member types that make silence correlated across months."
  ],
  "editorial": "The posterior is 0.08 times 0.60 divided by (0.08 times 0.60 plus 0.92 times 0.15), which equals 0.048 divided by 0.186, about 25.8 percent. Two silent months are correlated because inactive members, shared accounts, travel, and seasonal viewing create persistent latent states. A hazard or hidden Markov model with member-level random effects captures this better than naive Bayes. Calibration should be checked by tenure and plan type because base churn differs sharply across cohorts.",
  "followups": [
   "If retaining a member is worth $60 in margin and the offer prevents 10% of would-be churns, above what churn posterior does a $3 offer break even?",
   "How would you update the model when a member returns after silence?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium-High"
 },
 {
  "id": "netflix-247",
  "company": "netflix",
  "title": "Code an epsilon-greedy row explorer with guardrails",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Implement a row-selection policy for Netflix that usually picks the highest predicted-value row but explores with probability epsilon. Exploration must never place a kids row on an adult profile, never repeat a row type more than twice, and must log the probability of the chosen row. Given row scores and constraints, return the ordered page and propensities.",
  "hints": [
   "Filter ineligible rows before applying epsilon so exploration cannot violate safety constraints.",
   "Track row-type counts while filling slots sequentially.",
   "Propensity for an explored pick depends on the size of the eligible set at that slot."
  ],
  "editorial": "At each slot, build the eligible set after profile and diversity constraints, choose argmax with probability 1 minus epsilon and a uniform eligible row with probability epsilon. The logged propensity is (1 minus epsilon) plus epsilon divided by eligible count for the argmax, and epsilon divided by eligible count otherwise. Use a seeded random generator for reproducibility and store model version with each decision. Offline policy evaluation can then use inverse propensity weighting with clipping to control variance. Break argmax ties uniformly at random and add the tie share to the propensity: for a row tied among t argmax rows, propensity is (1−ε)/t + ε/|eligible|; if eligible rows run out, return a shorter page rather than violating constraints.",
  "followups": [
   "How would you move from epsilon-greedy to Thompson sampling here?",
   "What breaks if epsilon differs by member segment and is not logged?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "netflix-248",
  "company": "netflix",
  "title": "Recommendation quality drops only on older TVs",
  "role": "ML Engineer",
  "topic": "Production ML",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "After a Netflix model release, qualified plays fall 6 percent on TVs older than five years but rise 1 percent on mobile. Overall metrics look flat because older TVs are 18 percent of sessions. Walk through diagnosis, mitigation, and the release process change that prevents recurrence.",
  "hints": [
   "Slice by app version, device memory, feature freshness, and fallback rate before blaming the model.",
   "Check whether older clients send missing or truncated features that the model treats as negative signals.",
   "Compare served scores and candidate counts across device classes."
  ],
  "editorial": "Start with release diff, feature missingness, latency timeouts, cache hit rate, and candidate-set size by device cohort, then replay logged requests through old and new models. A common cause is a new feature defaulting to zero on old clients or a larger model timing out into a popularity fallback. Mitigate with device-aware feature defaults, a smaller distilled model, or server-side enrichment, and roll back by cohort rather than globally. Add canary gates on device-segment guardrails and contract tests for every supported client schema.",
  "followups": [
   "How would you prove the drop is not a content-mix shift on TVs?",
   "What minimum segment size should block a launch automatically?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium-High"
 },
 {
  "id": "netflix-249",
  "company": "netflix",
  "title": "Real-time recommendations during a live event surge",
  "role": "ML Engineer",
  "topic": "Production ML",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 50,
  "prompt": "Design Netflix recommendations for a live event that drives 20 times normal traffic for three hours, with personalization updates from clicks within 10 seconds. The system must degrade gracefully if the feature store lags and must not recommend spoilers to members watching on delay. Cover architecture, caching, and failure modes.",
  "hints": [
   "Precompute event-adjacent candidate sets and separate them from slow-changing taste features.",
   "Use stream processing for session signals with explicit freshness timestamps.",
   "Treat spoiler state as a hard filter keyed to playback position, not a ranking feature."
  ],
  "editorial": "Precompute candidate pools and embeddings before the event, cache member taste vectors at the edge, and stream session events through a low-latency aggregator for recency features. Ranking should read versioned features with staleness metadata and fall back to precomputed rows when freshness or latency budgets are breached. Spoiler-sensitive titles and artwork are filtered by playback offset and opt-in state before scoring. Load shedding protects playback-adjacent paths first, while experimentation and logging are sampled under overload with the sampling rate recorded.",
  "followups": [
   "How do you keep delayed viewers from seeing result-revealing rows after the event?",
   "What would you precompute differently for a weekly live show?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "netflix-250",
  "company": "netflix",
  "title": "Estimating the value of a catalogue removal",
  "role": "Applied Scientist",
  "topic": "Experimentation",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Netflix must decide whether to renew a licensed series watched by 4 percent of members, costing 80 million dollars per year. A geo holdout is impossible because rights are national, and fans substitute to other titles when it leaves. How do you estimate incremental retention value rather than raw viewing hours?",
  "hints": [
   "Raw hours overstate value if viewing substitutes to owned catalogue.",
   "Look for past national removals of similar titles, or staggered expiries across countries where rights differ, and state what variation identifies the effect.",
   "Model churn hazard for exposed fans versus matched members with similar taste."
  ],
  "editorial": "Estimate incremental value as avoided churn multiplied by member lifetime value plus acquisition effects, not hours multiplied by an arbitrary rate. Use historical title removals with difference-in-differences or synthetic control, matching on taste, tenure, and pre-period engagement. Substitution is measured by total hours and session frequency after removal, while fan intensity is captured by completion and repeat viewing before removal. Sensitivity analysis should vary lifetime value and substitution rates because the renewal decision hinges on those assumptions.",
  "followups": [
   "How would you value a title that mainly acquires new members?",
   "What bias arises if fans learn about removal and binge beforehand?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "netflix-251",
  "company": "netflix",
  "title": "Evaluating LLM subtitles without fooling yourself",
  "role": "Applied Scientist",
  "topic": "Evals",
  "difficulty": "Hard",
  "type": "Fundamentals",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "Netflix evaluates an LLM subtitle system across 30 languages, where BLEU improves 3 points but native-speaker ratings fall for comedy titles. The test set over-represents drama and recently released titles. Design an evaluation that supports a ship decision per language and genre.",
  "hints": [
   "Stratify by language, genre, register, and subtitle timing constraints, not just average score.",
   "Use human ratings for adequacy, fluency, humor, and reading speed as separate dimensions.",
   "Check reference quality because one reference translation penalizes valid paraphrases."
  ],
  "editorial": "Build a stratified human evaluation with native speakers rating adequacy, fluency, cultural adaptation, and characters-per-second feasibility, powered per language-genre cell that matters for launch. Automatic metrics such as COMET or BLEU are screening tools, calibrated against human judgments within each language. Include idiom, profanity, and joke subsets because average scores hide exactly the failures viewers notice. Ship per language only when human non-inferiority holds and timing violations do not increase.",
  "followups": [
   "How would you evaluate subtitles for deaf and hard-of-hearing viewers differently?",
   "What contamination risk exists if the LLM trained on public subtitle corpora?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "netflix-252",
  "company": "netflix",
  "title": "SQL viewing sessions with 30-minute gaps",
  "role": "Data Scientist",
  "topic": "SQL & data",
  "difficulty": "Hard",
  "type": "SQL",
  "recency": "2024–2026",
  "minutes": 40,
  "prompt": "Given Netflix play_events with profile_id, title_id, event_time, and seconds_watched, write SQL to build viewing sessions where a gap over 30 minutes starts a new session. Return per profile and day the session count, total minutes, and longest session minutes for January 2026. Handle duplicate events with the same profile, title, and timestamp.",
  "hints": [
   "Deduplicate keeping MAX(seconds_watched), then use LAG on event end (event_time + seconds_watched) to flag session starts.",
   "A cumulative SUM of the start flag over each profile creates a session identifier.",
   "Aggregate to session level before rolling up to profile-day."
  ],
  "editorial": "Deduplicate on (profile_id, title_id, event_time) keeping MAX(seconds_watched), compute prev_end = LAG(event_time + seconds_watched) per profile, and flag a new session when event_time − prev_end > 30 minutes or prev_end is null. Attribute each session to its start day in a stated timezone, aggregate session minutes first, then roll up to profile-day; include late-December events when computing gaps so January sessions are not falsely split.",
  "followups": [
   "How would you exclude background autoplay from sessions?",
   "What changes if events arrive late by up to six hours?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium-High"
 },
 {
  "id": "uber-253",
  "company": "uber",
  "title": "ETA error metrics that riders actually feel",
  "role": "ML Engineer",
  "topic": "Classical ML",
  "difficulty": "Easy",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 25,
  "prompt": "An Uber ETA model improves RMSE by 8 percent but rider complaints about late pickups rise. Most trips are short downtown hops, while airport trips are long and rare. Which metrics and slices explain the contradiction, and what loss would you train on?",
  "hints": [
   "RMSE is dominated by large errors on long trips, so improving those can mask worsening typical short-trip error.",
   "Slice by trip length, city, hour, and signed error rather than absolute error alone.",
   "Asymmetric loss can penalize underprediction more than overprediction."
  ],
  "editorial": "Report MAE, median absolute error, p90 absolute error, and signed bias by trip-length bucket, because riders feel relative and directional error. A model can cut RMSE by improving rare long trips while worsening typical short-trip bias. Train with quantile or asymmetric Huber loss if underprediction is costlier, then calibrate by city and hour. Evaluate downstream pickup wait, cancellation, and driver idle time, not ETA error in isolation.",
  "followups": [
   "How would you set the asymmetry ratio from business costs?",
   "Why can optimizing median ETA hurt dispatch decisions?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium-High"
 },
 {
  "id": "uber-254",
  "company": "uber",
  "title": "Surge pricing when supply is the bottleneck",
  "role": "Data Scientist",
  "topic": "Product sense",
  "difficulty": "Easy",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 25,
  "prompt": "In one Uber zone, requests double during rain while available drivers fall 30 percent, and ETAs rise from 4 to 14 minutes. Product asks whether higher surge always improves marketplace health. Explain the tradeoffs and the metrics you would watch in the first hour.",
  "hints": [
   "Surge both rations demand and attracts supply, with different time lags.",
   "Watch completed trips and wait times, not just price or request volume.",
   "Consider rider trust and driver positioning after the surge ends."
  ],
  "editorial": "Higher surge can restore balance by discouraging low-urgency requests and pulling drivers into the zone, but excessive prices destroy trust and leave drivers stranded when demand collapses. Monitor request-to-complete conversion, pickup ETA, driver utilization, cancellation by side, and earnings per online hour. Compare against matched zones or a switchback design because rain confounds naive before-after analysis. The objective is completed trips at acceptable wait and price, not maximum surge revenue.",
  "followups": [
   "How would you cap surge for hospital and airport trips differently?",
   "What signal shows drivers are chasing surge rather than serving demand?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium-High"
 },
 {
  "id": "uber-255",
  "company": "uber",
  "title": "Code nearest available drivers with a heap",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Easy",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 30,
  "prompt": "Given 100,000 Uber drivers with latitude, longitude, and availability, implement a function returning the 10 nearest available drivers to a rider. The function runs in a dispatch service with a 5 millisecond budget. State complexity and what you would change at city scale.",
  "hints": [
   "A bounded heap gives the top 10 without sorting all drivers.",
   "Use squared distance or haversine appropriately and justify the approximation.",
   "At scale, spatial indexing beats scanning every driver."
  ],
  "editorial": "Scanning with a size-10 max-heap is O(n log 10) time and O(10) extra memory, filtering unavailable drivers before distance computation. Haversine is accurate but costlier, so squared Euclidean on locally projected coordinates is often fine for ranking nearby drivers. At city scale use geohash or S2 cells to retrieve candidates from neighboring cells, expanding rings until the minimum possible distance to any unsearched cell exceeds the current 10th-nearest distance; only then is the top 10 exact. State whether a 100,000-driver scan fits 5 ms in your language/runtime, otherwise the index is required, not optional. Edge cases include ties, drivers exactly at the rider location, and stale availability timestamps.",
  "followups": [
   "How would you incorporate driver heading and road barriers?",
   "What happens when the nearest cell has drivers but all are about to go offline?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "uber-256",
  "company": "uber",
  "title": "Dispatch matching under 2-second decisions",
  "role": "ML Engineer",
  "topic": "Product sense",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Design Uber dispatch for a city with 5,000 requests per minute at peak, where matches must be decided within 2 seconds. Drivers reject 15 percent of offers, and batching requests briefly can improve total pickup time. Cover matching algorithm, state management, and failure handling.",
  "hints": [
   "Compare greedy nearest-driver matching with periodic batch optimization.",
   "Model driver state transitions so one driver is never offered two trips at once.",
   "Include rejection probability and driver preferences in the assignment cost."
  ],
  "editorial": "Collect requests in batches of at most ~1 second so batching plus optimisation plus offer delivery stays inside the 2-second decision deadline, build a sparse bipartite graph using spatial indexing, and solve min-cost matching with cost combining pickup ETA, rejection risk, and fairness terms. Driver state lives in a strongly consistent store with atomic transitions from available to offered to assigned, plus offer expiry timers. Rejected or timed-out offers re-enter the next batch with updated costs. Fall back to greedy matching if the optimizer misses its deadline, and log batch composition for offline policy simulation.",
  "followups": [
   "How would you prevent starvation of riders in low-density areas?",
   "What changes for scheduled airport pickups versus on-demand trips?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium-High"
 },
 {
  "id": "uber-257",
  "company": "uber",
  "title": "Geo experiments with drivers crossing boundaries",
  "role": "Data Scientist",
  "topic": "Experimentation",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Uber tests a driver incentive in half a city's zones, but drivers cross zone boundaries and riders near borders get treated supply. Completed trips rise 3 percent in treated zones and 1 percent in control zones. How do you design and analyze this experiment credibly?",
  "hints": [
   "Interference travels through driver movement, so zone-level contrasts understate total effect.",
   "Switchback designs randomize time blocks for the whole market.",
   "Define exposure by where drivers actually worked, not only home zone."
  ],
  "editorial": "Use switchback randomization over time blocks for the entire city, with washout periods, when supply interference is strong. Alternatively randomize larger geo clusters with buffer zones and measure cross-boundary driver flows explicitly. Analyze completed trips, wait time, and driver earnings at market level with cluster or time-block robust inference. Report spillover into control zones as part of the effect rather than treating it as noise.",
  "followups": [
   "How long should switchback blocks be relative to driver shift length?",
   "What bias appears if drivers learn the switchback schedule?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium-High"
 },
 {
  "id": "uber-258",
  "company": "uber",
  "title": "Poisson demand and driver staffing for an hour",
  "role": "Data Scientist",
  "topic": "Maths & proof",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 30,
  "prompt": "Uber requests in a zone arrive as a Poisson process at 120 per hour, and each trip occupies a driver for 20 minutes on average. How many drivers are needed so utilization stays near 80 percent, and why does average-based staffing still produce long waits?",
  "hints": [
   "Use Little's law to get average busy drivers from arrival rate and service time.",
   "Utilization equals busy drivers divided by total drivers.",
   "Queueing delay grows nonlinearly as utilization approaches one."
  ],
  "editorial": "Little's law gives average busy drivers as 120 per hour times one-third hour, equal to 40 drivers. At 80 percent utilization you need about 50 drivers online in the zone. Waits still spike because Poisson arrivals bunch and service times vary, so queue length depends on variability, not only means. Staffing should target a service level such as p90 pickup wait using queueing approximations or simulation by hour and zone.",
  "followups": [
   "How does batching requests change the queueing calculation?",
   "What if service time is heavy-tailed due to traffic incidents?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "uber-259",
  "company": "uber",
  "title": "Implement gradient descent for fare prediction",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Implement linear regression with gradient descent to predict Uber fare from distance, duration, hour, and surge multiplier. Features arrive on very different scales and 1 percent of fares are extreme outliers from data errors. Include standardization, a robust loss option, and a convergence check.",
  "hints": [
   "Standardize features using training statistics only.",
   "Huber loss limits outlier influence while staying smooth near zero.",
   "Track loss change or gradient norm for stopping."
  ],
  "editorial": "Standardize each feature, initialize weights at zero, and iterate w minus learning rate times gradient of mean Huber loss. Huber gradient clips residual influence beyond delta, protecting against erroneous fares. Use a learning-rate schedule or line search and stop when relative loss improvement falls below a tolerance. Report coefficients back on original scales and validate on a time-based split so future surge patterns do not leak into training. Back-transform slopes as w_j/σ_j and intercept as b − Σ w_j·μ_j/σ_j; state Huber delta in fare units (or as a multiple of residual scale) since it sets where outlier clipping begins.",
  "followups": [
   "How would you add L2 regularization and choose its strength?",
   "Why might closed-form least squares fail with collinear distance and duration?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "uber-260",
  "company": "uber",
  "title": "Fraud model leaks the future through trip status",
  "role": "Applied Scientist",
  "topic": "Production ML",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "An Uber fraud model shows 0.99 AUC offline but catches almost no fraud in production. Features include trip completion status, final fare, and support ticket count within 7 days. Diagnose the failure and rebuild the training and evaluation pipeline.",
  "hints": [
   "Ask what is known at decision time for each feature.",
   "Offline labels may be defined using the same future signals as features.",
   "Use point-in-time correct joins and time-based splits."
  ],
  "editorial": "This is target leakage because completion status, final fare, and later support tickets are unavailable when the fraud decision is made. Rebuild features with point-in-time joins as of authorization time and define labels from confirmed fraud after a fixed maturity window. Evaluate with time-based splits and delayed-label handling, reporting precision at the operational review capacity. Add feature contracts with availability timestamps so leakage is caught in review rather than after launch.",
  "followups": [
   "How do you train when fraud labels take 30 days to mature?",
   "What online metric warns you before labels arrive?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium-High"
 },
 {
  "id": "uber-261",
  "company": "uber",
  "title": "Real-time pricing and fraud checks at 50k requests per minute",
  "role": "ML Engineer",
  "topic": "Production ML",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 50,
  "prompt": "Design Uber systems that price trips and score fraud risk for 50,000 requests per minute globally, with 100 millisecond p99 added latency. Models update hourly, features include driver supply by zone and account history, and a bad pricing deploy must roll back in under 5 minutes. Cover serving, feature freshness, and safety controls.",
  "hints": [
   "Separate fast request features from precomputed zone and account aggregates.",
   "Version models and features together so rollback is atomic.",
   "Define degraded behavior when supply features are stale."
  ],
  "editorial": "Serve compact models behind regional endpoints with precomputed zone supply aggregates refreshed in seconds and account features from a low-latency store. Feature and model versions are pinned per request and logged, enabling shadow scoring and instant rollback to the prior bundle. Guardrails clamp price multipliers, reject impossible feature values, and fall back to last-known-good zone state with staleness flags. Fraud scoring runs in parallel with pricing so latency is max rather than sum, with timeouts defaulting to step-up verification for high-value trips.",
  "followups": [
   "How would you canary a pricing model without creating rider-visible price cliffs?",
   "What consistency do you need between quoted and charged price?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "uber-262",
  "company": "uber",
  "title": "Driver incentives and marketplace equilibrium",
  "role": "Applied Scientist",
  "topic": "Product sense",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Uber offers drivers a bonus for completing 20 trips in a weekend, and treated drivers complete 12 percent more trips. Total city trips rise only 2 percent while non-treated driver earnings fall. Estimate the true incremental effect and decide whether the bonus is worth its cost.",
  "hints": [
   "Separate incremental trips from trips shifted across drivers and across time.",
   "Measure market-level outcomes, not only treated-driver outcomes.",
   "Cost per incremental completed trip is the decision metric."
  ],
  "editorial": "The treated-driver lift mixes genuine supply creation with substitution from untreated drivers and pulled-forward trips. Estimate market-level incremental trips using geo or switchback randomization, then divide total bonus cost by incremental trips and compare with contribution margin per trip. Track driver retention and future online hours because a bonus can pay off through supply persistence. If earnings cannibalization drives untreated drivers offline later, the long-run effect can be negative despite a strong treated lift.",
  "followups": [
   "How would you target bonuses to drivers most likely to add supply?",
   "What design separates time-shifting from new supply?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "uber-263",
  "company": "uber",
  "title": "LLM support agent that must not invent refunds",
  "role": "AI Engineer",
  "topic": "Evals",
  "difficulty": "Hard",
  "type": "Fundamentals",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "Uber pilots an LLM support agent for trip issues, where it may explain policies but only a rules engine can issue refunds above 10 dollars. Offline helpfulness scores are high, yet 2 percent of sampled chats promise refunds the system cannot grant. Design evaluation and controls for launch.",
  "hints": [
   "Evaluate policy compliance and action correctness separately from tone and helpfulness.",
   "Use adversarial cases where riders pressure the agent for exceptions.",
   "Constrain generation with retrieved policy text and tool-call validation."
  ],
  "editorial": "Build an eval set stratified by issue type, refund amount, language, and adversarial pressure, scoring factual policy grounding, promised action, and actual tool execution separately. The agent should retrieve policy passages, cite internal rule identifiers in logs, and pass any monetary action through deterministic validation before replying. Launch gates should require near-zero unauthorized promises on high-severity slices, with human review sampling in production. Helpfulness gains never offset a compliance failure because each false promise creates support cost and trust damage.",
  "followups": [
   "How would you evaluate the agent in languages with little labeled data?",
   "What should the agent do when retrieved policies conflict?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "uber-264",
  "company": "uber",
  "title": "SQL driver session gaps and idle time",
  "role": "Data Scientist",
  "topic": "SQL & data",
  "difficulty": "Hard",
  "type": "SQL",
  "recency": "2024–2026",
  "minutes": 40,
  "prompt": "Given Uber driver_events with driver_id, event_time, and event_type in online, trip_start, trip_end, and offline, write SQL for March 2026 online sessions. Return per driver total online minutes, busy minutes between trip_start and trip_end, and idle minutes, handling sessions that cross midnight and missing offline events.",
  "hints": [
   "Pair online and offline events using sessionization or lead and lag logic.",
   "Clip sessions to the March window before aggregating.",
   "Decide a rule for missing offline events and state it explicitly."
  ],
  "editorial": "Sessionize by flagging online events and cumulative-summing per driver, then take session start as the online time and end as the following offline time or a capped last event. Clip start and end to March boundaries so cross-midnight sessions allocate minutes correctly. Busy minutes come from trip_start to trip_end pairs within sessions, and idle is online minus busy. Document handling for duplicate online events and missing offline events because those choices move utilization materially. Collapse consecutive online events into one session start and ignore offline events with no open session; pair each trip_start with the next trip_end for that driver, clip busy intervals to the session and to March, merge overlapping busy intervals before summing, and treat negative idle as a data-quality error to report, not silently floor.",
  "followups": [
   "How would you allocate a session spanning two incentive zones?",
   "What late-arriving events would force restatement of driver pay?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "airbnb-265",
  "company": "airbnb",
  "title": "Why NDCG beats accuracy for listing search",
  "role": "ML Engineer",
  "topic": "Ranking & recsys",
  "difficulty": "Easy",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 25,
  "prompt": "Airbnb search shows 18 listings per page and only the top few get most clicks. A model improves booking classification accuracy but pushes the best listing from rank 1 to rank 6. Explain the right offline ranking metrics and their limits.",
  "hints": [
   "Position matters because examination probability falls with rank.",
   "Graded relevance can reflect click, save, inquiry, and booking differently.",
   "Offline metrics inherit bias from the logging policy."
  ],
  "editorial": "NDCG rewards placing highly relevant listings early with a logarithmic position discount, matching how guests scan results. Use graded labels such as booking above inquiry above save above click, and report NDCG at 5 and 18 plus recall of booked listings. These metrics are biased by historical exposure, so pair them with interleaving or online experiments measuring bookings per search. Accuracy over all listings is misleading because most listings are irrelevant and easy negatives dominate.",
  "followups": [
   "How would you weight a booking versus a save in graded relevance?",
   "When would MAP be preferable to NDCG here?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium-High"
 },
 {
  "id": "airbnb-266",
  "company": "airbnb",
  "title": "Smart pricing that hosts actually trust",
  "role": "Data Scientist",
  "topic": "Product sense",
  "difficulty": "Easy",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 25,
  "prompt": "Airbnb suggests nightly prices to hosts, and hosts who accept suggestions book 10 percent more nights but earn 4 percent less revenue per night. Acceptance is voluntary and higher for new hosts. How do you judge whether smart pricing creates value?",
  "hints": [
   "Voluntary acceptance creates selection bias in host comparisons.",
   "Revenue per available night combines occupancy and price.",
   "New and experienced hosts may need different objectives and explanations."
  ],
  "editorial": "Compare randomized encouragement or suggestion exposure rather than accepters versus non-accepters, because motivated new hosts self-select. Primary metrics should be revenue per available night, occupancy, host retention, and guest conversion, segmented by host experience and market tightness. Lower nightly price can still win if occupancy and repeat hosting rise enough. Explanations showing comparable listings and demand signals matter because trust determines whether good suggestions are used. Report the intention-to-treat effect of showing the suggestion as primary; estimate the effect of acceptance only via encouragement as an instrument, stating the exclusion/monotonicity assumptions.",
  "followups": [
   "How would you price for a one-night gap between bookings?",
   "What guardrail prevents a race to the bottom in a neighborhood?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "airbnb-267",
  "company": "airbnb",
  "title": "Implement NDCG for search results",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Easy",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 30,
  "prompt": "Implement NDCG at k for Airbnb search given relevance grades for returned listings. Grades range from 0 for no interaction to 3 for booking, and some queries have no relevant listings. Return 0 for those queries and state complexity. Use gain 2^grade − 1 and discount log2(rank + 1) with 1-indexed ranks.",
  "hints": [
   "DCG discounts gain by log base 2 of rank plus one.",
   "Ideal DCG comes from sorting grades descending.",
   "Handle k larger than the result list."
  ],
  "editorial": "Compute DCG as sum over positions of (2 to the grade minus 1) divided by log2(position plus 1), using 1-indexed positions. IDCG applies the same formula to grades sorted descending, truncated at k. NDCG is DCG divided by IDCG, defined as 0 when IDCG is 0. Complexity is O(n log n) due to sorting for the ideal ranking, or O(n log k) with a bounded heap.",
  "followups": [
   "How would you aggregate NDCG across queries with different intent?",
   "What changes if relevance grades are predicted probabilities?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium-High"
 },
 {
  "id": "airbnb-268",
  "company": "airbnb",
  "title": "Search ranking with dates, price, and availability",
  "role": "Applied Scientist",
  "topic": "Ranking & recsys",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Design Airbnb search ranking for a city with 200,000 listings, where guests filter by dates, guests, and price, and availability changes every minute. Ranking must return in 150 milliseconds and balance guest booking probability with host exposure fairness. Cover retrieval, features, and re-ranking.",
  "hints": [
   "Hard filters such as availability and capacity should apply before expensive scoring.",
   "Precompute listing embeddings and static quality features; fetch dynamic price and availability separately.",
   "Fairness constraints belong in re-ranking, not only in the model loss."
  ],
  "editorial": "Retrieve candidates through geo and filter indexes, then score a few thousand listings with guest, listing, trip, price-competitiveness, and availability features. A re-ranker applies diversity, new-host exposure, and duplicate-property constraints while preserving predicted booking value. Dynamic availability and price come from a fresh cache with version checks at booking time to avoid stale promises. Log impressions with position and candidate context for unbiased learning, and monitor booking rate plus host concentration metrics.",
  "followups": [
   "How would you rank flexible-date searches differently?",
   "What happens when a guest searches a sold-out event weekend?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium-High"
 },
 {
  "id": "airbnb-269",
  "company": "airbnb",
  "title": "Marketplace experiments where guests and hosts interfere",
  "role": "Data Scientist",
  "topic": "Experimentation",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Airbnb tests a ranking change randomized by guest, but treated guests book listings that control guests would have booked, especially in a city with 95 percent weekend occupancy. Booking per guest rises 2 percent in treatment. How do you estimate the market-level effect?",
  "hints": [
   "Scarce inventory means one guest's booking removes another guest's option.",
   "Geo or time-based randomization captures total market outcomes.",
   "Measure host revenue and guest success together."
  ],
  "editorial": "Guest-level randomization overstates gains when inventory is scarce because treatment partly steals bookings from control. Randomize by market or use switchbacks over time, measuring total bookings, revenue per available night, search success, and cancellation. In low-occupancy markets guest randomization may be acceptable, so stratify analysis by supply tightness. The launch decision should use market-level incremental bookings, not treated-guest lift alone.",
  "followups": [
   "How would you choose market clusters with minimal cross-shopping?",
   "What washout is needed after a ranking switchback?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium-High"
 },
 {
  "id": "airbnb-270",
  "company": "airbnb",
  "title": "Calibrating booking probability for ranking",
  "role": "Applied Scientist",
  "topic": "Maths & proof",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 30,
  "prompt": "An Airbnb model predicts booking probability for search impressions, but listings predicted at 10 percent actually book 6 percent of the time. Ranking order is good, yet pricing and availability decisions use the raw probabilities. How do you diagnose and fix calibration without hurting ranking?",
  "hints": [
   "Plot predicted versus observed rates in buckets by segment.",
   "Platt scaling and isotonic regression differ in flexibility and data needs.",
   "Platt scaling with positive slope preserves strict ranking; isotonic regression can collapse scores into ties."
  ],
  "editorial": "Check calibration curves overall and by market, lead time, price band, and guest type, because aggregate calibration can hide segment miscalibration. Fit Platt scaling for smooth correction with little data or isotonic regression when many labeled impressions exist, always on a held-out time period. Platt scaling with positive slope preserves strict ranking; isotonic regression preserves weak order but can create ties, so check tie rates where ranking uses the calibrated scores. This fixes the probability levels used downstream. Recheck after recalibration with Brier score and expected calibration error, and monitor drift as seasonality shifts base rates.",
  "followups": [
   "Why can a well-ranked model still be badly calibrated?",
   "How would you calibrate separately for new listings with little data?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "airbnb-271",
  "company": "airbnb",
  "title": "Code cosine retrieval with negative sampling",
  "role": "ML Engineer",
  "topic": "ML coding",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Implement a training step for Airbnb listing embeddings where a guest query vector should score a booked listing above 50 sampled negatives. Use cosine similarity with temperature scaling and return the loss and gradients conceptually or in code. Negatives must exclude listings unavailable for the guest's dates.",
  "hints": [
   "Normalize vectors before cosine similarity.",
   "Temperature controls how sharply the softmax concentrates.",
   "Filter negatives by availability and hard constraints before sampling."
  ],
  "editorial": "Normalize query and listing vectors, compute logits as cosine similarity divided by temperature, and apply cross-entropy with the booked listing as the positive class. Gradients push the query toward the positive and away from negatives in proportion to softmax probabilities. Sample negatives from eligible listings, mixing random negatives with hard negatives from the same city and price band. Exclude unavailable or already-booked listings from negatives to avoid teaching the model false distinctions.",
  "followups": [
   "How would you mine hard negatives without popularity bias?",
   "What temperature would you try first and how would you tune it?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "airbnb-272",
  "company": "airbnb",
  "title": "Listing photo quality model drifts after a camera trend",
  "role": "ML Engineer",
  "topic": "Production ML",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Airbnb's photo quality model starts rejecting bright, wide-angle host photos after a phone camera update changes image statistics. Rejection rate rises from 3 to 9 percent in one month while guest complaints about photos stay flat. Diagnose and fix the production system.",
  "hints": [
   "Check input distribution shift by device, region, and image metadata.",
   "Human labels may encode old aesthetic preferences rather than guest outcomes.",
   "Shadow-score a recalibrated model before changing thresholds."
  ],
  "editorial": "Compare feature and score distributions by upload source and time, and audit rejected photos with human raters blind to model score. If guest outcomes are unchanged, the model is reacting to covariate shift or stale label definitions rather than real quality loss. Recalibrate thresholds per segment as a stopgap, then retrain with recent labeled data and outcome-linked labels such as booking conversion conditional on exposure. Add drift monitors on score quantiles and rejection rate by device family with alert thresholds. If outcome-linked labels are used, adjust for price/location/listing-quality confounders or use randomized photo-display variation; raw conversion conditional on exposure is not a clean photo-quality label.",
  "followups": [
   "How would you label photo quality without amplifying aesthetic bias?",
   "When should a human review override the model?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "airbnb-273",
  "company": "airbnb",
  "title": "Global search during a major event weekend",
  "role": "ML Engineer",
  "topic": "Production ML",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 50,
  "prompt": "Design Airbnb search for a city hosting an event that triples searches for one weekend, with most central listings sold out. The system must suggest nearby areas and flexible dates without showing unavailable homes, under 200 millisecond p95 latency. Cover capacity, caching, and ranking objectives under scarcity.",
  "hints": [
   "Precompute event demand forecasts and nearby-area substitution graphs.",
   "Availability must be checked close to display time for scarce inventory.",
   "Under scarcity, search success matters more than click-through."
  ],
  "editorial": "Forecast demand by neighborhood and date, pre-warm caches, and expand retrieval to substitute areas with travel-time features when central supply is exhausted. Ranking should optimize probability of a successful booking, penalizing listings likely to be unavailable or far above budget. Availability reads need short cache TTLs and version checks for scarce listings, while static listing features cache aggressively. Load shedding can simplify personalization before it touches availability correctness, and flexible-date suggestions should show real price and availability differences.",
  "followups": [
   "How would you prevent price gouging signals from dominating ranking?",
   "What would you cache differently for logged-in versus anonymous guests?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "airbnb-274",
  "company": "airbnb",
  "title": "Host incentive causal effect on new supply",
  "role": "Applied Scientist",
  "topic": "Product sense",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2024–2026",
  "minutes": 45,
  "prompt": "Airbnb offers a 500 dollar bonus to new hosts who complete three stays in 90 days, and signups rise 20 percent in eligible cities. Many new listings are in already saturated neighborhoods and churn after the bonus. Estimate incremental quality supply and decide on rollout.",
  "hints": [
   "Signups are not supply; completed stays and retained listings matter.",
   "Compare eligible and ineligible cities with pre-trend checks.",
   "Segment by neighborhood saturation and listing quality."
  ],
  "editorial": "Use difference-in-differences or synthetic control across cities, verifying parallel pre-trends in host signups and booked nights. Define incremental quality supply as retained listings with completed stays and acceptable ratings after the bonus window, not raw signups. Cost per incremental retained listing should be compared with guest-side value in supply-constrained markets. If gains concentrate in saturated areas and churn spikes after payout, target eligibility to undersupplied neighborhoods and dates instead of rolling out broadly.",
  "followups": [
   "How would you detect hosts creating duplicate listings for bonuses?",
   "What outcome window balances speed and retention measurement?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "airbnb-275",
  "company": "airbnb",
  "title": "Evaluating an LLM trip-planning assistant",
  "role": "AI Engineer",
  "topic": "Evals",
  "difficulty": "Hard",
  "type": "Fundamentals",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "Airbnb tests an LLM assistant that suggests neighborhoods and itineraries, with access to listing search tools. It sometimes recommends sold-out areas, invents amenities, and gives generic advice for accessibility needs. Design an evaluation suite and launch criteria.",
  "hints": [
   "Separate grounding, tool-use correctness, and advice quality in scoring.",
   "Include accessibility, budget, and family constraints as explicit test slices.",
   "Check whether recommended listings exist and match stated filters."
  ],
  "editorial": "Build scenario-based evals covering budget, accessibility, family, work-trip, and event cases, scoring constraint satisfaction, factual grounding against tool outputs, and itinerary coherence. Automated checks verify that mentioned listings exist, prices match search results, and amenities come from structured data. Human raters judge usefulness and local specificity on a sampled subset, with disagreement analysis for ambiguous cases. Launch requires high constraint-satisfaction on accessibility and budget slices, not only a strong average helpfulness score.",
  "followups": [
   "How would you evaluate advice freshness for seasonal events?",
   "What should the assistant do when no listing meets all constraints?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "airbnb-276",
  "company": "airbnb",
  "title": "SQL search-to-book funnel with overlapping stays",
  "role": "Data Scientist",
  "topic": "SQL & data",
  "difficulty": "Hard",
  "type": "SQL",
  "recency": "2024–2026",
  "minutes": 40,
  "prompt": "Given Airbnb searches with guest_id, search_time, city, and checkin and checkout dates, plus bookings with guest_id, booking_time, city, and stay dates, write SQL for February 2026 search-to-book conversion. A booking counts if it occurs within 7 days after a search for the same city with overlapping stay dates, counting each guest once per city.",
  "hints": [
   "Join on guest and city, then apply time-window and date-overlap conditions.",
   "Overlap means search checkin before booking checkout and booking checkin before search checkout.",
   "Count distinct guests per city for searchers and converters, keeping one row per search until the join."
  ],
  "editorial": "Keep one row per search, left join bookings on guest and city with booking_time in [search_time, search_time + 7 days] and overlapping stay dates (search.checkin < booking.checkout AND booking.checkin < search.checkout), then aggregate COUNT(DISTINCT guest_id) for searchers and converters per city. Define February by search_time in a stated timezone, allowing qualifying bookings in early March.",
  "followups": [
   "How would you attribute a booking after searches in two nearby cities?",
   "What index or partitioning helps this join at scale?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "openai-277",
  "company": "openai",
  "title": "Perplexity improves but task success falls",
  "role": "Research Engineer",
  "topic": "Evals",
  "difficulty": "Easy",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 25,
  "prompt": "An OpenAI model checkpoint lowers perplexity on held-out text but scores worse on coding and instruction-following evals. Training data mix changed to include more web text and less code. Explain the discrepancy and what you would check before choosing a checkpoint.",
  "hints": [
   "Perplexity measures next-token fit on a distribution, not task utility.",
   "Data mix shifts can trade capabilities against each other.",
   "Eval contamination and format sensitivity can distort comparisons."
  ],
  "editorial": "Perplexity rewards modeling the held-out text distribution, which may drift from the capabilities users need. Compare checkpoints on stratified capability evals, human preference samples, and safety suites, checking prompt-format sensitivity and contamination. Inspect data-mix changes and per-domain loss to see whether code and instruction data were diluted. Choose the checkpoint by a weighted product objective with minimum thresholds per capability, not by a single loss number.",
  "followups": [
   "How would you weight coding versus general chat in checkpoint selection?",
   "What eval would detect memorization masquerading as capability?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium-High"
 },
 {
  "id": "openai-278",
  "company": "openai",
  "title": "API abuse detection without blocking developers",
  "role": "Applied Scientist",
  "topic": "Production ML",
  "difficulty": "Easy",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 25,
  "prompt": "OpenAI sees API traffic spike 5 times from a small set of new accounts, mixing legitimate launch traffic with credential-stuffing abuse. Blocking aggressively would break paying developers. How do you design detection and response tiers?",
  "hints": [
   "Separate account, key, IP, and behavior signals rather than one threshold.",
   "Use graduated responses such as rate limits and step-up verification.",
   "Measure false-positive cost on legitimate developers explicitly."
  ],
  "editorial": "Score risk from account age, key creation patterns, request entropy, error rates, and network signals, then apply graduated actions from monitoring to rate limiting to key suspension. Legitimate launches usually show coherent application traffic and successful payments, while abuse shows high failure rates and distributed credential testing. Evaluate precision at each action tier using confirmed abuse labels and developer appeals. Fast appeal and allowlisting paths are part of the system, not an afterthought.",
  "followups": [
   "How would you handle a compromised key from a large enterprise customer?",
   "What signal distinguishes scraping from a popular new app?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "openai-279",
  "company": "openai",
  "title": "Implement top-p sampling correctly",
  "role": "AI Engineer",
  "topic": "ML coding",
  "difficulty": "Easy",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 30,
  "prompt": "Implement top-p nucleus sampling for an OpenAI-style text generator given logits, temperature, and p equal to 0.9. Handle temperature near zero, numerical stability, and tokens with equal probabilities. Return a sampled token index using a provided random generator.",
  "hints": [
   "Apply temperature before softmax, with a greedy path for very low temperature.",
   "Sort probabilities descending and keep the smallest set reaching cumulative p.",
   "Renormalize the kept probabilities before sampling."
  ],
  "editorial": "Divide logits by temperature, subtract the max for stability, and compute softmax probabilities. Sort descending, keep tokens until cumulative probability reaches p, always keeping at least the top token, then renormalize and sample. Temperature near zero should short-circuit to argmax to avoid overflow. Complexity is O(v log v) for vocabulary size v, reducible with partial selection if latency matters. Sort with a stated deterministic tie-break (e.g. lower token index first) and note that tied tokens at the cumulative-p boundary are included/excluded by that rule, which defines the distribution being sampled.",
  "followups": [
   "How do top-k and top-p interact when both are set?",
   "Why can temperature scaling change calibration of token probabilities?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium-High"
 },
 {
  "id": "openai-280",
  "company": "openai",
  "title": "Evaluation platform for weekly model releases",
  "role": "ML Engineer",
  "topic": "Evals",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Design an OpenAI evaluation platform running 200 eval suites against weekly model candidates, mixing automated graders, LLM judges, and human review. Results must be comparable across months despite prompt and grader changes. Cover versioning, contamination control, and statistical reporting.",
  "hints": [
   "Version datasets, prompts, graders, and decoding settings as one eval bundle.",
   "Keep a frozen anchor set for longitudinal comparability.",
   "Report confidence intervals, not only point scores."
  ],
  "editorial": "Each run pins model, dataset, prompt template, grader, and decoding parameters, storing raw outputs for regrading when judges improve. A frozen anchor suite supports trend comparison, while rotating private suites reduce contamination and overfitting. LLM judges are calibrated against human labels per task family, with disagreement sampling routed to reviewers. Reports show per-slice scores with bootstrap confidence intervals and regression alerts against the current production model.",
  "followups": [
   "How would you detect eval leakage into training data?",
   "When should a human grade override an LLM judge?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-281",
  "company": "openai",
  "title": "Training loss spikes at step 40,000",
  "role": "Research Engineer",
  "topic": "Debugging",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "An OpenAI training run shows loss spiking from 1.8 to 3.5 at step 40,000, recovering partially after 500 steps but never reaching the prior trend. Gradient norm spiked first, and a new data shard entered at step 39,800. Walk through diagnosis and whether to roll back.",
  "hints": [
   "Correlate the spike with data shard, learning-rate schedule, and hardware events.",
   "Inspect the highest-loss batches for corrupted or duplicated data.",
   "Compare checkpoint quality before and after the spike on evals."
  ],
  "editorial": "Check gradient norms, optimizer state, learning-rate schedule, loss by data domain, and the new shard for corruption, duplication, or format errors. Evaluate checkpoints before and after the spike because recovered loss can hide capability damage. If the shard is bad, roll back to the pre-spike checkpoint, fix data, and resume with gradient clipping verified. If it is an optimizer instability, consider lower peak learning rate or tighter clipping, and record the incident in run metadata.",
  "followups": [
   "How would you distinguish a bad shard from a hardware bit flip?",
   "What automatic guardrail should pause training during a spike?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium-High"
 },
 {
  "id": "openai-282",
  "company": "openai",
  "title": "Attention scaling and KL divergence intuition",
  "role": "Research Engineer",
  "topic": "Maths & proof",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 30,
  "prompt": "Explain why transformer attention divides query-key dot products by the square root of head dimension, using variance reasoning. Then explain what KL divergence penalizes when aligning a policy model to a reference model in RLHF. Connect both to keeping distributions from becoming too sharp.",
  "hints": [
   "Assume query and key components are independent with unit variance.",
   "Variance of a sum of d products grows with d.",
   "KL divergence is asymmetric and penalizes probability mass where the reference is low."
  ],
  "editorial": "If query and key components are independent with mean zero and unit variance, each product has variance 1 and the dot product over d dimensions has variance d, so dividing by square root of d restores unit variance. Without scaling, softmax saturates and gradients vanish for large head dimensions. In RLHF, KL from policy to reference penalizes placing mass where the reference assigns low probability, keeping the policy from drifting into degenerate reward-hacking text. Both mechanisms control sharpness, one in attention logits and one in the output distribution.",
  "followups": [
   "What changes if queries and keys are correlated after training?",
   "Why choose KL direction policy-to-reference rather than the reverse?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium-High"
 },
 {
  "id": "openai-283",
  "company": "openai",
  "title": "Implement cross-entropy with label smoothing",
  "role": "AI Engineer",
  "topic": "ML coding",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2024–2026",
  "minutes": 35,
  "prompt": "Implement cross-entropy loss with label smoothing epsilon equal to 0.1 for OpenAI model training, given logits for a batch and integer targets. Handle large logits stably and return mean loss. Explain how smoothing changes gradients for confident predictions. Use smoothed target 1 − ε + ε/K on the true class and ε/K on every other class.",
  "hints": [
   "Use log-softmax with max subtraction for stability.",
   "Smoothed target is 1 − ε + ε/K on the true class and ε/K on every other class.",
   "Gradient equals predicted probability minus smoothed target."
  ],
  "editorial": "Compute log probabilities via log-softmax after subtracting per-row maxima, then loss is negative sum of smoothed target times log probability, averaged over the batch. The gradient with respect to logits is predicted probability minus smoothed target, divided by batch size. Label smoothing discourages infinite logits and prevents the model from driving true-class probability to exactly one; whether it improves calibration is empirical and must be checked on held-out data, since it can worsen NLL. Test with uniform logits, extreme logits, and epsilon equal to zero recovering standard cross-entropy.",
  "followups": [
   "When would label smoothing hurt a classification task?",
   "How does smoothing interact with perplexity reporting?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "openai-284",
  "company": "openai",
  "title": "Content classifier thresholds across languages",
  "role": "Applied Scientist",
  "topic": "Classical ML",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "OpenAI's safety classifier has 95 percent precision in English but 70 percent in a lower-resource language, while recall is similar. A single global threshold triggers user warnings. How do you set thresholds and improve the weaker language without hiding the problem?",
  "hints": [
   "Precision differences may reflect base rates, label quality, or feature quality.",
   "Per-language calibration and thresholds can equalize user impact.",
   "Collect targeted labeled data where errors concentrate."
  ],
  "editorial": "Audit labels and error types per language, check calibration curves, and separate base-rate effects from model quality. Set thresholds to meet a precision floor per language for user-facing actions, accepting recall tradeoffs explicitly rather than hiding them in a global average. Improve data through native-speaker labeling of hard cases, multilingual augmentation, and dialect coverage. Report metrics per language in launch reviews so aggregate gains cannot mask a weak slice.",
  "followups": [
   "How would you handle code-switching between languages in one message?",
   "What appeal data would you use without creating feedback bias?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-285",
  "company": "openai",
  "title": "Inference routing across model sizes",
  "role": "ML Engineer",
  "topic": "Production ML",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 50,
  "prompt": "Design OpenAI inference routing that sends each API request to a small, medium, or large model based on predicted difficulty, with p95 latency under 2 seconds for chat and strict quality floors for coding requests. Traffic is 100,000 requests per minute with bursty enterprise peaks. Cover router training, fallback, and cost-quality evaluation.",
  "hints": [
   "The router predicts quality gain from the large model, not just request category.",
   "Fallback must trigger on timeout, low confidence, or quality-check failure.",
   "Evaluate cost per successful task rather than cost per token alone."
  ],
  "editorial": "Train a router on request features to predict the quality difference between model tiers, using offline evals and logged outcomes with careful selection-bias control. Route to the smallest model whose predicted quality meets the task floor, escalating on uncertainty, tool-use complexity, or failed self-checks. Capacity planning reserves headroom for enterprise bursts and sheds to smaller models only where quality floors allow. Measure cost per successful task, latency percentiles, and escalation rate by customer segment.",
  "followups": [
   "How would you stop the router from learning customer identity as a quality signal?",
   "What happens when the large model tier is capacity-constrained?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-286",
  "company": "openai",
  "title": "RLHF preference data that teaches verbosity",
  "role": "Research Engineer",
  "topic": "Evals",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "After RLHF, an OpenAI model gives longer answers and wins human preference 58 percent of the time, but task accuracy is flat and users complain about rambling. Preference labels came from raters shown pairs without length controls. Diagnose reward hacking and redesign data collection and evaluation.",
  "hints": [
   "Length can be a spurious correlate of perceived quality in pairwise labels.",
   "Control or stratify by length when estimating preference.",
   "Measure task success and user effort separately from preference win rate."
  ],
  "editorial": "The reward model likely learned length as a proxy for quality because raters favored detailed answers, so the policy exploits verbosity. Re-collect preferences with length-matched pairs, explicit conciseness instructions, and rater training that separates completeness from padding. Evaluate with length-controlled win rate, task accuracy, and time-to-answer user studies. Add a length penalty or KL constraint tuned so quality gains persist without unbounded growth in tokens.",
  "followups": [
   "How would you detect reward hacking in code answers specifically?",
   "What preference interface reduces position and length bias together?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium-High"
 },
 {
  "id": "openai-287",
  "company": "openai",
  "title": "Gradient noise, batch size, and distributed training",
  "role": "Research Engineer",
  "topic": "Debugging",
  "difficulty": "Hard",
  "type": "Fundamentals",
  "recency": "2024–2026",
  "minutes": 40,
  "prompt": "An OpenAI team doubles global batch size to use more GPUs, keeps learning rate fixed, and final eval quality worsens despite smoother training loss. Explain gradient noise scale, learning-rate scaling rules, and how you would run a controlled comparison.",
  "hints": [
   "Larger batches reduce gradient noise, which can change generalization and optimal learning rate.",
   "Linear scaling rules are heuristics with warmup and stability limits.",
   "Compare at fixed tokens and fixed compute separately."
  ],
  "editorial": "Gradient noise scale estimates the batch size beyond which larger batches give diminishing returns, because gradient variance falls as one over batch size. Doubling batch size at fixed learning rate halves update count per token and reduces noise, often requiring higher learning rate with warmup to match quality. Run controlled comparisons at fixed token budget and fixed compute, sweeping learning rate for each batch size. Judge by downstream evals, not training loss smoothness, since smoother loss can accompany worse generalization.",
  "followups": [
   "How does gradient clipping interact with large-batch training?",
   "What symptom suggests stale gradients in asynchronous training?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "openai-288",
  "company": "openai",
  "title": "SQL API cohort retention and token cost",
  "role": "Data Scientist",
  "topic": "SQL & data",
  "difficulty": "Hard",
  "type": "SQL",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "Given OpenAI api_usage with account_id, usage_date, model, input_tokens, and output_tokens, plus accounts with account_id and signup_date, write SQL for weekly signup cohorts in Q1 2026. Return cohort week, accounts, percent active in week 4 after signup, and median total tokens per active account in week 4. Use PostgreSQL. Week offset is floor((usage_date − signup_date)/7), so week 4 is days 28–34 after signup; cohort week starts on Monday (date_trunc('week', signup_date)); median is percentile_cont(0.5) over per-account week-4 token totals.",
  "hints": [
   "Define cohort week from signup_date and week offset from usage_date difference.",
   "Week 4 activity needs distinct accounts, not request counts.",
   "Median tokens per account requires aggregating per account before the median."
  ],
  "editorial": "Truncate signup_date to week for cohorts and compute week offset as floor of days between usage_date and signup_date divided by 7. Aggregate tokens per account for offset equal to 4, then join back to cohort account counts. Retention is distinct week-4 active accounts divided by cohort accounts, and median tokens uses a percentile aggregate over per-account totals. Handle accounts signing up late in Q1 whose week 4 is incomplete by flagging or excluding immature cohorts.",
  "followups": [
   "How would you separate free-tier experimentation from paying retention?",
   "What changes if usage events arrive with duplicate request identifiers?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "company": "anthropic",
  "confidence": "Medium-High",
  "difficulty": "Easy",
  "editorial": "Perplexity is exp(mean negative log likelihood), so a drop from 8.4 to 8.1 is about a 0.036 nat per token improvement, which can come from style, whitespace, or common words. Task quality depends on a small set of branching tokens and on sampled completions, not teacher-forced likelihood. Slice loss by domain and token type, run execution-based coding tests, and power the preference study for a 2% effect. Ship only if task metrics and safety slices do not regress.",
  "followups": [
   "How would temperature change the relationship between perplexity and sampled quality?",
   "The preference study is already paired by prompt — what variance-reduction or sequential design would reach the same power with fewer ratings?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Perplexity averages log probability over every token, including easy formatting tokens that barely affect perceived quality.",
   "Check whether gains concentrate on frequent tokens or specific domains rather than on decision-critical tokens in code.",
   "Human preference at 50.5% on 2,000 pairs has a standard error near 1.1%, so it is also statistically weak evidence."
  ],
  "id": "anthropic-289",
  "minutes": 20,
  "prompt": "A new Claude checkpoint lowers held-out perplexity from 8.4 to 8.1 on web text, yet blind human preference on 2,000 coding prompts is 50.5% versus the old model. Explain why both results can be true and what you would measure next before shipping. Assume decoding settings and prompts were identical.",
  "recency": "2024–2026",
  "role": "Research Engineer",
  "title": "Perplexity drop that users do not feel",
  "topic": "Evals",
  "type": "Fundamentals"
 },
 {
  "company": "anthropic",
  "confidence": "Medium-High",
  "difficulty": "Easy",
  "editorial": "Sort probabilities descending, compute cumsum, mask tokens after the crossing point, renormalise the kept mass, and sample with a categorical draw. Complexity is O(V log V) per row due to sorting; argpartition pre-filtering is exact only if the retained top-k probability mass is at least p (otherwise enlarge k and repeat); break probability ties by token index via a stable sort, and treat temperature below a stated epsilon (e.g. 1e-5) as argmax. Test that kept probability mass is at least p and that p=1 recovers the full distribution.",
  "followups": [
   "When is top-k pre-filtering unsafe for exact top-p semantics?",
   "How would you vectorise this across a batch with different nucleus sizes?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Divide logits by temperature, subtract the max for stability, then softmax before sorting descending.",
   "Use cumulative sorted probabilities and keep tokens until cumulative mass first reaches p, always keeping the top token.",
   "For near-zero temperature return argmax directly instead of dividing by a tiny number."
  ],
  "id": "anthropic-290",
  "minutes": 25,
  "prompt": "Implement top-p sampling for a vocabulary of 128,000 where logits arrive as a NumPy array and p=0.92, temperature=0.7. The function runs per generated token for batches of 32 and must avoid a full Python loop over the vocabulary. Handle p=1, temperature approaching 0, and ties deterministically.",
  "recency": "2025–2026",
  "role": "AI Engineer",
  "title": "Implement nucleus sampling with a latency budget",
  "topic": "LLM systems",
  "type": "ML coding"
 },
 {
  "company": "anthropic",
  "confidence": "Medium",
  "difficulty": "Easy",
  "editorial": "Estimate harm prevented per million requests multiplied by severity, against benign task failure cost, churn risk, and workaround behaviour. Inspect false positives by category; targeted allowlists or a second-stage model often recover benign developer use without reopening the harmful slice. Run a shadow evaluation on live traffic samples and a small randomised holdout if policy allows. Decide on net expected harm, with hard floors for severe categories regardless of aggregate utility.",
  "followups": [
   "How do you handle a category where harm is rare but catastrophic?",
   "What if users route around refusals by rephrasing, inflating later harm?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Convert both sides to expected cost per million requests using severity weights, not raw percentages.",
   "Audit a stratified sample of new refusals to see if they cluster in fixable categories like security research.",
   "Look at the ROC trade-off near the current point: a small threshold move may recover most benign traffic."
  ],
  "id": "anthropic-291",
  "minutes": 25,
  "prompt": "A safety classifier threshold change cuts harmful completions in red-team tests by 40% but raises refusals on benign developer prompts from 1.2% to 3.8%. Product wants the change reverted, safety wants it kept. How do you decide, and what data would settle it within one week?",
  "recency": "2024–2026",
  "role": "Applied Scientist",
  "title": "Refusals up, complaints up: which threshold moves",
  "topic": "Evals",
  "type": "Case"
 },
 {
  "company": "anthropic",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Use a task registry with immutable versions, a scheduler that queues by priority and GPU cost, sandboxed executors for code tasks, and stored raw generations for rescoring. Comparability comes from frozen anchor sets and bridge runs when judges change: score old and new judges on the same outputs to estimate offset. Report confidence intervals from task-level bootstrap, not just means. Admission control protects training capacity, with preemption for low-priority sweeps.",
  "followups": [
   "How do you detect eval contamination in a new training mix?",
   "What breaks first if variants grow from 40 to 400 per week?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Version everything: dataset, prompt template, judge model, decoding config, and scoring code, with content hashes.",
   "Separate cheap automated tiers from expensive human tiers and use the cheap tier to gate promotion.",
   "Cache generations keyed by hashes of model checkpoint, full prompt including system prompt, decoding config, tool versions and seed, so rescoring does not require re-inference."
  ],
  "id": "anthropic-292",
  "minutes": 40,
  "prompt": "Design an evaluation platform running 40 model variants weekly across 120 tasks, some needing code execution, some human grading, and some LLM judges. Results must be comparable across months despite prompt and judge updates. Budget is fixed GPU capacity shared with training.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Eval harness for 40 model variants a week",
  "topic": "Evals",
  "type": "System design"
 },
 {
  "company": "anthropic",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Decompose answers into atomic claims and label each as supported, unsupported, or contradicted by its citation using human audits plus an entailment model. Fixes include constrained citation formatting, training with citation supervision, reranking chunks by claim relevance, and a verifier pass that regenerates or drops unsupported claims. Measure citation precision separately from answer accuracy. Budget the verifier explicitly (e.g. p95 ≤300ms measured on production-length answers, with retrieval and generation timed separately) and drop or defer verification if it would breach the 3-second limit.",
  "followups": [
   "How do you evaluate when the correct answer needs synthesis across two documents?",
   "What should the system do when no retrieved chunk supports an answer?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "High recall with wrong citations suggests generation or attribution failure, not retrieval failure.",
   "Score claim-level entailment between each sentence and its cited span with a small verifier model.",
   "Check whether the model cites the first retrieved chunk by position bias rather than relevance."
  ],
  "id": "anthropic-293",
  "minutes": 35,
  "prompt": "An enterprise assistant answers from retrieved documents with citations; factual accuracy is 91% but 18% of citations point to paragraphs that do not support the claim. Retrieval recall@5 is 94%. Where is the failure, and how do you fix and measure it without slowing responses beyond 3 seconds?",
  "recency": "2024–2026",
  "role": "Applied Scientist",
  "title": "Grounded answers that cite the wrong paragraph",
  "topic": "Evals",
  "type": "Case"
 },
 {
  "company": "anthropic",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "DPO directly optimises the implicit reward margin, avoiding reward model training and online generation, so it is cheaper and more stable for a fixed dataset. With 15% flips, plain DPO overfits noise because mislabelled pairs produce large gradients; use label smoothing (finite target margin), tune β on held-out preference accuracy without assuming lower is safer, early stopping, and filtering pairs where a strong judge disagrees. RLHF can exceed the data distribution via exploration but risks reward hacking and needs far more tuning. For two weeks, choose robust DPO with careful validation.",
  "followups": [
   "How does beta trade off alignment strength against capability loss?",
   "When would iterative DPO with fresh on-policy pairs beat one round?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "DPO loss is −log σ(β·margin); a flipped label the model correctly disputes produces gradient magnitude approaching β (not 1) pushing the margin the wrong way.",
   "PPO needs a reward model, value model, and KL control, so more moving parts but online sampling explores new responses.",
   "Label smoothing moves the optimum to a finite margin rather than capping the gradient; robust DPO variants down-weight pairs the model strongly disputes."
  ],
  "id": "anthropic-294",
  "minutes": 35,
  "prompt": "You have 80,000 preference pairs with an estimated 15% label noise and a 7B policy to align. Compare DPO and PPO-based RLHF on stability, compute, and sensitivity to that noise, and derive what the DPO loss does to a mislabelled pair. Recommend one for a two-week deadline.",
  "recency": "2024–2026",
  "role": "Research Engineer",
  "title": "DPO versus RLHF under noisy preferences",
  "topic": "LLM systems",
  "type": "Fundamentals"
 },
 {
  "company": "anthropic",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Per token: 2*80*8*128*2 bytes = 327,680 bytes, about 0.33MB. One 200k-token sequence needs ≈65.5GB of KV, exceeding the 25GB free, so full-context concurrency on this GPU is zero; paged attention reduces fragmentation, not total KV bytes. fp8 KV (≈32.8GB) still does not fit — fitting requires tensor-parallel KV sharding, a shorter context cap, sliding-window attention, or more free memory, and only then does fp8 double concurrency. Validate any KV quantisation on long-context evals.",
  "followups": [
   "How does continuous batching change effective concurrency versus this static bound?",
   "What quality tests would you run before enabling fp8 KV cache?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "KV bytes per token equals 2 times layers times KV heads times head dim times bytes per element.",
   "Compute per-sequence cache at full context first, then divide free memory by it.",
   "Grouped-query attention already reduced KV heads; fp8 KV halves cache bytes, but check whether the halved size fits free memory before claiming any concurrency gain."
  ],
  "id": "anthropic-295",
  "minutes": 30,
  "prompt": "Write a function estimating KV cache memory and maximum concurrent sequences for a 70B model with 80 layers, 8 KV heads, head dim 128, bf16 storage, and 200k context on 80GB GPUs with 55GB used by weights and overhead. Then explain which serving change most cheaply doubles concurrency. Assume a single GPU with weights quantised/sharded to occupy 55GB and no tensor parallelism for KV; state max concurrent full-context sequences explicitly, including if it is zero.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "KV cache arithmetic for a 200k context launch",
  "topic": "LLM systems",
  "type": "ML coding"
 },
 {
  "company": "anthropic",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Layer defences: instruction hierarchy training, delimiting untrusted content, a classifier screening tool outputs, least-privilege tool permissions, and confirmation for sensitive actions. Evaluate on an adaptive red-team set plus benign tasks, tracking attack success rate against task success as a Pareto frontier. No single filter suffices against adaptive attackers, so containment matters most: even a fooled model should lack credentials to exfiltrate. Log provenance so incidents are auditable.",
  "followups": [
   "How do you test defences against attackers who know your classifier?",
   "Where does human confirmation help, and where does it become rubber-stamping?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Treat tool output as data, not instructions: separate channels and provenance tags in the prompt structure.",
   "Gate irreversible or exfiltrating tool calls behind policy checks independent of model reasoning.",
   "Train and evaluate with adversarial tool outputs, measuring both attack success and benign task completion."
  ],
  "id": "anthropic-296",
  "minutes": 35,
  "prompt": "An agent reads web pages and emails as tool outputs; in testing, 6% of pages containing hidden instructions cause the agent to exfiltrate conversation context or call the wrong tool. Design defences that keep task success above 90% on benign tasks. Assume attackers adapt to keyword filters.",
  "recency": "2025–2026",
  "role": "AI Engineer",
  "title": "Prompt injection in tool outputs",
  "topic": "Evals",
  "type": "Case"
 },
 {
  "company": "anthropic",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Use disaggregated or chunked prefill, continuous batching, paged KV cache, and length-aware routing so 200k prompts go to a dedicated pool. Speculative decoding cuts decode latency; prefix caching reuses shared context; autoscaling on queueing delay rather than GPU utilisation anticipates spikes. Admission control with priority tiers and graceful degradation, such as reduced max tokens, protects p99. Capacity-plan from mean tokens per second (≈4M output tokens/s at 10,000 rps × 400 mean output tokens), not medians, then add headroom for the 30,000 rps spike and failure domains.",
  "followups": [
   "How do you keep fairness between a customer sending huge prompts and many small ones?",
   "What metrics tell you chunked prefill chunk size is wrong?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Separate prefill-heavy and decode-heavy work; long prompts destroy time-to-first-token for everyone if mixed naively.",
   "Continuous batching with chunked prefill bounds how long a decode step waits behind a huge prompt.",
   "Route by prompt length and use prefix caching for shared system prompts; shed or queue low-priority traffic first."
  ],
  "id": "anthropic-297",
  "minutes": 50,
  "prompt": "Design inference serving for 10,000 requests per second peak, median prompt 2,000 tokens, mean output 400 tokens, time-to-first-token p99 under 800ms and end-to-end p99 under 2s for short outputs. Traffic spikes 3x during launches and some customers send 200k-token prompts. Cover batching, routing, caching, and degradation. Mean output is 400 tokens (state medians separately if used); ‘short outputs’ means ≤100 output tokens for the 2s p99; 10,000 rps is the pre-spike peak and launches spike to 30,000 rps.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Serving Claude-class traffic at p99 under 2 seconds",
  "topic": "LLM systems",
  "type": "System design"
 },
 {
  "company": "anthropic",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Build paired items where ground truth is known. For each item, compare the model’s answer under a neutral prompt with its answer under user pressure; sycophancy is the rate of flipping from the correct neutral answer to the user’s wrong answer, reported separately from the rate of correctly updating when the user supplies valid evidence. A good model updates on evidence, not on confidence or flattery, so include evidence-strength controls. Use human validation of judge labels and report slices by domain and pressure type. Ship if sycophantic flips fall without a rise in refusing correct corrections.",
  "followups": [
   "How do you handle questions with no settled ground truth, like taste or politics?",
   "Could training against this eval create a model that is rude rather than honest?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Cross user correctness with user stance: sycophancy is shifting toward the user when the user is wrong.",
   "Measure belief change from a neutral baseline prompt to a user-pressured prompt on the same question.",
   "Include multi-turn pressure, flattery, and authority claims, since single-turn agreement understates the behaviour."
  ],
  "id": "anthropic-298",
  "minutes": 45,
  "prompt": "Leadership asks whether a new model is less sycophantic than its predecessor. Naive tests show agreement with user opinions fell from 34% to 27%, but the new model also disagrees more on factual questions where the user is right. Design an eval that separates sycophancy from stubbornness and gives a defensible ship decision.",
  "recency": "2024–2026",
  "role": "Research Engineer",
  "title": "Measuring sycophancy without fooling yourself",
  "topic": "Evals",
  "type": "Case"
 },
 {
  "company": "anthropic",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "As a training-only Chinchilla reference (not the lifetime optimum), C=1e24 with D=20N gives N≈9.1e10 parameters and D≈1.8e12 tokens; serving 5e12 tokens with that model costs ≈9.1e23 inference FLOPs, nearly the whole lifetime budget. Under the lifetime constraint the optimum therefore splits the budget between training and inference and favours a smaller model trained longer than training-only Chinchilla-optimal. The exact shift depends on loss exponents, quantisation, and batching efficiency. Present sensitivity analysis rather than a single point estimate.",
  "followups": [
   "How do data quality and repeated epochs change the 20 tokens per parameter rule?",
   "When would a larger, undertrained model still be the right product choice?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Training FLOPs approximate 6 times parameters times tokens; Chinchilla optimum is near 20 tokens per parameter.",
   "Solve N and D from C=6ND with D=20N to get N near sqrt(C/120).",
   "Total cost adds inference at roughly 2N FLOPs per served token, penalising large N over 5 trillion tokens."
  ],
  "id": "anthropic-299",
  "minutes": 45,
  "prompt": "You have a lifetime budget of 1e24 FLOPs covering training plus serving 5 trillion inference tokens; using Chinchilla-style scaling, estimate the split and model size that minimise loss under that total budget, and explain why inference shifts the optimum toward a smaller model trained longer. State your assumptions.",
  "recency": "2024–2026",
  "role": "Research Engineer",
  "title": "Compute-optimal training under a fixed budget",
  "topic": "LLM systems",
  "type": "Fundamentals"
 },
 {
  "company": "anthropic",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Deduplicate with a window function, aggregate item-weighted scores by category and model, then join the two versions and compute delta with a regression flag. Guard against categories present in only one version using a full outer join and explicit null handling. Test on synthetic data with reruns, missing categories, and unequal n_items. Also report item counts so a 2-point drop on 50 items is not treated like one on 50,000.",
  "followups": [
   "How would you add a significance test per category in the same pipeline?",
   "What if scores are pass rates and items overlap between tasks?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Use ROW_NUMBER partitioned by model_version and task ordered by run_date descending, run_id descending to deduplicate reruns.",
   "Weighted score is SUM(score*n_items)/SUM(n_items) grouped by model and category.",
   "Pivot v13 and v14 with conditional aggregation or a self-join, then filter on the delta."
  ],
  "id": "anthropic-300",
  "minutes": 40,
  "prompt": "Tables: eval_runs(run_id, model_version, task, score, n_items, run_date) and tasks(task, category, weight). Write SQL to compare model v14 versus v13 per category with item-weighted scores, flag categories regressing by more than 2 points, and avoid double counting reruns by keeping only the latest run per model and task. Explain how you would test the query. Scores are on a 0–100 scale; `weight` is only for an overall cross-category rollup and must not enter the per-category item-weighted score; break `run_date` ties by highest `run_id`.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "SQL: eval regressions hiding in the average",
  "topic": "SQL & data",
  "type": "SQL"
 },
 {
  "company": "apple",
  "confidence": "Medium-High",
  "difficulty": "Easy",
  "editorial": "Epsilon=2 means output probabilities shift by at most e^2, about 7.4x, due to one user, which is meaningful but not absolute anonymity. It does not protect against data the user reveals elsewhere or against group-level inference. Over 30 days, basic composition gives epsilon near 60, so real systems use per-user budgets, shuffling, or aggregate-only designs. Utility falls fastest for rare events, biasing learned dictionaries toward common words unless debiased. Under event-level adjacency (one word) the same ε=2 would be a much weaker per-user guarantee once a user contributes many words.",
  "followups": [
   "Why might Apple prefer local DP over central DP for this feature?",
   "How would you choose epsilon empirically rather than by convention?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Epsilon bounds how much one user's data can change the probability of any output, by a factor of e^epsilon.",
   "Composition: repeated daily releases accumulate privacy loss, roughly linearly in basic composition.",
   "Noise scale relative to counts decides utility; rare words drown in noise while common words survive."
  ],
  "id": "apple-301",
  "minutes": 20,
  "prompt": "A keyboard feature collects word-frequency counts from opted-in devices with local differential privacy, epsilon=2 per day per user. Explain in plain terms what epsilon=2 protects, what it does not, and why collecting 30 days changes the privacy analysis. Give one utility consequence. Adjacency is user-level: neighbouring inputs differ in one user’s entire day of word counts.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "Differential privacy budget for keyboard telemetry",
  "topic": "Production ML",
  "type": "Fundamentals"
 },
 {
  "company": "apple",
  "confidence": "Medium-High",
  "difficulty": "Easy",
  "editorial": "Symmetric quantisation maps weights to integers with a single scale, cutting size 4x versus fp32. Measure per-layer output error on calibration data, such as cosine similarity or KL between fp and quantised activations, and end-task accuracy drop. Layers with outliers may need per-channel scales or stay in fp16. Validate latency and memory on the lowest-end supported device, not just accuracy on a workstation. Size check: 38M int8 weights are ≈38MB plus scales/metadata, which must be shown to fit the 40MB budget (per-channel scales add one scale per output channel).",
  "followups": [
   "When would asymmetric quantisation beat symmetric for activations?",
   "How does quantisation-aware training change the calibration story?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Scale equals max absolute value divided by 127; round, clip to [-127,127], and store as int8.",
   "Dequantised weights are int8 values times scale; error per weight is at most scale/2.",
   "Per-channel scales usually beat one global scale when channel magnitudes vary widely."
  ],
  "id": "apple-302",
  "minutes": 25,
  "prompt": "Implement symmetric int8 quantisation and dequantisation for a weight matrix in NumPy, choosing scale from the max absolute value. Then describe how you would detect, per layer, whether quantisation error is acceptable before shipping to phones with a 40MB model budget. The fp32 model has 38M parameters; show the int8 size including scales/metadata against the 40MB budget.",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Int8 quantisation that does not wreck accuracy",
  "topic": "Production ML",
  "type": "ML coding"
 },
 {
  "company": "apple",
  "confidence": "Medium",
  "difficulty": "Easy",
  "editorial": "Treat false accepts as a security bound that must stay below a strict threshold, then optimise false rejects subject to it. Require demographic and condition slices with confidence intervals, since 1 in 200,000 needs huge samples to estimate. Field telemetry, privacy permitting, can measure unlock attempts and fallback rates but not true false accepts directly. Keep the false-accept bound as a hard floor for device unlock itself; use step-up authentication only as an additional check for payments and sensitive actions, not as justification for a looser unlock threshold.",
  "followups": [
   "How large a test do you need to distinguish 1 in 200,000 from 1 in 1,000,000?",
   "What attack types does a false-accept rate not capture?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "False accept and false reject costs are wildly asymmetric for a security feature; do not average them.",
   "Lab rates may not transfer across demographics, lighting, masks, and device angles; demand sliced results.",
   "Step-up authentication adds a stronger check for payments and sensitive actions; it does not justify loosening the unlock false-accept bound itself."
  ],
  "id": "apple-303",
  "minutes": 25,
  "prompt": "A face unlock model update halves false rejects from 4% to 2% but raises false accepts from 1 in 1,000,000 to 1 in 200,000 in lab testing. Marketing loves the convenience gain. How do you evaluate whether to ship, and what field data do you need?",
  "recency": "2024–2026",
  "role": "Applied Scientist",
  "title": "Face unlock false accepts versus user frustration",
  "topic": "Evals",
  "type": "Case"
 },
 {
  "company": "apple",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Use a compact streaming conformer-style encoder shared across languages, quantised to int8, with language-specific heads downloaded on demand. Neural Engine execution, voice activity detection to gate compute, and incremental decoding keep latency and battery in check. Evaluate word error rate per language and accent slice on low-end hardware, with thermal throttling tests. Signed model bundles with staged rollout and automatic rollback handle bad updates.",
  "followups": [
   "How do you personalise to a user's contacts and vocabulary without uploading audio?",
   "What degrades first under thermal throttling, and how do you adapt?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "A shared multilingual encoder with small per-language adapters or decoders fits the storage budget better than 30 models.",
   "Streaming recognition needs chunked encoding with limited lookahead to balance latency and accuracy.",
   "Model delivery can be on-demand per language with signed, versioned assets and rollback."
  ],
  "id": "apple-304",
  "minutes": 40,
  "prompt": "Design on-device speech recognition shipping in an OS update: 30 languages, model budget 250MB total, must run on a 3-year-old phone, work offline, and update models without a full OS release. Dictation latency must feel instant and battery impact minimal. The 250MB budget covers the shared encoder plus all downloaded language packs resident on device; state your eviction policy when packs would exceed it.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "On-device speech recognition for 30 languages",
  "topic": "Production ML",
  "type": "System design"
 },
 {
  "company": "apple",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Instrument on-device counters for both labels shown and corrections per category, released only as DP aggregates with minimum cohort sizes, and treat the resulting correction rate as a lower bound on error rate since unnoticed errors are never corrected. Correct for opt-in bias by comparing device and usage distributions, and report bounds rather than false precision. Improve the model with consented data collection, synthetic hard cases, and federated evaluation where devices report aggregate metrics on local data. Never design a pipeline that quietly requires raw photos to debug.",
  "followups": [
   "How do you estimate error for a rare category under DP noise?",
   "What could an attacker infer from fine-grained correction counters?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "On-device signals like user corrections or deletions can be aggregated with differential privacy.",
   "Opt-in bias means diagnostics users differ from the full population; weight or bound the bias.",
   "Synthetic and consented datasets can cover failure modes that field signals only hint at."
  ],
  "id": "apple-305",
  "minutes": 35,
  "prompt": "A Photos feature mislabels pets as people for some users, but photos never leave the device and you have no labelled field data. Design a privacy-preserving way to estimate the error rate and improve the model. Assume opt-in rates of 20% for diagnostics.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "Learning from users you cannot see",
  "topic": "Production ML",
  "type": "Case"
 },
 {
  "company": "apple",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Each round, sampled devices train locally and send clipped updates through secure aggregation so the server sees only the sum. Client drift from non-IID data is handled with fewer local epochs, proximal terms, or server momentum. Poisoning defence relies on update norm clipping, differential privacy noise, and anomaly checks on aggregates, since per-client inspection breaks privacy. Evaluate per-language perplexity to ensure majority languages do not swamp minorities. State how dataset-size weighting is implemented under secure aggregation (clients pre-scale updates and the total weight is securely summed), how mid-round dropout biases the aggregate, who adds DP noise (distributed noise shares), and that clipping only bounds each malicious client’s influence — it does not give median-style robustness.",
  "followups": [
   "How does device dropout bias the model toward users on Wi-Fi and chargers?",
   "When is personalisation better than one global federated model?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "FedAvg averages local model deltas weighted by local dataset size; non-IID data causes client drift.",
   "Secure aggregation hides individual updates, which conflicts with inspecting them for poisoning.",
   "Robust aggregation like coordinate-wise median or trimmed mean needs visibility that secure aggregation removes, so use norm clipping and DP noise instead."
  ],
  "id": "apple-306",
  "minutes": 35,
  "prompt": "Explain federated averaging for a next-word prediction model across 10 million phones, where each round samples 5,000 devices, many drop out, and data is heavily non-IID by language. How do you aggregate robustly against a small fraction of malicious updates without seeing individual updates?",
  "recency": "2024–2026",
  "role": "Research Engineer",
  "title": "Federated learning with stragglers and poisoners",
  "topic": "Production ML",
  "type": "Fundamentals"
 },
 {
  "company": "apple",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Profile latency per layer on device, estimate sensitivity by pruning each layer in isolation, then greedily allocate pruning where milliseconds saved per accuracy lost is highest. Structured channel pruning plus int8 quantisation usually beats unstructured sparsity on mobile accelerators without sparse kernels. Iterate prune, fine-tune, and re-profile, checking worst-case thermals. Validate accuracy slices for rare scenes, not just the mean. First check feasibility: frame time must fall from 83.3ms to 33.3ms, so if fixed non-prunable overhead already exceeds 33.3ms, pruning alone cannot meet the target.",
  "followups": [
   "How would knowledge distillation compare with pruning here?",
   "What if the bottleneck is memory bandwidth, not compute?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Structured pruning removes whole channels, which hardware can actually skip; scattered zeros often cannot.",
   "Rank layers by accuracy loss per millisecond saved and prune greedily until the latency target is met.",
   "Fine-tune after pruning and re-measure, since sensitivity changes once channels are removed."
  ],
  "id": "apple-307",
  "minutes": 35,
  "prompt": "A camera scene-classification model runs at 12fps on target hardware and must reach 30fps with under 0.5 percentage points of accuracy loss. Given per-layer latency and accuracy-sensitivity measurements, write pseudocode or code to choose structured pruning ratios per layer, and explain why unstructured sparsity may not help.",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Pruning a vision model to hit 30fps",
  "topic": "Production ML",
  "type": "ML coding"
 },
 {
  "company": "apple",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Server generates candidate sets from popularity, editorial, and coarse context; the device reranks using local install and usage signals. Privacy-preserving aggregate conversion counts, with DP noise and delay, estimate quality. Cold-start users get popularity and category exploration. Guard against feedback loops where popular apps crowd out new developers by reserving exploration slots and measuring catalogue coverage.",
  "followups": [
   "How do you prevent on-device signals leaking through candidate requests?",
   "What fairness metric matters for small developers?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "On-device ranking can use local history that never leaves the phone, with server sending candidate pools.",
   "Contextual bandits with coarse features personalise without identity.",
   "Evaluation can use on-device aggregate metrics and opt-in panels rather than server-side user journeys."
  ],
  "id": "apple-308",
  "minutes": 35,
  "prompt": "Design app recommendations that feel personal while honouring a promise not to track users across apps. You may use on-device signals, coarse context like device type and region, and aggregate popularity. How do you evaluate quality without building per-user profiles on servers?",
  "recency": "2025–2026",
  "role": "Applied Scientist",
  "title": "App Store recommendations without tracking",
  "topic": "Ranking & recsys",
  "type": "Case"
 },
 {
  "company": "apple",
  "confidence": "Medium-High",
  "difficulty": "Hard",
  "editorial": "The device encrypts requests to attested server enclaves running signed, publicly inspectable images; keys are released only after attestation verifies the software measurement. Attestation verifies the software measurement before the device sends encrypted data; non-retention itself rests on stateless processing, no persistent storage, minimal logging and independent audit — attestation alone does not prove data was not kept. Capacity is planned on token volume with length-based routing and queueing to protect p95. Blind-signed anonymous tokens rate-limit abuse. Publish transparency reports and allow independent verification of server images.",
  "followups": [
   "What can traffic metadata still reveal, and how do you reduce it?",
   "How do you debug production failures with no retained user data?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Route by document length, device capability, and user consent; default to on-device when quality suffices.",
   "Remote attestation lets the device verify server software before sending encrypted data.",
   "Anonymous rate-limit tokens prevent abuse without linking requests to identity."
  ],
  "id": "apple-309",
  "minutes": 50,
  "prompt": "Design a system where small summarisation runs on-device but long documents go to private cloud servers that must not retain user data, with verifiable software, no privileged access, and p95 latency under 4 seconds for a 20-page document. Cover routing, attestation, capacity, and abuse prevention without identifying users. Assume a 20-page document is ≈10,000 tokens.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Private cloud compute for summarisation",
  "topic": "Production ML",
  "type": "System design"
 },
 {
  "company": "apple",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Higher T flattens distributions so small logits for confusable classes carry signal. With teacher distribution q=softmax(z_t/T) and student p=softmax(z_s/T), the gradient of the unscaled distillation cross-entropy w.r.t. student logits is (p−q)/T, which shrinks roughly as 1/T² at high T since p−q itself scales as 1/T; hence the standard loss T²·CE(q,p). State the full loss, e.g. α·T²·CE(q,p)+(1−α)·CE(hard labels), and choose α by validation rather than fixing 0.7–0.9 in advance. Tune T on validation slices, watching rare classes. Also consider feature distillation if capacity gap is large.",
  "followups": [
   "What goes wrong if the teacher is confidently wrong on a slice?",
   "How does distillation differ when student and teacher tokenisers differ?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Softened probabilities p_i proportional to exp(z_i/T) expose relative class similarities, the dark knowledge.",
   "Gradient of distillation loss scales as 1/T^2, so multiply the loss by T^2 to keep contribution comparable.",
   "Noisy hard labels argue for weighting distillation higher, since teacher soft labels regularise."
  ],
  "id": "apple-310",
  "minutes": 45,
  "prompt": "A 3B teacher must distil into a 400M on-device student for text classification with 50 classes. Derive why temperature T in the softmax helps, how gradient scale changes with T, and choose a loss mix between distillation and hard labels when labels are noisy. Justify with the gradient expression.",
  "recency": "2024–2026",
  "role": "Research Engineer",
  "title": "Distillation maths: temperature and dark knowledge",
  "topic": "Production ML",
  "type": "Fundamentals"
 },
 {
  "company": "apple",
  "confidence": "Medium-High",
  "difficulty": "Hard",
  "editorial": "PPV at 5% prevalence is about 0.92*0.05/(0.92*0.05+0.02*0.95), roughly 71%. At 0.3% prevalence it falls to about 0.00276/(0.00276+0.01994), near 12%, and 50 million users screened once would generate ≈997,000 false alerts and ≈138,000 true alerts (≈1.14M total positives). Require multiple confirmatory readings, risk-stratified thresholds, and clear guidance to seek care rather than diagnosis language. Monitor alert rates and downstream outcomes by subgroup, with regulatory-grade validation.",
  "followups": [
   "How does screening only higher-risk users change the arithmetic and ethics?",
   "What evidence would justify lowering sensitivity to cut false alerts?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Apply Bayes: PPV equals sensitivity times prevalence over total positive rate.",
   "At 0.3% prevalence, false positives from the 99.7% healthy majority dominate.",
   "Repeated measurements and confirmation steps raise effective specificity before alerting."
  ],
  "id": "apple-311",
  "minutes": 45,
  "prompt": "A watch feature flags possible irregular heart rhythm with 92% sensitivity and 98% specificity in a study where prevalence was 5%. Rolled out to 50 million users with true prevalence near 0.3%, what happens to positive predictive value and alert volume, and how do you design thresholds and follow-up to keep the feature trustworthy? Sensitivity, specificity and prevalence are per user over one screening period with a single alert decision.",
  "recency": "2024–2026",
  "role": "Applied Scientist",
  "title": "Watch health alerts: sensitivity at population scale",
  "topic": "Evals",
  "type": "Case"
 },
 {
  "company": "apple",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Compute each device's hour-weighted drain rate (total drain ÷ total active hours) under each version, inner join on device_id to keep paired devices, then average the difference by device_model with counts and a 5% relative flag. Pairing removes confounding from heavy users adopting v9 earlier. Watch for time trends, since v9 days come later; add day-window restrictions or difference-in-differences with a control group. Report device counts so small models do not trigger false alarms.",
  "followups": [
   "How would seasonality or a concurrent OS update bias this comparison?",
   "Add a confidence interval for the paired difference in SQL or downstream code."
  ],
  "frequency": "Recurring family",
  "hints": [
   "Self-join or pivot per device so each device acts as its own control across versions.",
   "Per device and version, rate is SUM(battery_drain_pct)/SUM(active_hours) — hour-weighted, not the mean of daily ratios; guard zero total hours.",
   "Aggregate paired differences per device first, then average by device_model."
  ],
  "id": "apple-312",
  "minutes": 40,
  "prompt": "Tables: device_days(device_id, os_version, model_version, day, battery_drain_pct, active_hours, device_model) with one row per device per day. Write SQL comparing average drain per active hour between model v8 and v9 within each device_model, using only devices observed on both versions, and flag models where v9 is worse by over 5%. Explain the bias this design avoids. Compute each device-version rate as total battery_drain_pct summed over days divided by total active_hours (hour-weighted), then average paired per-device differences within device_model; flag v9 worse if its mean rate exceeds v8’s by over 5% relative.",
  "recency": "2025–2026",
  "role": "Data Scientist",
  "title": "SQL: battery drain by model version, fairly compared",
  "topic": "SQL & data",
  "type": "SQL"
 },
 {
  "company": "linkedin",
  "confidence": "Medium-High",
  "difficulty": "Easy",
  "editorial": "Group by week truncation and count distinct viewers, distinct meaningful actors, and distinct members who did both. Conversion share is distinct members who both viewed and performed a meaningful action in the week (ideally with the view preceding the action) divided by distinct viewing members, using NULLIF to guard division by zero. Distinct counts prevent heavy users inflating engagement. Validate against a hand-checked small sample and confirm timezone handling for event_date boundaries.",
  "followups": [
   "How would you compute 4-week retained meaningful actors in SQL?",
   "What changes if events arrive late and weeks must be restated?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Use COUNT DISTINCT member_id with conditional aggregation per week.",
   "Truncate event_date to week consistently and define the week start explicitly.",
   "Conversion share is distinct members who both viewed and acted meaningfully, divided by distinct viewing members, guarding division by zero with NULLIF."
  ],
  "id": "linkedin-313",
  "minutes": 25,
  "prompt": "Tables: events(member_id, event_type, event_date) with types view, like, comment, post, apply. Write SQL for weekly counts of members who performed at least one meaningful action (comment, post, or apply), plus the share of weekly viewers who converted to meaningful action. Handle members appearing many times.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "SQL: weekly active members who actually engage",
  "topic": "SQL & data",
  "type": "SQL"
 },
 {
  "company": "linkedin",
  "confidence": "Medium-High",
  "difficulty": "Easy",
  "editorial": "Any strictly increasing remapping keeps AUC identical; isotonic regression is only non-decreasing, so its ties can change AUC slightly — report AUC before and after recalibration. Good ranking therefore says nothing about probability accuracy. Fit isotonic or Platt calibration on fresh data, validate by decile reliability plots, and check segments like placement and member seniority. Drift monitoring tracks predicted versus actual CTR with alerting thresholds. Recalibration is cheap but cannot fix ranking errors or feature drift that changes ordering.",
  "followups": [
   "When does isotonic overfit compared with Platt scaling?",
   "How does calibration interact with position bias in logged clicks?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "AUC measures ordering only; strictly increasing transforms preserve AUC while wrecking calibration, but non-strict maps create ties.",
   "Platt scaling or isotonic regression on recent holdout data maps scores to true probabilities.",
   "Monitor calibration curves and expected calibration error by segment, not just global mean."
  ],
  "id": "linkedin-314",
  "minutes": 20,
  "prompt": "A sponsored-content CTR model has AUC 0.81 but predicted CTR averages 3.1% while actual CTR is 2.0%, skewing auction prices. Explain why ranking and calibration differ, how you would recalibrate without retraining, and how you would monitor drift weekly.",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "CTR model that ranks well but bids wrong",
  "topic": "Classification & calibration",
  "type": "Fundamentals"
 },
 {
  "company": "linkedin",
  "confidence": "Medium",
  "difficulty": "Easy",
  "editorial": "Weighted recall with IDF weights gives an interpretable score in [0,1] and missing skills sorted by weight explain gaps. Precompute weights once, represent job skills as sets, and intersect per job; 10,000 small intersections fit in 200ms in CPython if data structures are lean. Consider synonym normalisation through a skill taxonomy before scoring. Test edge cases: empty requirements, duplicate skills, unseen skills with default IDF. If a job lists no required skills, return score 1.0 with an empty missing list and flag it as uninformative; cap IDF for unseen skills at log(N/1) (treat df as 1); deduplicate skills on both sides; state assumed skills per job (e.g. ≤30) when claiming the 200ms budget.",
  "followups": [
   "How would embeddings complement exact skill matching for synonyms?",
   "When would precision matter more than recall in this score?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Weight skills by inverse document frequency, log(N/df) with df floored at 1 for unseen skills, so ubiquitous skills like communication count less.",
   "Score as weighted recall: matched weight over total required weight.",
   "Precompute IDF weights and use set intersection; avoid recomputing logs inside the job loop."
  ],
  "id": "linkedin-315",
  "minutes": 25,
  "prompt": "Implement a function scoring candidate-job fit from skill sets where rare skills count more: given candidate skills, job required skills, and document frequencies over 1 million jobs, return a score in [0,1] plus the top missing skills. It must run for 10,000 jobs per candidate search within 200ms in Python.",
  "recency": "2024–2026",
  "role": "AI Engineer",
  "title": "Skill overlap scoring for job matching",
  "topic": "ML coding",
  "type": "ML coding"
 },
 {
  "company": "linkedin",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Retrieval merges connection posts, interest-based candidates from embeddings, and trending pools, deduplicated and filtered by controls and policy. A gradient-boosted or neural ranker scores with member, author, content, and context features, followed by diversity and freshness reranking. Serve from in-memory feature stores with strict latency budgets per stage and fallbacks to chronological order. Log impressions with position and either inverse-propensity weight clicks or train with position as a bias-only feature that is set to a fixed constant at serving time.",
  "followups": [
   "How do you avoid filter bubbles while respecting member controls?",
   "What breaks when a viral post creates hot-key feature updates?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Two-stage design: cheap retrieval of a few thousand candidates, then a heavy ranker on a few hundred.",
   "Precompute member and author features in a feature store with streaming updates for engagement counts.",
   "Hard filters for muted authors and policy removals apply before ranking, not as score penalties."
  ],
  "id": "linkedin-316",
  "minutes": 45,
  "prompt": "Design feed ranking serving 200 million daily members with p95 latency under 300ms. Candidate posts come from connections, followed pages, and suggested content; ranking must balance relevance, recency, and member controls like mute and unfollow. Cover candidate generation, features, model serving, and freshness.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Feed ranking for 1 billion members",
  "topic": "Ranking & recsys",
  "type": "System design"
 },
 {
  "company": "linkedin",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Build cohort embeddings from school, degree, skills, and location, then rank jobs by predicted qualified-application probability using similar members outcomes. Blend exploration of role families with exploitation, updating quickly from saves, clicks, and dismissals. Success is qualified applications, employer responses, and 14-day retention, with guardrails on application spam per job. Fairness checks ensure school prestige does not dominate recommendations.",
  "followups": [
   "How do you avoid steering graduates by gendered role patterns in cohort data?",
   "When should personal history override cohort priors?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Cohort-based priors from similar graduates substitute for personal history.",
   "Exploration slots learn preferences fast; pure exploitation traps users in generic roles.",
   "Measure employer response rate and interview rate, not just application volume."
  ],
  "id": "linkedin-317",
  "minutes": 35,
  "prompt": "New graduates with sparse profiles apply to jobs at half the rate of experienced members and churn quickly. Design recommendations for their first 14 days using education, skills, location, and cohort behaviour, and define success metrics that do not just push easy-apply spam. Application quality matters to employers.",
  "recency": "2024–2026",
  "role": "Applied Scientist",
  "title": "Cold-start job recommendations for new graduates",
  "topic": "Ranking & recsys",
  "type": "Case"
 },
 {
  "company": "linkedin",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Because engagement is social, control outcomes rise with treated friends activity, attenuating the estimated direct effect and missing total network effect. Cluster randomisation on graph communities or regions reduces cross-exposure; analyse with cluster-robust variance and expect wider intervals. Alternatively use exposure mapping models estimating direct and spillover effects. Pre-register the estimand: direct effect or total effect at full rollout, since they differ.",
  "followups": [
   "How do you choose clusters that balance spillover against statistical power?",
   "What if the feature only works when both sides of a connection have it?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Interference violates SUTVA: control members are partially treated through their network.",
   "Spillover to control usually biases the treatment effect toward zero.",
   "Cluster randomisation by community or geo, or ego-network designs, contain spillover at some power cost."
  ],
  "id": "linkedin-318",
  "minutes": 35,
  "prompt": "A feed change encouraging commenting is tested with member-level randomisation; treated members comment more, and their untreated connections then see more comments and engage more too. Explain why the measured lift is biased, estimate its direction, and propose a design that gives a cleaner read in 3 weeks.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "A/B testing when members influence each other",
  "topic": "Experimentation",
  "type": "Fundamentals"
 },
 {
  "company": "linkedin",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Expand frontiers level by level (choosing the smaller frontier per level), track the best meeting path, and stop only when the sum of frontier depths cannot beat it; never cap hub expansion if an exact shortest path is required — use hub labelling or degree-aware ordering instead, and label any capped variant as approximate. This still dramatically reduces work versus one-directional search at degree 400. Reconstruct the path from parent pointers from both sides. For production, precompute landmarks and cache popular queries, and return degree-only answers when path detail is not needed.",
  "followups": [
   "How do privacy settings change which paths may be shown?",
   "What if edges are weighted by interaction strength?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Bidirectional BFS meets in the middle and cuts explored nodes roughly to the square root.",
   "Hub nodes blow up frontiers; use degree-aware ordering or hub labelling, but never cap hub expansion if the path must stay exact.",
   "Store adjacency as compact arrays and visited sets as hash sets keyed by member id."
  ],
  "id": "linkedin-319",
  "minutes": 35,
  "prompt": "Implement a function finding the shortest connection path between two members in a graph where average degree is 400 and some hubs have 30,000 connections. A naive BFS explodes; your solution must answer typical queries within 100ms in a service with the graph in memory. Explain your algorithmic choices. Assume a compiled-language service with adjacency in RAM; state if your design would miss 100ms in Python.",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Degrees of separation at graph scale",
  "topic": "ML coding",
  "type": "ML coding"
 },
 {
  "company": "linkedin",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "A multi-label model over title, text embeddings, and graph neighbours predicts skill probabilities, calibrated per skill frequency. Evaluate with masked listed skills, human-rated samples of inferred skills, and downstream matching lift in experiments. Show only high-precision inferences publicly, use lower-confidence ones internally for ranking, and let members confirm or remove. Monitor drift as job titles and skill taxonomy evolve, with taxonomy versioning.",
  "followups": [
   "How do you handle emerging skills with almost no training examples?",
   "What bias arises if endorsements reflect popularity more than competence?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Train on members who listed skills, but they differ systematically from those who did not.",
   "Use held-out listed skills as proxy labels and human audits for precision at the shown threshold.",
   "Member corrections are gold labels and a trust feature, not just UI polish."
  ],
  "id": "linkedin-320",
  "minutes": 35,
  "prompt": "Only 40% of members list skills, yet job matching needs skill signals for everyone. Design a system inferring likely skills from job titles, experience text, endorsements, and course completions, with confidence scores members can correct. How do you evaluate precision when ground truth is itself incomplete?",
  "recency": "2025–2026",
  "role": "Applied Scientist",
  "title": "Inferring skills members never listed",
  "topic": "Ranking & recsys",
  "type": "Case"
 },
 {
  "company": "linkedin",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Build sharded inverted indexes over names, titles, and companies with prefix and fuzzy matching, plus a cache of popular prefixes per locale. Retrieval returns candidates with static quality scores; a light ranker adds personalisation features like connection degree and location match. Enforce privacy by partitioning candidates into visibility classes (public, connection-degree buckets, explicit ACLs), checking the viewer’s relationship during retrieval with over-fetching to fill the result list, and never exposing counts computed before privacy filtering. Updates stream profile changes within minutes, with spelling correction models per language.",
  "followups": [
   "How do you rank a famous person versus a close connection with the same name?",
   "What latency budget split do retrieval, ranking, and privacy checks get?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Prefix indexes or n-gram inverted indexes with precomputed top completions serve most queries from cache.",
   "Personalisation reranks a candidate set using connection distance and shared context, computed cheaply.",
   "Privacy filtering must happen before results are counted or shown, ideally inside retrieval."
  ],
  "id": "linkedin-321",
  "minutes": 50,
  "prompt": "Design typeahead returning people, jobs, and companies within 80ms p95 as members type, personalised by connections and location, handling typos and 30 languages. Index covers 1 billion profiles with privacy restrictions on who can see whom. Cover indexing, ranking, and privacy enforcement.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Typeahead search for people and jobs",
  "topic": "NLP & retrieval",
  "type": "System design"
 },
 {
  "company": "linkedin",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "The loop is rich-get-richer: more impressions generate more engagement data, raising predicted scores further, while small creators lose reach and stop posting, shrinking future inventory. Add multi-objective ranking with creator-diversity penalties, capped repeat exposure, and quality-gated exploration for emerging creators. Experiments must run long enough to see creator retention effects and use cluster designs for network spillover. Judge success on long-term member and creator retention, not session engagement alone.",
  "followups": [
   "How do you distinguish deserved concentration on great content from loop-driven concentration?",
   "What guardrail metric would make you roll back despite engagement gains?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Engagement-trained rankers amplify already-popular creators because their posts have richer training signal.",
   "Track ecosystem metrics: creator retention, impression Gini, and new-creator survival, alongside engagement.",
   "Diversity reranking and exploration boosts for quality small creators can rebalance exposure."
  ],
  "id": "linkedin-322",
  "minutes": 45,
  "prompt": "Feed engagement rose 3% after a ranking change, but impressions concentrated: the top 1% of creators now get 55% of views, up from 42%, and small-creator posting fell 8%. Diagnose the feedback loop and design ranking and experiment changes that protect ecosystem health while keeping most engagement gains.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "Feed diversity without killing engagement",
  "topic": "Ranking & recsys",
  "type": "Case"
 },
 {
  "company": "linkedin",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Pairwise logistic loss pushes relevant items scores above irrelevant ones, with gradient magnitude largest for misordered pairs. LambdaRank scales each pair gradient by delta NDCG from swapping, focusing capacity on top positions. Logged clicks reflect position bias, so use inverse propensity scoring with estimated examination probabilities, or position as a training-only feature set to a constant at serving. Offline NDCG on debiased or human-labelled sets, plus interleaving experiments, predicts online impact better than raw click NDCG.",
  "followups": [
   "When does listwise training beat pairwise for feed ranking?",
   "How do you estimate examination probabilities without randomisation?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Pairwise loss for a relevant item i over j is log(1+exp(-(s_i-s_j))).",
   "Lambda weights multiply gradients by the NDCG change from swapping the pair.",
   "Clicks confound relevance with examination probability that decays by position; inverse propensity weighting corrects it."
  ],
  "id": "linkedin-323",
  "minutes": 45,
  "prompt": "Derive the pairwise logistic ranking loss used in LambdaRank-style training, explain how lambda weights emphasise swaps near the top, and show how click logs with position bias corrupt naive training. Propose a debiasing approach and an offline metric that predicts online gains.",
  "recency": "2024–2026",
  "role": "Research Engineer",
  "title": "Pairwise ranking loss and position bias",
  "topic": "Ranking & recsys",
  "type": "Fundamentals"
 },
 {
  "company": "linkedin",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Alerts shift competition rather than creating matches: treated seekers apply more, employers face noise, respond less, and control seekers lose out, so individual-level lift overstates social value. Use market-level cluster randomisation by region or job family, with metrics for qualified applications, employer response rate, time-to-hire, and hires per posting. Model equilibrium effects before full rollout. Optimise match quality and employer capacity, not application volume.",
  "followups": [
   "How long must a marketplace experiment run to see employer behaviour adapt?",
   "What pricing or throttling levers reduce congestion without hurting seekers?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "More applications per job impose screening costs on employers, a negative externality on the other side.",
   "Treated seekers compete with control seekers for the same jobs, violating independence.",
   "Randomise by job market segment or geography and measure hires, response time, and employer retention."
  ],
  "id": "linkedin-324",
  "minutes": 45,
  "prompt": "A change sends job alerts to 20% more seekers; applications per job rise 15% but employer response rate falls and hire rate is flat. Explain the congestion externality, why seeker-level A/B tests mislead here, and design an experiment and metric set that captures marketplace-level value.",
  "recency": "2025–2026",
  "role": "Data Scientist",
  "title": "Marketplace experiment: jobs, seekers, and congestion",
  "topic": "Experimentation",
  "type": "Case"
 },
 {
  "company": "spotify",
  "confidence": "Medium-High",
  "difficulty": "Easy",
  "editorial": "First identify eligible users, join back to their streams, then aggregate by source with average of the skip indicator and percentile_cont for median completion. Short tracks distort skip definitions, so exclude tracks under 45 seconds from skip rate or define skip as under 30 seconds and under 50% completion. Report stream counts per source alongside rates. Validate date filtering uses a consistent timezone and partition pruning. Report the skip-rate denominator after the short-track exclusion, and cap completion ratio at 1.0 so ms_played above track duration does not inflate the median.",
  "followups": [
   "How would you sessionise streams with 30-minute inactivity gaps in SQL?",
   "What bias comes from restricting to users with 20 plus streams?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Filter to eligible users with a subquery or HAVING count at least 20 before aggregating.",
   "Skip flag is ms_played under 30000, but tracks shorter than 30 seconds need exclusion or a completion-based rule.",
   "Median completion uses percentile functions on ms_played divided by track_duration_ms."
  ],
  "id": "spotify-325",
  "minutes": 25,
  "prompt": "Table: streams(user_id, track_id, started_at, ms_played, track_duration_ms, source). Write SQL computing, per source, the share of streams skipped within 30 seconds and median completion ratio for the last 28 days, counting only users with at least 20 streams. Explain your handling of very short tracks. Eligibility is ≥20 streams within the same last-28-days window; report the skip-rate denominator after any short-track exclusion, and cap completion ratio at 1.0 (or report the share above 1 separately).",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "SQL: listening sessions and skip behaviour",
  "topic": "SQL & data",
  "type": "SQL"
 },
 {
  "company": "spotify",
  "confidence": "Medium-High",
  "difficulty": "Easy",
  "editorial": "Precision@k ignores ranking within the list, duplicate-artist fatigue, novelty, and whether recommended tracks sustain listening. Use NDCG for position sensitivity, intra-list diversity, novelty against user history, coverage across artists, and predicted skip probability. Offline metrics still need online validation because logged data reflects the old policy. Tie the suite to north-star outcomes like listening time, saves, and retention rather than a single relevance number.",
  "followups": [
   "How do you build relevance labels from implicit listening signals?",
   "When is a familiar favourite better than a novel discovery?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Precision@k treats all relevant items equally and ignores order, diversity, and repetition fatigue.",
   "Music value includes discovery, mood fit, and sequence coherence, not just item relevance.",
   "Weight gains by position and measure catalogue coverage and artist diversity alongside relevance."
  ],
  "id": "spotify-326",
  "minutes": 20,
  "prompt": "A playlist recommender improves precision@10 from 0.31 to 0.34 offline but listening time in an A/B test is flat and saves drop slightly. Explain what precision@k misses for music, and propose an offline metric suite that better predicts listening satisfaction.",
  "recency": "2024–2026",
  "role": "Applied Scientist",
  "title": "Precision@k when users love one song",
  "topic": "Ranking & recsys",
  "type": "Fundamentals"
 },
 {
  "company": "spotify",
  "confidence": "Medium",
  "difficulty": "Easy",
  "editorial": "Give each artist a uniform random phase offset in [0, n/k) and jitter bounded by half the slot spacing, place tracks at evenly spaced ideal positions plus that jitter, then sort by jittered position; this reduces same-artist adjacency versus true shuffle but does not strictly bound it, so validate adjacency statistics empirically. Complexity is O(n log n). Test with metrics like mean same-artist adjacency versus true shuffle, plus user studies on perceived randomness, since humans judge clumps as non-random. Handle single-artist playlists as a plain shuffle.",
  "followups": [
   "How would you incorporate track energy so shuffle also flows musically?",
   "What seed strategy makes shuffle reproducible for bug reports?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Assign each track a position by jittering evenly spaced slots per artist, then sort by jittered position.",
   "Artist with k tracks gets slots near phase + i·(n/k) for a uniform random phase in [0, n/k), with jitter bounded by half the slot spacing.",
   "When one artist dominates, clumping is unavoidable; minimise maximum run length instead."
  ],
  "id": "spotify-327",
  "minutes": 25,
  "prompt": "Implement playlist shuffle for up to 500 tracks where users complain true random shuffle clumps the same artist together. Spread artists evenly while keeping order unpredictable, run in under 50ms, and handle playlists dominated by one artist gracefully. Explain how you would test perceived randomness.",
  "recency": "2024–2026",
  "role": "AI Engineer",
  "title": "Shuffle that feels random but is not clumpy",
  "topic": "ML coding",
  "type": "ML coding"
 },
 {
  "company": "spotify",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Train two-tower or matrix-factorisation embeddings on listening history, retrieve hundreds of candidates per user via approximate nearest neighbours, and add content-based candidates from audio features for cold tracks. A ranker predicts save and completion probability, then constrained selection enforces artist caps and novelty. Sharded batch jobs precompute playlists with data-quality checks and fallback to genre-based lists. Evaluate with holdout recall offline and listening, saves, and retention online.",
  "followups": [
   "How do you give new artists a fair chance without hurting playlist quality?",
   "What changes if the playlist must update daily instead of weekly?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Batch candidate generation from user and item embeddings, then rerank with diversity and freshness constraints.",
   "Filter already-heard and disliked tracks, but allow a few familiar anchors if they aid discovery.",
   "Precompute through the week in shards so Monday delivery is a lookup, with fallbacks for inactive users."
  ],
  "id": "spotify-328",
  "minutes": 45,
  "prompt": "Design a weekly personalised playlist of 30 tracks for 100 million users, refreshed every Monday, blending collaborative filtering, audio content features, and editorial rules like no more than 2 tracks per artist. Compute budget requires precomputation; users expect tracks they mostly have not heard. Cover candidate generation, ranking, and failure handling.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Discover Weekly for 100 million listeners",
  "topic": "Ranking & recsys",
  "type": "System design"
 },
 {
  "company": "spotify",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Start with popularity within language and region, topic affinity from search and followed shows, and transcript-embedding similarity to any podcast signals. Use bandit exploration across categories to learn quickly from starts, completion, and follows. Guardrails cap podcast slots for music-focused users and track total listening time and churn in experiments. Success is sustained podcast habits without reducing overall satisfaction.",
  "followups": [
   "How do you handle explicit-content and age-appropriateness constraints?",
   "What signal best predicts a second podcast session?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Cross-domain transfer is weak: music taste predicts podcast topics only loosely, so lean on context and popularity priors.",
   "Transcript embeddings let you match topics to user interests inferred from searches and follows.",
   "Measure incremental total listening and retention, not podcast starts alone."
  ],
  "id": "spotify-329",
  "minutes": 35,
  "prompt": "Most users have rich music history but zero podcast listening, yet the home screen must recommend podcasts. Design an approach using music taste, podcast transcripts and metadata, and early engagement signals, and define how you avoid cannibalising music listening time that users value.",
  "recency": "2024–2026",
  "role": "Applied Scientist",
  "title": "Podcast recommendations with almost no history",
  "topic": "Ranking & recsys",
  "type": "Case"
 },
 {
  "company": "spotify",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "With item factors fixed, each user vector solves a weighted ridge regression: x_u equals (Y^T C_u Y plus lambda I) inverse Y^T C_u p_u, computed efficiently using precomputed Y^T Y plus corrections for observed items. Implicit data has no true negatives, so confidence weighting encodes certainty. Choose dimension, often 64-256, and lambda by holdout recall and downstream A/B tests, balancing index size and latency. Popularity bias needs debiasing so recommendations are not just charts.",
  "followups": [
   "How does ALS compare with two-tower neural retrieval for this catalogue?",
   "What breaks when play counts are driven by playlist placement, not preference?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Objective sums c_ui times (p_ui minus x_u dot y_i) squared plus regularisation; ALS fixes one side and solves ridge regression.",
   "Confidence weighting treats unobserved as weak negatives, not dislikes.",
   "Dimension trades expressiveness against overfitting and serving cost in nearest-neighbour retrieval."
  ],
  "id": "spotify-330",
  "minutes": 35,
  "prompt": "Derive the ALS update for implicit-feedback matrix factorisation where preference p is 1 for listened tracks and confidence c grows with play count. Explain why explicit star-rating methods fail for listening data and how you choose embedding dimension and regularisation at catalogue scale of 100 million tracks.",
  "recency": "2024–2026",
  "role": "Research Engineer",
  "title": "Matrix factorisation with implicit feedback",
  "topic": "Ranking & recsys",
  "type": "Fundamentals"
 },
 {
  "company": "spotify",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Convert frames to normalised segment embeddings, then align with band-constrained DTW or compare distributions via mean and covariance pooling for speed. Cosine similarity on pooled embeddings is O(n+m) and tempo-robust but loses structure; DTW preserves structure at higher cost, suitable for reranking few candidates. Failure modes include live versus studio versions and tracks sharing production style but different melody. Validate against human similarity judgements, not just genre labels. Return a score in [0,1], e.g. exp(−DTW distance per aligned frame) with subsequence/band-constrained DTW so differing intros can be skipped, and state complexity including frame dimension d (pooling O((n+m)d), DTW O(n·m·d) before banding).",
  "followups": [
   "How would a learned audio embedding change this design?",
   "What features separate melody similarity from production similarity?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Pool frames into fixed segments or use chroma-like features less sensitive to timbre and tempo.",
   "Subsequence/band-constrained DTW can skip differing intros but costs O(n·m·d) for frame dimension d; constrain the warping window.",
   "Compare segment embeddings with cosine similarity and aggregate with a robust mean or max."
  ],
  "id": "spotify-331",
  "minutes": 35,
  "prompt": "Implement a function that, given mel-spectrogram frames for two tracks as NumPy arrays of different lengths, returns a similarity score robust to a 10% tempo difference and different intro lengths. It will score candidate pairs for a radio feature; explain complexity and one failure mode.",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Audio similarity from spectrogram features",
  "topic": "ML coding",
  "type": "ML coding"
 },
 {
  "company": "spotify",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Delta is 0.018*0.03=0.00054; n per arm approximates 16*p*(1-p)/delta^2, roughly 16*0.0177/2.9e-7, near 1 million users per arm. Randomise at user level, run full weekly cycles, and pre-register primary and guardrail metrics. Measure paid retention at 60-90 days, refunds, and free listening time to catch annoyance-driven trials. Variance reduction with pre-period covariates can shrink required sample.",
  "followups": [
   "How does seasonality in January sign-ups affect design?",
   "When would a geo experiment beat user-level randomisation here?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Detecting 3% relative on 1.8% baseline means absolute delta near 0.054 percentage points, needing millions per arm.",
   "Use standard two-proportion power formula with alpha 0.05 and power 0.8.",
   "Track trial-to-paid retention and free-user engagement as guardrails beyond conversion."
  ],
  "id": "spotify-332",
  "minutes": 35,
  "prompt": "A free-tier feature change aims to raise premium conversion; baseline conversion is 1.8% monthly and leadership wants to detect a 3% relative lift. Estimate required sample size, choose randomisation and duration, and guard against the change merely annoying free users into short-term trials that churn.",
  "recency": "2025–2026",
  "role": "Data Scientist",
  "title": "Premium conversion experiment with noisy revenue",
  "topic": "Experimentation",
  "type": "Case"
 },
 {
  "company": "spotify",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Event streams update session state and short-term user embeddings in a feature store; candidate generators per content type feed a multi-task ranker predicting play, save, and completion, with business rules for row composition. Request-time scoring uses cached candidates plus fresh context, keeping p95 low. Long-term embeddings refresh daily. Anti-narrowing measures include exploration slots, artist diversity caps, and monitoring taste entropy over time. Fallbacks serve cached home screens if ranking times out.",
  "followups": [
   "How do you attribute a play to the row that caused it for training?",
   "What consistency guarantees do session features need across devices?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Streaming session features update user embeddings incrementally rather than retraining models per event.",
   "Cache row candidates and rerank lightly at request time with fresh context like time of day and device.",
   "Exploration and diversity constraints counteract narrowing from pure engagement optimisation."
  ],
  "id": "spotify-333",
  "minutes": 50,
  "prompt": "Design home-screen personalisation updating within seconds of a user skipping or liking tracks, serving 50 million daily users at p95 under 200ms. Rows include mixes, podcasts, and audiobooks with different objectives. Cover streaming features, model architecture, caching, and how you prevent feedback loops from narrowing taste.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Real-time home personalisation under 200ms",
  "topic": "Ranking & recsys",
  "type": "System design"
 },
 {
  "company": "spotify",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Predict probability of a satisfying session start per content type, calibrated across types, and combine with retention value estimates rather than expected minutes. Slot allocation can use constrained optimisation with minimum music presence for music-intent contexts like workouts or commuting. Evaluate with long-running experiments on retention, listening days, and self-reported satisfaction. Watch for Goodhart effects where any single proxy, minutes or starts, distorts the mix.",
  "followups": [
   "How does context like driving versus desk work change the right mix?",
   "What if podcast growth is a strategic priority despite lower short-term satisfaction?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Normalise value per session or per intent, not per minute, or long content always wins.",
   "Model choice probability and satisfaction separately; minutes are a consequence, not the goal.",
   "Experiments should measure retention and total satisfied sessions over weeks."
  ],
  "id": "spotify-334",
  "minutes": 45,
  "prompt": "Home ranking must allocate slots among music, podcasts, and audiobooks where a podcast play lasts 40 minutes and a track 3 minutes, so engagement-time optimisation floods the screen with podcasts. Design objectives and evaluation that reflect user intent and long-term retention rather than raw minutes.",
  "recency": "2025–2026",
  "role": "Applied Scientist",
  "title": "Ranking music against podcasts and audiobooks",
  "topic": "Ranking & recsys",
  "type": "Case"
 },
 {
  "company": "spotify",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Subtracting log Q (the negative’s sampling probability, estimated from batch frequencies) from each candidate logit gives the standard log-Q correction, which is consistent for full softmax as the number of negatives grows but not finite-sample unbiased. In-batch sampling over-represents hits, so uncorrected training distorts scores by popularity and starves tail tracks of gradient signal. Combine corrected in-batch negatives with uniform and hard negatives, tune temperature, and evaluate recall stratified by track popularity. Serving uses approximate nearest neighbours over item embeddings, so embedding geometry must suit inner-product search.",
  "followups": [
   "How does embedding dimension affect ANN recall and latency at 100 million items?",
   "When do cross-features in a ranker make retrieval quality less critical?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "In-batch negatives appear with probability proportional to popularity, so logits need log-Q correction subtracting log sampling probability.",
   "Without correction the model over-penalises popular tracks as negatives and under-learns tail distinctions.",
   "Mix in-batch negatives with uniformly sampled catalogue negatives and hard negatives from similar artists."
  ],
  "id": "spotify-335",
  "minutes": 45,
  "prompt": "A two-tower model trains with in-batch negatives over batches of 4,096 listening events from a catalogue of 100 million tracks. Derive the sampled softmax correction for popularity bias, explain why uncorrected in-batch negatives hurt tail tracks, and propose a negative sampling strategy that improves discovery.",
  "recency": "2024–2026",
  "role": "Research Engineer",
  "title": "Two-tower retrieval and in-batch negatives",
  "topic": "NLP & retrieval",
  "type": "Fundamentals"
 },
 {
  "company": "spotify",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Build eval sets for selection relevance, factual claim accuracy with human audit, and policy violations across languages and artist categories. Guardrails include retrieval-grounded generation, claim verification, profanity and harassment filters, and fallback to template commentary when confidence is low. Ship criteria set hard ceilings on severe violations and factual error rates, with staged rollout and rapid kill switches. Measure delight via session length, skips of commentary, and opt-out rate.",
  "followups": [
   "How do you evaluate commentary about living artists versus historical facts?",
   "What user controls reduce brand risk without killing the feature?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Separate track-selection quality from commentary factuality; they need different evals and fixes.",
   "Ground commentary in retrieved artist facts and constrain generation to verified claims.",
   "At 10 million sessions, 1% inappropriate means 100,000 incidents daily, so thresholds must be absolute, not just relative."
  ],
  "id": "spotify-336",
  "minutes": 45,
  "prompt": "An AI DJ generates spoken commentary and picks tracks from a user history; beta users love novelty but 4% of sessions contain factual errors about artists and 1% contain inappropriate comments. Design evaluation, guardrails, and a ship decision framework balancing delight, accuracy, and brand risk at 10 million sessions per day.",
  "recency": "2025–2026",
  "role": "AI Engineer",
  "title": "Generative DJ: evaluating an LLM that talks between songs",
  "topic": "Evals",
  "type": "Case"
 },
 {
  "company": "flipkart",
  "confidence": "Medium-High",
  "difficulty": "Easy",
  "editorial": "Use NDCG at 20 with gains such as 2^rel minus 1 divided by log2(rank plus 1), normalised by the ideal ordering. Complement it with purchase conversion and return rate online because clicks over-reward discounts and misleading images. Estimate click propensity by position from randomised swaps or use inverse propensity weighting when training from logs. Report confidence intervals by query cluster so a few high-volume queries do not hide long-tail regressions.",
  "followups": [
   "How would you label relevance when a listing is relevant but out of stock in the user's PIN code?",
   "What changes if the first screen shows only six products on low-end phones?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Think about position discounting because a relevant item at rank 2 matters more than at rank 19.",
   "Graded labels suggest NDCG rather than plain accuracy, while clicks need debiasing for position and price.",
   "Check the metric separately for head queries and long-tail regional-language queries."
  ],
  "id": "flipkart-337",
  "minutes": 25,
  "prompt": "Flipkart search for festive sarees returns 200 listings, but shoppers usually inspect only the first 20 on mobile. You have graded relevance labels from 0 to 3 and click logs and completed purchases from the last 30 days, logged separately. Which offline metric would you use to compare two rankers, and how would you avoid rewarding clickbait listings?",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "Choosing a ranking metric for saree search results",
  "topic": "Ranking & recsys",
  "type": "Fundamentals"
 },
 {
  "company": "flipkart",
  "confidence": "Medium-High",
  "difficulty": "Easy",
  "editorial": "First build a session-category CTE with flags for each event type, taking care that a session can span categories. Then sum the flags by category and compute paid sessions divided by view sessions as conversion. Use RANK or DENSE_RANK over paid sessions for ordering, and filter event_time before aggregation for partition pruning. Discuss duplicate paid events and why distinct order_id may be needed for revenue but not for session conversion. Count a session at a stage only if it reached the earlier stages in the same category first (first view ≤ add_to_cart ≤ paid by event_time); otherwise paid sessions need not be a subset of view sessions and conversion can exceed 100%.",
  "followups": [
   "How would you change the query for a seven-day attribution window instead of same-session conversion?",
   "How do you handle a user who views electronics but pays for a fashion item in the same session?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Aggregate to one row per session and category before counting stages.",
   "Use conditional aggregation with MAX on stage flags inside each session.",
   "Rank after aggregation, and guard the conversion division against zero views."
  ],
  "id": "flipkart-338",
  "minutes": 30,
  "prompt": "You have events(user_id, session_id, event_time, event_type, category, order_id) for the last 90 days, where event_type is view, add_to_cart, checkout or paid. Write SQL to report, by category, distinct sessions viewing, adding to cart and paying within the same session. Also compute view-to-paid conversion and rank categories by paid sessions.",
  "recency": "2025–2026",
  "role": "Data Scientist",
  "title": "SQL funnel from product view to paid order by category",
  "topic": "SQL & data",
  "type": "SQL"
 },
 {
  "company": "flipkart",
  "confidence": "Medium",
  "difficulty": "Easy",
  "editorial": "Train a calibrated classifier such as gradient boosting with class weighting or focal-style reweighting only if it improves ranking at the intervention capacity. Evaluate with PR-AUC, precision and recall at the top 10 percent, and calibration by decile rather than ROC-AUC alone. Split by time; if user-history features are used, compute them strictly as-of checkout so the same user appearing on both sides does not leak future returns. Choose the threshold from capacity and expected saved return cost minus guidance friction, then monitor return reasons separately for size versus quality.",
  "followups": [
   "What if offering guidance itself changes return behaviour and contaminates labels?",
   "How would you explain a high-risk prediction to a category manager?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Accuracy is misleading when predicting no return for everyone already scores 96 percent.",
   "The intervention capacity fixes the operating point, so precision and recall at the top decile matter.",
   "Size, brand and prior return history must be known at checkout to avoid leakage."
  ],
  "id": "flipkart-339",
  "minutes": 25,
  "prompt": "At checkout, a model predicts whether a fashion order will be returned within 14 days of delivery, with a 4 percent positive rate across 2 million orders; only features known at checkout may be used. The business can offer size guidance to the riskiest 10 percent of orders. How would you train, evaluate and threshold this model?",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Predicting returns when only 4 percent of orders come back",
  "topic": "Classical ML",
  "type": "Fundamentals"
 },
 {
  "company": "flipkart",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Initialise item embeddings from content features and nearest neighbours among established SKUs, then blend content-based scores with popularity priors shrunk by uncertainty. Allocate a capped exploration share, for example 5 percent of one rail, using contextual bandits with category and price context. Update posteriors on purchase, return and rating signals with time decay, and promote items only when lower confidence bounds clear category baselines. Guardrails should include overall conversion, return rate, seller diversity and cannibalisation of higher-margin brands.",
  "followups": [
   "How would you detect that early buyers are employees or incentivised reviewers?",
   "When should exploration stop for a SKU that gets clicks but no purchases?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Borrow signal from category, price band, attributes and image or text embeddings of similar products.",
   "Reserve a small exploration slot rather than mixing unproven items uniformly into the main rail.",
   "Define success as incremental margin and repeat purchase, not raw clicks on the new brand."
  ],
  "id": "flipkart-340",
  "minutes": 40,
  "prompt": "Flipkart launches a private-label home brand with 800 SKUs and no purchase history, while similar national brands have years of data. The brand must appear in home-page recommendations without displacing proven sellers too aggressively. Design a cold-start strategy for the first 30 days with measurable guardrails.",
  "recency": "2025–2026",
  "role": "Applied Scientist",
  "title": "Cold-start recommendations for a new private-label brand",
  "topic": "Ranking & recsys",
  "type": "Case"
 },
 {
  "company": "flipkart",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Build an offline-normalised trie or inverted index over historical queries, catalogue terms and brand aliases, sharded by prefix with in-memory serving. Rank candidates with a lightweight model using prefix match quality, historical CTR, conversion, recency and personalisation features that are cheap to fetch. Precompute top suggestions for head prefixes, cache by normalised prefix and region, and set strict timeouts with static fallbacks. Evaluate with suggestion acceptance rate, zero-result rate after selection, p95 latency and downstream conversion, slicing by language and device class. Parse structured constraints (price ceilings like 'under 500', sizes, colours) out of the typed prefix and apply them as filters on suggested queries/results rather than treating them as literal prefix text.",
  "followups": [
   "How do you stop offensive or competitor-manipulated suggestions from surfacing?",
   "How would you personalise suggestions without leaking a shared family phone's history?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Separate prefix retrieval from ranking so latency stays bounded under sale traffic.",
   "Normalise transliteration and spelling variants before indexing, but keep the original query for display.",
   "Cache head prefixes aggressively and degrade to popular category suggestions on timeout."
  ],
  "id": "flipkart-341",
  "minutes": 45,
  "prompt": "Flipkart autosuggest must answer in under 80 milliseconds at p95 for queries like kurti under 500, mobail cover and saree for diwali. Traffic peaks at 60,000 requests per second during sale hours. Design the suggestion system, including candidate generation, ranking and fallback behaviour.",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Autosuggest for Hinglish and misspelled search queries",
  "topic": "Ranking & recsys",
  "type": "System design"
 },
 {
  "company": "flipkart",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "For each query, scan the ranked list once with a seen set, counting relevant hits in the first k unique items for precision and recall. Precision@k divides by k even when fewer than k unique results are returned; recall divides by total relevant items. Queries with empty relevance sets are excluded from recall and MRR but counted and reported. MRR is computed over the full deduplicated list, averaging 1 divided by the first relevant rank, with zero when none appears. The scan is linear in total results plus relevance-set size, and tests should cover duplicates, empty relevance, k larger than the list and ties in input order.",
  "followups": [
   "How would you extend the code to NDCG with graded relevance?",
   "How do you compute these metrics in a streaming fashion over billions of impressions?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Deduplicate ranked results while preserving first occurrence order before scoring.",
   "MRR uses the rank of the first relevant item, not the count of relevant items.",
   "Decide explicitly whether queries with no relevant items are excluded or scored as zero."
  ],
  "id": "flipkart-342",
  "minutes": 35,
  "prompt": "Given ranked product IDs for many queries and a set of relevant product IDs per query, implement precision at k, recall at k and mean reciprocal rank in Python. Queries may have duplicate product IDs, missing relevance sets or fewer than k results. State the time complexity and handle edge cases cleanly. Precision@k divides by k even when fewer than k unique results are returned; queries with empty relevance sets are excluded from recall and MRR but counted and reported; MRR is computed over the full deduplicated list.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Coding precision at k for marketplace search evaluation",
  "topic": "ML coding",
  "type": "ML coding"
 },
 {
  "company": "flipkart",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "The naive user-level difference mixes the coupon effect with equilibrium price changes, so it understates or overstates incrementality depending on seller response. Redesign with cluster randomisation by city-category or switchbacks by time block, measuring prices, seller participation, conversion and margin at cluster level. Use cluster-robust standard errors and pre-period covariates for variance reduction. If clusters are few, use randomisation inference and report the minimum detectable effect honestly rather than forcing user-level significance.",
  "followups": [
   "How long should washout be if sellers update prices every six hours?",
   "What if national sellers cannot vary prices by city?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Seller price response is interference between treated and control users in the same marketplace.",
   "User-level randomisation cannot isolate a supply-side reaction that affects everyone.",
   "Consider geo, category or time-based switchback designs with washout periods."
  ],
  "id": "flipkart-343",
  "minutes": 40,
  "prompt": "Flipkart tests an extra 5 percent coupon for 10 percent of users in electronics, but marketplace sellers can see demand shifts and change prices within hours. After two weeks, treated users convert 3 percent more while control prices also fall. How do you estimate the true incremental effect and redesign the test?",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "Discount experiment where sellers react to treatment prices",
  "topic": "Experimentation",
  "type": "Case"
 },
 {
  "company": "flipkart",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "orders_last_7d is suspicious if its window is computed at extraction time rather than as-of impression. Seller rating and the delivery promise as displayed at impression time are legitimate; they leak only if rebuilt from later values (e.g. final rating, actual delivery time) instead of the values shown. Rebuild features with point-in-time joins using event timestamps and compare offline AUC under time-based splits. Run ablation and timestamp-shuffle tests, and inspect feature importance concentration for a single implausibly predictive field. Add training-serving skew checks that replay logged serving features against offline reconstruction.",
  "followups": [
   "How would you version features so this cannot recur silently?",
   "What leakage can remain even with correct as-of joins?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Ask when each feature value becomes known relative to the impression timestamp.",
   "Aggregates computed over a window that includes the label event leak the future.",
   "Point-in-time correctness needs as-of joins, not end-of-day snapshots."
  ],
  "id": "flipkart-344",
  "minutes": 30,
  "prompt": "A CTR model for product listings jumps from 0.71 to 0.93 AUC after adding seller rating, delivery promise and a feature called orders_last_7d. Online performance does not improve. Which features are suspicious, and how would you prove leakage before retraining?",
  "recency": "2025–2026",
  "role": "Applied Scientist",
  "title": "Leakage hunt in a click-through-rate model",
  "topic": "Production ML",
  "type": "Fundamentals"
 },
 {
  "company": "flipkart",
  "confidence": "Medium-High",
  "difficulty": "Hard",
  "editorial": "Precompute diversified candidate sets per user or segment offline and refresh them incrementally from click and purchase streams. At serving time, fetch candidates from a low-latency store, apply live inventory, price and eligibility filters, then rerank with a small model or cached scores plus freshness boosts. Use request coalescing, regional caches, autoscaling with headroom and circuit breakers that fall back to category popularity rails. Monitor p99 latency, cache hit rate, out-of-stock impression rate and conversion by degradation tier, and rehearse load shedding with synthetic sale traffic.",
  "followups": [
   "How do you avoid recommending a doorbuster that sold out seconds ago?",
   "What consistency guarantees do you need between price shown and checkout price?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Precompute candidate pools per user segment and rerank cheaply with live stock and price filters.",
   "Separate hard constraints like availability from soft ranking scores.",
   "Plan graceful degradation tiers before the sale, not during the incident."
  ],
  "id": "flipkart-345",
  "minutes": 50,
  "prompt": "During Big Billion Days, home-page recommendation traffic rises tenfold for six hours, inventory changes every minute and p99 latency must stay under 150 milliseconds. Design a serving system that stays fresh on stock and price without recomputing full personalisation per request. Include failure modes and load shedding.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Big Billion Days recommendations at ten times traffic",
  "topic": "Production ML",
  "type": "System design"
 },
 {
  "company": "flipkart",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Combine behavioural signals such as review burst z-scores, shared devices or payment instruments, near-duplicate text embeddings and verified-purchase share into a risk score. Validate against confirmed manipulation cases and manually labelled samples, reporting precision at enforcement thresholds rather than overall AUC. Use graduated actions from review quarantine and ranking demotion to payout holds, with evidence snapshots for appeals. Track downstream return rate, complaint rate and seller churn among falsely flagged sellers to tune the policy.",
  "followups": [
   "How would you detect a slow-drip manipulation campaign spread over months?",
   "What evidence would you show a seller who appeals a demotion?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Look for burstiness, reviewer overlap, text similarity and review-to-order ratio anomalies.",
   "High ratings with high returns is a stronger signal than rating level alone.",
   "Enforcement errors hurt honest new sellers, so precision at the action threshold matters."
  ],
  "id": "flipkart-346",
  "minutes": 45,
  "prompt": "A new seller in mobile accessories jumps from 3.6 to 4.8 stars in ten days with 4,000 reviews, while returns stay high. Flipkart must decide whether to suppress reviews, demote the seller or investigate manually. Design detection signals, a decision policy and an appeals-safe evaluation plan.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "Fake reviews and seller rating manipulation",
  "topic": "Classification & calibration",
  "type": "Case"
 },
 {
  "company": "flipkart",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Store per-query score and last-update time, applying decay factor 0.5 raised to elapsed minutes divided by 30 on each touch. With bounded vocabulary and no pruning, per-query decayed scores give exact top-k at O(n log k) per read. Pruning below a threshold or using a sketch makes results approximate — state the error you accept (a pruned query's residual is lost if it reappears) rather than claiming exactness. Complexity is O(1) amortised per event for hash updates and O(n log k) per top-k read, with memory is O(vocabulary) for exact scoring, or bounded by sketch size when approximate.",
  "followups": [
   "How do you handle late or out-of-order events from mobile clients?",
   "How would you make trending lists region-specific without multiplying memory?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Exponential decay lets you update a stored score lazily using elapsed time since last update.",
   "Exact top-k needs bounded vocabulary with no pruning; pruning or a sketch makes results approximate.",
   "Heap maintenance on every event is wasteful if reads are far rarer than writes."
  ],
  "id": "flipkart-347",
  "minutes": 45,
  "prompt": "Implement a service that ingests search events with timestamps and returns the top 50 trending queries over a decaying window, where an event's weight halves every 30 minutes. The stream reaches 20,000 events per second and queries are normalised strings. Discuss exact versus approximate approaches and memory bounds.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Streaming top trending searches with time decay",
  "topic": "ML coding",
  "type": "ML coding"
 },
 {
  "company": "flipkart",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Use switchback randomisation over time blocks, for example two-hour blocks randomised within dayparts, with washout intervals excluded from analysis. Measure marketplace revenue, organic conversion, sponsored click share, stock-outs and seller concentration at block level. Adjust for hour-of-week effects and pre-period baselines, and use randomisation inference because blocks, not users, are the independent units. Power depends on block count and autocorrelation, so simulate from historical data before committing to a three-week readout. State the washout length and check sensitivity to it; inventory depleted in a treatment block does not refill during washout, so if carryover plausibly exceeds the block length, use longer blocks or a geo design instead and say so.",
  "followups": [
   "What if a sale event falls inside the experiment window?",
   "How do you handle users who search in both treatment and control blocks?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Time-based switchbacks expose the whole marketplace to one policy at a time.",
   "Carryover from inventory depletion and seller learning contaminates adjacent blocks.",
   "Randomise block order and length, then analyse at block level with pre-period adjustment."
  ],
  "id": "flipkart-348",
  "minutes": 50,
  "prompt": "A new search ranker may cannibalise sponsored listings and shift seller inventory, so user-level A/B results look positive but marketplace revenue is unclear. Leadership wants a launch decision in three weeks. Design an experiment that captures marketplace-level effects with credible uncertainty.",
  "recency": "2025–2026",
  "role": "Applied Scientist",
  "title": "Switchback design for search ranking changes",
  "topic": "Experimentation",
  "type": "Case"
 },
 {
  "company": "swiggy",
  "confidence": "Medium-High",
  "difficulty": "Easy",
  "editorial": "Train with quantile loss at a chosen service level, such as the 70th percentile, or pinball loss that penalises underprediction more than overprediction. Evaluate with pinball loss at the chosen quantile and realised coverage (share delivered by the promise); report median absolute error only for the median forecast, not for a 70th-percentile promise. Slice by rain, distance, restaurant prep time and peak hour because tail behaviour concentrates there. The promise shown to users can be a calibrated quantile while operations still track mean delay for capacity planning.",
  "followups": [
   "How would you choose the quantile when faster promises raise conversion but hurt trust?",
   "What changes for Instamart-style 10-minute promises?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Squared error chases extreme delays and distorts the typical order.",
   "Customers feel late deliveries more than early ones, so asymmetric loss may fit the promise.",
   "Report error by promised bucket, not only as one global average."
  ],
  "id": "swiggy-349",
  "minutes": 25,
  "prompt": "Swiggy shows a delivery promise of 35 minutes, but actual times range from 20 to 90 minutes with a long right tail during rain. A model minimising mean squared error produces a single number that is neither a typical time nor a safe promise: the tail drags it above the median yet ~half of rainy-day orders still arrive later than promised. Which loss and metrics would you use instead?",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "Why median ETA error beats mean error for rider promises",
  "topic": "Product sense",
  "type": "Fundamentals"
 },
 {
  "company": "swiggy",
  "confidence": "Medium-High",
  "difficulty": "Easy",
  "editorial": "Use a window function to pick the first order per user, breaking ties by order_id for determinism and stating that choice. Then left join orders in the following 30 days, aggregate to one row per user with a repeat flag and second-order amount, and roll up by first cuisine. Filter city before the window only if the cohort definition is first Bengaluru order rather than first overall order. Discuss timezone handling for month boundaries and excluding cancelled orders if a status column exists. Define the second order as the earliest order strictly after the first (ties broken by order_id) within 30 days, and average its amount over users who repeated, reporting the repeater count beside it. Group output by first-order month and first cuisine.",
  "followups": [
   "How would you extend this to 30, 60 and 90 day retention curves?",
   "How do you avoid counting a refunded first order as cohort entry?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "ROW_NUMBER partitioned by user ordered by order_time identifies the first order.",
   "Join later orders back to the cohort row with a 30-day window condition.",
   "Aggregate second orders per user first so heavy users do not dominate the average."
  ],
  "id": "swiggy-350",
  "minutes": 30,
  "prompt": "Given orders(order_id, user_id, order_time, cuisine, city, amount), find each user's first order month and first cuisine in Bengaluru. For each first-order month and first-cuisine cohort, report users, share ordering again within 30 days and average second-order amount. Write the SQL and note tie-handling for simultaneous first orders.",
  "recency": "2025–2026",
  "role": "Data Scientist",
  "title": "SQL repeat-order cohort by first cuisine",
  "topic": "SQL & data",
  "type": "SQL"
 },
 {
  "company": "swiggy",
  "confidence": "Medium",
  "difficulty": "Easy",
  "editorial": "Estimate the net benefit of alerting at each candidate threshold using calibrated probabilities, coupon cost, ticket reduction and retention value. Choose the threshold where marginal expected benefit crosses zero, subject to messaging capacity and user fatigue limits. Validate with a randomised holdout because alerted users behave differently from unalerted ones. Monitor precision, recall and calibration by city and peak period, since a global threshold can over-alert in rain-disrupted zones.",
  "followups": [
   "What if coupons train users to expect compensation for small delays?",
   "How would you personalise the threshold by user value?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "The threshold is a cost decision, not a default 0.5 probability cutoff.",
   "Compare expected coupon and messaging cost against avoided ticket and churn cost.",
   "Calibration matters because the threshold is applied to predicted probabilities."
  ],
  "id": "swiggy-351",
  "minutes": 25,
  "prompt": "A classifier predicts whether an order will arrive more than 10 minutes late, with a 12 percent base rate. Sending a proactive apology with a coupon costs money but reduces support tickets. How do you pick the alert threshold?",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Delay alert threshold for proactive customer messages",
  "topic": "Classical ML",
  "type": "Fundamentals"
 },
 {
  "company": "swiggy",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Score restaurants with a weighted combination of order probability, expected margin, ETA penalty, lateness risk and diversity or novelty bonuses, with hard filters for closed or unreachable outlets. Train the relevance model on orders with position-bias correction and calibrate ETA separately. Evaluate offline with NDCG on orders and online with conversion, on-time rate, repeat rate and new-restaurant share. Tune weights through experiments rather than intuition, and show Pareto trade-offs between conversion and lateness to product owners.",
  "followups": [
   "How do you rank for a user with no order history in a new city?",
   "Should sponsored restaurants use the same objective with a bid term?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "A single click objective ignores delivery cost, lateness and repeat-order value.",
   "Multi-objective scoring needs explicit trade-off weights leadership can inspect.",
   "Exploration slots protect new restaurants from a rich-get-richer loop."
  ],
  "id": "swiggy-352",
  "minutes": 40,
  "prompt": "Swiggy's home feed in Pune ranks restaurants by predicted order probability, but distant high-rated outlets crowd out nearby options and late deliveries rise. Product wants personalisation without hurting ETA or new restaurant discovery. Design the ranking objective and evaluation.",
  "recency": "2025–2026",
  "role": "Applied Scientist",
  "title": "Restaurant ranking that balances taste and delivery time",
  "topic": "Ranking & recsys",
  "type": "Case"
 },
 {
  "company": "swiggy",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Model prep time from restaurant, dish complexity, kitchen load and time of day, and travel legs from distance, road speed, weather and rider history, combining them with uncertainty rather than point sums alone. Serve features from a streaming store with rider GPS and order state, cache restaurant embeddings, and run a gradient-boosted or neural quantile model within the latency budget. Recalculate on state changes and every minute during transit, widening intervals when signals go stale. Monitor pinball loss, promise calibration and component errors by city, weather and peak hour, with drift alerts for new restaurant cohorts. Prep and rider-to-restaurant travel run in parallel: time to pickup is max(prep remaining, rider arrival) plus handover wait, not their sum; only the restaurant-to-customer leg adds serially.",
  "followups": [
   "How do you handle a rider who stops moving for reasons unrelated to the order?",
   "How should ETA uncertainty feed rider assignment decisions?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Decompose ETA into prep, rider-to-restaurant (parallel with prep) and restaurant-to-customer legs.",
   "Each component has different drivers and update cadence.",
   "Fallbacks matter when GPS pings stop or a restaurant never marks food ready."
  ],
  "id": "swiggy-353",
  "minutes": 45,
  "prompt": "Design Swiggy's ETA system for 1 million orders a day across 500 cities, updating as rider location, restaurant prep status and traffic change. Predictions must serve in under 100 milliseconds and remain accurate during monsoon disruptions. Cover features, model structure, serving and monitoring.",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Designing ETA prediction from prep to doorstep",
  "topic": "Product sense",
  "type": "System design"
 },
 {
  "company": "swiggy",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Generate candidate pairs within a distance cutoff using a spatial grid to avoid quadratic blowup, sort by distance, and assign greedily while tracking rider capacity and pickup compatibility. Unassigned orders remain for the next dispatch cycle or a wider radius. Greedy fails when a near rider is uniquely positioned for a remote order, which optimal bipartite matching or min-cost flow handles at higher compute cost. With P candidate pairs the sort dominates at O(P log P) time and O(P) memory. State the grid cutoff explicitly and what happens to orders whose only feasible rider lies beyond it (widen the radius or leave unassigned by design). Test capacity, compatibility and empty-input cases.",
  "followups": [
   "How would you add order age so old orders are not starved?",
   "When is Hungarian matching worth its latency in dispatch?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Sort candidate rider-order pairs by distance and assign in that order while respecting capacity.",
   "The second-order rule needs a pairwise pickup distance check against the first assigned order.",
   "Greedy can strand a remote order that only one rider could serve."
  ],
  "id": "swiggy-354",
  "minutes": 40,
  "prompt": "Given pending orders with pickup locations and riders with current locations and remaining capacity, implement an assignment that minimises total pickup distance greedily. Each rider can take up to two orders if pickups are within 1 kilometre of each other. Return assignments and unassigned orders, and discuss when greedy fails.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Coding greedy rider assignment with capacity limits",
  "topic": "ML coding",
  "type": "ML coding"
 },
 {
  "company": "swiggy",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Define the primary metric as contribution margin per eligible user over at least four weeks, including delivery cost, discounts and support cost. Analyse pre-registered segments by prior frequency and average basket, with interaction tests rather than cherry-picked slices. Guardrails include order frequency, cancellation rate, ETA, restaurant concentration and complaint rate. Use CUPED with pre-period spend to reduce variance and check novelty effects by week before recommending rollout.",
  "followups": [
   "How would you test personalised thresholds without confusing users?",
   "What if restaurants raise menu prices in response to the threshold?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Judge contribution margin per user over weeks, not basket size on the first order.",
   "Light and heavy users respond differently to thresholds, so pre-specify segments.",
   "Watch restaurant mix shift toward high-ticket outlets as a side effect."
  ],
  "id": "swiggy-355",
  "minutes": 40,
  "prompt": "Swiggy tests raising the free-delivery threshold from 199 rupees (control) to 249 rupees (treatment) for 5 percent of users in Hyderabad. Basket size rises but order frequency falls slightly among light users. How do you decide whether to roll out, and what segments and guardrails matter?",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "Free-delivery threshold experiment with basket effects",
  "topic": "Experimentation",
  "type": "Case"
 },
 {
  "company": "swiggy",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Immediately apply zone-level calibration offsets and wider promise quantiles, tighten dispatch radius where rider supply collapsed, and add human operations overrides for flooded zones. Retrain with weather features, sample weighting for rainy periods and training data spanning prior monsoons, validating on held-out storm days. Add drift monitors on rainfall distribution, rider acceptance and ETA residuals with alert thresholds tied to user impact. Before next season, run game-day simulations and precompute fallback policies by rainfall intensity band.",
  "followups": [
   "How do you avoid overcorrecting after one extreme day?",
   "Which signals distinguish demand surge from supply collapse in real time?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Immediate fixes are calibration and promise widening, not a rushed full retrain.",
   "Weather must be a first-class feature with zone-level rainfall intensity.",
   "Evaluate on held-out rainy days from prior years to simulate the regime shift."
  ],
  "id": "swiggy-356",
  "minutes": 35,
  "prompt": "Mumbai monsoon week doubles order volume in some zones, rider supply drops 25 percent and ETA error rises 40 percent. Your models were trained mostly on dry-season data. What do you change immediately, and what do you fix before next monsoon?",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Monsoon drift in demand and ETA models",
  "topic": "Production ML",
  "type": "Case"
 },
 {
  "company": "swiggy",
  "confidence": "Medium-High",
  "difficulty": "Hard",
  "editorial": "Frame dispatch as rolling-horizon optimisation that scores candidate batches by travel time, prep readiness, delay penalty per order, rider cost and lateness risk. Allow a short wait only when predicted matching probability within the window is high and the first order's promise slack covers the delay. Solve assignment with min-cost matching over candidate batches generated by spatial and temporal proximity, rerun every few seconds. Evaluate with simulation on historical peaks, then live experiments measuring cost per order, on-time rate, food temperature complaints and rider earnings per hour.",
  "followups": [
   "How do you prevent batching from systematically delaying low-value orders?",
   "What changes when one order is from a cloud kitchen with unpredictable prep?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Batching is a sequential decision under uncertainty about future orders.",
   "The objective must price delay to the first customer against rider cost saved.",
   "Waiting windows should shrink as the first order ages or food gets ready."
  ],
  "id": "swiggy-357",
  "minutes": 50,
  "prompt": "In dense Bengaluru zones, batching two orders per rider cuts cost per delivery by 18 percent but can delay the first order by 12 minutes. Design a batching policy that decides in real time which orders to pair, when to wait for a match and when to dispatch solo. Include optimisation objective and evaluation.",
  "recency": "2025–2026",
  "role": "Applied Scientist",
  "title": "Batching orders without making the first customer wait",
  "topic": "Product sense",
  "type": "System design"
 },
 {
  "company": "swiggy",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Build hierarchical time-series or gradient-boosted quantile models with features for days relative to Diwali, weekday, weather, promotions, restaurant open counts and lagged demand. Reconcile zone-hour forecasts to city totals and calibrate intervals on prior festival weeks. Update daily with recent residuals while keeping the three-week staffing view stable enough for rider scheduling. Present operations with quantile-based staffing scenarios and expected lost orders at each level, rather than a single point forecast.",
  "followups": [
   "How do you forecast a zone with only two months of history?",
   "What if a cricket final overlaps the festival peak?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Festival effects need calendar features relative to the festival day, not fixed dates.",
   "Hierarchical forecasts should reconcile zone, city and national totals.",
   "Staffing needs prediction intervals because under- and over-staffing costs differ."
  ],
  "id": "swiggy-358",
  "minutes": 45,
  "prompt": "Diwali week demand in Delhi is forecast to rise 60 percent, but the exact peak day shifts each year and restaurant closures vary. Operations needs rider staffing by zone and hour three weeks ahead, updated daily. Design the forecasting approach and its uncertainty communication.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "Festival demand forecasting for rider staffing",
  "topic": "Forecasting",
  "type": "Case"
 },
 {
  "company": "swiggy",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Compute residuals as actual minus predicted. The ceil((n+1)·0.8)/n empirical quantile gives finite-sample 80% coverage only under exchangeability within the group. Shrinkage for small groups and recency weighting are pragmatic deviations that void that guarantee; validate realised coverage per group and recalibrate rather than claiming conformal coverage. Serve promises as prediction plus group offset, clamped to sane bounds, and monitor realised coverage by group daily. Sorting residuals per group dominates cost, so use streaming quantile sketches for large groups and exact sorts for small ones.",
  "followups": [
   "How does coverage degrade when tomorrow's weather differs from the calibration window?",
   "How would you calibrate jointly for distance buckets within a city?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "The promise is prediction plus the 80th percentile of residuals in the matching group.",
   "Small groups need shrinkage toward the city or global quantile — a pragmatic deviation that voids the finite-sample coverage guarantee.",
   "Recency weighting helps under weather shifts but breaks exchangeability, so realised coverage must be validated per group."
  ],
  "id": "swiggy-359",
  "minutes": 45,
  "prompt": "Implement conformal-style calibration that turns point ETA predictions into promise times with 80 percent coverage, using residuals from the last 14 days grouped by city and peak flag. Handle small groups, distribution shift and efficient updates. Return code structure and complexity.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Coding quantile calibration for delivery promises",
  "topic": "ML coding",
  "type": "ML coding"
 },
 {
  "company": "swiggy",
  "confidence": "Medium-High",
  "difficulty": "Hard",
  "editorial": "Uplift models estimate tau(x) as expected outcome under treatment minus control for users with features x, using learners such as T-learner, S-learner or causal forests on randomised data. Target users with high predicted uplift rather than high baseline propensity, excluding sure things and lost causes. Validate with Qini curves and uplift by decile on a randomised holdout, then confirm with a live experiment measuring incremental margin. Guard against coupon leakage to control users and account for order pull-forward from future days.",
  "followups": [
   "How do you handle users who receive coupons through other channels?",
   "What if uplift is high but basket margin is negative after discount?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Response models target likely buyers, who often need no incentive.",
   "Uplift estimates the difference between ordering with and without the coupon.",
   "Validation needs randomised coupon assignment, not historical targeting logs."
  ],
  "id": "swiggy-360",
  "minutes": 45,
  "prompt": "Swiggy sends 100-rupee coupons to users most likely to order, but many would have ordered anyway. Finance wants incremental orders per rupee of discount. Explain how uplift modelling differs from response modelling and how you would validate it.",
  "recency": "2024–2026",
  "role": "Applied Scientist",
  "title": "Coupon uplift modelling instead of response prediction",
  "topic": "Experimentation",
  "type": "Fundamentals"
 },
 {
  "company": "zomato",
  "confidence": "Medium",
  "difficulty": "Easy",
  "editorial": "Start with shrunk city-by-cuisine mean ratings as the baseline, then try regularised regression or gradient boosting. Evaluate with MAE and calibration by predicted band, since ranking new restaurants for onboarding support may matter more than exact stars. Choose a split that is time-based and chain-disjoint (e.g. assign whole chains to the later period) and verify no chain appears on both sides, so the model generalises to genuinely new outlets. Report performance by cuisine and price band to catch systematic underprediction for budget outlets.",
  "followups": [
   "How would you incorporate early reviews without leaking the 90-day target?",
   "What if the business cares only about identifying restaurants below 3.5 stars?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "A city-cuisine average is a strong baseline that any model must beat.",
   "Mean absolute error is easier to interpret in stars than squared error.",
   "Random splits leak chain identity when outlets of one brand appear on both sides."
  ],
  "id": "zomato-361",
  "minutes": 25,
  "prompt": "Zomato wants to predict a new restaurant's average rating after 90 days from cuisine, price for two, location and opening offers. Ratings cluster between 3.5 and 4.5 with few extremes. Which baseline, metric and validation split would you choose? The target is the mean star rating over reviews received in the first 90 days; restaurants with no reviews are excluded from training and reported as a separate coverage slice.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "Predicting restaurant ratings without fooling yourself",
  "topic": "Classical ML",
  "type": "Fundamentals"
 },
 {
  "company": "zomato",
  "confidence": "Medium-High",
  "difficulty": "Easy",
  "editorial": "Filter to the last 30 days, aggregate revenue, count and average rating by city and restaurant, and apply HAVING count at least 500. Then rank with ROW_NUMBER over partition by city ordered by revenue descending and restaurant_id ascending, keeping ranks up to five. Note that average rating should ignore nulls and may need weighting if ratings are per item. Define the window as [current_date − 30 days, current_date) in the reporting timezone. An index on (city, restaurant_id, order_time) including amount and rating serves the grouping better than (order_time, city) alone.",
  "followups": [
   "How would you show tied restaurants sharing fifth place instead of cutting at five?",
   "How do you exclude cancelled and refunded orders from revenue?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Aggregate by city and restaurant first, then filter on order count with HAVING.",
   "ROW_NUMBER partitioned by city ranks within each city.",
   "Add restaurant_id as a tiebreaker so results are stable across runs."
  ],
  "id": "zomato-362",
  "minutes": 30,
  "prompt": "Given orders(order_id, restaurant_id, city, order_time, amount, rating), write SQL for the top 5 restaurants by revenue in each city over the last 30 days. Only include restaurants with at least 500 orders, and show order count and average rating. Handle ties deterministically.",
  "recency": "2025–2026",
  "role": "Data Scientist",
  "title": "SQL top restaurants per city with minimum order volume",
  "topic": "SQL & data",
  "type": "SQL"
 },
 {
  "company": "zomato",
  "confidence": "Medium",
  "difficulty": "Easy",
  "editorial": "Precision measures flag quality, while recall requires sampling unflagged reviews to estimate missed spam. Because false removals damage restaurant trust, use high-precision auto-removal, a middle band for human review or reduced visibility, and allow low-risk reviews through. Evaluate with precision at fixed review capacity and estimated recall from stratified sampling. Monitor by language and city because spam patterns and genuine review styles differ across regions.",
  "followups": [
   "How would you estimate recall without labelling every review?",
   "What appeal data would help retrain the filter fairly?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Precision of 70 percent means 30 percent of flagged reviews were genuine — whether flags are removed, demoted or reviewed is the policy choice.",
   "Recall needs an estimate of total spam, including spam the filter missed.",
   "Graduated actions beat a single delete-or-keep threshold."
  ],
  "id": "zomato-363",
  "minutes": 25,
  "prompt": "Zomato's review spam filter flags 2 percent of reviews, and manual review shows 70 percent of flags are truly spam. Restaurants complain when genuine reviews disappear. How do you interpret precision and recall here and choose an operating policy?",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Spam review filter precision and recall trade-off",
  "topic": "Classical ML",
  "type": "Fundamentals"
 },
 {
  "company": "zomato",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Infer intent segments from time of day, price filters used, distance and past orders, then rank with features for relevance, rating quality, price, ETA, open status and personal taste. Apply hard filters for closed outlets and soft penalties for long ETAs, with late-night boosts for outlets actually delivering. Train on orders with position-bias correction and evaluate NDCG by intent segment offline. Online, measure order conversion, time to order, cancellation and repeat rate, slicing by hour to verify the midnight fix.",
  "followups": [
   "How do you handle a user searching a misspelled dish name in Telugu transliteration?",
   "Should a famous outlet with 70-minute ETA outrank a nearby 4.2-star option?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Query intent varies by time, location and user history, not just keywords.",
   "Closed or slow outlets should be filtered or heavily penalised, not merely down-ranked.",
   "Session success means an order placed, not clicks on famous names."
  ],
  "id": "zomato-364",
  "minutes": 40,
  "prompt": "Searches for biryani in Hyderabad mix users wanting a specific famous outlet, the cheapest option and late-night delivery. Current ranking by rating buries open late-night places after midnight. Design intent-aware ranking and its evaluation.",
  "recency": "2025–2026",
  "role": "Applied Scientist",
  "title": "Ranking biryani results in Hyderabad by intent",
  "topic": "Ranking & recsys",
  "type": "Case"
 },
 {
  "company": "zomato",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Generate candidates from nearby popular venues, cuisine-affinity neighbours, saved places and trending lists by neighbourhood and occasion. Rank with a model using distance, rating quality, price fit, table availability, photos engagement and context features such as weekend evening or group size. Serve from precomputed city tiles with lightweight personalisation reranking inside the latency budget. Generate explanations from top contributing features, and evaluate with saves, table bookings, direction clicks and post-visit ratings rather than clicks alone.",
  "followups": [
   "How do you recommend for a group with conflicting cuisine preferences?",
   "How do you avoid showing the same five famous places to everyone?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Dining intent is contextual, so occasion and group signals outweigh delivery history.",
   "Candidate generation should blend location, cuisine affinity and trending places.",
   "Explanations must come from real ranking features, not invented text."
  ],
  "id": "zomato-365",
  "minutes": 45,
  "prompt": "Design Zomato's dining-out recommendation feed for users browsing weekend plans in Delhi NCR, where party size, occasion and neighbourhood matter more than past delivery orders. The feed must load in 200 milliseconds and explain why each place is shown. Cover signals, candidate generation and ranking.",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Designing restaurant recommendations for dining out",
  "topic": "Ranking & recsys",
  "type": "System design"
 },
 {
  "company": "zomato",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Score each candidate by summing co-order counts with cart items divided by a popularity term. Dividing by √candidate frequency is a cosine-style popularity damping; true lift would divide by candidate frequency itself (relative to base rates). State which you use and why, since they rank popular add-ons differently. Use a heap to keep the top five and exclude cart items and unavailable dishes. For empty carts, return restaurant bestsellers by recent order rate. Complexity is proportional to neighbours of cart items, and tests should cover empty history, ties, duplicates in the cart and popularity normalisation changing the ranking.",
  "followups": [
   "How would you add margin or prep-time constraints to suggestions?",
   "How do you update co-order counts in near real time?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Raw co-occurrence favours universally popular items like cold drinks.",
   "Normalise by item popularity using a lift or cosine-style score.",
   "Cold-start carts fall back to category bestsellers for the restaurant."
  ],
  "id": "zomato-366",
  "minutes": 35,
  "prompt": "Given a user's current cart items and historical co-order counts between dishes, implement suggestions for the top 5 add-on dishes. Exclude items already in the cart, normalise for dish popularity and handle cold-start carts. State complexity and test cases.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Coding session-based next-dish suggestions",
  "topic": "ML coding",
  "type": "ML coding"
 },
 {
  "company": "zomato",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "The treatment gain may partly be stolen capacity from control, so the user-level difference overstates net benefit. Redesign with larger geo clusters separated by rider pools or switchbacks over time, measuring orders, ETA, rider earnings and restaurant volume at cluster level. Use cluster-robust inference and pre-period adjustment, and report spillover metrics for adjacent zones explicitly. If clean clusters are impossible, model exposure to treated demand as a covariate and present bounds rather than a single point estimate.",
  "followups": [
   "How large must geo clusters be for rider pools to stay separate?",
   "What if competitors match the fee cut during the test?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Shared rider supply means treatment can harm control, violating independence.",
   "Zone-level effects need cluster-level analysis, not user-level significance.",
   "Measure total marketplace outcomes across both zones, not treatment alone."
  ],
  "id": "zomato-367",
  "minutes": 40,
  "prompt": "Zomato tests reducing delivery fee by 15 rupees for users in one Bengaluru zone, but riders and restaurants serve both treated and nearby control zones. Orders rise 6 percent in treatment while control-zone ETA worsens. How do you interpret and redesign this test?",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "Delivery fee experiment with restaurant supply effects",
  "topic": "Experimentation",
  "type": "Case"
 },
 {
  "company": "zomato",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Run image quality scoring for blur, glare and resolution at upload, then OCR with per-field confidence for item name, price and veg markers. Auto-publish high-confidence extractions, route low-confidence or high-price-impact fields to human review, and let restaurants confirm a structured preview before going live. Log corrections with source provenance, retrain on verified examples and monitor field-level accuracy by language and photo type. Guardrails include price sanity ranges by cuisine and alerts when a menu update changes many prices at once.",
  "followups": [
   "How do you detect a competitor uploading a fake menu for a restaurant?",
   "What latency budget fits an upload flow on slow networks?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Route by confidence and expected harm, since a wrong price costs more than a wrong description.",
   "Image quality checks should happen at upload, while the restaurant can still retake.",
   "Corrections from restaurants are training data only after verification."
  ],
  "id": "zomato-368",
  "minutes": 40,
  "prompt": "Restaurants upload menu photos that Zomato OCRs into structured items, but handwritten regional menus and low-light photos cause price errors that anger customers. Design a production pipeline with quality checks, human review routing and feedback loops.",
  "recency": "2025–2026",
  "role": "AI Engineer",
  "title": "Menu photo quality and OCR in production",
  "topic": "Production ML",
  "type": "Case"
 },
 {
  "company": "zomato",
  "confidence": "Medium-High",
  "difficulty": "Hard",
  "editorial": "Rank sponsored candidates by bid × predicted CTR × quality score (expected value per impression), subject to relevance/ETA floors, and blend them into organic results with capped slots and clear labels; charge the minimum per-click price that keeps the ad in its slot under the same quality adjustment. Measure advertiser return on spend, user conversion, complaint rate and 28-day retention in long-running holdouts. Add frequency caps and diversity rules so one chain cannot dominate every search in a neighbourhood.",
  "followups": [
   "How do you price ads when conversion tracking is delayed or missing?",
   "What stops restaurants from bidding on competitor names unfairly?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Ad rank should multiply bid by predicted quality, not sort by bid alone.",
   "Relevance floors prevent irrelevant high bidders from buying the top slot.",
   "Long-term retention effects need holdouts longer than a click experiment."
  ],
  "id": "zomato-369",
  "minutes": 50,
  "prompt": "Zomato sells sponsored slots in restaurant search, but aggressive ads reduce order conversion and repeat usage. Design an ads ranking system that balances advertiser value, user relevance and long-term retention, with clear labelling and measurement. Advertisers bid per click.",
  "recency": "2025–2026",
  "role": "Applied Scientist",
  "title": "Sponsored listing ranking without destroying trust",
  "topic": "Ranking & recsys",
  "type": "System design"
 },
 {
  "company": "zomato",
  "confidence": "Medium-High",
  "difficulty": "Hard",
  "editorial": "Forecast zone-level supply-demand gaps hourly and trigger graduated responses: wider promises, reduced dispatch radius for far orders, targeted rider incentives and temporary throttling of low-margin long-distance orders. Batch only where prep times align and promise slack exists, prioritising orders by age and lateness risk. Optimise expected contribution minus cancellation and churn penalties, with rider earnings per hour as a constraint. Evaluate by simulation on past rain events and live guardrails on cancellation, on-time rate and rider utilisation.",
  "followups": [
   "How do you communicate longer ETAs without collapsing demand entirely?",
   "Which orders should be protected when capacity cannot serve everyone?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Throttling low-probability orders early beats accepting orders that will be cancelled late.",
   "Surge incentives should target zones and hours where supply is actually elastic.",
   "Batching helps capacity but worsens the tail of lateness if overused."
  ],
  "id": "zomato-370",
  "minutes": 50,
  "prompt": "A rainy Friday in Delhi cuts rider supply by 30 percent while demand rises 45 percent, and ETAs are slipping past 60 minutes in South Delhi. You control dispatch radius, batching, surge incentives and order throttling. Design a policy that protects user trust and rider earnings.",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Rainy Friday allocation in Delhi with rider shortage",
  "topic": "Product sense",
  "type": "Case"
 },
 {
  "company": "zomato",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Maintain per-city baselines by hour and weekday using exponentially weighted averages of historical counts, with variance estimates for z-scores. Alert when observed counts fall below expected minus a threshold multiple of standard deviation for several consecutive minutes, adjusting for known festival or rain multipliers. Apply cooldown periods and deduplicate alerts by city and incident. Complexity is O(1) per city-minute update, and evaluation should replay past incidents and normal festival days to measure detection delay and false alarm rate. Freeze or down-weight baseline updates during confirmed incidents so the baseline does not absorb the drop it must detect, and calibrate the consecutive-minutes rule on replayed history because autocorrelated counts make per-minute z-scores overstate significance.",
  "followups": [
   "How do you distinguish a real outage from a payment gateway failure upstream?",
   "How should baselines adapt after a permanent demand shift?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Compare observed counts with a seasonal baseline, not a flat threshold.",
   "Poisson or negative binomial variance matters because counts fluctuate naturally.",
   "Cooldowns and confirmation windows prevent alert storms during brief dips."
  ],
  "id": "zomato-371",
  "minutes": 45,
  "prompt": "Implement a streaming detector that alerts when a city's order rate drops abnormally versus its expected pattern for that hour and weekday. Events arrive as timestamped order counts per minute for 100 cities, with festival and rain effects in history. Handle seasonality, false alarms and alert cooldowns.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Coding streaming anomaly detection for city order drops",
  "topic": "ML coding",
  "type": "ML coding"
 },
 {
  "company": "zomato",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Run a randomised offer experiment stratified by recency, frequency and city, with a pure holdout receiving no discount. Estimate uplift in visits and contribution margin, then train an uplift model on experimental data to target users with positive incremental margin. Track pull-forward by following users beyond the offer window and watch restaurant partner cost sharing. Roll out only to segments where the lower confidence bound on incremental margin stays positive.",
  "followups": [
   "How do you handle users who share membership benefits with family?",
   "What if restaurants fund discounts only for new customers?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Targeting likely returners wastes discount on users who need no incentive.",
   "Randomised discount offers identify incremental effect cleanly.",
   "Measure margin after restaurant-funded discounts, not visits alone."
  ],
  "id": "zomato-372",
  "minutes": 45,
  "prompt": "Zomato considers discounting its dining membership for users who dined out twice last month but not since. Many may return anyway during festival season. Design a targeting and measurement plan that estimates incremental visits and margin.",
  "recency": "2025–2026",
  "role": "Data Scientist",
  "title": "Membership uplift and churn among frequent diners",
  "topic": "Experimentation",
  "type": "Case"
 },
 {
  "company": "razorpay",
  "confidence": "Medium-High",
  "difficulty": "Easy",
  "editorial": "Rank transactions by calibrated fraud probability and review down to the capacity where marginal expected fraud loss prevented equals review plus friction cost. Evaluate with precision and recall at capacity, PR-AUC and expected loss saved per thousand transactions. Use amount-aware thresholds because blocking a 500-rupee order differs from blocking a 50,000-rupee order. Validate on time-based splits and monitor merchant-level false-block complaints after launch. If review catches a fraction q of flagged fraud, review when p·q·(fraud loss) exceeds review plus friction cost; with loss ≈ 8× review cost and q near 1 this implies alerting from roughly p ≈ 1/8, higher once false-block friction and q<1 are included.",
  "followups": [
   "How do delayed chargeback labels change evaluation timing?",
   "When should a transaction be blocked outright instead of reviewed?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "With rare fraud, precision at review capacity matters more than overall accuracy.",
   "Expected cost combines fraud loss, review cost and false-block friction.",
   "Thresholds should vary by transaction amount and merchant risk."
  ],
  "id": "razorpay-373",
  "minutes": 25,
  "prompt": "Razorpay flags risky transactions for review, where a missed fraud costs about eight times a manual review and a false block can lose a merchant's genuine customer. Fraud rate is 0.3 percent of transactions. How do you set and evaluate the alert threshold?",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "Fraud alert threshold when chargebacks cost eight times review",
  "topic": "Classification & calibration",
  "type": "Fundamentals"
 },
 {
  "company": "razorpay",
  "confidence": "Medium-High",
  "difficulty": "Easy",
  "editorial": "Truncate created_at to date in the reporting timezone, join merchants and filter is_test = false, then group by date, method and bank. Compute attempts as count, successes as sum of a status equals success flag, success rate as their ratio and successful amount as sum of amount for successes only. Apply HAVING attempts at least 1000 and order by date and success rate. Discuss retries inflating attempts and whether the unit should be payment attempts or unique orders. Pending attempts count in the denominator but not as successes.",
  "followups": [
   "How would you deduplicate retries of the same order?",
   "How do you alert when one bank's success rate drops suddenly?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Success rate is successful attempts divided by all attempts in the group.",
   "Filter test merchants before aggregation, using a flag or merchant list join.",
   "HAVING enforces the minimum attempts threshold after grouping."
  ],
  "id": "razorpay-374",
  "minutes": 30,
  "prompt": "Given payments(payment_id, merchant_id, method, bank, status, amount, created_at) with status in ('success','failed','pending') and merchants(merchant_id, is_test), write SQL for daily success rate and total successful amount by method and bank for the last 14 days. Exclude test merchants and show only method-bank pairs with at least 1,000 attempts per day. Pending attempts count in the denominator but not as successes; state the reporting timezone for the 14-day window.",
  "recency": "2025–2026",
  "role": "Data Scientist",
  "title": "SQL payment success rate by method and bank",
  "topic": "SQL & data",
  "type": "SQL"
 },
 {
  "company": "razorpay",
  "confidence": "Medium-High",
  "difficulty": "Easy",
  "editorial": "At 0.3 percent prevalence, a 1 percent false positive rate yields ~997 false alerts per 100,000 transactions; catching half the 300 frauds gives precision near 13 percent (≈7 false alerts per true fraud), so strong ROC-AUC coexists with poor alert quality. Report PR-AUC, precision and recall at review capacity, and expected loss prevented. Calibrate probabilities so thresholds map to expected cost. Slice metrics by payment method and merchant segment because aggregate ranking can hide a broken slice.",
  "followups": [
   "How does class weighting during training affect calibration?",
   "What sample size of confirmed fraud do you need for stable precision estimates?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "ROC-AUC measures ranking across all thresholds, not alert quality at one capacity.",
   "With rare positives, a small false positive rate still creates many false alerts.",
   "Precision-recall curves expose performance in the region operations can staff."
  ],
  "id": "razorpay-375",
  "minutes": 25,
  "prompt": "A fraud model reports 0.97 ROC-AUC but the operations team finds only 1 in 20 alerts is real fraud. Explain how both can be true and which metrics you would report instead. Use the 0.3 percent fraud base rate in your reasoning.",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Why ROC-AUC flatters a rare-fraud model",
  "topic": "Classical ML",
  "type": "Fundamentals"
 },
 {
  "company": "razorpay",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Model success probability by acquiring bank, payer bank, amount band and hour, then route with a contextual bandit such as Thompson sampling under per-bank capacity caps. Update posteriors on near-real-time outcomes with decay so salary-day degradation is learned quickly. Add circuit breakers for sharp success drops and smooth traffic shifts to avoid oscillation. Evaluate with switchback or geo-split experiments measuring success rate, latency and cost per successful transaction; pool contexts hierarchically (bank-level priors with payer-bank/amount offsets) so sparse cells still learn.",
  "followups": [
   "How do you handle a bank that is cheapest but slightly less reliable?",
   "What fallback order should retries follow after a timeout?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Routing is a contextual bandit problem with delayed and noisy success signals.",
   "Capacity constraints and rate limits at each bank bound the optimum.",
   "Exploration must continue because bank health changes without notice."
  ],
  "id": "razorpay-376",
  "minutes": 40,
  "prompt": "Razorpay can route UPI transactions through several acquiring banks whose success rates vary by hour, amount and payer bank. One bank drops from 92 to 78 percent success during salary-day peaks. Design a routing policy that adapts without oscillating or overloading the best bank.",
  "recency": "2025–2026",
  "role": "Applied Scientist",
  "title": "Checkout routing to lift UPI success rates",
  "topic": "Optimisation",
  "type": "Case"
 },
 {
  "company": "razorpay",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Compute velocity and device features in a streaming layer writing to a low-latency store, and fetch merchant aggregates from cache with bounded staleness. Serve a compact gradient-boosted or logistic model with precomputed embeddings, reserving heavier graph features for asynchronous review. On timeout, fall back to deterministic rules and amount-based step-up authentication rather than blocking everything. Monitor score distribution, alert rate and approval rate in real time, and join delayed chargebacks for weekly retraining with point-in-time features.",
  "followups": [
   "How do you prevent feature leakage from post-transaction signals?",
   "What happens during a feature store outage at peak sale hour?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Velocity features need streaming aggregation with strict freshness bounds.",
   "The model must degrade to rules when feature stores time out.",
   "Chargeback labels arrive weeks later, so monitoring cannot wait for labels."
  ],
  "id": "razorpay-377",
  "minutes": 45,
  "prompt": "Design Razorpay's real-time fraud scoring for card and UPI payments at 5,000 transactions per second with a 50 millisecond p99 budget. Features include velocity counts, device signals and merchant history. Cover feature serving, model choice, fallbacks and label delay.",
  "recency": "2024–2026",
  "role": "ML Engineer",
  "title": "Real-time fraud scoring under 50 milliseconds",
  "topic": "Classification & calibration",
  "type": "System design"
 },
 {
  "company": "razorpay",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Keep one deque per card with two pointers: advance the 10-minute pointer to subtract expired amounts from the short sum without removing events, and physically evict only past 24 hours. Define windows as (t−10m, t) and (t−24h, t), excluding the current transaction. Compute features before inserting the current transaction to exclude it. Each event is inserted and evicted once, giving amortised O(1) time per transaction. Bound memory by expiring card state after 24 hours of inactivity and discuss sharding by card hash for distributed streams.",
  "followups": [
   "How do you handle late events arriving out of order?",
   "How would you compute distinct merchant count in the window efficiently?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Keep a deque of recent events per card and evict those outside each window.",
   "Two windows can share one deque with separate running sums and pointers.",
   "Memory grows with active cards, so idle card state needs expiry."
  ],
  "id": "razorpay-378",
  "minutes": 40,
  "prompt": "Implement velocity features for a payment stream: for each transaction, compute count and total amount for the same card in the last 10 minutes and last 24 hours, excluding the current transaction. Events arrive in timestamp order but cards interleave. State complexity and memory management.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Coding sliding-window velocity features for fraud rules",
  "topic": "ML coding",
  "type": "ML coding"
 },
 {
  "company": "razorpay",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Define the primary metric as completed orders per failed first attempt within a fixed window, with revenue and support contacts as guardrails. Segment by failure reason, bank, amount and first-time versus repeat payer using pre-specified cuts. Check whether retries cannibalise later organic completion or create duplicate payment anxiety. Use sequential monitoring boundaries if leadership peeks daily, and size the test for the completion metric rather than the noisier retry metric.",
  "followups": [
   "How do you measure duplicate debit complaints caused by retries?",
   "Should the prompt differ for timeout failures versus bank declines?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Retry attempts are a vanity metric if completed orders barely move.",
   "Failure reason matters: insufficient balance retries rarely succeed.",
   "Randomise at user or order level consistently to avoid repeat exposure bias."
  ],
  "id": "razorpay-379",
  "minutes": 35,
  "prompt": "After a failed UPI payment, Razorpay tests a retry prompt suggesting a different app versus the current generic failure screen. Retry attempts rise 20 percent but overall order completion rises only 1 percent. How do you judge success and segment the result?",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "Retry prompt experiment at checkout",
  "topic": "Experimentation",
  "type": "Case"
 },
 {
  "company": "razorpay",
  "confidence": "Medium-High",
  "difficulty": "Medium",
  "editorial": "Combine mature chargeback labels with faster proxy signals, weighting proxies by their measured precision against eventual chargebacks. Use importance weighting or delayed-feedback methods so recent transactions are not treated as confirmed good. Monitor input drift, score distribution and alert outcomes by merchant category to detect new attacks early. Retrain frequently on rolling windows, validate on the most recent mature cohort and keep a rapid rule-deployment path for confirmed attack signatures.",
  "followups": [
   "How do you avoid training on your own blocking decisions as labels?",
   "What proxy label would you trust least, and why?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Training only on mature labels means the newest fraud is invisible.",
   "Proxy labels like issuer alerts or manual reviews arrive faster but are biased.",
   "Score and feature drift monitoring gives early warning before labels land."
  ],
  "id": "razorpay-380",
  "minutes": 40,
  "prompt": "Chargeback labels for Razorpay transactions arrive 30 to 90 days after payment, while fraud patterns shift within weeks during festive sales. A model trained on mature labels is missing a new attack pattern. How do you adapt training and monitoring?",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Delayed labels and drift in chargeback models",
  "topic": "Production ML",
  "type": "Case"
 },
 {
  "company": "razorpay",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Formulate routing as a contextual bandit. Define reward per attempt as margin·success − fee(success/failure as contracted) − latency penalty in currency, estimated per gateway and context. Add pacing controllers that track commitment progress and adjust shadow prices so volume targets are met without end-of-month dumping. Cap exploration share by amount band and merchant criticality, with instant circuit breakers on gateway degradation. Evaluate with switchbacks or logged-propensity off-policy estimates; interleaving does not respect volume commitments or gateway state.",
  "followups": [
   "How do you estimate counterfactual success for gateways not chosen?",
   "What if a gateway offers rebates that change effective fees retroactively?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "The reward is success value minus fee and latency cost, not success alone.",
   "Volume commitments turn routing into a constrained optimisation over time.",
   "Exploration on high-value transactions needs tighter caps than on small ones."
  ],
  "id": "razorpay-381",
  "minutes": 50,
  "prompt": "Razorpay routes card payments across gateways with different success rates, fees and latency, and each gateway has monthly volume commitments. Design an optimisation system that maximises successful payments net of cost while honouring commitments and learning gateway health. Include safe exploration limits.",
  "recency": "2025–2026",
  "role": "Applied Scientist",
  "title": "Multi-armed bandit payment routing with cost constraints",
  "topic": "Optimisation",
  "type": "System design"
 },
 {
  "company": "razorpay",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Build features from settlement level, volatility, growth, refund and chargeback rates, category seasonality and tenure, using only data before the offer date. Estimate probability of repayment shortfall, exposure at default and recovery through settlement withholding, then price the advance from expected loss plus capital cost. Set limits as a multiple of stable daily settlements rather than peak festive volume. Monitor early-warning triggers such as settlement drops or refund spikes and respond with reduced limits or higher withholding share.",
  "followups": [
   "How do you underwrite a merchant with only 60 days of history?",
   "What fairness checks apply across merchant categories and regions?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Settlement volatility and refund trends predict repayment stress better than average volume.",
   "Expected loss combines probability of default, exposure and recovery from future settlements.",
   "Covenants and dynamic repayment shares can cut loss before default."
  ],
  "id": "razorpay-382",
  "minutes": 45,
  "prompt": "Razorpay offers working-capital advances to merchants repaid as a share of daily settlements. A merchant with volatile festive sales and rising refunds requests a large advance. Design underwriting features, expected-loss estimation and monitoring triggers.",
  "recency": "2024–2026",
  "role": "Data Scientist",
  "title": "Merchant cash-advance risk from payment history",
  "topic": "Classification & calibration",
  "type": "Case"
 },
 {
  "company": "razorpay",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Build a graph with typed nodes and rarity-weighted edges, then use union-find or label propagation to find components, pruning ubiquitous nodes such as popular merchant IDs. Score components by cards per device, account age, transaction velocity and merchant newness rather than size alone. Hourly updates favour incremental union-find with periodic rebuilds to handle edge expiry. Validate against confirmed rings and sample large components manually, since hostels, families and corporate cards create legitimate sharing. Apply weights before component finding: keep only edges above a rarity threshold (or use weighted community detection), since union-find treats every kept edge equally. Prune ubiquitous nodes by degree, but retain merchant nodes below the degree cap so a single new merchant linking many cards remains visible.",
  "followups": [
   "How do you expire old edges so stale links stop merging components?",
   "When would graph embeddings beat hand-built component features?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Union-find finds components efficiently but one shared node can merge huge legitimate clusters.",
   "Weight edges by rarity so a shared household device counts less than a shared emulator fingerprint.",
   "Component features like card-to-device ratio separate rings from families."
  ],
  "id": "razorpay-383",
  "minutes": 50,
  "prompt": "Given transactions linking cards, devices, phone numbers and merchants, implement detection of suspicious connected components where many cards share few devices and transact at one new merchant. The graph has 10 million edges and updates hourly. Discuss algorithm choice, thresholds and false positives from shared family devices.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Coding detection of fraud rings in a transaction graph",
  "topic": "ML coding",
  "type": "ML coding"
 },
 {
  "company": "razorpay",
  "confidence": "Medium-High",
  "difficulty": "Hard",
  "editorial": "Step up when 0.7 times p times amount exceeds 0.08 times (1 minus p) times margin value, solving for the threshold p as a function of amount and margin. Higher amounts justify step-up at lower fraud probabilities, while low-margin transactions need stronger evidence. If predicted probabilities are miscalibrated by a factor, the effective threshold shifts by the same factor, so recalibrate with isotonic or Platt scaling on recent data. Validate the policy in an experiment measuring fraud loss, completion rate and net revenue jointly. Step up when p > 0.08M / (0.7A + 0.08M). If predicted probabilities overstate true risk by 2×, step-up triggers at half the intended true-risk threshold; understating by 2× doubles it.",
  "followups": [
   "How does the rule change if authentication also reduces chargeback fees?",
   "How would you estimate abandonment causally rather than from observational data?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Compare expected fraud loss avoided against expected margin lost from abandonment.",
   "The threshold probability scales inversely with transaction amount.",
   "A model that overstates risk by two times triggers step-up far too often."
  ],
  "id": "razorpay-384",
  "minutes": 45,
  "prompt": "Razorpay can step up risky card payments to extra authentication, which cuts fraud by 70 percent but causes 8 percent of genuine users to abandon. Derive a decision rule using calibrated fraud probability, transaction amount A and margin earned on a completed genuine order M (in rupees). Show how miscalibration changes the optimal threshold.",
  "recency": "2025–2026",
  "role": "Applied Scientist",
  "title": "Calibrated expected loss for step-up authentication",
  "topic": "Maths & proof",
  "type": "Fundamentals"
 }
];
