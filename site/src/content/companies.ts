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
   {"title": "Frontier lab loop synthesis", "url": "https://dev.to/frontierloop/what-the-anthropic-openai-swe-interview-loop-is-actually-like-from-60-reported-accounts-1c3g", "date": "accounts 2024-2026", "evidence": "Synthesis of public accounts", "confidence": "Medium"},
   {"title": "Public post: GPU batching design pattern (poster-tagged Anthropic, unverified verbatim)", "url": "https://www.reddit.com/r/OfferEngineering/comments/1yyle2y/anthropic_system_design_question_a_gpu_takes_100/", "date": "read 2027-01-02", "evidence": "Public candidate-pattern post; original adaptations only", "confidence": "Low-Medium (pattern)"},
   {"title": "Public post: stateful TaskManager coding pattern (poster-tagged Anthropic, unverified verbatim)", "url": "https://www.reddit.com/r/OfferEngineering/comments/1yv2ulv/anthropic_coding_screen_interview_design_a_team/", "date": "read 2027-01-02", "evidence": "Public candidate-pattern post; original adaptations only", "confidence": "Low-Medium (pattern)"}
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
 },
 {
  "id": "anthropic-385",
  "company": "anthropic",
  "title": "Choosing a Dynamic-Batching Deadline Under a Latency Budget",
  "role": "ML Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Design dynamic batching for one LLM replica receiving 900 requests/s. A batch may contain at most 100 requests, and one forward pass takes S(B)=20+0.6B ms for batch size B. Compare maximum waiting deadlines of 25, 50, and 100 ms, choose a deadline and replica count for stable operation, and explain how you would adapt the deadline when arrival rate or prompt length changes. For a first-order estimate, treat a batch collected over wait W as B approx. 900W (W in seconds), ignoring arrivals that queue during service, and state where that simplification breaks.",
  "hints": [
   "Expected arrivals during a wait W are approximately lambda times W; compare that batch size with service time.",
   "Capacity is B/S(B), not 1/S(B); check whether it exceeds 900 requests/s with headroom.",
   "A deadline that is stable on average can still fail at high utilisation because queueing delay grows nonlinearly."
  ],
  "editorial": "At 900 requests/s, waiting 25, 50, or 100 ms collects on average 22.5, 45, or 90 requests. Service times are respectively 20+0.6(22.5)=33.5 ms, 47 ms, and 74 ms, so capacities are 22.5/0.0335=672 requests/s, 45/0.047=957 requests/s, and 90/0.074=1,216 requests/s. Thus 25 ms is unstable on one replica, 50 ms is nominally stable but at 900/957=94% utilisation, where bursts create large queues, and 100 ms gives 74% utilisation but adds up to 100 ms for the first request (deadline measured from its arrival) and roughly 50 ms average waiting across a uniformly arriving batch. A sound design either uses two replicas with a roughly 50 ms deadline (each then sees about 450 requests/s, collects about 22.5 requests, and has about 672 requests/s capacity, i.e. 67% utilisation; a 25 ms deadline per replica would collect only about 11.3 requests and cap capacity near 421 requests/s, below its 450 requests/s share, so it would be unstable), routing to the least-loaded replica, or one replica with an adaptive deadline: dispatch immediately at B=100, dispatch earlier when the oldest request approaches its latency budget, and shorten the deadline when queues are already long because waiting no longer improves efficiency enough. Batch by compatible sequence-length buckets to avoid padding, cap total tokens as well as request count, and monitor batch-size distribution, queue age, utilisation, and p95/p99 latency. The unverified public pattern of batches near 100 and waits near 100 ms is only a starting hypothesis; production tuning must use measured S(B) for the actual model and hardware.",
  "followups": [
   "How does the answer change if S(B) grows quadratically because attention dominates for long prompts?",
   "Design a controller that adjusts the deadline every second without oscillating."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-386",
  "company": "anthropic",
  "title": "Continuous Batching Versus Static Batching for Variable-Length Decoding",
  "role": "AI Engineer",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "A decode step for a batch of 32 sequences takes 25 ms (assume the step time stays 25 ms in static batching even as sequences finish). Output lengths average 80 tokens but some requests need 200 tokens. Compare static batching, where no new request joins until all 32 finish, with continuous batching, where finished slots are refilled every step. Quantify token throughput, discuss scheduling overhead, and describe the scheduler state you need.",
  "hints": [
   "In static batching the batch lifetime is set by the maximum output length, not the mean.",
   "Continuous throughput is batch slots divided by step time if slots stay full.",
   "Account for prefill work stealing decode slots and for KV-cache admission."
  ],
  "editorial": "Static batching runs for the maximum 200 steps, so one batch takes 200 x 25 ms = 5 s and produces on average 32 x 80 = 2,560 useful tokens, giving 512 tokens/s; the remaining slot-steps are padding or idle work for finished sequences. Continuous batching refills each finished slot at the next step, so with 32 active sequences it produces 32 tokens per 25 ms, or 1,280 tokens/s, a 2.5x improvement. If refill, sampling, and KV allocation raise the step to 28 ms, throughput is 32/0.028 = 1,143 tokens/s, still about 2.23x the static design. The scheduler must track per-sequence prompt and generated lengths, KV block allocation, sampling parameters, stop conditions, priority, and arrival time; each iteration it forms a token budget, admits new prefills only if KV space and decode latency allow, removes finished sequences, and streams tokens. Risks include prefill bursts delaying decode, fragmentation of KV blocks, unfairness when long requests occupy slots, and head-of-line blocking from one very long prompt. Mitigations are chunked prefill, token-budget scheduling, maximum sequence and wait limits, and separate metrics for TTFT and per-token latency.",
  "followups": [
   "What happens when there are not enough waiting requests to keep all 32 slots full?",
   "How would you combine continuous batching with speculative decoding?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-387",
  "company": "anthropic",
  "title": "Using Little's Law to Size Inference Concurrency",
  "role": "ML Engineer",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2025–2026",
  "minutes": 30,
  "prompt": "An inference service receives 600 requests/s and each request spends on average 0.8 s in the system. Use Little's law to find mean concurrency. If an admission limit allows only 320 concurrent requests, what maximum throughput follows, how large is the backlog after 60 s of overload, and how many replicas are needed if each serves 150 requests/s at the target latency?",
  "hints": [
   "Little's law is L = lambda W for a stable system in steady state.",
   "A concurrency cap C and residence time W imply throughput at most C/W.",
   "Do not size exactly at 100% utilisation; queueing delay explodes near saturation."
  ],
  "editorial": "Little's law gives mean number in system L = lambda W = 600 x 0.8 = 480 concurrent requests. With a cap of 320 and the same 0.8 s residence time, maximum sustainable throughput is C/W = 320/0.8 = 400 requests/s. Arrivals exceed completions by 200 requests/s, so after 60 s the backlog outside the admission cap grows by about 12,000 requests (starting empty) unless requests are rejected, shed, or time out; those waiting requests also invalidate the original 0.8 s latency assumption. Four replicas at 150 requests/s each provide exactly 600 requests/s, i.e. 100% utilisation, which is not a stable operating point under bursty arrivals. Five replicas provide 750 requests/s and run at 600/750 = 80% utilisation, leaving headroom for bursts and failures. In practice, measure lambda and W by traffic class, because long-output requests dominate concurrency, set admission limits from KV memory as well as request count, and alert on queue age rather than only replica CPU/GPU utilisation. Little's law gives means, so p95 latency sizing still needs distributional measurements or queueing models.",
  "followups": [
   "How would you apply this separately to prefill and decode stages?",
   "What breaks in the calculation during a traffic spike that is not in steady state?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-388",
  "company": "anthropic",
  "title": "Sizing the KV Cache for a Grouped-Query Attention Model",
  "role": "Research Engineer",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "A model has 32 layers, 8 KV heads per layer, head dimension 128, and stores keys and values in FP16. Calculate KV-cache bytes per token, memory for one 8,192-token sequence, and how many sequences fit in a 64 GiB KV budget at full context versus at an average total length of 2,048 tokens. Discuss paging, fragmentation, and FP8 KV storage.",
  "hints": [
   "Count both K and V, all layers, KV heads only (not query heads), and 2 bytes per FP16 element.",
   "Convert with 1 GiB = 2^30 bytes to get clean numbers.",
   "Average-length capacity is not a guarantee; admission must reserve for growth."
  ],
  "editorial": "Per token and layer, K and V together contain 2 x 8 heads x 128 dimensions = 2,048 elements. At 2 bytes each that is 4,096 bytes per layer, and across 32 layers it is 131,072 bytes = 128 KiB per token. An 8,192-token sequence therefore needs 128 KiB x 8,192 = 1 GiB of KV cache, so a 64 GiB budget holds 64 such sequences before overhead. At an average total length of 2,048 tokens, each sequence uses 256 MiB and the same budget holds about 256 sequences, but admitting 256 is unsafe if many grow toward 8,192 tokens. A paged KV cache with, say, 16-token blocks avoids reserving maximum length up front and limits internal fragmentation to under one block per sequence, at the cost of block-table management; paging largely removes external fragmentation within the KV pool, leaving mainly sub-block internal waste. Admission control should reserve or forecast growth, preempt or swap low-priority sequences when blocks run out, and account for activation and weight memory outside the KV budget. FP8 KV storage halves the figures to 64 KiB per token and 0.5 GiB per full sequence, but needs quality evaluation, especially for long contexts and outlier activations, and scale metadata means the saving is slightly less than exactly half.",
  "followups": [
   "How does multi-query attention with 1 KV head change the result?",
   "Design eviction or preemption when KV blocks run out mid-generation."
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-389",
  "company": "anthropic",
  "title": "Prefill/Decode Disaggregation and Chunked Prefill",
  "role": "ML Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Prompts average 4,000 tokens. Prefill runs at 20,000 tokens/s, decode steps take 20 ms, and KV cache is 128 KiB per token. Compare colocating prefill and decode, chunked prefill with 512- or 256-token chunks, and disaggregated prefill/decode pools connected by a 25 GB/s link. Quantify TTFT, decode stalls, and KV transfer time.",
  "hints": [
   "Prefill time is prompt tokens divided by prefill rate.",
   "A prefill chunk blocks or shares the GPU for chunk_size / prefill_rate.",
   "KV transfer bytes are prompt length times bytes per token; watch GiB versus GB."
  ],
  "editorial": "Full prefill of 4,000 tokens at 20,000 tokens/s takes 200 ms, which is the prefill contribution to time to first token before queueing. If that prefill runs as one colocated job, ongoing decodes can stall for about 200 ms, ten normal 20 ms decode steps. Chunked prefill bounds each added interruption: a 512-token chunk takes 25.6 ms and a 256-token chunk takes 12.8 ms, so smaller chunks smooth decode latency but add scheduling overhead and may reduce prefill efficiency; the scheduler needs a token budget that protects decode SLOs while still making prefill progress. With disaggregation, prefill and decode pools scale independently and decode is isolated, but the prompt KV must move: 4,000 x 128 KiB = 500 MiB, which at 25 GB/s takes about 21 ms of raw transfer, plus serialisation, synchronisation, and possible layout conversion. So the disaggregated prefill-plus-transfer contribution to TTFT is roughly 221 ms before queueing, versus 200 ms colocated, even though ongoing decodes are protected. Disaggregation is attractive when prompts are long, prefill/decode ratios vary, or decode latency SLOs are strict; colocation with chunked prefill is simpler and avoids transfer and two-pool load balancing. Either design needs admission control by prompt tokens, backpressure between stages, and separate TTFT and inter-token latency metrics.",
  "followups": [
   "When would KV transfer cost exceed the benefit of disaggregation?",
   "How should the two pools be sized if prompt length doubles but output length stays fixed?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-390",
  "company": "anthropic",
  "title": "Fair Scheduling With Priority Aging for Mixed Tenants",
  "role": "AI Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Design scheduling for premium and free tenants sharing LLM capacity of 1,000 output tokens/s. Premium demand is 900 tokens/s and free demand is 300 tokens/s. Propose weighted fair sharing with weights 70:30, explain work conservation, and add priority aging where score = base priority + waiting_seconds/10, premium base 5 and free base 0. When can a free request overtake a newly arriving premium request?",
  "hints": [
   "Weights guarantee minimum shares, not maximum shares, in a work-conserving scheduler.",
   "Solve 0 + t/10 = 5 for the aging crossover.",
   "Fairness should be measured in tokens or GPU time, not only request count, because lengths differ."
  ],
  "editorial": "With weights 70:30 and both classes backlogged, weighted fair queueing gives premium about 700 tokens/s and free about 300 tokens/s of the 1,000 tokens/s capacity; free demand is fully met while premium queues or is rate-limited, which is the intended protection against starvation. The scheduler must be work-conserving: if free demand falls to 100 tokens/s, premium should receive the remaining 900 tokens/s rather than being capped at 700. Accounting should charge generated tokens and prefill tokens (weighted by cost), otherwise tenants with long prompts or outputs obtain unfair GPU time. For aging, a free request with base 0 reaches score 5 at t = 50 s and exceeds it for t > 50 s (at exactly 50 s the tie-break decides), so after just over 50 s it can overtake a newly arriving premium request with base 5 at a scheduling decision made then; this bounds starvation but does not bound total wait if the aged queue itself is huge. Combine per-tenant token buckets, weighted fair queueing at token granularity, aging with a cap, deadlines that drop or degrade stale requests, and dashboards for wait and throughput by tenant. Also guard against gaming by splitting requests or accounts, and reserve a small capacity slice for health checks and control traffic.",
  "followups": [
   "How do you prevent one tenant from gaming fairness by splitting into many small requests?",
   "Should fairness be per request, per tenant, or per token? Defend a choice."
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-391",
  "company": "anthropic",
  "title": "Backpressure and Admission Control During a Traffic Spike",
  "role": "ML Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "Capacity is 1,200 requests/s. Traffic spikes to 2,000 requests/s for 30 s. The queue holds 10,000 requests and the latency SLO allows at most 2 s of queueing. Calculate excess arrivals, time to fill the queue, and the queue length consistent with the SLO. Design admission, shedding, and client-retry behaviour.",
  "hints": [
   "Excess rate is arrival minus service rate; multiply by spike duration.",
   "Queueing delay is approximately queue length divided by service rate.",
   "Retries without jitter and budgets amplify overload."
  ],
  "editorial": "The spike creates excess arrivals of 2,000-1,200 = 800 requests/s, or 24,000 excess requests over 30 s. A 10,000-request queue fills in 10,000/800 = 12.5 s, after which requests must be rejected or shed. More importantly, a full queue implies about 10,000/1,200 = 8.3 s of queueing, and draining all 24,000 excess requests would take a further 20 s even if arrivals then stopped (longer if new arrivals keep using capacity), far beyond the 2 s queueing budget. The SLO-consistent queue is roughly service rate times allowed wait: 1,200 x 2 = 2,400 requests; beyond that, admitting a request mostly guarantees an SLO miss while consuming resources. Admission control should therefore reject fast with a retryable error and Retry-After, prioritise by tenant and deadline, shed optional work such as long generations or lower-priority batch jobs, degrade gracefully (shorter max output, smaller model) where product allows, and propagate backpressure to gateways so queues do not hide in multiple layers. Clients need exponential backoff with jitter, retry budgets, and idempotency keys. Autoscaling helps only if replicas arrive before the spike ends, so combine it with pre-provisioned headroom for predictable peaks and load tests that verify shedding behaviour.",
  "followups": [
   "Which requests should be shed first, and how do you make that policy auditable?",
   "How do you distinguish a genuine spike from a retry storm?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-392",
  "company": "anthropic",
  "title": "Meeting an SLO at Minimum GPU Cost",
  "role": "ML Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "Peak traffic is 400 requests/s, average traffic is 200 requests/s, and one GPU replica serves 40 requests/s at the p95 latency SLO. Replicas cost $2.40 per GPU-hour and you target at most 70% utilisation at peak. Calculate replicas, daily cost, and cost per million requests. Then evaluate a batching improvement that raises per-replica throughput to 50 requests/s, and state the monthly error budget for 99.9% availability.",
  "hints": [
   "Divide peak load by usable capacity per replica, then round up.",
   "Cost per million uses average volume, while replica count uses peak.",
   "99.9% over 30 days allows 0.1% downtime."
  ],
  "editorial": "Usable capacity per replica at 70% utilisation is 40 x 0.7 = 28 requests/s, so peak requires ceil(400/28) = ceil(14.29) = 15 replicas. At $2.40 per GPU-hour, daily cost if all 15 replicas are provisioned for the full day is 15 x 2.40 x 24 = $864. Average volume is 200 x 86,400 = 17.28 million requests/day, so cost is 864/17.28 = $50 per million requests. If batching raises throughput to 50 requests/s at the same SLO, usable capacity becomes 35 requests/s and replicas fall to ceil(400/35) = 12, costing 12 x 2.40 x 24 = $691.20/day, a 20% saving. That claim must be verified at p95/p99 latency, not just mean throughput, and across prompt/output mixes. A 99.9% monthly availability SLO over 30 days allows 0.001 x 30 x 24 x 60 = 43.2 minutes of downtime, so deployments, cold starts, and single-replica failures must fit inside that budget. That is a time-based budget; a request-based 99.9% SLO instead allows 0.1% of requests to fail, which is not interchangeable when traffic varies. Further savings come from autoscaling to average load, spot capacity for batch work, quantisation, prefix caching, and routing short requests to smaller models, each traded against SLO risk and quality.",
  "followups": [
   "How would autoscaling change the daily cost if replicas follow average load with a 5-minute lag?",
   "What measurements prove the batching improvement did not harm tail latency?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-393",
  "company": "openai",
  "title": "Capacity Planning When Output Lengths Are Heavy-Tailed",
  "role": "ML Engineer",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Output lengths are 50 tokens for 70% of requests, 200 tokens for 20%, and 1,000 tokens for 10%. The fleet generates 3,200 output tokens/s. Calculate mean length, request throughput planned from the mean versus from the median, and the probability that a static batch of 32 contains at least one 1,000-token request. Propose admission and scheduling policies.",
  "hints": [
   "Mean length is the probability-weighted sum; the median is 50 tokens.",
   "Request throughput is token throughput divided by tokens per request.",
   "For a batch, use 1 minus the probability that no request is long."
  ],
  "editorial": "The mean output length is 0.7(50)+0.2(200)+0.1(1,000)=35+40+100=175 tokens, while the median is 50 tokens. At 3,200 tokens/s, sustainable throughput is 3,200/175 = about 18.3 requests/s. Planning from the median would promise 3,200/50 = 64 requests/s, overestimating capacity by 3.5x and guaranteeing overload. In a static batch of 32, the probability of at least one 1,000-token request is 1-0.9^32 = about 96.6%, so nearly every batch is gated by a long request; this is why continuous batching, per-request max-token limits, and length-aware scheduling matter. Admission should budget expected tokens and KV growth, not just request count; pricing and quotas should reflect output tokens; and long generations should be preemptible or placed in a separate pool so they cannot starve interactive traffic. Forecasts should track the full length distribution by endpoint and tenant, because a small shift in the 10% long tail changes mean load disproportionately. Streaming also matters: users perceive progress, but total GPU cost still follows total tokens.",
  "followups": [
   "How would you predict output length at admission time, and what if the prediction is wrong?",
   "Design separate pools for short and long generations without wasting capacity."
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "openai-394",
  "company": "openai",
  "title": "KV-Cache Fragmentation Across Multiple GPUs",
  "role": "AI Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Eight GPUs each reserve 36 GiB for KV cache. Free KV space per GPU is 4,4,4,4,5,5,5,5 GiB. A new long-context request needs 9 GiB of KV cache (128 KiB per token). Show why it cannot be placed despite total free space, compute overall KV utilisation, and design placement, migration, and admission policies to reduce fragmentation.",
  "hints": [
   "Sum free space, but placement needs contiguous capacity on one GPU unless the sequence is sharded.",
   "Utilisation is used divided by total reserved KV space.",
   "Migration cost is bytes moved divided by interconnect bandwidth, plus pause time."
  ],
  "editorial": "Total KV capacity is 8 x 36 = 288 GiB and total free space is 4+4+4+4+5+5+5+5 = 36 GiB, so used space is 252 GiB and utilisation is 252/288 = 87.5%. Nevertheless the largest free KV capacity on any single GPU is 5 GiB (placement needs that capacity on one GPU, not a physically contiguous block, because KV is paged within a GPU), below the 9 GiB this request needs (9 GiB / 128 KiB per token = 73,728 tokens), so it cannot be admitted without eviction, preemption, migration, or sharding the sequence across GPUs. This is external fragmentation at fleet level. Mitigations include best-fit placement that packs similar-length requests together, reserving some GPUs or headroom for long-context requests, routing by predicted length, paged KV within a GPU, and periodic defragmentation: moving a 12 GiB sequence over a 20 GiB/s link takes about 0.6 s of raw transfer, so migration should be rare, checkpointed, and scheduled for low-priority work. Admission should consider the distribution of free space, not just the sum, and reject or queue long requests early rather than after expensive prefill. Tensor parallelism changes the picture by sharding KV, but adds communication and couples GPU failures.",
  "followups": [
   "When is tensor parallelism better than independent replicas for long contexts?",
   "Design a defragmentation trigger that does not harm tail latency."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-395",
  "company": "openai",
  "title": "Streaming Latency: TTFT, TPOT, and Total Response Time",
  "role": "AI Engineer",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2025–2026",
  "minutes": 30,
  "prompt": "A streaming response has time to first token (TTFT) of 300 ms and time per output token (TPOT) of 20 ms for a 400-token answer. Calculate total completion time, the effect of reducing TPOT to 15 ms, and how you would set and measure separate SLOs for TTFT and TPOT under batching and queueing.",
  "hints": [
   "Total time is TTFT plus (tokens-1) times TPOT, because the first token is already counted.",
   "Queueing and prefill mostly affect TTFT; decode batching mostly affects TPOT.",
   "Measure percentiles by prompt and output length bucket, not only global averages."
  ],
  "editorial": "Total completion time is 300 + (400-1) x 20 = 300 + 7,980 = 8,280 ms. Reducing TPOT to 15 ms gives 300 + 399 x 15 = 6,285 ms, saving 1,995 ms, about 24% of total time, while a 100 ms TTFT improvement would save only 100 ms for this long answer. For short answers the balance reverses, so TTFT and TPOT need separate SLOs: for example p95 TTFT under 500 ms and p95 TPOT under 30 ms, reported by prompt-length and output-length buckets and by tenant. TTFT includes gateway queueing, scheduling wait, prefill, and first sampling; TPOT reflects decode step time, batch size, prefill interference, and streaming flush intervals. Batching that improves throughput can worsen both, so dashboards should show batch size alongside latency percentiles. Client rendering also matters: flushing tokens every step versus every 100 ms changes perceived smoothness without changing generation. Finally, define how cancelled streams, tool calls, and multi-turn pauses are excluded or included, otherwise SLO numbers are not comparable across releases.",
  "followups": [
   "How do chunked prefill and continuous batching affect TTFT and TPOT differently?",
   "What SLOs would you set for a voice assistant versus a coding assistant?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "openai-396",
  "company": "openai",
  "title": "Prefix Caching for Shared System Prompts",
  "role": "ML Engineer",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "Every request shares a 2,000-token system prompt followed by 500 unique tokens. Prefill runs at 10,000 tokens/s, cache lookup adds 5 ms, KV cache is 128 KiB per token, and the prefix cache hit rate is 80%. Calculate TTFT contribution with and without a hit, expected prefill time, and memory for caching 100 distinct prefixes. Discuss invalidation and privacy.",
  "hints": [
   "Without cache, prefill processes 2,500 tokens; with a hit, only 500 unique tokens plus lookup.",
   "Expected time weights hit and miss cases by their probabilities.",
   "One prefix costs tokens times KV bytes per token."
  ],
  "editorial": "Without caching, prefill processes 2,500 tokens at 10,000 tokens/s, taking 250 ms. With a prefix-cache hit, only the 500 unique tokens need prefill, taking 50 ms plus 5 ms lookup, or 55 ms, saving 195 ms. A miss pays the lookup too, so a miss takes 250+5=255 ms. At an 80% hit rate, expected prefill-plus-lookup time is 0.8(55)+0.2(255)=44+51=95 ms. Storage per prefix is 2,000 x 128 KiB = 250 MiB, so 100 distinct prefixes need about 24.4 GiB, a large share of KV memory that must be balanced against active sequences. Implementations hash token blocks, share immutable KV blocks with reference counting, evict by LRU or cost-aware policy, and key entries by model version, tokenizer, system-prompt version, and tenant or privacy domain. Sharing across tenants can leak information through timing or cache-hit probing, so sensitive prefixes should be isolated or salted per tenant. Invalidation must be exact: a changed system prompt, tool schema, or model checkpoint must not reuse stale KV. Metrics should track hit rate, saved prefill tokens, eviction rate, and TTFT by hit/miss, because a high hit rate on tiny prefixes may matter less than misses on long ones.",
  "followups": [
   "How would you choose which prefixes to keep when KV memory is scarce?",
   "What timing side channels does prefix caching create, and how do you mitigate them?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "openai-397",
  "company": "openai",
  "title": "Speculative Decoding in a Serving System",
  "role": "Research Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Implement and analyse speculative decoding where a draft model proposes gamma=5 tokens, each draft token costs 2 ms, target verification of a block costs 24 ms, and a plain target step costs 20 ms per token. Assuming independent acceptance probability alpha per draft token, derive expected tokens per round, evaluate alpha=0.7 and alpha=0.4, find roughly where speculation breaks even, and describe the serving integration.",
  "hints": [
   "Expected tokens per round, including the bonus token, is sum_{i=0}^{gamma} alpha^i.",
   "Round cost is gamma times draft cost plus verification cost.",
   "Acceptance must preserve the target distribution; use rejection sampling, not greedy matching alone."
  ],
  "editorial": "With gamma=5, expected accepted-plus-bonus tokens per round are sum_{i=0}^{5} alpha^i = (1-alpha^6)/(1-alpha). For alpha=0.7 this is 1+0.7+0.49+0.343+0.2401+0.16807=2.941 tokens. A round costs 5 x 2 + 24 = 34 ms, so cost per token is 34/2.941 = 11.56 ms, versus 20 ms plain, a speedup of about 1.73x. For alpha=0.4, expected tokens are 1.660 and cost per token is 34/1.660 = 20.48 ms, slightly slower than plain decoding. Breakeven needs expected tokens above 34/20=1.7, which occurs near alpha = 0.415 (expected tokens about 1.70). Implementation must sample draft tokens, verify them in one target forward pass, accept each token with probability min(1, p_target/p_draft), resample on first rejection from the adjusted distribution, and append a bonus token if all are accepted, preserving the target distribution exactly. Serving concerns include draft/target KV management, batching sequences at different speculation depths, adaptive gamma by acceptance rate, wasted compute at high batch sizes where verification is no longer nearly free, and disabling speculation for tenants or temperatures where alpha is low.",
  "followups": [
   "How does large-batch serving change the value of speculative decoding?",
   "Write pseudocode for the acceptance step that preserves the target distribution."
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "openai-398",
  "company": "openai",
  "title": "Autoscaling and Cold Starts for GPU Inference",
  "role": "ML Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "Traffic jumps from 400 to 800 requests/s. Each replica serves 100 requests/s, you target 80% utilisation, and a cold replica takes 180 s to become ready, including loading 140 GB of weights at 2 GB/s. Calculate replicas before and after, weight-loading time, and requests queued or rejected during scale-up. Design predictive scaling and warm pools.",
  "hints": [
   "Required replicas are load divided by usable capacity per replica.",
   "Deficit during cold start is excess arrival rate times delay.",
   "Weight loading is only part of readiness; add compile, warmup, and health checks."
  ],
  "editorial": "At 80% target utilisation, usable capacity is 80 requests/s per replica. Before the jump, 400/80 = 5 replicas suffice; after it, 800/80 = 10 replicas are needed, so 5 must be added. Loading 140 GB of weights at 2 GB/s takes 70 s of the 180 s cold start, with the rest spent on scheduling, container start, CUDA/graph compilation, cache warmup, and health checks. During those 180 s, existing capacity is 5 x 100 = 500 requests/s against 800 arrivals/s, a deficit of 300 requests/s, so if all five new replicas become ready only at t=180 s and arrivals stay at 800 requests/s, about 54,000 requests queue, time out, or must be shed (staggered readiness reduces this). Reactive autoscaling on CPU/GPU utilisation is too slow; scale on queue age, arrival-rate derivative, and scheduled demand, keep a warm pool sized to forecast error, pre-load weights into node-local cache, use smaller or quantised standby models, and shed low-priority traffic during scale-up. Warm pools cost idle GPU time, so size them from spike probability and SLO penalties. Also test scale-down hysteresis to avoid flapping, and ensure new replicas receive traffic gradually while caches warm.",
  "followups": [
   "How large should the warm pool be if spikes happen once a day for 10 minutes?",
   "What signals predict demand minutes ahead for a chat product?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-399",
  "company": "openai",
  "title": "Retries, Timeouts, and Idempotency for Generation Requests",
  "role": "AI Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "Each generation attempt fails independently with probability 2%. Clients may make up to 3 attempts total. Calculate success probability and expected attempts. Then design idempotency for a service handling 10,000 requests/s where deduplication records are 32 bytes: how much storage does one day of records need, and how do streaming partial outputs complicate retries?",
  "hints": [
   "Success is 1 minus the probability that all attempts fail.",
   "Expected attempts sum the probabilities of reaching each attempt.",
   "Storage is rate times seconds per day times bytes per record; consider TTL and indexing overhead."
  ],
  "editorial": "With independent 2% failure per attempt and up to 3 attempts, success probability is 1-0.02^3 = 1-0.000008 = 99.9992%. Expected attempts are 1 + 0.02 + 0.0004 = 1.0204, only about 2% extra load if retries happen solely after true failures. The dangerous case is timeouts where the server is still generating: naive retries duplicate expensive work and can cause retry storms, so clients need deadlines, backoff with jitter, retry budgets, and idempotency keys. The server stores key, request hash, state, and result pointer; a duplicate key returns the original result or attaches to the in-flight generation instead of starting a new one. At 10,000 requests/s, one day is 864 million records; at 32 bytes each that is about 27.6 GB before indexes and replication, so records need TTLs matched to the retry window, compact storage, and sharding by key. Streaming complicates semantics because partial tokens already sent cannot be unsent: either resume from a token offset with the stored prefix, restart with a clear new-response signal, or only retry before the first token. Billing and safety logging must also deduplicate so retries are not double-charged or double-counted.",
  "followups": [
   "What TTL would you choose for idempotency records, and why?",
   "How do you handle a retry with the same key but different prompt text?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "openai-400",
  "company": "openai",
  "title": "Power Caps and Performance per Watt in a GPU Rack",
  "role": "ML Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "A rack has a 30 kW power cap. Each node has 8 GPUs at 700 W plus 1.4 kW of other load, and serves 160 requests/s. If GPUs are capped at 500 W, node throughput falls 15% to 136 requests/s. Calculate how many nodes fit in each configuration, total throughput, and whether power capping helps. Discuss thermal, scheduling, and SLO risks.",
  "hints": [
   "Node power is GPU power plus overhead; node count is floor of rack cap divided by node power.",
   "Compare total rack throughput, not per-node throughput.",
   "Check that lower clocks do not break tail-latency SLOs."
  ],
  "editorial": "Uncapped, each node draws 8 x 0.7 + 1.4 = 7.0 kW, so a 30 kW rack fits floor(30/7.0) = 4 nodes, using 28 kW and serving 4 x 160 = 640 requests/s. With GPUs capped at 500 W, node power is 8 x 0.5 + 1.4 = 5.4 kW, so the rack fits floor(30/5.4) = 5 nodes using 27 kW. Throughput per node falls to 136 requests/s, but total rack throughput rises to 5 x 136 = 680 requests/s, a 6.25% gain, because the power saving buys an extra node. Performance per watt improves even though each GPU is slower (640/28 = 22.9 versus 680/27 = 25.2 requests/s per kW actually drawn; cooling or other rack loads outside the stated node load would reduce both node counts). Risks are higher per-request latency from lower clocks, which can break TTFT/TPOT SLOs, thermal hotspots if airflow was designed for fewer nodes, and power transients when all GPUs burst simultaneously. Mitigations include per-workload power profiles (latency-sensitive traffic uncapped, batch traffic capped), rack-level power telemetry and fast capping, admission control tied to power headroom, and measuring tokens per joule alongside latency percentiles. The optimum cap should be found empirically per model and batch regime, since memory-bound decode often loses little from lower GPU clocks.",
  "followups": [
   "How would you split capped and uncapped nodes between interactive and batch traffic?",
   "What telemetry would prove a power cap is safe for tail latency?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "google-401",
  "company": "google",
  "title": "The batch that waits for its slowest sequence",
  "role": "ML Engineer",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Your decode server runs static batches of 32 sequences. Each decode step takes 20 ms regardless of how many sequences are still alive, output lengths average 160 tokens but the longest in a typical batch reaches 400 tokens, and a finished sequence's slot stays empty until the whole batch ends. Compute the useful token throughput, compare it with iteration-level (continuous) batching that refills a slot on the next step (assume refills cost 5% of throughput in prefill work), and estimate how long a newly arriving request waits for admission under each scheme. What admission rule do you ship?",
  "hints": [
   "Useful work per static batch is 32 x mean length; the batch duration is set by the maximum length.",
   "Continuous batching at a full batch of 32 produces 32 tokens every 20 ms before overheads.",
   "Cap admission by a per-step token budget (decode tokens plus prefill tokens), not just by sequence count, and age queued requests so long prompts are not starved."
  ],
  "editorial": "Static batch: duration = 400 steps x 20 ms = 8.0 s, useful tokens = 32 x 160 = 5,120, so useful throughput is 640 tok/s and slot utilisation is only 160/400 = 40%. Continuous batching keeps all 32 slots busy: 32 tokens per 20 ms = 1600 tok/s gross, about 1520 tok/s after the 5% refill-prefill cost — roughly 2.4x the static design. Admission wait also collapses: under static batching an arrival that finds a batch running waits on average half the 8 s batch cycle, about 4 s, before admission (plus its prefill, and longer if a queue of whole batches has formed); under continuous batching, if a slot and KV space are free, it is admitted at the next iteration boundary, tens of milliseconds plus its own prefill queueing — but under saturation it still waits for a slot to free, so admission wait is queue-dependent, not automatically one step. Ship iteration-level scheduling with a token budget per step so a burst of long prefills cannot stall decode, a maximum batch size set by KV-cache capacity rather than a fixed sequence count, and FIFO-with-aging admission so short requests do not perpetually jump long ones. Measure time-to-first-token and inter-token latency separately; the win shows up in both, but for different reasons.",
  "followups": [
   "How does your admission rule change when prefills are long (32k-token prompts) rather than short?",
   "A finished slot is refilled instantly, but KV-cache memory is the real constraint. How do you decide batch size then?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "google-402",
  "company": "google",
  "title": "Ninety percent utilisation, ten times the wait",
  "role": "ML Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "A serving replica holds each request for a mean of 2.0 s of occupancy. Traffic is routed so each replica receives 0.45 requests/s, and the team celebrates 90% utilisation — while users see mean response times near 20 s. Using an M/M/1 approximation, derive the mean response time and the mean number of requests in the system, then find the highest utilisation at which mean response stays under a 5 s SLO. For 9 requests/s of total traffic, how many replicas does each operating point need, and which do you choose?",
  "hints": [
   "Utilisation rho = arrival rate x mean service time; M/M/1 mean response is S/(1-rho).",
   "Little's law: mean number in system L = lambda x W.",
   "Invert the response formula to get the rho ceiling implied by the SLO, then divide total traffic by per-replica capacity."
  ],
  "editorial": "rho = 0.45 x 2.0 = 0.90. M/M/1 mean response W = S/(1-rho) = 2.0/0.10 = 20 s, of which 18 s is queueing — the users' complaint is exactly what queueing theory predicts, not a bug. Little's law gives L = 0.45 x 20 = 9 requests in the system per replica on average. For W <= 5 s we need 2.0/(1-rho) <= 5, i.e. rho <= 0.60, so per-replica arrival rate is capped at 0.30 req/s. At 9 req/s total that is 9/0.45 = 20 replicas at rho=0.90 versus 9/0.30 = 30 replicas at rho=0.60: 50% more fleet buys a 4x better mean response. Note the sensitivity is the point — dropping rho from 0.90 to 0.70 already cuts W to 6.7 s. M/M/1 overstates waiting when service times are less variable than exponential and understates it when they are more variable (Kingman's approximation scales mean queueing wait by roughly (ca^2+cs^2)/2); LLM service times are highly variable because output lengths vary, and a batched replica is not literally a single server, so treat rho~0.6 as the ceiling implied by this model (0.7 already gives 6.7 s, above the SLO) and validate against measured latency, autoscale on queueing delay rather than GPU utilisation, and never let a utilisation dashboard set capacity policy.",
  "followups": [
   "Output lengths are heavy-tailed, so service-time variance is large. How does that move your safe utilisation?",
   "How would you set an autoscaling signal that reacts before the queue, not after it?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "google-403",
  "company": "google",
  "title": "Paging the KV cache: 200 sequences in a 40 GiB budget",
  "role": "Research Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "A model has 32 layers, 8 KV heads per layer, head dimension 128, and stores K and V in FP16. You have a 40 GiB KV-cache budget on one GPU and a maximum context of 8,192 tokens. Compute the KV bytes per token, the memory for one full-length sequence, and how many full-length sequences fit. Then compare two allocators for 200 concurrent sequences averaging 1,000 tokens of total sequence length each: (a) reserving a contiguous max-length buffer per sequence, (b) paged allocation in blocks of 16 tokens. Which design ships, and what waste remains?",
  "hints": [
   "Per-token KV = 2 (K and V) x layers x KV heads x head dim x bytes per element.",
   "Contiguous reservation charges every sequence for 8,192 tokens whether it uses them or not.",
   "With paging, the only internal waste is the partially filled last block: half a block on average."
  ],
  "editorial": "Per token: 2 x 32 x 8 x 128 x 2 bytes = 131,072 bytes = 128 KiB. One 8,192-token sequence needs 1.0 GiB, so the 40 GiB budget holds only 40 full-length sequences. For 200 sequences averaging 1,000 tokens, contiguous max-length reservation demands 200 GiB — five times the budget — even though the live KV data is only 200,000 tokens x 128 KiB = 24.4 GiB. Paged allocation in 16-token blocks (2 MiB per block, 20,480 blocks in budget) stores the live tokens plus internal fragmentation in the last block: exactly 8 tokens = 1 MiB per sequence if every sequence is exactly 1,000 tokens (63 blocks = 1,008 token slots), or about 7.5 tokens on average if lengths are uniform modulo 16 — roughly 200 MiB total either way, so the 200 sequences fit comfortably. That is the whole argument for paged attention: it converts an allocator problem that wastes ~88% of the reserved memory (175.6 of 200 GiB) into one that wastes ~0.8% of the live footprint, and block tables also enable copy-on-write sharing of common prefixes and cheap preemption by dropping blocks. Ship paging, size the block to balance fragmentation against block-table and kernel overhead, and admit sequences against free blocks with a watermark so decode never deadlocks waiting for a block that only a finishing sequence can release.",
  "followups": [
   "What breaks if the block size is 256 tokens instead of 16? What if it is 1 token?",
   "How do you preempt a sequence when blocks run out mid-decode, and what does resuming it cost?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "google-404",
  "company": "google",
  "title": "One long prompt, sixty-four stalled decoders",
  "role": "ML Engineer",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Your server decodes a batch of 64 sequences in 15 ms per step, and the inter-token latency SLO is 50 ms. A new request arrives with a 4,096-token prompt whose prefill takes 240 ms if run in one piece, during which decode is blocked. You may split the prefill into chunks of 512 tokens interleaved with decode steps (assume prefill time scales linearly with chunk size). Compute the worst inter-token latency and the new request's time-to-first-token under both designs, then specify the scheduler you would ship.",
  "hints": [
   "Unchunked, one decode step absorbs the entire 240 ms prefill.",
   "512 tokens is one eighth of the prompt, so each chunk costs about 30 ms; add the 15 ms decode step.",
   "Chunking trades the new request's time-to-first-token for everyone else's inter-token latency — quantify both sides."
  ],
  "editorial": "Unchunked: the gap between decode outputs becomes 15 + 240 = 255 ms, a 5.1x SLO violation for all 64 in-flight users, while the new request gets its first token after ~240 ms of prefill (queueing aside). Chunked into eight 512-token pieces: each interleaved iteration costs 30 ms of prefill plus 15 ms of decode = 45 ms, inside the 50 ms inter-token SLO, but the new request's time-to-first-token stretches to roughly 8 x 45 = 360 ms (about one decode step less if the final chunk is not followed by a decode step before sampling). That is the right trade when 64 users' streaming smoothness outweighs one user's first-token delay, provided TTFT has its own SLO with headroom. Ship a scheduler with a per-step token budget (here 64 decode + 512 prefill tokens), decode strictly prioritised, prefill chunks sized by a measured time budget rather than a fixed token count — attention cost grows with position, so later chunks of a long prompt cost more per token than the linear model assumes — and aging so a stream of short prefills cannot starve a long one indefinitely. Report TTFT and inter-token latency as separate SLOs; a single end-to-end number hides exactly this trade.",
  "followups": [
   "Two 4,096-token prompts arrive together. How do you interleave them without breaking either SLO?",
   "When would you deliberately run a prefill unchunked despite the decode stall?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "google-405",
  "company": "google",
  "title": "Tensor-parallel degree: two replicas or one wide one?",
  "role": "Research Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "You must serve a 70B-parameter FP16 model (140 GB of weights) on 8 GPUs with 80 GB each. Option A: two replicas, each tensor-parallel across 4 GPUs, decoding a batch of 64 in 18 ms per step. Option B: one replica tensor-parallel across all 8 GPUs, decoding a batch of 128 in 22 ms per step. The model has 8 KV heads. Compute each option's aggregate decode throughput, explain where the per-GPU memory goes in each case, and decide which to ship for (i) high-volume short chat and (ii) a few very long-context sessions.",
  "hints": [
   "Throughput per replica is batch size divided by step time; remember option A has two replicas.",
   "Weights per GPU are 140 GB divided by the tensor-parallel degree; the rest of the 80 GB is KV cache and workspace.",
   "KV heads must divide across the parallel degree; also consider blast radius when one GPU fails."
  ],
  "editorial": "Option A: each replica produces 64 tokens per 18 ms = 3,556 tok/s, and there are two replicas, so aggregate throughput is about 7,111 tok/s. Option B: 128 tokens per 22 ms = 5,818 tok/s from the single replica. A wins aggregate throughput by about 22% because tensor parallelism has diminishing returns: every layer pays two all-reduces, and widening the group adds communication latency and synchronisation without proportionally cutting compute, especially at decode batch sizes where the step is partly memory- and latency-bound. Memory (using the given GB units throughout): A shards weights to 35 GB per GPU, leaving 45 GB per GPU before workspace/activation overhead — roughly 40 GB for KV if overhead is about 5 GB — i.e. about 160 GB of KV per replica summed across its 4 GPUs. B shards weights to 17.5 GB per GPU, leaving 62.5 GB before overhead, roughly 57.5 GB for KV on the same overhead assumption, i.e. about 460 GB of KV for its single replica summed across 8 GPUs. So B sustains much longer contexts or larger batches per replica, even though A has more aggregate throughput. The 8 KV heads divide cleanly by both 4 (2 heads/GPU) and 8 (1 head/GPU); a degree that did not divide the head count would force KV replication or head-dim sharding and waste memory. Ship A for high-volume short chat — more throughput, and one GPU failure kills half the fleet's capacity rather than all of it. Ship B (or a pipeline/tensor mix) for long-context sessions where per-replica KV capacity, not aggregate tokens, is the binding constraint. Decide from measured step time at your real batch and context mix, not from parameter counts.",
  "followups": [
   "The interconnect between two groups of 4 GPUs is much slower than within a group. How does that change the answer?",
   "How would you shard if the model had 6 KV heads instead of 8?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "google-406",
  "company": "google",
  "title": "Cheapest token, missed SLO: picking the batch operating point",
  "role": "ML Engineer",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "A GPU costs $2.40/hour. Measured decode performance: batch 32 sustains 1,200 tok/s at 550 W; batch 64 sustains 2,100 tok/s at 700 W; batch 128 sustains 3,200 tok/s at 850 W. The product SLO is inter-token latency at most 30 ms. For each batch size compute the inter-token latency, the cost per million tokens, and the energy per million tokens. Which operating point do you ship, and how do you get closer to the cheap end without breaking the SLO?",
  "hints": [
   "Inter-token latency for a user is batch size divided by aggregate throughput.",
   "Cost per million tokens = hourly price divided by tokens produced per hour, scaled.",
   "Energy per token is power divided by throughput; larger batches amortise the fixed cost of reading weights."
  ],
  "editorial": "Inter-token latency: batch 32 gives 26.7 ms, batch 64 gives 30.5 ms, batch 128 gives 40.0 ms. Only batch 32 meets the 30 ms SLO, with batch 64 just missing. Cost per million tokens runs the other way: $0.56 at batch 32, $0.32 at batch 64, $0.21 at batch 128 — the SLO-compliant point costs 2.7x the cheapest. Energy per million tokens also favours large batches despite higher wattage: 0.127 kWh at batch 32, 0.093 kWh at batch 64, and 0.074 kWh at batch 128, because decode is weight-bandwidth-bound and a bigger batch amortises each weight read over more tokens. Ship a dynamic operating point, not a fixed batch: admit sequences while predicted inter-token latency stays under the SLO with margin for variance, let batch size float up when traffic is heavy and latency slack allows, and route latency-insensitive batch jobs to large-batch replicas while interactive traffic gets small-batch replicas. Optimising cost per token without the latency constraint, or latency without cost, both fail the business; the deliverable is the Pareto frontier and a controller that stays on it.",
  "followups": [
   "Traffic has a strong diurnal cycle. How should the operating point move over the day?",
   "A power cap cuts the fleet's wattage by 20%. Which batch size loses least throughput?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "google-407",
  "company": "google",
  "title": "Output lengths lie: the 10% that own the batch",
  "role": "Applied Scientist",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Output lengths for your workload: 70% of requests generate 50 tokens, 20% generate 200, and 10% generate 1,000. Decode steps take 20 ms. For a static batch of 32 sequences, compute the mean output length, the probability the batch contains at least one 1,000-token sequence, the expected batch duration, and the useful throughput. Compare with continuous batching that refills finished slots, and propose a scheduling policy that also protects the long requests from starvation.",
  "hints": [
   "Mean length is the probability-weighted sum; the batch duration is set by the maximum, not the mean.",
   "Probability of no long sequence in 32 draws is 0.9^32.",
   "Shortest-remaining-time scheduling is efficient but can starve long jobs; attained-service policies are the classic fix."
  ],
  "editorial": "Mean length = 0.7x50 + 0.2x200 + 0.1x1000 = 175 tokens. The probability a batch of 32 contains at least one 1,000-token sequence is 1 - 0.9^32 = 96.6%, so the expected maximum length is about 973 tokens (0.966 x 1,000 + 0.034 x 200, ignoring the negligible all-50 case), giving an expected batch duration of about 19.5 s; a batch that does contain a long sequence runs the full 20 s. Expected useful output is 32 x 175 = 5,600 tokens, so long-run useful throughput is about 5,600/19.5 = 288 tok/s at about 18% slot utilisation (280 tok/s and 17.5% conditional on a 1,000-token sequence being present). Continuous batching refills slots as sequences finish, so the same work takes about 175 steps = 3.5 s of full-batch time and throughput rises to roughly 32 tokens per 20 ms = 1,600 tok/s, about a 5.6x gain over the expected static throughput before prefill overheads (an individual 1,000-token request still takes about 20 s of decode). On top of that, schedule by attained service: run new requests at high priority and demote them as they generate tokens (a multi-level feedback queue), which approximates shortest-job-first without needing to predict output length, while aging guarantees the 1,000-token tail eventually runs. Cap max_tokens per product tier, price or quota by generated tokens, and monitor the length distribution — if the 10% tail grows, capacity planning based on request counts will be wrong even at constant request rate.",
  "followups": [
   "You can predict output length from the prompt with moderate accuracy. How do you use it without starving mispredicted long requests?",
   "How does speculative decoding interact with this length distribution?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "google-408",
  "company": "google",
  "title": "Backpressure: shed load before the queue sheds you",
  "role": "ML Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "Your inference fleet sustains 100 requests/s at SLO. A launch spike sends 160 requests/s for 60 s. The request queue holds 500. Compute how fast the queue fills, how long a request at the back of a full queue waits before service even starts, and what fraction of offered load must be shed to stabilise the system. Clients retry twice on timeout. Design the overload behaviour: admission, queueing, shedding, and retry policy.",
  "hints": [
   "Queue growth rate is arrival minus service; time to fill is capacity divided by that rate.",
   "Wait at the back of the queue is queue length divided by service rate.",
   "Retries multiply offered load exactly when the system can least afford it; bound them with budgets and jitter."
  ],
  "editorial": "The queue grows at 160 - 100 = 60 requests/s and fills its 500 slots in 8.3 s. A request at the back of a full queue waits 5 s before service starts — if the client deadline is shorter, that request is already dead and serving it wastes capacity that live requests need. Stabilising in steady state requires shedding (160-100)/160 = 37.5% of offered load; over this finite 60 s spike alone, using the 500-deep queue as a buffer would still require shedding at least (3,600-500)/9,600 = about 32% of offered requests, and the queued remainder would wait far beyond interactive deadlines. Uncontrolled retries make it far worse: if every request timed out and retried twice inside the spike window, offered load could triple to ~480 requests/s against 100 requests/s of capacity — an upper bound, but a self-inflicted denial of service. Design: bound the queue by waiting time, not count — admit only if predicted wait plus service fits the deadline, and drop expired requests at dequeue time without running them. Shed early and cheaply at the edge with 429 and Retry-After, prioritising interactive and paying traffic over batch, and degrade gracefully (smaller model, shorter max output) before hard-rejecting. Give clients a retry budget (a small fraction of requests may retry), exponential backoff with full jitter, and idempotency keys so retries do not duplicate work. The principle: under overload, a fast honest rejection preserves the SLO for admitted traffic; an unbounded queue converts a spike into a total outage with 100% deadline misses.",
  "followups": [
   "How do you distinguish a genuine demand spike from a retry storm in your metrics?",
   "Which traffic do you shed first when the spike is from your largest customer?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "meta-409",
  "company": "meta",
  "title": "Five percent of prompts, ninety-five percent of prefill",
  "role": "ML Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "Prefill latency on your replica measures 80 ms for a 2k-token prompt and 400 ms for an 8k-token prompt. Model prefill time as a*L + b*L^2 with L in thousands of tokens, solve for a and b, and predict the prefill time for a 128k-token prompt. Traffic is 95% 2k prompts and 5% 128k prompts: compute the mean time-to-first-token and the share of total prefill GPU time consumed by the long-context minority. What serving architecture follows from these numbers?",
  "hints": [
   "Two equations, two unknowns: substitute L=2 and L=8, then evaluate at L=128.",
   "The quadratic term is attention; at 128k it dominates the linear term by a large factor.",
   "Mean latency and capacity consumption are both dominated by the tail; separate the pools or chunk the work."
  ],
  "editorial": "Solving 2a + 4b = 0.08 and 8a + 64b = 0.40 gives a = 0.0367 s and b = 0.0017 s (L in thousands of tokens). At L=128: linear term 4.7 s, quadratic term 27.3 s, total about 32 s for one prompt's prefill. With the given mix, mean prefill-only time-to-first-token (before any queueing) is 0.95 x 0.08 + 0.05 x 32 = 1.68 s even though the median user sees 80 ms, and the 5% long-context requests consume 1.60/1.68 = about 95.5% of all prefill GPU time. Treat the 128k figure as a model extrapolation from two points, not a measurement: kernel, memory and chunking effects at 128k can move it substantially. Capacity planned per-request is therefore meaningless; plan and price per token, with the quadratic term explicit. Architecturally: chunk long prefills so they cannot stall decode, consider a separate long-context pool so a 32 s prefill never queues ahead of interactive traffic, cache shared prefixes (the cheapest 128k prefill is the one already done), set SLOs per context-length bucket rather than one global TTFT number, and put admission control on total in-flight prefill tokens. Also attack the quadratic itself where quality allows: sliding-window or sparse attention, and prompt compression, change b rather than just scheduling around it.",
  "followups": [
   "Prefix caching hits on half the long prompts. How do the mean and the capacity share move?",
   "How would you price API usage so long-context users internalise the quadratic cost?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "meta-410",
  "company": "meta",
  "title": "Hot experts: when one GPU sets the step time",
  "role": "Research Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "A mixture-of-experts model has 64 experts, top-2 routing, and expert parallelism across 8 GPUs (8 experts per GPU). A decode step processes 1,024 tokens, hidden size 4,096, FP16 activations, 32 MoE layers. Routing is imbalanced: the busiest GPU receives 425 token-expert assignments while the mean is 256. Compute the mean assignments per GPU from first principles, the expert-compute utilisation implied by the imbalance, and the all-to-all communication volume per step (dispatch plus combine, assuming 7/8 of traffic crosses the network). At 200 GB/s aggregate effective all-to-all bandwidth across the fleet, how long does that communication take, and how do you fix the imbalance?",
  "hints": [
   "Assignments per step = tokens x top-k; divide by 8 GPUs for the mean.",
   "Step time is set by the busiest GPU, so utilisation is mean divided by max.",
   "Each assignment moves one hidden vector out (dispatch) and one back (combine), per MoE layer."
  ],
  "editorial": "Assignments per step = 1,024 tokens x top-2 = 2,048, so the mean per GPU is 256. The busiest GPU has 425, an imbalance factor of 1.66; since all GPUs synchronise each layer, expert-compute utilisation is mean/max = 60% — 40% of the fleet's expert capacity idles waiting for the hot GPU. Communication: each assignment dispatches a 4,096 x 2-byte vector = 8 KiB, so dispatch is 2,048 x 8 KiB = 16 MiB per layer, combine the same, and across 32 layers that is 1.0 GiB of logical traffic per step, of which 7/8 crosses the network: 0.88 GiB. At 200 GB/s aggregate that is about 4.7 ms per step of pure all-to-all time, comparable to the compute itself — expert parallelism trades memory for a communication tax on every token. (If 200 GB/s were instead the per-GPU egress bandwidth, the per-GPU share is about 0.11 GiB and the time is about 0.6 ms; always state which bandwidth is meant.) Fixes, in order of leverage: replicate hot experts onto multiple GPUs and split their tokens; add redundant experts or re-place experts based on measured routing statistics; use capacity factors with token dropping or rerouting to the second-choice expert when a queue is full; tune the router's load-balancing bias online; and overlap all-to-all with compute. Measure per-expert load continuously — routing skew drifts with traffic mix, so yesterday's placement decays.",
  "followups": [
   "Batch size drops to 64 tokens for latency-sensitive traffic. What happens to expert utilisation and the communication fraction?",
   "When is tensor parallelism of dense layers plus expert parallelism better than expert parallelism alone?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "meta-411",
  "company": "meta",
  "title": "FP8 or INT4: bandwidth maths meets the quality gate",
  "role": "ML Engineer",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "A 13B-parameter model decodes on one GPU with 2 TB/s memory bandwidth. Weights are 26 GB in FP16, 13 GB in FP8, 6.5 GB in INT4. At batch size 1, decode reads all weights each step and spends a further fixed 4 ms per step on KV-cache reads and kernel overhead. The inter-token SLO is 12 ms. Offline evals: FP8 costs 0.2 points on your task suite, INT4 costs 1.8 points concentrated in reasoning tasks. Compute step time and tokens/s for each precision, explain why INT4 is not 4x faster than FP16, and pick a precision.",
  "hints": [
   "Weight-read time is weight bytes divided by bandwidth; add the fixed 4 ms afterwards.",
   "The fixed overhead is an Amdahl term: it does not shrink when weights do.",
   "Check each option against both gates: the 12 ms SLO and the quality budget."
  ],
  "editorial": "Weight-read times at 2 TB/s: FP16 26/2 = 13 ms, FP8 6.5 ms, INT4 3.25 ms. Adding the fixed 4 ms gives step times of 17.0 ms, 10.5 ms, and 7.25 ms, i.e. about 59, 95, and 138 tok/s for a single stream. INT4 is only 2.3x faster than FP16, not 4x, because the fixed KV and overhead term does not quantise — Amdahl's law applied to a decode step. Against the gates: FP16 at 17.0 ms misses the 12 ms SLO; FP8 at 10.5 ms passes with a 0.2-point quality cost (negligible only if the quality budget allows it — the budget must be stated, since no threshold was given); INT4 passes latency easily but spends 1.8 points, concentrated in exactly the reasoning slice users notice. Ship FP8 weights (and evaluate FP8 KV cache separately, since KV quantisation affects long-context quality differently), keep INT4 for a cheaper tier or larger-batch throughput replicas where compute, not bandwidth, binds and dequantisation overhead matters more. Gate any precision change on task-level evals per slice, not perplexity alone, and re-measure at production batch sizes: at large batch the arithmetic intensity rises, the bandwidth argument weakens, and the ranking of precisions can flip.",
  "followups": [
   "At batch 128 the step becomes compute-bound. Which precision wins then, and why?",
   "How would you detect a quality regression from quantisation in production before users do?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "meta-412",
  "company": "meta",
  "title": "Fair shares for tenants who generate unequal tokens",
  "role": "ML Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "Two tenants share a decode fleet sustaining 4,000 tok/s. Tenant A has weight 3, tenant B weight 1. Case 1: both are backlogged with unlimited demand. Case 2: A demands only 2,000 tok/s while B demands 3,000 tok/s. Compute each tenant's allocation in both cases under weighted fair queueing, explain why fairness must be accounted in tokens (and what else) rather than requests, and design the admission and accounting system so neither tenant can starve the other or game the scheduler.",
  "hints": [
   "When both are backlogged, capacity splits in proportion to weights: 3:1.",
   "Weighted fair queueing is work-conserving: unused share is redistributed, not wasted.",
   "A request is not a unit of work — output length and KV occupancy differ by orders of magnitude."
  ],
  "editorial": "Case 1, both backlogged: A receives 3/4 x 4,000 = 3,000 tok/s and B receives 1,000 tok/s. (The Jain fairness index of that split is 0.80, which looks 'unfair' only because Jain ignores the intended weights.) Case 2: A takes its full demand of 2,000 tok/s and work-conserving redistribution gives B the remaining 2,000 tok/s — double its guaranteed share — rather than idling 1,000 tok/s to enforce a cap. Accounting must be in tokens, not requests: one tenant sending 1,000-token outputs consumes 20x the decode of another sending 50-token outputs at the same request rate, and long-context tenants additionally hold KV-cache memory for the whole session, so charge and schedule on generated tokens plus KV-occupancy-seconds. Implementation: per-tenant token buckets for admission (rate plus burst), weighted fair queueing on virtual finish time at the scheduler so long generations interleave fairly with short ones, minimum guarantees with borrowing when capacity is idle, and hard caps only as abuse protection. Expose per-tenant latency and throttling metrics; fairness bugs present as one customer's p99 exploding during another's launch, and you need the accounting to prove whose traffic caused it.",
  "followups": [
   "A third tenant is latency-sensitive but tiny. How do you give it priority without letting it starve the others?",
   "How do you account for prefill work in the same fairness scheme as decode?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "meta-413",
  "company": "meta",
  "title": "Speculative decoding: acceptance rate is the whole game",
  "role": "Research Engineer",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "A draft model proposes gamma=5 tokens per round; each draft forward costs 8% of a target-model forward. The target verifies all 5 in one forward pass. If each draft token is accepted independently with probability alpha, the expected tokens produced per round (including the bonus token) is (1 - alpha^6)/(1 - alpha). Compute the expected tokens per round and the ideal speedup over plain decoding for alpha=0.7 and alpha=0.4, find roughly the break-even alpha, and state when you would disable speculation in production.",
  "hints": [
   "Cost per round in target-forward equivalents is 1 + 5 x 0.08 = 1.4.",
   "Speedup is expected tokens per round divided by that cost, since plain decoding yields 1 token per forward.",
   "Speculation spends extra compute to save latency; that trade reverses when the GPU is already saturated."
  ],
  "editorial": "Round cost = 1 + 5 x 0.08 = 1.4 target-forward equivalents. At alpha=0.7, expected tokens per round = (1 - 0.7^6)/0.3 = 2.94, so ideal speedup is 2.94/1.4 = 2.10x, assuming verifying 5 draft tokens really costs the same as one plain target forward. At alpha=0.4, expected tokens = (1 - 0.4^6)/0.6 = 1.66, speedup 1.19x — barely worth the complexity. Break-even needs expected tokens = 1.4, which occurs near alpha = 0.29; below that speculation is slower than plain decoding. With rejection sampling the output distribution is exactly the target model's, so this is a pure systems trade, not a quality trade. In production: adapt gamma to measured acceptance (shorten the draft when acceptance drops, lengthen it on easy text), and disable or shrink speculation at large batch sizes — verification widens the target batch, and when the GPU is compute-saturated the extra draft and verify work reduces total throughput even while it improves single-stream latency. Speculation is a latency feature bought with spare compute; sell it only where spare compute exists.",
  "followups": [
   "Acceptance is 0.85 on code but 0.35 on open-ended chat. How should gamma adapt per request?",
   "How does speculation interact with continuous batching admission?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "meta-414",
  "company": "meta",
  "title": "Disaggregating prefill and decode: the KV transfer bill",
  "role": "ML Engineer",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "You split serving into prefill replicas and decode replicas. Prompts average 8,192 tokens, KV cache is 256 KiB per token, a prefill replica sustains 4 requests/s, and a decode replica sustains 10 requests/s at your batch size. Compute the KV bytes transferred per request, the aggregate transfer bandwidth needed to feed one decode replica, and the per-request transfer time on a 100 Gb/s link. Size the prefill-to-decode replica ratio for 10 requests/s, and decide whether disaggregation is worth it here.",
  "hints": [
   "KV per request is tokens x bytes per token; aggregate bandwidth is that times requests per second.",
   "Mind the units: GiB/s to Gb/s multiplies by 8 and by 2^30/10^9.",
   "Replica ratio comes from matching request rates, not from GPU counts."
  ],
  "editorial": "KV per request = 8,192 x 256 KiB = 2,097,152 KiB = 2,048 MiB = 2 GiB. Feeding one decode replica at 10 requests/s therefore needs 20 GiB/s of KV transfer, which is 20 x 8 x 2^30/10^9 = about 172 Gb/s — more than a single 100 Gb/s link carries. Per request, 2 GiB = about 17.2 Gb over a 100 Gb/s link takes about 172 ms if transferred serially after prefill, a large slice of any time-to-first-token budget; layer-wise streaming during prefill hides most of it, which is why real disaggregated systems overlap transfer with compute. Replica ratio: to sustain 10 requests/s you need 10/4 = 2.5 prefill replicas per decode replica, so provision 5 prefill to 2 decode (or 3:1 with headroom) and scale the pools independently as the prompt/output mix shifts. Disaggregation pays when prefill and decode interfere — long prefills stalling decode steps, or the two phases wanting different parallelism and batch sizes — and when the interconnect is fast enough that the KV bill above is not the bottleneck. On a slow network with short prompts, colocated chunked prefill is simpler and faster; the transfer arithmetic, not fashion, should decide.",
  "followups": [
   "Prompts shrink to 1k tokens but outputs grow. How do the ratio and the bandwidth change?",
   "What failure modes does disaggregation add when a decode replica dies holding transferred KV?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "meta-415",
  "company": "meta",
  "title": "Autoscaling against a six-minute cold start",
  "role": "ML Engineer",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "System design",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Peak demand is 120 requests/s. One replica sustains 8 requests/s while meeting latency SLOs, a replica costs $2.40/hour, and a cold replica takes 6 minutes to load weights and warm up before serving. Compute the replica count for peak, the count with 20% headroom, and the daily cost of keeping 3 extra warm replicas. During a scale-up event the fleet runs an average deficit of 20 requests/s for the 6-minute cold start: how many requests are delayed or shed, and what autoscaling policy prevents this?",
  "hints": [
   "Replicas needed is peak demand divided by per-replica sustainable rate — at SLO, not at saturation.",
   "Delayed requests during scale-up are deficit rate multiplied by cold-start duration.",
   "Scale on leading signals (queue wait, token rate, forecast) rather than GPU utilisation, which lags."
  ],
  "editorial": "Peak needs 120/8 = 15 replicas; with 20% more capacity than peak demand, 18 replicas (144 requests/s, i.e. 83% utilisation at peak). If \"20% headroom\" instead means running at most 80% utilised, the count is ceil(120/(8 x 0.8)) = 19 — state which definition is in use. Three extra warm replicas cost 3 x $2.40 x 24 = $173/day — cheap insurance compared with an SLO breach, and the right comparison is against revenue and churn during the peak, not against zero. The scale-up deficit delays or sheds 20 x 360 = 7,200 requests in a single event, and because queueing delay explodes as utilisation approaches 1, the surviving requests also miss SLO. Policy: scale predictively on forecast demand and leading indicators — admitted token rate, queue waiting time, KV occupancy — rather than GPU utilisation, which only saturates after the queue has formed. Keep a warm pool sized to (cold-start time x demand ramp rate) / per-replica sustainable rate, so the units come out in replicas, pre-load weights so 'cold' means seconds not minutes, use hysteresis and cooldowns to avoid flapping, and scale on tokens per second rather than requests per second so a shift toward longer prompts triggers capacity before latency does. Finally, pair autoscaling with admission control: when capacity is genuinely short, shed early and honestly instead of queueing everyone into a collective timeout.",
  "followups": [
   "Demand doubles in 10 minutes every morning. How large should the warm pool be, and when do you start scaling?",
   "How do you scale down without killing in-flight long generations?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "meta-416",
  "company": "meta",
  "title": "The shared 4,000-token prefix you keep recomputing",
  "role": "Applied Scientist",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "Case",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Every request to your API carries the same 4,000-token system-and-tools prefix plus 500 user tokens. Prefill runs at 20,000 tokens/s, KV cache is 128 KiB per token, and a prefix-cache lookup adds 5 ms. Compute time-to-first-token with no cache and with a cache hit, the mean prefill tokens per request at an 80% hit rate, and the resulting prefill capacity gain. How much KV memory does one cached prefix occupy, what happens with 100 distinct tenant prefixes, and what correctness and privacy rules govern sharing?",
  "hints": [
   "Prefill time is tokens divided by prefill rate; a hit only prefills the 500 new tokens.",
   "Mean tokens mixes hit and miss cases at 80/20; capacity gain is the ratio of token counts.",
   "Cached KV is memory that cannot serve live requests — eviction should price saved compute per byte."
  ],
  "editorial": "No cache: 4,500 tokens at 20,000 tok/s = 225 ms of prefill before the first token. Cache hit: 500 tokens = 25 ms plus 5 ms lookup = 30 ms, a 7.5x faster time-to-first-token. At an 80% hit rate, mean prefill is 0.8 x 500 + 0.2 x 4,500 = 1,300 tokens per request, so prefill token capacity rises by 4,500/1,300 = about 3.5x on the same hardware. In time terms the lookup is paid on every request: a miss takes 225+5 = 230 ms, so mean prefill-plus-lookup time is 0.8 x 30 + 0.2 x 230 = 70 ms versus 225 ms with no cache, about a 3.2x TTFT-contribution gain. Memory is the price: one prefix occupies 4,000 x 128 KiB = 500 MiB of KV, and 100 distinct tenant prefixes need about 49 GiB — an entire GPU's KV budget — so evict by saved compute per byte and hit frequency, not pure recency, and cap cache share so live decode is never starved. Correctness: cached blocks are valid only for an exact token-prefix match under the same model, adapter, and positional scheme; use block hashing with copy-on-write so a diverging continuation never mutates shared blocks. Privacy: share only prefixes that are genuinely public (your own system prompt); per-tenant prefixes stay in per-tenant namespaces, because cross-tenant hits leak information through timing even when no text is exposed.",
  "followups": [
   "Hit rate falls to 30% after a product change. Does the cache still pay for its memory?",
   "How do you invalidate cached prefixes when the system prompt or model version changes?"
  ],
  "frequency": "Recurring family",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-417",
  "company": "microsoft",
  "title": "Batching window versus a time-to-first-token deadline",
  "role": "ML Engineer, Inference Platform",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "Quantitative system design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "An interactive Copilot-style endpoint receives a steady 240 requests/second. Prefill for a full batch takes 90 ms regardless of batch size up to 48, network and queueing overhead add 20 ms, and the p95 time-to-first-token (TTFT) SLO is 250 ms. A teammate proposes waiting until 48 requests accumulate to maximise GPU efficiency; another proposes a fixed 80 ms batching timeout. (a) For batch sizes 32 and 48 with no timeout, compute the wait of the first request in the batch, the average wait, and the resulting TTFT. (b) Which proposal meets the SLO, and what batch size does the 80 ms timeout produce on average? (c) Design an adaptive policy that keeps TTFT inside the SLO at both 240 req/s and a quiet-period rate of 40 req/s, and state what you would monitor to prove it works.",
  "hints": [
   "The first request waits for the other B-1 arrivals; at rate lambda that is (B-1)/lambda, while the average request waits about half that.",
   "Add the fixed 90 ms prefill and 20 ms overhead only after computing the batching wait, and compare the first request, not the average, against a p95 SLO.",
   "An adaptive policy usually triggers on whichever comes first: a size cap or a deadline-aware timeout computed from the oldest request's remaining budget."
  ],
  "editorial": "At 240 req/s the inter-arrival time is 1/240 = 4.17 ms. For B=32 the first request waits for 31 more arrivals: 31/240 = 129 ms; the average wait is about half, 65 ms. Adding 90 ms prefill and 20 ms overhead gives worst-in-batch TTFT of 129+110 = 239 ms, inside the 250 ms SLO, and average TTFT of about 175 ms. (With perfectly steady arrivals the p95 wait in the batch is slightly below the first request's wait; comparing the first request is the conservative check once arrival jitter and prefill variance exist.) For B=48 the first request waits 47/240 = 196 ms, so TTFT reaches 306 ms and the SLO is breached even though the average (98+110 = 208 ms) looks fine — a p95 SLO is governed by the unlucky early arrivals, not the mean. The 80 ms timeout caps the wait at 80 ms, giving TTFT of at most 190 ms for that batch, but the expected batch is only about 1 + 240 x 0.080 = 20.2 requests (the first request plus arrivals during the window), so prefill throughput capacity is only about 20.2/0.090 = 224 requests/s — below the 240 requests/s arrival rate. That proposal therefore meets the TTFT arithmetic per batch but is unstable: the queue grows and TTFT eventually breaches anyway. Any timeout must also satisfy batch_size/90 ms > arrival rate with headroom. The right design is deadline-aware dynamic batching: dispatch when either the batch reaches 32 or the oldest request has waited a budget-derived timeout, here at most 250-110 = 140 ms, with a safety margin, say 100 ms. Note the interaction: at 240 req/s a 100 ms timeout fires before 32 accumulate (that takes 129 ms), giving batches of about 1 + 24 = 25 and capacity about 25/0.090 = 278 requests/s, stable at about 86% prefill utilisation; if that utilisation is too high for jitter, the margin must shrink toward 130 ms so size-32 batches (capacity about 356 requests/s) form. At 40 req/s, filling 32 would take 31/40 = 775 ms, so the 100 ms timeout fires first with an average batch of about 1 + 40 x 0.100 = 5 requests (capacity about 56 requests/s, still above 40); that is unavoidable if the SLO is hard, and the fix is fewer replicas at low load (scale in so each replica sees a higher rate) rather than longer waits. Monitor TTFT p50/p95/p99 split into batching wait, queue wait and prefill time, batch-size histogram, and SLO burn rate; alert on wait-time p95 approaching the 140 ms budget, because that is the leading indicator before TTFT itself breaches.",
  "followups": [
   "How does the policy change if prefill time grows linearly with total prompt tokens rather than being flat up to 48 requests?",
   "Two tenants share the endpoint, one with a 250 ms TTFT SLO and one batch tenant with no SLO. How do you fill batches without letting the batch tenant delay the interactive one?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-418",
  "company": "microsoft",
  "title": "Continuous batching and the cost of the longest sequence",
  "role": "ML Engineer, Inference Platform",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "Quantitative reasoning",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "A decode server runs static batches of 16 sequences. Output lengths average 80 tokens but the longest sequence in a typical batch runs to 200 tokens, and one decode step takes 25 ms. (a) How long does a static batch take, what token throughput does it achieve, and what fraction of decode slots do useful work? (b) With continuous batching, finished sequences are immediately replaced, but churn raises the step time to 28 ms. What throughput results, and what is the speedup? (c) Name two costs continuous batching introduces that this simple model ignores, and say how each shows up in production metrics.",
  "hints": [
   "In a static batch every sequence pays for the maximum length, not the mean: batch time is max-length times step time.",
   "Useful tokens are 16 x 80; slot capacity consumed is 16 x 200. Their ratio is the slot utilisation.",
   "Under continuous batching with a full batch, throughput is simply batch size divided by step time, because every step emits 16 tokens."
  ],
  "editorial": "(a) A static batch runs until its longest member finishes: 200 steps x 25 ms = 5.0 s. It produces 16 x 80 = 1,280 useful tokens, so throughput is 1,280/5 = 256 tokens/s. Slot utilisation is 80/200 = 40%; 60% of decode capacity is spent padding or idling on finished sequences. New requests also wait for the whole batch before admission; a sequence that finished at token 40 is itself done (its tokens were streamed), but its slot sits idle until the batch ends. (b) Continuous batching keeps all 16 slots busy, so each 28 ms step emits 16 tokens: throughput = 16/0.028 = 571 tokens/s, a 2.23x speedup despite the slower step. The gain comes entirely from reclaiming the 60% wasted slots, which dwarfs the 12% step-time regression. (c) First, admitting a new sequence requires a prefill, which either pauses decode (raising inter-token latency for everyone, visible as TPOT p99 spikes correlated with admissions) or must be chunked and interleaved. Second, KV-cache memory becomes dynamic: sequences grow at different rates, so the scheduler can over-admit and then be forced to preempt or recompute a sequence when memory runs out, visible as preemption counts and recomputed-token rates. A third cost is fairness: without admission control, short requests can be starved by a steady stream of replacements, so track latency by output-length bucket, not just in aggregate.",
  "followups": [
   "At what step-time regression would continuous batching stop being a win for this workload? (Solve 16/t = 256.)",
   "How would you set the maximum batch size if KV-cache memory, not compute, is the binding constraint?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-419",
  "company": "microsoft",
  "title": "Little's law, concurrency caps and an unstable queue",
  "role": "SDE, ML Infrastructure",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "Quantitative system design",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "An LLM endpoint receives 180 requests/second and mean end-to-end latency is 2.5 s. Each replica can hold 60 concurrent requests before its KV cache fills. (a) Using Little's law, how many requests are in the system on average, and how many replicas are needed at minimum? (b) The team instead caps global concurrency at 384 and argues the queue will absorb peaks. What maximum throughput does that cap permit at 2.5 s latency, and what happens to the queue over 60 seconds if arrivals stay at 180 req/s? (c) Why is running at the minimum replica count a bad idea even though the arithmetic balances, and how many replicas would you provision for 70% target utilisation?",
  "hints": [
   "Little's law: mean number in system L = arrival rate x mean time in system.",
   "A concurrency cap C with latency W caps throughput at C/W; if arrivals exceed that, the queue grows at the difference.",
   "Queueing delay explodes as utilisation approaches 100%, so provision for a utilisation target, not for exact balance."
  ],
  "editorial": "(a) Little's law gives L = lambda x W = 180 x 2.5 = 450 requests in the system on average, treating the 2.5 s as time occupying the serving system; if part of that latency is an external queue, replica occupancy is correspondingly lower and must be measured separately. At 60 concurrent per replica, the minimum is 450/60 = 7.5, so 8 replicas (480 slots). (b) A global cap of 384 concurrent with 2.5 s mean latency permits at most 384/2.5 = 153.6 req/s of throughput. Arrivals of 180 req/s exceed this by 26.4 req/s, so the queue is unstable: it grows by about 26.4 x 60 = 1,584 requests in one minute, and latency grows without bound until clients time out. A queue absorbs transients; it cannot fix a sustained throughput deficit. (c) Eight replicas run at 450/480 = 93.75% utilisation. Queueing theory and practice both say waiting time rises roughly like 1/(1-rho), so at rho = 0.94 small bursts create large latency tails, and any replica loss or slowdown tips the system into the unstable regime of part (b). Provisioning for 70% utilisation: required slots = 450/0.70 = 643, so ceil(643/60) = 11 replicas. The extra capacity is not waste; it is what buys bounded p95/p99 latency and headroom for deploys and failures. Note also that W itself depends on load through batching, so validate the 2.5 s assumption at the provisioned utilisation with load tests rather than trusting the algebra alone.",
  "followups": [
   "Mean latency rises to 4 s when output lengths double. Recompute replicas at 70% utilisation and state what breaks first.",
   "How would you use Little's law per-replica as an autoscaling signal instead of CPU or GPU utilisation?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-420",
  "company": "microsoft",
  "title": "Sizing the KV cache from model geometry",
  "role": "Applied Scientist, LLM Serving",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "Quantitative reasoning",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "A decoder model has 32 layers, 8 key-value heads (grouped-query attention), head dimension 128, and stores the KV cache in fp16 (2 bytes). A GPU has 48 GiB available for KV cache after weights and activations. (a) Compute KV-cache bytes per token and per request at 4,096 tokens of context. (b) How many concurrent 4,096-token requests fit, and how many fit if the average total sequence length is 1,536 tokens? (c) The cache is allocated in blocks of 16 tokens (paged attention). Estimate the average internal fragmentation per request in tokens and MiB. (d) Give two ways to double concurrency and the quality or latency risk of each.",
  "hints": [
   "Per token you store a key and a value, for every layer and every KV head: 2 x layers x heads x head_dim x bytes.",
   "Convert carefully: 1 KiB = 1,024 bytes and 1 GiB = 1,024 MiB; the numbers are chosen to come out clean.",
   "With block allocation, the last block is on average about half full for random lengths, so average waste is about half a block (zero when the length is an exact multiple of the block size)."
  ],
  "editorial": "(a) Bytes per token = 2 (K and V) x 32 layers x 8 KV heads x 128 head_dim x 2 bytes = 131,072 bytes = 128 KiB per token. At 4,096 tokens that is 128 KiB x 4,096 = 512 MiB per request. (b) 48 GiB = 49,152 MiB, so 49,152/512 = 96 concurrent full-context requests. At an average length of 1,536 tokens each request uses 192 MiB, so 49,152/192 = 256 requests fit. Admission control must therefore be based on tokens, not request count, because concurrency varies 2.7x between the two cases. (c) With 16-token blocks the final block wastes about 7.5 tokens on average if lengths are uniform modulo 16 (half a block as a round estimate; exactly 0 for the 4,096- and 1,536-token lengths above, which are multiples of 16), i.e. roughly 1 MiB per request — about 0.2% of a 512 MiB request, negligible compared with the waste of pre-allocating the full 4,096-token context for every request, which paging exists to avoid. (d) Options: quantise KV to int8 or fp8, halving bytes per token to 64 KiB and doubling concurrency, at some risk of quality degradation on long-context retrieval tasks, which must be measured, not assumed. Or use sliding-window / sparse attention or KV eviction, which bounds cache growth but can silently drop information the model needs. A third option, prefix sharing for common system prompts, saves memory only when prompts actually share prefixes. Whichever is chosen, validate with long-context evals and watch preemption rate, since over-admission shows up there first.",
  "followups": [
   "How does the answer change with multi-head attention using 32 KV heads instead of 8, and why did the industry move to GQA?",
   "A shared 1,024-token system prompt is used by all requests. How much cache does prefix sharing save at 256 concurrent requests?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-421",
  "company": "microsoft",
  "title": "Scheduling: FIFO, shortest-job-first and starvation",
  "role": "ML Engineer, Inference Platform",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "Quantitative system design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Three requests arrive together at a single decode stream that processes 100 tokens/second: A needs 1,000 output tokens, B needs 100, C needs 100. (a) If they run to completion in FIFO order A, B, C, what are the completion times and mean latency? (b) Under shortest-remaining-processing-time (SRPT), what are they? (c) In production, output length is unknown in advance and a pure shortest-first policy can starve long requests under continuous arrivals. Design a practical scheduler combining a latency-sensitive interactive class and a batch class, with an anti-starvation mechanism, and state the metric that would tell you starvation is happening.",
  "hints": [
   "Completion time under run-to-completion scheduling is the cumulative service received up to that job.",
   "SRPT here simply runs B and C before A; compare mean latency, and note who pays for the improvement.",
   "Unknown lengths push you toward attained-service or multi-level feedback queues; aging adds priority the longer a request waits."
  ],
  "editorial": "(a) FIFO order A, B, C: A completes at 1,000/100 = 10 s, B at 11 s, C at 12 s. Mean latency = (10+11+12)/3 = 11 s. The two short requests spend 10 s waiting behind a job 10x their size — classic head-of-line blocking. (b) SRPT runs B, C, then A: completions at 1 s, 2 s and 12 s, mean = 5 s, less than half of FIFO. Total work and makespan (12 s) are unchanged; SRPT only reorders who waits, and A pays with the worst latency. (c) Practical design: a weighted capacity guarantee rather than absolute strict priority: say interactive traffic is guaranteed up to 70% of decode slots when it needs them, and batch traffic is guaranteed the remaining 30% plus any idle interactive capacity (work-conserving, so nothing is wasted when interactive load is low). Within a class, use a multi-level feedback queue based on tokens already generated (attained service), which approximates SRPT without knowing final length: new requests start at high priority and are demoted as they generate tokens. Add aging: effective priority rises with waiting time, guaranteeing every request eventually runs; cap the maximum wait explicitly, e.g. promote any request waiting over 30 s to the top level. Starvation shows up as p99/max waiting time by class and by output-length bucket growing while mean latency stays flat, plus a rising count of requests exceeding the wait cap. Monitor those, not just aggregate latency, because SRPT-style policies improve the mean precisely by sacrificing the tail.",
  "followups": [
   "Output-length prediction is 80% accurate within a factor of two. Does using predicted length beat attained-service MLFQ, and what failure mode appears when predictions are wrong?",
   "How do you schedule prefill versus decode when both compete for the same GPU and prefill is compute-bound while decode is memory-bound?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-422",
  "company": "microsoft",
  "title": "Fragmentation and bin packing replicas onto GPUs",
  "role": "SDE, ML Infrastructure",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "Quantitative reasoning",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "You must place eight model replicas with memory footprints (weights plus reserved KV cache) of 46, 46, 30, 30, 30, 18, 18 and 18 GB onto 80 GB GPUs. (a) What is the total footprint and the capacity lower bound on GPU count? (b) Pack them with first-fit decreasing and give the resulting GPU count and memory utilisation. (c) Explain why the lower bound is not achievable here. (d) Operations then requires 12 GB of free headroom on every GPU for KV-cache bursts, so effective capacity is 68 GB. Repack and state whether the GPU count changes. (e) Name one production reason, beyond memory, that a mathematically optimal packing can still be the wrong placement.",
  "hints": [
   "Sort descending and place each replica on the first GPU with room; track remaining space per GPU.",
   "The lower bound is total size divided by GPU capacity, rounded up — but indivisible items may not tile perfectly.",
   "With headroom, redo the packing against 68 GB, not 80 GB; some previous pairs no longer fit."
  ],
  "editorial": "(a) Total footprint = 46+46+30+30+30+18+18+18 = 236 GB. Lower bound = ceil(236/80) = 3 GPUs. (b) First-fit decreasing: GPU1 takes 46+30 = 76 GB, GPU2 takes 46+30 = 76 GB, GPU3 takes 30+18+18 = 66 GB, GPU4 takes the last 18 GB. Four GPUs, utilisation 236/(4x80) = 73.75%. (c) Three GPUs offer 240 GB, leaving only 4 GB total slack, so almost every GPU would need to be packed to within ~1 GB of full. But each 46 GB replica leaves 34 GB, which fits a 30 or an 18 but not both (48 GB), stranding at least 4 GB on each of those two GPUs; the remaining items then cannot fit in the third GPU. Indivisibility, not total capacity, is the binding constraint — this is fragmentation. (d) With 68 GB effective capacity: 46+18 = 64, 46+18 = 64, 30+30 = 60, 30+18 = 48. Still 4 GPUs; utilisation against effective capacity is 236/272 = 86.8%. The headroom requirement changed the pairing but not the count, which is luck, not a guarantee — always repack rather than assume. (e) Beyond memory: co-located replicas share compute and memory bandwidth, so two latency-sensitive replicas on one GPU can both miss their SLO at peak even though they fit in memory; also failure domains (one GPU loss kills co-located replicas), noisy neighbours, and upgrade/rollback blast radius all argue against maximal packing. Production placement is a multi-constraint problem — memory, compute, SLO class, anti-affinity — usually solved with heuristics or ILP at fleet scale, with fragmentation tracked as stranded capacity.",
  "followups": [
   "A ninth replica of 14 GB arrives. Where does it go in the 68 GB packing, and what does that tell you about keeping slack?",
   "How would MIG partitioning change this problem, and what new fragmentation does it introduce?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-423",
  "company": "microsoft",
  "title": "Cost per token, goodput and the SLO trade-off",
  "role": "ML Engineer, Inference Platform",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "Quantitative reasoning",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "A GPU replica costs $3.60/hour. At a batch size that meets the latency SLO it sustains 2,400 output tokens/second; doubling the batch raises throughput to 3,600 tokens/second but pushes p95 latency past the SLO so only 70% of requests meet it. (a) Compute cost per million output tokens in both configurations. (b) Recompute using cost per million SLO-meeting (good) tokens, assuming token volume is proportional to requests meeting the SLO. Which configuration is actually cheaper? (c) The SLO-meeting configuration runs at only 55% average utilisation over the day because of diurnal traffic. What is its true cost per million tokens, and what levers reduce it without breaking the SLO?",
  "hints": [
   "Cost per million tokens = hourly cost divided by tokens produced per hour, scaled by one million.",
   "Goodput is throughput multiplied by the fraction meeting the SLO; a faster configuration that fails users is not cheaper.",
   "Utilisation divides effective throughput: idle capacity still costs $3.60/hour."
  ],
  "editorial": "(a) At 2,400 tok/s a replica produces 2,400 x 3,600 = 8.64M tokens/hour, so cost = 3.60/8.64 = $0.417 per million tokens. At 3,600 tok/s it produces 12.96M/hour, cost = 3.60/12.96 = $0.278 per million — apparently 33% cheaper. (b) Only 70% of that output meets the SLO, so good tokens are 0.70 x 12.96M = 9.07M/hour and cost per million good tokens = 3.60/9.07 = $0.397. That is still slightly below $0.417, but the margin has shrunk from 33% to about 5%, and it ignores retries: users whose requests time out often retry, adding load and cost not counted here, plus the product cost of a bad experience. If the SLO-meeting fraction fell to 60%, good-token cost would be 3.60/(0.60x12.96) = $0.463, worse than the compliant configuration. The lesson: optimise cost per good token, never raw throughput. (c) At 55% utilisation the compliant configuration's effective cost is 0.417/0.55 = $0.758 per million tokens. Levers: autoscale with traffic (including scale-to-zero or smaller pools at night), route batch/offline work into idle capacity as filler, use spot or reserved capacity for the predictable base load, quantise the model to raise tokens/second per replica, and improve batching so the SLO is met at larger batch sizes. Each lever must be checked against the SLO at peak, because diurnal troughs are exactly when it is tempting to cut the headroom that peaks need.",
  "followups": [
   "Marketing wants a price per million tokens with 50% gross margin at 55% utilisation. What price do you quote, and what assumption do you write next to it?",
   "How does prompt (input) token cost differ from output token cost in this model, and how would you price a workload with very long prompts and short outputs?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-424",
  "company": "microsoft",
  "title": "Power caps, thermal limits and tokens per joule",
  "role": "SDE, ML Infrastructure",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "Quantitative system design",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "A rack has a 12 kW power cap. One node has 8 GPUs at 700 W each plus 1.2 kW of host, networking and cooling overhead. (a) How many full-power nodes fit in the rack? (b) Capping each GPU at 500 W reduces per-GPU throughput by 12%, from 3,000 to 2,640 tokens/second. How many capped nodes fit, and what is the rack-level throughput change versus one full-power node? (c) Compare energy per token in both modes. (d) Beyond the cap, what happens thermally if you ignore power management, and how should the scheduler respond to a GPU that begins throttling?",
  "hints": [
   "Node power is 8 x GPU watts plus 1.2 kW overhead; compare multiples against the 12 kW rack cap.",
   "Rack throughput is nodes x GPUs per node x per-GPU throughput; a slower GPU can win if it lets you fit another node.",
   "Energy per token is watts divided by tokens per second, giving joules per token."
  ],
  "editorial": "(a) One node draws 8 x 700 + 1,200 = 6,800 W = 6.8 kW. Two nodes would draw 13.6 kW, exceeding the 12 kW cap, so only one full-power node fits and 5.2 kW of rack capacity is stranded. (b) Capping GPUs at 500 W gives node power 8 x 500 + 1,200 = 5,200 W = 5.2 kW; two nodes draw 10.4 kW, inside the cap. Rack throughput: one full-power node gives 8 x 3,000 = 24,000 tok/s; two capped nodes give 16 x 2,640 = 42,240 tok/s, a 1.76x improvement. The 12% per-GPU loss is repaid many times over by unlocking the second node, because throughput falls sub-linearly with power near the top of the voltage-frequency curve. (c) GPU-only energy per token at full power: 700/3,000 = 0.233 J/token. Capped: 500/2,640 = 0.189 J/token, about 19% better. Including the 1.2 kW node overhead (150 W per GPU): (700+150)/3,000 = 0.283 J/token versus (500+150)/2,640 = 0.246 J/token, about 13% better. So capping wins on throughput per rack and energy per token — the last watts are the least efficient — but total cost per token also depends on buying and housing the second node, which this arithmetic does not price. (d) Without power management, sustained load heats the GPU until firmware thermal-throttles clocks unpredictably; the replica slows mid-request, latency tails spike, and neighbouring replicas' SLOs suffer. The scheduler should treat throttling as a capacity signal: read GPU temperature, power and throttle-reason telemetry, stop admitting new requests to a throttling GPU, drain or migrate where possible, and feed the reduced effective capacity into autoscaling so replacement capacity starts before SLOs burn. Proactive caps set from rack budget are strictly better than reactive throttling because they are predictable and schedulable.",
  "followups": [
   "The cap is lowered to 450 W with a further 8% throughput loss from the 500 W point. Is it worth it if it does not unlock another node?",
   "How would you allocate a fixed rack power budget between two models with different tokens-per-joule curves?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-425",
  "company": "amazon",
  "title": "Variable output length and why the mean lies",
  "role": "Applied Scientist, LLM Serving",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "Quantitative reasoning",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "Output lengths for a customer-facing assistant are distributed as: 70% of requests produce 100 tokens, 20% produce 400 tokens, and 10% produce 1,600 tokens. Decode runs at 20 ms/token. (a) Compute mean, median and p95 output length, mean decode latency and p95 decode latency. (b) At 50 requests/second, how many requests are decoding concurrently on average? (c) Product proposes capping output at 800 tokens. What is the new mean length, what fraction of token volume is saved, and what fraction of customers are truncated? (d) Why does capacity planning on mean length alone under-provision KV cache?",
  "hints": [
   "Mean is the probability-weighted sum; median and p95 come from the cumulative distribution.",
   "Concurrency follows from Little's law with mean latency; latency is length x 20 ms.",
   "Capping replaces 1,600 with 800 for the top decile only; recompute the mean and compare."
  ],
  "editorial": "(a) Mean length = 0.7x100 + 0.2x400 + 0.1x1,600 = 70+80+160 = 310 tokens. The median is 100 tokens (70% of requests are at or below 100). Cumulative share reaches 90% at 400, so p95 is 1,600 tokens. Mean decode latency = 310 x 20 ms = 6.2 s; p95 latency = 1,600 x 20 ms = 32 s, over 5x the mean. (b) Little's law: concurrency = 50 req/s x 6.2 s = 310 requests decoding on average. Note the top decile contributes 160/310 = 52% of all tokens and therefore about half the occupied slots, despite being 10% of requests. (c) Capping at 800 gives mean = 70+80+0.1x800 = 230 tokens, saving (310-230)/310 = 25.8% of token volume and decode capacity. But 10% of customers get truncated answers, so this is a product decision, not a free optimisation; alternatives are summarise-and-continue UX, streaming so truncation is less jarring, or charging/queueing long outputs separately. (d) KV cache is consumed per token actually generated, and long requests hold their cache for their whole 32 s life. Planning on the mean assumes every request is 310 tokens, but at any instant the resident population is length-biased: long requests are over-represented among those currently decoding (the inspection paradox). Cache must be sized for the concurrent token footprint with headroom for bursts of long requests, or the scheduler will preempt exactly the customers already waiting longest. Quantitatively (ignoring prompt KV, which adds concurrency x prompt length): a resident request's total length is length-biased, E[L^2]/E[L] = 295,000/310 = about 952 tokens, and it has generated about half of that on average, so mean resident generated KV is about 310 concurrent x 476 = roughly 148,000 tokens — about 1.5x the naive 310 x 310 = 96,100 tokens from planning on the mean alone.",
  "followups": [
   "How would you route predicted-long requests to a separate pool, and what prediction signal could you use before generation starts?",
   "Streaming responses change perceived latency but not occupancy. Which SLOs should replace end-to-end latency for this product?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-426",
  "company": "amazon",
  "title": "Backpressure, load shedding and retry storms",
  "role": "SDE, ML Infrastructure",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "Quantitative system design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "A serving fleet sustains 200 requests/second at SLO. A launch spike drives arrivals to 320 requests/second for 90 seconds. The admission queue holds 3,000 requests. (a) How large is the excess demand over the spike, and how long until the queue fills? (b) 40% of traffic is low-priority background work. If you shed all of it during the spike, what admitted rate results and is the system stable? (c) Shed clients retry with probability 0.3 after a short delay, repeatedly. What load multiplier does this create, and how do you prevent a retry storm? (d) Design the backpressure signals between gateway, scheduler and replicas.",
  "hints": [
   "Excess is (arrival - service) x duration; time to fill is queue capacity divided by excess rate.",
   "Shedding 40% of 320 leaves 60% admitted; compare with the 200 req/s service rate.",
   "Repeated retries form a geometric series: multiplier = 1/(1-p) for retry probability p."
  ],
  "editorial": "(a) Excess rate = 320-200 = 120 req/s; over 90 s that is 10,800 excess requests. The 3,000-deep queue fills in 3,000/120 = 25 s, after which requests are rejected or time out anyway — an unbounded queue just converts overload into latency and then into failures. (b) Shedding the 40% background class removes 128 req/s, leaving admitted load of 192 req/s, below the 200 req/s service rate. The system is stable in rate terms (though at 192/200 = 96% of SLO capacity, queueing headroom is thin), interactive traffic keeps its SLO, and background work can be replayed later. Priority-aware shedding beats FIFO queueing because it chooses who suffers. (c) With retry probability 0.3 after each failure, and assuming attempts keep failing (or being shed) so the retry chain continues, expected attempts per original request = 1 + 0.3 + 0.09 + ... = 1/(1-0.3) = 1.43x load multiplier; if some attempts succeed, the realised multiplier is lower, applied precisely when the system is least able to serve it. Prevent it with explicit overload responses (429 with Retry-After), exponential backoff with jitter enforced in client SDKs, retry budgets (e.g. retries capped at 10% of requests), and idempotency keys so retries are safe. Shed early at the gateway, before expensive prefill is spent on doomed requests. (d) Backpressure design: replicas advertise admission credits based on free KV-cache blocks and decode slots, not just request count; the scheduler admits only against credits and queues briefly with per-class limits and deadlines, dropping requests whose deadline cannot be met (deadline-aware shedding) rather than serving them late; the gateway enforces per-tenant token buckets and returns fast, explicit rejections with backoff guidance. Every layer sheds by priority, and metrics track shed rate by class so product teams see the cost of overload instead of discovering it via timeouts.",
  "followups": [
   "Queueing delay at 3,000 deep and 200 req/s service is 15 s. Why is a deep queue actively harmful for interactive traffic even before it fills?",
   "How do you distinguish a genuine demand spike, where autoscaling helps, from a retry storm, where it makes things worse?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-427",
  "company": "amazon",
  "title": "Autoscaling with cold starts and a demand ramp",
  "role": "SDE, ML Infrastructure",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "Quantitative system design",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "Traffic ramps from 100 to 400 requests/second over 10 minutes each morning. One replica serves 50 requests/second at SLO, and you target 70% utilisation. A new replica takes 180 seconds to cold-start (image pull, weight load, warmup). (a) How many replicas are needed at the start and end of the ramp? (b) If you scale reactively only when utilisation crosses 70%, why do you fall behind during the ramp, and roughly how much extra capacity must be in flight? (c) Design the scaling policy: signals, forecasting, pre-warming and scale-down behaviour, including how you avoid flapping.",
  "hints": [
   "Effective capacity per replica at target utilisation is 50 x 0.70 = 35 req/s; divide demand by that and round up.",
   "During the 180 s cold start, demand keeps rising at (400-100)/600 = 0.5 req/s per second.",
   "Diurnal ramps are predictable: schedule or forecast-based pre-scaling beats pure reaction; scale down slowly with hysteresis."
  ],
  "editorial": "(a) Effective capacity per replica at 70% target utilisation is 35 req/s. At 100 req/s: ceil(100/35) = 3 replicas. At 400 req/s: ceil(400/35) = 12 replicas. (b) Demand rises at 300/600 = 0.5 (req/s) per second. A replica ordered now arrives in 180 s, by which time demand has risen by 90 req/s, needing about 90/35 = 2.6, i.e. 3 more replicas than the current deficit suggests. A purely reactive controller therefore chases a moving target: utilisation stays above target, queues build, and latency SLOs burn during exactly the ramp, every day. The fix is to scale on predicted demand at time now+cold-start, not current demand. (c) Policy: primary signal is offered load (arrival rate and queued tokens) plus concurrency versus KV capacity, not GPU utilisation, which saturates misleadingly under batching. Use a forecast: the ramp is diurnal, so pre-scale on schedule with a learned forecast, corrected by real-time arrival rate and its derivative (scale for demand in 180 s). Keep a warm pool or pre-pulled images/weights on standby nodes to cut cold start, since every second saved is capacity you do not have to over-provision. Scale up fast and in steps sized to the forecast; scale down slowly, with a cooldown and hysteresis band (e.g. remove a replica only after 15 minutes below 50% predicted utilisation), and drain replicas by stopping admissions and letting in-flight requests finish rather than killing them. Guardrails: maximum replica cap tied to budget, and alarms on queue wait, which is the user-visible symptom of under-scaling.",
  "followups": [
   "Cold start drops to 30 s with weight caching on local NVMe. How does the required forecast horizon and warm-pool size change?",
   "Spot capacity is 60% cheaper but can vanish with 2 minutes' notice. What fraction of the 12 replicas would you run on spot?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-428",
  "company": "amazon",
  "title": "Multi-model co-location on one GPU",
  "role": "ML Engineer, Inference Platform",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "Quantitative system design",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "Model A needs 32 GB of weights and up to 24 GB of KV cache; model B needs 16 GB of weights and up to 12 GB of KV cache. A GPU has 80 GB. (a) Can both run on one GPU at full KV reservation? Show the arithmetic. (b) Propose two concrete ways to make co-location work and quantify the memory each saves. (c) Memory fits is not the same as SLO fits: A peaks at 45% GPU compute utilisation and B at 30%, but their peaks coincide at midday. Discuss compute contention, isolation mechanisms (MIG, time-slicing, MPS) and when you would refuse co-location. (d) What telemetry proves co-location is safe in production?",
  "hints": [
   "Add weights plus KV for both models and compare with 80 GB; the overflow is small, which is the trap.",
   "Quantising weights or capping KV reservation both shrink footprint; quantify each against the overflow.",
   "Coincident peaks sum: 45% + 30% summed peak utilisation leaves little headroom and bursts can still saturate, and decode is memory-bandwidth bound."
  ],
  "editorial": "(a) A totals 32+24 = 56 GB, B totals 16+12 = 28 GB, sum = 84 GB > 80 GB. They do not fit at full KV reservation; the overflow is 4 GB, before CUDA context and fragmentation overhead, which makes it worse. (b) Option 1: quantise A's weights from fp16 to int8 (the assumption behind halving), taking 32 GB to 16 GB and saving 16 GB; total becomes 68 GB, leaving 12 GB headroom, at a quality risk that must be evaluated. Option 2: cap KV reservations, e.g. A at 18 GB and B at 10 GB, saving 8 GB for a total of 76 GB; the cost is lower max concurrency and more preemption under burst, so admission control must enforce the caps. A third option is sharing a base model with LoRA adapters if A and B are fine-tunes of one base, eliminating duplicate weights entirely. (c) Compute: coincident peaks already sum to 75% utilisation before bursts, so combined instantaneous demand can exceed the GPU, and LLM decode is memory-bandwidth bound, so two decoders contend for bandwidth and both slow down roughly proportionally; latency tails, not means, break first. MIG gives hard isolation of compute and memory but rigid partitions waste capacity and cannot be resized without restart; time-slicing/MPS shares flexibly but with weak isolation and noisy-neighbour risk. Refuse co-location when both models are latency-critical with coincident peaks, when one tenant is untrusted, or when failure/upgrade blast radius matters more than utilisation. (d) Telemetry: per-model TTFT/TPOT p95/p99 before and after co-location, GPU SM and memory-bandwidth utilisation, KV-cache occupancy and preemption rate per model, and SLO burn by model. Safe means neither model's tail moved, not that average utilisation looks good.",
  "followups": [
   "A and B are fine-tunes of the same base model. Redesign the deployment around adapters and recompute memory.",
   "One model is batch/offline and the other interactive. How does that change the co-location decision and the scheduler?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-429",
  "company": "amazon",
  "title": "Spot capacity, interruptions and checkpointing KV state",
  "role": "SDE, ML Infrastructure",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "Quantitative system design",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "On-demand GPU capacity costs $3.60/hour; spot costs $1.20/hour with an 8% probability of interruption per hour and 2 minutes' warning. (a) For a 2-hour offline batch inference job with checkpointing every 10 minutes (2% overhead), estimate expected interruptions, expected lost work, and expected cost on spot versus on-demand. (b) For interactive serving, a replica holds 64 in-flight requests each with 512 MiB of KV cache. On interruption warning, how much KV state must move to drain gracefully, and how long does transfer take at 25 GB/s? (c) Decide where spot belongs in the serving fleet and what fraction you would run, with reasoning.",
  "hints": [
   "Expected interruptions = rate x duration; expected lost work per interruption is half the checkpoint interval.",
   "KV to move is requests x per-request cache; convert GiB to GB carefully or state the approximation.",
   "Interactive SLOs and spot interruptions conflict unless redundancy absorbs the loss; batch work tolerates restart."
  ],
  "editorial": "(a) Expected interruptions in 2 hours = 0.08 x 2 = 0.16. With checkpoints every 10 minutes, an interruption loses on average half an interval, 5 minutes of work, so expected lost work = 0.16 x 5 = 0.8 minutes, plus 2% checkpoint overhead (2.4 minutes over 2 hours). Expected spot cost is roughly $1.20 x 2.05 hours = $2.46 versus $7.20 on-demand, a saving of about two-thirds for a few minutes of expected delay — clearly worth it for offline batch, provided the job is restartable and idempotent. The tail matters too: probability of at least one interruption is about 1-(0.92)^2 = 15% if the 8% is an independent per-hour probability (about 15% also under a Poisson rate of 0.08/hour), so deadlines must tolerate a restart. This also assumes spot is billed for the slightly extended runtime and ignores restart/reload time beyond lost checkpoint work. (b) KV state = 64 x 512 MiB = 32 GiB, about 34.4 GB. At 25 GB/s transfer takes 34.4/25 = 1.4 s, well inside the 2-minute warning — bandwidth is not the problem. The hard parts are having destination capacity with 32 GiB of free KV cache ready, pausing decode consistently, and re-establishing request state without duplicating or dropping streamed tokens. In practice many systems instead stop admitting, let short requests finish within the warning window, and retry the remainder, accepting recompute of prefill for those. (c) Spot belongs first in offline/batch pools and as burst overflow, and in interactive serving only as a minority fraction behind redundancy: for example run the SLO-critical base load on on-demand or reserved capacity, and let spot carry perhaps 20-30% of interactive replicas only if losing all of them simultaneously still leaves enough capacity at target utilisation, because interruptions correlate during capacity crunches. Autoscaling must replace interrupted replicas automatically and admission control must shed batch traffic first when spot capacity vanishes.",
  "followups": [
   "Interruption probability rises to 25%/hour during a regional capacity crunch. At what point does spot stop being cheaper for the batch job once deadline penalties are included?",
   "How does prefix-cache sharing change the drain problem: what state is shared, and what must move per request?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-430",
  "company": "amazon",
  "title": "Chunked prefill and head-of-line blocking of decode",
  "role": "ML Engineer, Inference Platform",
  "topic": "LLM systems",
  "difficulty": "Medium",
  "type": "Quantitative reasoning",
  "recency": "2025–2026",
  "minutes": 35,
  "prompt": "A long prompt of 8,192 tokens takes 800 ms to prefill, during which decode for 32 ongoing requests stalls. The inter-token latency (TPOT) SLO is 50 ms. (a) What TPOT violation does one such prefill cause? (b) Chunked prefill processes the prompt in chunks interleaved with decode steps. What chunk size keeps each prefill chunk under 25 ms, how many chunks are needed, and what happens to the long request's time-to-first-token? (c) Chunking adds 8% prefill overhead. When is that trade worth it, and how would you schedule chunks against decode in production?",
  "hints": [
   "Prefill time scales roughly linearly with chunk tokens here: 800 ms for 8,192 tokens is about 0.098 ms/token.",
   "Chunk size = target chunk time divided by per-token time; number of chunks = 8,192 / chunk size.",
   "TTFT for the long request worsens because its chunks share the GPU with decode; TPOT for everyone else is protected."
  ],
  "editorial": "(a) A single 800 ms prefill stalls decode for 800 ms, so 32 ongoing requests each see an inter-token gap of about 800 ms plus one normal decode step, against a 50 ms TPOT SLO — roughly a 16x violation, visible to every streaming user as a freeze. One long prompt has taxed 32 unrelated requests. (b) Prefill cost is 800/8,192 = 0.098 ms per token. For a 25 ms chunk budget, chunk size = 25/0.098 = about 256 tokens. The prompt needs 8,192/256 = 32 chunks. Interleaving each chunk with decode steps bounds the added decode stall to roughly 25 ms, so the inter-token gap is about 25 ms plus one decode step — inside the 50 ms SLO only if the decode step itself is under about 25 ms. The long request's TTFT worsens: its prefill work is spread across 32 scheduling slots shared with decode, so TTFT is about 32 x (25 ms + decode step) before queueing (e.g. about 1.44 s if a decode step is 20 ms), and longer under load or if chunks are scheduled less often than every step. That is the right trade for interactive serving — protect the many streaming users, charge the delay to the request causing it — but it must be bounded so long prompts are not starved indefinitely. (c) The 8% overhead (800 ms becomes 864 ms of GPU work; note it also means a 256-token chunk really takes about 27 ms, so holding the 25 ms chunk budget requires chunks of about 237 tokens and 35 chunks) is worth it whenever TPOT SLOs matter and long prompts are common; it is not worth it for offline batch, where throughput is all that counts. Production scheduling: give decode strict priority, fill remaining token budget per step with prefill chunks (a per-step token budget, e.g. decode tokens first, then prefill up to a cap), age prefill requests so TTFT has a bound, and monitor TPOT p99 against prefill admission rate. Tune chunk size from measured per-token prefill cost, which varies with model and hardware, rather than hard-coding 256.",
  "followups": [
   "Prefill cost is actually quadratic in prompt length due to attention. How does chunk sizing change for a 32k-token prompt?",
   "How do you set the per-step token budget when decode batch size varies from 1 to 128?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-431",
  "company": "amazon",
  "title": "Error budgets, failover capacity and N+1",
  "role": "SDE, ML Infrastructure",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "Quantitative system design",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "An inference service has a 99.9% monthly availability SLO and runs 12 replicas across 3 availability zones, 4 per zone, each replica serving 50 requests/second at SLO against peak demand of 420 requests/second. (a) How much downtime does the error budget allow in a 30-day month? (b) If one zone fails, what capacity remains, what fraction of peak demand can be served, and what must happen to the rest? (c) How many replicas per zone are needed so that losing one zone still serves peak, and what does that imply for normal utilisation? (d) Connect this to error-budget policy: what changes when half the budget is burned?",
  "hints": [
   "Error budget = 0.1% of 30 days; convert to minutes.",
   "Losing one of three zones removes a third of replicas; remaining capacity is 8 x 50 = 400 req/s.",
   "N+1 across zones means two zones alone must carry peak: replicas per zone x 2 x 50 >= 420."
  ],
  "editorial": "(a) 99.9% availability allows 0.1% downtime: 0.001 x 30 x 24 x 60 = 43.2 minutes per month. That is the entire budget for deploys, failures and overload combined, on a time-based definition; a request-based 99.9% SLO instead budgets 0.1% of requests, which converts to minutes only at a stated traffic rate. (b) Losing one zone removes 4 replicas, leaving 8 x 50 = 400 req/s against 420 req/s peak: 95.2% of demand can be served, and the remaining 20 req/s (4.8%) must be shed by priority, queued briefly, or served degraded (smaller model, shorter outputs). Without a pre-planned shedding policy, overload instead degrades latency for 100% of requests and burns budget far faster. Note normal utilisation is already 420/(12x50) = 70%, so there is little slack. (c) For two zones to carry peak: 2 zones x R replicas x 50 >= 420, so R >= 4.2, i.e. 5 replicas per zone, 15 total. Normal utilisation then falls to 420/(15x50) = 56%. That idle-looking capacity is the price of zone-failure tolerance; the alternative is accepting shedding during zone events and spending error budget, which may be rational if zone failures are rare and shedding is graceful. (d) Error-budget policy makes the trade explicit: with budget healthy, ship features and run leaner; when half the budget is burned, freeze risky deploys, raise replica floors, disable spot for critical capacity, and prioritise reliability work. The budget converts an argument about caution into arithmetic both product and engineering can read.",
  "followups": [
   "Demand grows 20% next quarter. Recompute replicas per zone for zone-loss tolerance and normal utilisation.",
   "How would multi-region active-active change the arithmetic and the data-consistency problems for a stateless inference API?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-432",
  "company": "amazon",
  "title": "Tensor-parallel placement and stranded GPUs",
  "role": "ML Engineer, Inference Platform",
  "topic": "LLM systems",
  "difficulty": "Hard",
  "type": "Quantitative reasoning",
  "recency": "2025–2026",
  "minutes": 40,
  "prompt": "A cluster has 24 GPUs. Model X replicas need tensor parallelism across 8 GPUs (TP=8) and you run 2 of them; model Y replicas need TP=4 and you run 2; model Z replicas need TP=2. (a) How many GPUs are used by X and Y, how many remain, and how many Z replicas fit? (b) One X replica is retired. How many Z replicas can now run in total, and what fragmentation appears if a new TP=8 replica is requested later while Z replicas are scattered? (c) Explain placement rules that minimise stranded capacity: gang scheduling, topology awareness (NVLink domains), and defragmentation. (d) Why can a TP=8 replica not simply use any 8 free GPUs?",
  "hints": [
   "Multiply replicas by TP degree for each model and subtract from 24.",
   "Fragmentation is free GPUs that cannot form a usable group of the required size and topology.",
   "Tensor parallelism exchanges activations every layer, so interconnect bandwidth and latency inside the group matter enormously."
  ],
  "editorial": "(a) X uses 2 x 8 = 16 GPUs, Y uses 2 x 4 = 8 GPUs, total 24. Zero GPUs remain, so zero Z replicas fit despite Z being small; the cluster is exactly full. (b) Retiring one X replica frees 8 GPUs, fitting 8/2 = 4 Z replicas. That fills the cluster again (8 + 8 + 8 = 24), so fragmentation appears after later churn: for example, if two of those Z replicas then retire, freeing 4 GPUs in that NVLink domain, and one Y replica retires, freeing 4 GPUs in another domain, there are 8 free GPUs in aggregate but split 4-and-4 across domains, so no TP=8 placement exists without migrating running replicas. (This assumes NVLink domains of 8 GPUs; state the domain size for your cluster.) That is stranded capacity: free in total, unusable in shape. (c) Placement rules: gang scheduling (allocate all GPUs of a replica atomically or not at all, so partial allocations never deadlock the cluster), topology-aware bin packing (place small replicas to preserve whole NVLink domains for large ones, e.g. pack Z into already-fragmented domains first), reservation of domain-aligned blocks for expected large replicas, and periodic defragmentation by draining and migrating small replicas during low traffic, since live-migrating KV state is expensive. Track stranded GPUs as a first-class metric. (d) Tensor parallelism all-reduces activations at every layer, many times per token; across NVLink this is fast, across PCIe or the network it becomes the bottleneck and can slow decode several-fold, breaking latency SLOs. So a TP group must sit inside a high-bandwidth domain, typically one node or an NVLink island, which is why placement is a topology problem and not just counting free GPUs.",
  "followups": [
   "A TP=8 model could instead run as two TP=4 replicas with pipeline parallelism. What latency and throughput trade-offs decide between them?",
   "How would you price stranded capacity when deciding whether to accept a large replica request that fragments the cluster?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "company": "netflix",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Batch 8 produces 8/0.018 ≈ 444 tokens/s, i.e. about 11 completed 40-token answers/s, so it cannot sustain 24 requests/s and the queue grows without bound. Batch 32 produces 32/0.028 ≈ 1,143 tokens/s, about 28.6 answers/s, which clears arrivals: demand is about 84% of that capacity (about 19% above the 24/s arrival rate), before prefill and scheduling overhead, so real headroom is lower. But statically waiting to collect 32 requests makes the first arrival wait about 31/24 ≈ 1.29 s before prefill even starts, destroying time-to-first-token for a throughput gain that continuous (iteration-level) batching already captures: admit each request as soon as a slot frees, let the running batch grow toward 32 under load, and cap admission by a token/KV budget rather than request count alone. Note the honest trade-off: an individual answer decodes in 40×28 ms = 1.12 s inside batch 32 versus 40×18 ms = 0.72 s at batch 8, so bigger batches buy system throughput with per-request latency. Ship continuous batching with a small maximum queue wait (a few ms to tens of ms), a max batch/token budget tuned to the latency SLO, and load-adaptive behaviour: overnight, when arrivals cannot fill the batch, start immediately at small batch size and consider consolidating replicas instead of adding artificial delay. Monitor queue wait, batch-size distribution, tokens/s and p95 time-to-first-token separately, because mean throughput can look healthy while the tail breaches the SLO.",
  "followups": [
   "How does your policy change if output length varies from 10 to 200 tokens instead of being fixed at 40?",
   "Prefill of a new request stalls ongoing decodes on your stack. How do you bound that interference?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Convert step time to tokens/s and then to completed requests/s at 40 tokens each; compare with the 24 requests/s arrival rate.",
   "Waiting to accumulate 32 arrivals at 24/s takes about 31/24 s for the first request. Continuous batching avoids that wait by admitting requests into a running decode.",
   "Judge the policy on throughput, time-to-first-token and tail latency together, and make the maximum wait adaptive to load."
  ],
  "id": "netflix-433",
  "minutes": 30,
  "prompt": "A Netflix replica generating personalised 'why this title' explanations receives 24 requests/s. Each answer is about 40 output tokens. Measured decode step time is 18 ms at batch 8 and 28 ms at batch 32. A teammate proposes waiting until 32 requests accumulate before starting, to maximise GPU throughput. Evaluate that proposal quantitatively and design the batching policy you would actually ship, including what happens when arrivals dip overnight.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Batch 32 explanations, or answer sooner?",
  "topic": "LLM systems",
  "type": "Case"
 },
 {
  "company": "netflix",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "With 8 replicas utilisation is 720/800 = 0.90; with 9 it is 720/900 = 0.80. Capacity exceeding demand is not enough, because queueing delay grows like 1/(1−rho). In a crude partitioned M/M/1 approximation each replica sees 90 requests/s against mu = 100/s at c = 8, giving mean queue wait rho/(mu−lambda) = 0.9/10 = 90 ms, plus 10 ms mean service, so about 100 ms mean sojourn. At c = 9 each replica sees 80/s, mean queue wait is 0.8/20 = 40 ms and sojourn about 50 ms: one extra replica roughly halves mean latency, and the tail improves even more because waiting-time tails stretch sharply near saturation. Little's law gives mean in-flight requests L = 720×0.10 ≈ 72 at 8 replicas versus 720×0.05 = 36 at 9, which sizes connection pools, KV memory and timeout budgets. Treat M/M/1 as a sanity model, not truth: real LLM service time depends on prompt/output length, batching couples requests, arrivals are bursty and correlated with the premiere, and a shared queue with good load balancing beats static partitioning. Validate with measured arrival burstiness, service-time distribution by token count, queue wait versus utilisation, and p95/p99 latency; provision for a target utilisation (often 0.7–0.8 for latency-sensitive stages) plus failure headroom: with 9 replicas losing one returns rho to 0.90 (not past 1, but back to the roughly 100 ms partitioned-model sojourn), so 9 is a latency choice, not full N+1 protection at the 50 ms level. The partitioned M/M/1 estimate is conservative relative to a pooled M/M/c queue with a shared queue; use it for the shape of the trade-off, not as a p95 prediction.",
  "followups": [
   "Arrivals arrive in 5-second bursts at twice the mean rate. How does that change replica count or queue design?",
   "When is it better to shed or degrade requests than to add the ninth replica?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Compute utilisation rho = lambda/(c·mu) for 8 and 9 replicas; latency blows up as rho approaches 1, not linearly.",
   "As a rough per-replica M/M/1 approximation, mean queue wait is rho/(mu − lambda_replica). Compare 90 vs 80 requests/s per replica.",
   "Little's law, L = lambda·W, converts mean sojourn time into mean in-flight requests for capacity and connection budgeting."
  ],
  "id": "netflix-434",
  "minutes": 35,
  "prompt": "Netflix adds an LLM reranking stage to search. At premiere-night peak it receives 720 requests/s; each replica completes about 100 short requests/s at the target quality setting, with roughly exponential service times. Finance asks why you want 9 replicas when 8 give 800 requests/s of capacity, 'more than demand'. Use queueing reasoning to justify or refute the ninth replica, estimate in-flight requests, and state what you would measure before trusting the model.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Premiere night queueing and the ninth replica",
  "topic": "LLM systems",
  "type": "Case"
 },
 {
  "company": "netflix",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "KV storage per token is 2×32×8×128×2 bytes = 131,072 bytes = 128 KiB. Caching only the reusable 1,200-token prefix therefore costs 1,200×128 KiB = 150 MiB per title (caching all 1,800 tokens would be 225 MiB and would wrongly include per-user history), so caching 1,000 titles needs about 146 GiB and must be budgeted against KV space for live decoding. A hit skips prefill of 1,200 tokens at 12,000 tokens/s, saving about 100 ms of time-to-first-token and the associated compute; that is valuable only if hit rate is high, which argues for caching hot titles (premiere, trending rows) rather than everything. Design: key the cache by hash of the exact token prefix plus model/tokenizer/rubric/synopsis versions, never include per-user history in a shared entry, and route requests for the same title to the replica holding its prefix (cache-aware routing) or the hit never happens. Evict by expected value — expected hits per unit time × 100 ms saved, divided by MiB held — approximated with LRU/LFU with admission control so one-hit wonders do not flush hot titles, and reserve a bounded fraction of KV memory for prefixes so decode capacity is protected. Invalidate on synopsis or rubric edits via version in the key rather than deletion races. Measure hit rate, TTFT saved, evictions, and quality incidents; if hit rate is low, the memory is better spent on larger decode batches.",
  "followups": [
   "Two users share a title but have different languages and maturity ratings in the prompt. Where do you split the cacheable prefix?",
   "How would quantising KV cache to int8 change the sizing and the risks?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "KV bytes per token = 2 (K and V) × layers × KV heads × head dimension × bytes per element.",
   "Latency saved is reusable tokens divided by prefill rate; memory cost is cached tokens times bytes per token. Compare both.",
   "Cache keys must cover model version, tokenizer, rubric/synopsis version and any per-user content; a stale or cross-user hit is a correctness and privacy bug."
  ],
  "id": "netflix-435",
  "minutes": 40,
  "prompt": "Netflix generates title explanations with a prompt made of a shared system/rubric block, a title synopsis, then per-user viewing history. A popular title's prompt prefix segment is 1,800 tokens: the first 1,200 tokens (system/rubric plus synopsis) are identical across users and reusable, and the last 600 tokens are per-user history. The model has 32 layers, 8 KV heads, head dimension 128, fp16 KV cache, and prefills at 12,000 tokens/s. Size the KV cache, compute the latency saved by a prefix-cache hit, and design eviction and correctness rules for the cache.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Prefix cache for title explanations",
  "topic": "LLM systems",
  "type": "System design"
 },
 {
  "company": "netflix",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "The failure is head-of-line blocking: one unchunked 4,096-token enrichment prefill monopolises the GPU for 4,096/16,000 ≈ 256 ms, during which search requests cannot prefill and ongoing decodes stall, so a search answer needing roughly 20×20 ms = 400 ms of decode plus its own prefill easily exceeds 600 ms at p95. Fix it at the scheduler. Use chunked prefill: split long prefills into chunks of, say, 512 tokens (about 32 ms each) interleaved with decode steps, bounding worst-case blocking to roughly one chunk. Give search strict priority for admission and decode slots, but protect enrichment with aging or a guaranteed minimum token share so it still completes; preempt or pause enrichment sequences (recompute or swap KV) when search load spikes, since it has no deadline. Admit work by token/KV budget per class rather than request count, because one enrichment request costs as much prefill as dozens of search requests. Separate queues with per-class concurrency limits make the policy observable, and if interference persists, physically partition a small search pool — isolation is the reliable fallback when deadlines are tight. Validate with per-class p95/p99 TTFT and completion latency, preemption counts, and enrichment throughput, and alert on search queue wait rather than GPU utilisation, which will look 'healthy' while deadlines burn. The guaranteed enrichment share must be implemented as preemptible chunk slots that yield at chunk boundaries when search is backlogged; a non-preemptible guaranteed share would reintroduce exactly the blocking being removed. The 400 ms decode figure also assumes the stated 20 ms step holds at the operating batch size.",
  "followups": [
   "Chunked prefill slightly reduces total throughput. How do you choose chunk size from data rather than guessing?",
   "Enrichment becomes deadline-bound during a catalogue launch. How does the scheduler adapt?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "A 4,096-token prefill at 16,000 tokens/s occupies the GPU for about 256 ms if run unchunked — compare with the 600 ms deadline.",
   "Chunked prefill bounds how long any single job blocks decode steps and short requests; pick a chunk size from the blocking budget.",
   "Priority alone starves the low class; combine priority with aging or a guaranteed minimum share, and admit by tokens, not requests."
  ],
  "id": "netflix-436",
  "minutes": 40,
  "prompt": "One Netflix GPU pool serves two LLM features: search answers with a 600 ms p95 deadline (short prompts, ~20 output tokens) and offline-style catalogue enrichment with 4,096-token prompts and no deadline. Prefill runs at 16,000 tokens/s and decode steps take 20 ms. Search p95 is breaching whenever enrichment jobs run. Diagnose the interference, quantify it, and design a scheduler that protects search without starving enrichment.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Long synopses blocking short search answers",
  "topic": "LLM systems",
  "type": "System design"
 },
 {
  "company": "netflix",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Reserving maximum length for 512 sequences needs 512×2,048×64 KiB = 64 GiB, far above the 40 GiB KV budget, even though average sequences use only 1,200 tokens. The reservation policy strands memory on tokens most requests never generate — classic internal fragmentation — and caps concurrency well below what the hardware could serve. With demand (paged) allocation, KV is allocated in blocks as sequences actually grow, so the budget supports about 40 GiB/(1,200×64 KiB) ≈ 546 average-length sequences before block waste (about 542 after it), meeting the 512 target: 512 average sequences use 37.5 GiB, leaving only about 6% spare, so headroom is thin, not comfortable. Remaining waste is at most one partial block per sequence: with 16-token blocks, average waste is about 7.5 tokens per sequence, so 512 sequences waste roughly 3,840 tokens ≈ 0.23 GiB — negligible next to the roughly 26.5 GiB reserved-but-unused at average length under the reservation policy (512×848×64 KiB); the reservation demand also exceeds the whole budget by 24 GiB. Paging also enables prefix sharing and copy-on-write for shared prompts. The operational catch is admission control: averages do not protect you when many sequences grow long simultaneously, so admit by current plus projected KV usage, set a high-water mark, and define behaviour at the limit — queue, preempt lowest-priority sequences (recompute later), or degrade to a shorter answer — rather than OOM-crashing the replica. Track KV utilisation, block fragmentation, preemptions and length distribution by feature; if p99 length grows, the safe concurrency falls even though the average looks fine.",
  "followups": [
   "What breaks first if the 2,048-token cap is raised and the top 5% of sequences reach 8,000 tokens while average length stays 1,200?",
   "How do prefix-cache blocks interact with eviction when decode needs the memory back?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Reserved memory = concurrency × max length × bytes per token. Compare with the 40 GiB budget before discussing averages.",
   "With demand allocation, concurrency ≈ budget / (average length × bytes per token), but admission must still survive length spikes.",
   "Paged blocks waste on average half a block per sequence; quantify that for 512 sequences and compare with reservation waste."
  ],
  "id": "netflix-437",
  "minutes": 30,
  "prompt": "A Netflix explanation service reserves KV cache for each request's maximum length of 2,048 tokens. KV costs 64 KiB per token, the KV budget is 40 GiB, average actual sequence length is 1,200 tokens, and the team wants 512 concurrent sequences. Show why the reservation policy fails, size the concurrency the budget really supports, and explain what paged KV allocation changes, including its remaining waste with 16-token blocks.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "KV fragmentation caps your concurrency",
  "topic": "LLM systems",
  "type": "Case"
 },
 {
  "company": "netflix",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Decode time is 60/55 ≈ 1.1 s at the median but 220/55 = 4.0 s at p95, so an SLO or budget built on the median understates both tail latency and work. Sustained cost is $3.20 per GPU-hour producing 1,800×3,600 = 6.48M tokens/hour, i.e. about $0.49 per million output tokens; 800M tokens/day therefore costs roughly $395/day in GPU time alone, before prefill, redundancy and idle headroom. Cutting generated tokens by 35% saves about $138/day at this scale and, more importantly, removes the longest decodes that occupy batch slots and KV memory, improving tail latency for everyone. But a blunt max-token cap truncates exactly the complex cases that may need length, so implement it as a product policy: prompt for concise answers, set per-intent token budgets, stop sequences, summarise-then-expand patterns, and graceful truncation with a 'more detail' affordance rather than mid-sentence cuts. Evaluate with task-resolution rate, user follow-up rate and satisfaction by intent and language, not just tokens; a cap that saves $138/day but pushes users to human support is a loss. Also budget capacity on mean tokens per request and p95 concurrency, and re-forecast whenever prompt or model changes shift the length distribution. Two cautions on the arithmetic: the token cap that achieves a 35% cut cannot be derived from the median and p95 alone (the full length distribution is needed), and the $138/day is only realised if the freed GPU capacity is actually released or reused — with a fixed fleet and unchanged prefill it is headroom, not cash. The 55 tokens/s per-sequence rate must also hold at the operating batch size for the latency figures to apply.",
  "followups": [
   "Output length doubles for one language. How do you detect and budget for that segment?",
   "When is paying for longer answers actually cheaper overall for the business?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Latency and cost scale with actual tokens generated; the mean, driven by the tail, sets cost — not the median.",
   "Cost per million tokens = hourly GPU price divided by tokens produced per hour.",
   "A cap saves money only if truncation does not destroy task completion; measure quality by segment, not just tokens saved."
  ],
  "id": "netflix-438",
  "minutes": 30,
  "prompt": "Netflix support-assistant answers have median output 60 tokens but p95 output 220 tokens, decoded at 55 tokens/s per sequence. The fleet sustains 1,800 output tokens/s per GPU at $3.20/GPU-hour and generates 800M output tokens/day. Finance budgeted using the median. Compute decode latency at median and p95, the true daily cost, and evaluate capping output at a level that cuts tokens by 35%, including quality safeguards.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Variable output length breaks the cost model",
  "topic": "LLM systems",
  "type": "Case"
 },
 {
  "company": "netflix",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Predicted large-model completion is 180 + 120 + 50×22 = 1,400 ms, well past the 900 ms deadline; it can only fit about (900−300)/22 ≈ 27 tokens, so sending a typical 50-token answer there guarantees a late or truncated result. The small model predicts 40 + 50 + 50×9 = 540 ms, comfortably inside the deadline. Route by predicted completion time, not by static traffic split: estimate queue wait from current depth and recent service rate, prefill from prompt tokens, decode from a predicted output-length distribution for that query type, and add a margin for variance (route to the large model only if a high predicted percentile (chosen from the deadline-miss budget, e.g. p95 — p80 still breaches about 20% of the time) is within deadline). Re-evaluate while queued: if a large-model request's remaining budget shrinks below its decode need, restart on the small model early only if its predicted completion from now still fits and decode has not produced user-visible output; restarting duplicates prefill, so it is not free. Protect quality with per-intent rules — high-stakes or complex queries may wait or get a partial answer, simple navigational queries go small first — and alert on small-model share rather than hard-capping it when the alternative is a certain deadline miss, so a large-model outage does not silently degrade everything. Prove acceptability with randomised holdout where feasible, plus logged model/version on every response and quality metrics (resolution, clicks, reformulations) sliced by intent and predicted difficulty, since naive comparison is confounded by which requests got routed where. Alert on fallback rate: a rising rate is an early warning of capacity trouble, not a free lunch.",
  "followups": [
   "Output length prediction is poor for a new query type. How does routing stay safe?",
   "The small model is on the same GPUs as the large one. What changes?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Predict completion as queue + prefill + expected output tokens × per-token decode time, for each model, before routing.",
   "Use a safety margin and predicted output length distribution; routing on mean estimates breaches deadlines half the time.",
   "Log which model served each request and compare quality on matched slices; beware selection bias because hard requests may route differently."
  ],
  "id": "netflix-439",
  "minutes": 35,
  "prompt": "Netflix search answers have a 900 ms deadline and need about 50 output tokens. The large model currently shows 180 ms queue wait, 120 ms prefill and 22 ms/token decode; a smaller model shows 40 ms queue, 50 ms prefill and 9 ms/token, with slightly worse answer quality. Design the routing policy: when do you send a request to the small model, how do you predict completion time, and how do you prove the quality trade-off is acceptable?",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Deadline-aware fallback to a smaller model",
  "topic": "LLM systems",
  "type": "System design"
 },
 {
  "company": "netflix",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Time-to-first-token is 90 + 140 = 230 ms, while full completion takes 230 + 80×20 = 1,830 ms; streaming makes the feature feel responsive at 230 ms but does not by itself reduce GPU work. With 18% of users leaving after about 12 tokens and generation running to 80, wasted output averages 0.18×68 ≈ 12.2 tokens per request, about 15% of all generated tokens, occupying batch slots and KV memory that delay other users. If scroll-away reliably cancels generation within about 3 further tokens, waste falls to roughly 0.18×3 = 0.54 tokens per request, saving about 11.7 tokens per request (≈15% of generated output tokens; realised capacity gain depends on how batch step time varies with batch size). Implement end-to-end cancellation: client disconnect or visibility change closes the stream, the gateway propagates cancellation to the inference server, and the scheduler frees the sequence slot and KV blocks at the next decode step; make cancellation idempotent and measure cancel latency in tokens. For slow clients, bound per-connection buffered tokens, apply backpressure by pausing delivery (and, if the buffer stays full, cancelling generation) rather than buffering a whole answer in memory, and never let one stalled connection block a shared batch. Also handle partial-answer UX: mark truncated text cleanly, cache completed explanations for reuse, and log abandonment point to tune answer length. Success metrics are TTFT p95, tokens generated per viewed answer, cancellation latency and GPU tokens/s spent on unseen text. Pausing delivery to a slow client does not by itself pause generation: the bounded buffer must trigger pausing or cancelling the sequence itself, otherwise tokens keep being produced into the buffer.",
  "followups": [
   "Users often scroll back to a half-generated explanation. When is resuming or caching better than cancelling?",
   "How do you test cancellation correctness under flaky mobile connections?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Time-to-first-token is queue plus prefill; total time adds all decode steps. Streaming improves perceived latency, not total work.",
   "Wasted tokens = abandonment rate × tokens generated after abandonment; cancellation latency determines how many you still pay for.",
   "A slow client must not let server buffers grow unboundedly: bound buffered tokens and pause or drop according to product rules."
  ],
  "id": "netflix-440",
  "minutes": 30,
  "prompt": "Netflix streams LLM explanations token-by-token into a browsing row: 90 ms queue, 140 ms prefill, then 80 decode steps at 20 ms/step (treat queue, prefill and decode as additive stages). About 18% of users scroll away after roughly 12 tokens, but generation currently runs to completion. Compute time-to-first-token and total time, quantify the wasted work, and design cancellation and slow-client backpressure so streaming actually saves resources instead of just feeling faster.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Streaming explanations users scroll past",
  "topic": "LLM systems",
  "type": "System design"
 },
 {
  "company": "uber",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Arrivals exceed completions by 10/s, so the 600-deep queue fills in 600/10 = 60 s; after that requests are dropped late, after consuming gateway and tool-call resources, and queueing delay for admitted work approaches 600/40 = 15 s before service even starts. Aggressive retries make it worse: if 60% of requests retry once, offered load rises toward 50×1.6 = 80/s against 40/s capacity, a retry storm that also multiplies downstream tool calls (trip lookup, refunds) and can cascade into those services. The fix is explicit backpressure. Bound every queue and apply admission control at the edge: estimate wait from queue depth, reject or degrade immediately when predicted wait exceeds the deadline, and return a fast fallback (status page, templated answer, callback) instead of queueing hopeless work. Prioritise by intent — safety and stranded-rider cases ahead of receipt questions — and shed low-priority classes first. Require client retries to use exponential backoff with jitter, a retry budget, and idempotency keys so agent tool actions are not duplicated; server-side, cap retries to downstream tools and circuit-break failing ones. Scale capacity if possible, but design for the minutes before it arrives. Illustratively, if shedding cuts admitted load to 35/s while capacity recovers to 55/s, a full 600 queue drains in 600/(55−35) = 30 s. Measure admitted versus offered load, queue wait by priority, retry amplification and tool-call fan-out; utilisation alone hides the collapse. The 15 s queueing figure is the FIFO aggregate approximation (600 queued ÷ 40/s completions); priority classes will see very different waits, which is the point of shedding by class.",
  "followups": [
   "How do you set queue depth from a latency deadline rather than picking a round number?",
   "A partner integration ignores your retry guidance. What server-side defences remain?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Queue fill time = capacity divided by excess arrival rate, 600/(50−40). After that, something must be rejected or shed.",
   "Retries multiply offered load: if 60% of requests retry once, effective arrivals rise toward 80/s against 40/s capacity.",
   "Shed early and cheaply at admission with a fast, honest response; protect in-flight work and high-priority intents like safety."
  ],
  "id": "uber-441",
  "minutes": 40,
  "prompt": "During a city outage, Uber's LLM support agent receives 50 requests/s but can complete 40/s. The request queue holds 600. Clients retry aggressively, and each agent request makes several tool calls. Explain what happens over the next minutes, compute how fast the queue fills, and design admission control, retry policy and load shedding that keep the system useful instead of collapsing.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Support-agent backpressure during an outage",
  "topic": "LLM systems",
  "type": "System design"
 },
 {
  "company": "uber",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "One prompt per option prefills 24×(900+60) = 23,040 tokens, i.e. 23,040/18,000 ≈ 1.28 s of serial prefill work on one replica — already past the 500 ms deadline before any decoding, unless spread across replicas at proportionally higher fleet cost. A single packed prompt prefills 900 + 24×60 = 2,340 tokens, about 130 ms, leaving room to decode a compact ranking; it is the cheapest in compute but couples all options in one context, inviting position bias (options listed first scored higher), distraction as options grow, and all-or-nothing parse failure if the output format breaks. Per-option prompts with prefix caching reuse the 900-token rubric KV, so uncached prefill is only 24×60 = 1,440 tokens, about 80 ms of aggregate prefill work (wall-clock can be lower if the 24 prompts prefill/decode concurrently, at the cost of batch slots), while keeping each option isolated and independently scoreable; the costs are KV memory for the cached rubric, cache-aware routing so requests land where the prefix lives, and 24 decode streams to schedule, though each output is a few tokens. Recommendation: prefix-cached per-option scoring if the serving stack supports it reliably, with constrained output (a numeric score) and calibration checks; otherwise packed prompting with shuffled option order in evaluation to measure position bias, strict output parsing with a deterministic fallback ranking, and a hard token budget. In all designs keep the classical ranker as fallback on timeout, and evaluate ranking quality (pickup success, ETA error, user choice) against the non-LLM baseline — a fast LLM rerank that worsens choices is worse than none. Isolated per-option scores also need cross-option calibration: a score produced without seeing the alternatives may not be comparable across options, whereas the packed prompt compares directly but risks position bias. Decode length for the packed ranking must be budgeted explicitly (e.g. option ids only) or the 370 ms of remaining budget is illusory.",
  "followups": [
   "Options grow from 24 to 100. Which design breaks first and why?",
   "How would you detect position bias in the packed design from production logs?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Count prefill tokens for each design: separate prompts repeat the 900-token rubric 24 times; packed and cached designs pay it once.",
   "Prefill time is tokens divided by 18,000 tokens/s; leave room in the 500 ms budget for decode and network.",
   "Packed prompts risk position bias and parse failures; cached separate prompts keep isolation but need cache-aware routing and memory."
  ],
  "id": "uber-442",
  "minutes": 35,
  "prompt": "Uber wants an LLM to rerank 24 trip options (vehicle types, pickup points, ETAs) using a shared 900-token rubric plus 60 tokens per option. Prefill runs at 18,000 tokens/s on one replica (treat prefill work as serialised on that replica unless you explicitly parallelise across replicas) and the ranking deadline is 500 ms. Compare three designs quantitatively: one prompt per option, one packed prompt containing all options, and per-option prompts with prefix caching. Recommend one and name its quality risks.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "LLM reranking 24 trip options",
  "topic": "LLM systems",
  "type": "Case"
 },
 {
  "company": "uber",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "Fourteen replicas give utilisation 2,400/2,520 ≈ 95%, where queueing delay is extremely sensitive to small arrival increases: a demand bump of just over 5% exceeds total capacity (exactly +5% is rho = 1), queues grow unboundedly, and p95 latency breaches long before that. Capacity planning for latency-sensitive LLM serving targets a utilisation ceiling, not bare equality. At an illustrative 70% target (the right ceiling comes from the latency SLO and measured queueing curve, not from a universal constant), effective per-replica capacity is 180×0.7 = 126 requests/s, so replicas needed = ceil(2,400/126) = 20, giving actual utilisation 2,400/(20×180) ≈ 67%. That headroom absorbs bursts, a replica loss (19 replicas still run at about 70%), and the fact that per-replica throughput falls when prompts lengthen or batching is less efficient. Autoscaling does not remove the need: Friday surge is predictable, so pre-warm replicas before the ramp, because detecting load, starting instances and loading model weights into GPU memory takes minutes during which queues build. Use load signals that lead latency — queue depth, in-flight tokens, predicted wait — rather than GPU utilisation, which saturates early under batching. Pair capacity with graceful degradation (smaller model, templated answers, admission control) for demand beyond forecast, and review forecast error after each surge. The planner's arithmetic is correct and the conclusion is wrong: exceeding mean demand is necessary, nowhere near sufficient.",
  "followups": [
   "Peak demand forecast is uncertain by ±30%. How do you choose replica count and degradation triggers?",
   "Per-replica throughput drops to 140 requests/s when conversations lengthen. How does the plan change?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Utilisation at 14 replicas is 2,400/2,520 ≈ 95%; queueing delay explodes long before utilisation reaches 100%.",
   "Replicas needed = peak demand divided by (per-replica rate × target utilisation), rounded up.",
   "Autoscaling reacts after the surge starts and model loading takes time; pre-warming and headroom are part of capacity, not waste."
  ],
  "id": "uber-443",
  "minutes": 30,
  "prompt": "Uber's rider-support LLM peaks at 2,400 requests/s during Friday surge. Each replica saturates at about 180 requests/s (throughput at full utilisation, where latency is already poor). A planner proposes 14 replicas because 14×180 = 2,520 exceeds peak demand. Evaluate that plan, compute replicas needed at a safer target utilisation, and discuss autoscaling lag and failure headroom.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Sizing replicas for the Friday surge",
  "topic": "LLM systems",
  "type": "Case"
 },
 {
  "company": "uber",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "A prefix-cache hit skips prefill of 2,600 tokens at 20,000 tokens/s, saving about 130 ms of time-to-first-token; at an 85% hit rate the expected saving is roughly 0.85×130 ≈ 110 ms per request, plus the freed prefill compute for other work. Storing that prefix costs 2,600×96 KiB ≈ 244 MiB of KV memory per cached variant, which must be budgeted against decode KV and multiplied if several policy/language variants are hot. Safety comes from structure, not hope: cache only the shared prefix that contains no rider data, key it by a hash of the exact prefix tokens plus model, tokenizer, policy and tool-schema versions, and append per-rider context after the cached boundary so it is computed fresh and never written into a shared entry. Route requests to replicas holding the needed variant (cache-aware load balancing) while respecting capacity, and treat a version bump as automatic invalidation — old entries become unreachable and are evicted, avoiding delete races during a policy rollout. Guard against subtle leaks: identical prefixes must be byte-identical, per-city or per-language variants get distinct keys, and logs must not record cached content alongside rider identifiers. Test with canary prompts that would reveal cross-rider contamination, and monitor hit rate, TTFT, eviction rate and variant count; if hit rate collapses, the 244 MiB is better returned to decode capacity. Block-level detail matters: per-rider suffix blocks must be private to the request — never deduplicated or hash-shared across riders — and freed on completion, so the only cross-rider reuse is the identical shared prefix. A shared-prefix hit also reveals at most that the shared policy text is cached, which contains no rider data.",
  "followups": [
   "Policy updates hourly during an incident. How do you roll versions without a hit-rate cliff?",
   "A regulator requires proof no rider data persists in cache. What evidence do you produce?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "A hit skips 2,600 tokens of prefill; expected saving multiplies by the 85% hit rate. Memory is 2,600 × 96 KiB.",
   "Only the shared, non-personal prefix may be cached and shared; the per-rider suffix must never enter a shared cache entry.",
   "Include model, tokenizer, policy and tool-schema versions in the key so updates invalidate automatically."
  ],
  "id": "uber-444",
  "minutes": 40,
  "prompt": "Uber's support agent prompt is 3,200 tokens: 2,600 tokens of shared system instructions, policy and tool schemas, then 600 tokens of per-rider trip context. Prefill runs at 20,000 tokens/s, KV cache costs 96 KiB/token, and prefix-cache hit rate is 85%. Quantify the benefit and memory cost, and design keying, routing and invalidation so one rider's context can never be served to another.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Agent prefix cache without leaking riders",
  "topic": "LLM systems",
  "type": "System design"
 },
 {
  "company": "uber",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Total demand is 2,200 tokens/s against 1,200 tokens/s capacity, so some class must wait; the scheduler's job is to make that choice explicit and bounded. With weights 5:3:2, guaranteed shares under full contention are 600, 360 and 240 tokens/s respectively. Safety demand of 500 tokens/s fits inside its 600 guarantee, so safety cases are protected even during a rider-support surge; rider support gets at least 360 of its 900 demand and summarisation at least 240 of 800, so neither starves, and their queues signal where capacity or degradation is needed. Implement weighted fair queueing over token budgets: each class accrues virtual service in generated tokens, the scheduler admits decode slots to the class furthest behind its weighted share, and per-class concurrency/KV limits stop one class monopolising memory even when it has token share. Make it work-conserving — if safety is idle, lend its unused share to rider support and summarisation rather than wasting GPU — while reclaiming share promptly when safety demand returns, which requires preemptible low-priority sequences. Add aging within classes, deadlines that escalate priority as they approach, and admission control per class so queues stay bounded. Monitor per-class tokens/s versus guarantee, queue wait and deadline misses; persistent saturation of rider support at its guarantee is a capacity or product decision to surface, not a scheduling bug to hide. With safety using only 500 of its 600 guarantee and both other classes backlogged, work-conserving redistribution of the unused 100 tokens/s in weight ratio 3:2 gives rider support about 420 tokens/s and summarisation about 280 tokens/s in steady state, not merely their 360/240 guarantees. A token-share guarantee is also not a latency guarantee: prefill contention and queueing within the safety class need their own bounds.",
  "followups": [
   "Safety demand spikes to 900 tokens/s during an incident. What should the scheduler do, and what must humans decide?",
   "How do you prevent a class gaming the scheduler by splitting requests?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Guaranteed share under contention = weight/total weight × capacity: 5/10, 3/10 and 2/10 of 1,200 tokens/s.",
   "Schedule in tokens, not requests, because classes differ in output length; a long summary is not equal to a short safety reply.",
   "Make the scheduler work-conserving: unused share from an idle class is lent to backlogged classes, then reclaimed when demand returns."
  ],
  "id": "uber-445",
  "minutes": 40,
  "prompt": "One Uber GPU pool with about 1,200 decode tokens/s of capacity serves three LLM classes: safety/driver-urgent support demanding 500 tokens/s, rider support demanding 900 tokens/s, and internal trip summarisation demanding 800 tokens/s. Pure priority starves summarisation; pure FIFO lets summaries delay safety cases. Design a weighted fair scheduler with weights 5:3:2, compute guaranteed shares, and handle bursts and idle capacity.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Fair scheduling across rider, driver and safety",
  "topic": "LLM systems",
  "type": "System design"
 },
 {
  "company": "uber",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "The KV budget holds 48 GiB/96 KiB = 524,288 tokens. At the 1,500-token average that is 349 concurrent conversations (350 would need 525,000 tokens, slightly over the 524,288-token budget), so the team's limit has zero slack even at the average — and in the stress case where conversations are at the 6,000-token p95 length it is only about 87 conversations, and just 100 long conversations need 100×6,000×96 KiB ≈ 55 GiB, exceeding the entire budget. A fixed request-count limit therefore either OOMs and crashes the replica during a long-context spike or, if set for p95, wastes most capacity on typical short conversations. Admit by tokens instead: track current KV tokens plus a growth reserve per active sequence, admit new requests only while projected usage stays below a high-water mark, and let concurrency float — hundreds of short chats or dozens of long ones. Complement this with per-request context caps and summarisation of old turns so a single rider cannot consume unbounded KV, chunked prefill so long prompts do not stall decodes, and a defined overload behaviour: queue new arrivals, preempt lowest-priority sequences with recompute on resume, or degrade to a smaller-context model — never crash. Fragmentation matters too: paged KV blocks keep waste near half a block per sequence instead of stranding memory. Monitor KV token utilisation, length distribution, preemptions and admission rejections by class; alert on token headroom, not request count, because requests are the wrong unit. Note p95 length describes the tail of the distribution, not every conversation: the 87 figure is a stress bound for a spike of long conversations, which is exactly the correlated case admission control must survive.",
  "followups": [
   "How much growth reserve per sequence is enough without stranding capacity?",
   "Long histories are also the highest-value support cases. How do you avoid systematically degrading them?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Token capacity = 48 GiB / 96 KiB. Divide by average and by p95 length to get very different safe concurrencies.",
   "100 conversations at 6,000 tokens already need about 55 GiB — more than the whole budget.",
   "Admit against current plus reserved-growth KV tokens, with per-request caps and preemption rules, not a fixed request count."
  ],
  "id": "uber-446",
  "minutes": 30,
  "prompt": "Uber's agent replica has a 48 GiB KV budget at 96 KiB per token. Average conversation length is 1,500 tokens but p95 is 6,000 tokens because some riders paste long histories. The team admits up to 350 concurrent requests based on the average. Show the risk quantitatively and design admission control that survives long-context spikes without wasting capacity on short ones.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Admit by tokens, not by requests",
  "topic": "LLM systems",
  "type": "Case"
 },
 {
  "company": "uber",
  "confidence": "Medium",
  "difficulty": "Medium",
  "editorial": "At a 45% hit rate, net saving per request is 0.45×$0.004 − $0.0002 = $0.0016, so daily saving is 2M×$0.0016 = $3,200/day, alongside lower latency for cache hits. Break-even hit rate is $0.0002/$0.004 = 5%: below that, lookup cost exceeds avoided generation. At only a 3% hit rate the cache loses 2M×(0.03×$0.004 − $0.0002) = −$160/day before counting engineering and incident cost, so hit rate by intent must be measured, not assumed from a pilot on easy intents. Safeguards decide whether savings are real. Cache only answers that are non-personalised or parameterised by verified fields (city, policy version, fare rules), key entries by intent plus those parameters and policy/model version, set TTLs aligned to policy change cadence, and invalidate on policy updates. Semantic matching needs a similarity threshold tuned on labelled pairs, because a near-miss intent ('cancel my trip' vs 'cancel my subscription') returning a confident wrong answer costs more than generation. Log cache hits with the served answer version, sample hits for human quality review, track resolution and recontact rate for cached versus generated answers, and provide a kill switch per intent. Expand cache coverage intent by intent only where hit rate, correctness and resolution all hold. The saving assumes a hit avoids the full $0.004 generation cost and that lookup is paid on hits and misses alike; any per-hit serving/parameterisation cost reduces the net saving and raises the break-even hit rate.",
  "followups": [
   "Generation cost halves with a smaller model. How does the cache business case change?",
   "How do you detect a stale cached answer before riders complain?"
  ],
  "frequency": "Recurring family",
  "hints": [
   "Net saving per request = hit rate × generation cost avoided − lookup cost. Multiply by 2M requests.",
   "Break-even hit rate = lookup cost / generation cost.",
   "A cached answer is a correctness liability: version it by policy, expire it, and never cache personalised or time-sensitive content without checks."
  ],
  "id": "uber-447",
  "minutes": 30,
  "prompt": "Uber support receives 2M LLM requests/day at an all-in generation cost of $0.004 per request. A semantic/template answer cache costs $0.0002 per lookup (paid on every request) and a pilot shows a 45% overall hit rate (driven by common intents like receipts and cancellations). Compute daily savings, the break-even hit rate, and the result if hit rate is only 3%. Then design the safeguards that keep cached answers correct.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "When does an answer cache pay for itself?",
  "topic": "LLM systems",
  "type": "Case"
 },
 {
  "company": "uber",
  "confidence": "Medium",
  "difficulty": "Hard",
  "editorial": "Predicted completion on the large model is 300 + 200 + 80×18 = 1,940 ms, missing the 1,200 ms deadline; within budget it could decode only about (1,200−500)/18 ≈ 38 tokens. The small model predicts 60 + 80 + 80×7 = 700 ms, comfortably inside, and the templated response takes 30 ms. Route by predicted completion with a variance margin: large model only when a high predicted percentile of completion (set by the miss budget) fits, otherwise small model, and template as the guaranteed floor when both are saturated or the intent is a known safety script. Streaming reframes the deadline usefully — first token at queue+prefill (500 ms large, 140 ms small) and first actionable instruction soon after matter more than the last token — so stream partial guidance immediately, continue generation in the background if useful, and cancel generation when the rider acts, disconnects or a human agent takes over, freeing batch slots. Escalate rather than degrade for safety-critical intents: a fast template plus immediate human handoff beats a slow eloquent answer. Prevent silent quality erosion by logging tier on every response, capping degradation share with alerts, and comparing resolution, recontact and safety outcomes by tier and rider segment; if stranded or vulnerable riders disproportionately land on the template tier, that is a capacity and prioritisation failure to fix, not an acceptable steady state. Rehearse the degradation path under load tests so the fallback is proven before the incident that needs it.",
  "followups": [
   "The small model is also saturated during a citywide outage. What is your last-resort behaviour?",
   "How do you set the variance margin when queue estimates are noisy?"
  ],
  "frequency": "Reported pattern",
  "hints": [
   "Predict completion per tier: queue + prefill + 80 × per-token decode. Compare each with 1,200 ms before choosing.",
   "Streaming changes what the deadline means: first useful token or first actionable instruction may matter more than full completion.",
   "Degradation must be explicit in logs and metrics by tier, with quality guardrails per intent, especially safety-related ones."
  ],
  "id": "uber-448",
  "minutes": 40,
  "prompt": "Uber's in-trip assistant must deliver about 80 tokens of guidance within a 1,200 ms completion deadline (first actionable instruction much sooner). The large model currently queues 300 ms, prefills in 200 ms and decodes at 18 ms/token; a smaller model queues 60 ms, prefills in 80 ms and decodes at 7 ms/token; a templated safe-completion response takes 30 ms. Design deadline-aware degradation across these tiers, including streaming, cancellation and how you avoid silently giving worse help to the riders who need it most.",
  "recency": "2025–2026",
  "role": "ML Engineer",
  "title": "Stranded rider, 1.2-second deadline",
  "topic": "LLM systems",
  "type": "System design"
 },
 {
  "id": "anthropic-449",
  "company": "anthropic",
  "title": "Task manager with deadlines, owners and daily quotas",
  "role": "AI Engineer",
  "topic": "Coding systems",
  "difficulty": "Hard",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 60,
  "prompt": "Implement a stateful TaskManager. API: create_task(task_id, owner, title, created_at, deadline, priority) -> bool; assign(task_id, owner, at) -> bool; complete(task_id, at) -> bool; delete(task_id, at) -> bool; list_due(owner, start, end, limit) -> [task_id]; search(owner, query, limit) -> [task_id]; quota_left(owner, day_start) -> int. Timestamps are integer seconds and calls may arrive out of order only for reads; writes have non-decreasing at. A task is due in [start, end): start inclusive, end exclusive; deadline == end is excluded, deadline == start included. Each owner may complete at most 5 tasks per UTC day window [day_start, day_start+86400); the quota resets exactly at day_start+86400, and a completion at that instant counts in the new day. If quota is exhausted, complete returns False and the task stays open. create_task with an existing live or deleted id is idempotent-no-op returning False (ids are never reused). Completing an already completed task returns True without consuming quota again; completing a deleted/unknown task returns False. assign moves quota responsibility to the new owner only for future completions. list_due returns open tasks only, ordered by (deadline asc, priority desc, created_at asc, task_id asc). search is case-insensitive substring on title among that owner's open tasks, ranked by earliest match position, then the list_due order; empty query returns []. Target: writes O(log n), list_due/search O(k log n) or better for k returned, excluding unavoidable scan justification. Edge cases: (1) deadline before created_at is rejected; (2) limit <= 0 returns []; (3) reassign to same owner is a no-op True; (4) delete after complete returns False; (5) quota boundary completions; (6) ties on every sort key. Spec pins: priority is an integer (higher is more urgent); create_task returns False for deadline < created_at or a reused id. assign/complete/delete on unknown or deleted tasks return False; assign on a completed task and delete on a completed task return False; delete on an open task returns True (repeat delete False). Completing after the deadline is allowed. quota_left normalises day_start down to the containing UTC day boundary and returns 5 minus that day's completions for the owner at completion time (never below 0); unknown owners have quota_left 5. list_due with start >= end and search with limit <= 0 return [].",
  "hints": [
   "Keep per-owner sorted structures keyed by the full list_due tuple so ordering never needs a re-sort.",
   "Store completion day per task to make repeat complete idempotent without double-counting quota.",
   "Decide tombstones vs removal first: id-reuse and delete-after-complete rules force remembering deleted ids."
  ],
  "editorial": "Data structures: dict task_id -> record (owner, title, created_at, deadline, priority, state, completed_day); per-owner sorted list / balanced tree keyed by (deadline, -priority, created_at, task_id); per-(owner, day_start) completion counter; tombstone set for deleted ids. Invariants: every open task appears in exactly one owner's sorted structure, matching record.owner; quota counter equals number of distinct tasks completed by that owner in that day window; completed/deleted tasks are in no owner's open structure. Complexity: create/assign/delete O(log n) with a balanced tree (O(n) insert with a plain sorted list — state this trade-off), list_due O(log n + k) via range scan on deadline (stopping at end/limit), search O(m) over the owner's open titles unless a substring/trigram index is added — the O(k log n) target cannot hold for arbitrary substring search without such an index, quota_left O(1). Boundary handling: compare deadline >= start and deadline < end; day_start = (at // 86400) * 86400 so at == day_start+86400 lands in the next bucket; check quota before mutating state so a rejected completion leaves everything untouched. Worked mini example: owner A has tasks t1 deadline 100 priority 1, t2 deadline 100 priority 9, t3 deadline 200 priority 9, all created at 0. list_due(A, 100, 200, 10) returns [t2, t1]: t3 is excluded because deadline == end, and t2 precedes t1 on priority desc. If A already completed 5 tasks in [0, 86400), completing t1 at 86399 returns False, but at 86400 it succeeds and quota_left(A, 86400) becomes 4 (5 - 1).",
  "followups": [
   "Add recurring tasks that spawn the next instance on completion — where does quota apply?",
   "Support shared tasks with multiple owners and a per-task completion quorum."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-450",
  "company": "anthropic",
  "title": "Job scheduler with priority aging and worker quotas",
  "role": "AI Engineer",
  "topic": "Coding systems",
  "difficulty": "Hard",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 60,
  "prompt": "Implement a stateful JobScheduler. API: submit(job_id, tenant, priority, submitted_at, est_seconds) -> bool; cancel(job_id, at) -> bool; poll(worker_id, at) -> job_id or None; finish(job_id, at, success) -> bool; pending(tenant) -> int; search(prefix, limit) -> [job_id]. priority is an integer 0..9 (9 highest). Effective priority at time at is min(9, priority + (at - submitted_at)//300): one aging step per full 300 seconds waited, so at submitted_at+300 exactly the job has aged once. poll returns the pending job with highest effective priority; ties break by submitted_at asc, then job_id asc. Each tenant may have at most 3 running jobs concurrently; poll must skip (not drop) jobs whose tenant is at quota and consider the next job. A worker may hold at most 1 running job; poll by a busy worker returns None. submit with a duplicate id (ever seen) returns False and changes nothing. finish on a running job frees tenant and worker slots; finish on a pending/unknown/finished job returns False; a failed job (success=False) is requeued with its original submitted_at (so it keeps aging) at most 2 times, then dropped. cancel works only on pending jobs. search returns pending job_ids with that prefix, ordered by submitted_at asc then job_id asc. Target: submit/cancel/finish O(log n); poll must not scan all pending jobs in the common case — justify any scan. Edge cases: (1) aging cap at 9; (2) tenant quota blocking head-of-line; (3) third failure drops the job; (4) poll with empty queue; (5) cancel of running job; (6) equal effective priority after aging. Spec pins: submit returns False for priority outside 0..9 or est_seconds <= 0; est_seconds is stored for reporting and does not affect ordering. Waited time is clamped at 0, so poll before submitted_at gives no aging. finish on a running job returns True whether success is True or False (the third failure drops the job and still returns True); cancel returns True only for a pending job. pending(unknown tenant) is 0; search with limit <= 0 returns [] and an empty prefix matches all pending jobs. finish does not check which worker held the job.",
  "hints": [
   "Aging makes a static heap key stale — bucket by base priority and compute effective priority from the oldest in each bucket.",
   "Tenant quota means poll needs a fallback path when the best job is blocked; think per-tenant queues plus a global view.",
   "Track retry count and original submitted_at separately from enqueue time."
  ],
  "editorial": "Data structures: dict job_id -> record (tenant, priority, submitted_at, state, retries, worker); ten buckets by base priority, each ordered by (submitted_at, job_id) — a plain FIFO append breaks when submissions arrive out of order or a failed job is requeued with its original submitted_at, so buckets must be ordered sets (or submissions/requeues inserted in order); per-tenant running counter; per-worker current job; seen-id set. Invariants: a job is in exactly one of pending/running/finished/dropped; tenant running count never exceeds 3 and equals running jobs of that tenant; a worker holds at most one job. Complexity: submit/cancel/finish O(log n) or O(1) with buckets and lazy deletion; poll examines bucket heads — the oldest job in a bucket has the highest effective priority in that bucket, so comparing at most 10 heads gives the global best in O(10) before quota skipping; quota skipping may need deeper scans (worst case O(n) when many head jobs belong to quota-full tenants), which should be bounded and discussed. search(prefix) is O(n) over pending ids unless a trie of pending ids is maintained. Boundary handling: aging uses integer floor division, so 299 seconds waited gives no step and 300 gives exactly one; cap with min(9, ...). Worked mini example: job a priority 5 submitted at 0, job b priority 7 submitted at 500. At at=600, a's effective priority is 5 + 600//300 = 7, b's is 7 + 100//300 = 7; tie breaks to a (earlier submitted_at), so poll returns a. If a's tenant already has 3 running jobs, poll skips a and returns b instead, leaving a pending.",
  "followups": [
   "Add deadlines: jobs expire if not started by submitted_at + ttl — how does expiry interact with aging?",
   "Support preemption of low-priority running jobs when a priority-9 job arrives."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-451",
  "company": "anthropic",
  "title": "Notification queue with dedupe windows and retry backoff",
  "role": "AI Engineer",
  "topic": "Coding systems",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 50,
  "prompt": "Implement a stateful NotificationQueue. API: enqueue(user, kind, dedupe_key, at, payload) -> bool; poll(user, at, limit) -> [(kind, payload)]; ack(user, dedupe_key, at) -> bool; fail(user, dedupe_key, at) -> bool; unread(user, at) -> int. A notification is deliverable when at >= visible_at. enqueue creates visible_at = at. Dedupe: if the same (user, dedupe_key) was enqueued in the window (at-3600, at] — i.e. strictly more than 3600 seconds must pass — enqueue returns False and keeps the original; at exactly previous_at+3600 it is still a duplicate, at previous_at+3601 it is accepted as new. poll returns up to limit deliverable, un-acked notifications ordered by (visible_at asc, enqueue sequence asc), and marks them in-flight: they are not returned by another poll until ack, fail, or 60 seconds pass (in-flight expiry is at poll_at+60, exclusive: at poll_at+60 they are deliverable again). ack removes permanently and is idempotent (acking twice returns True the second time if it was ever acked, False if never existed). fail schedules retry with visible_at = at + min(3600, 30 * 2^failures) where failures is the count before this fail starting at 0, so delays are 30, 60, 120, ... capped at 3600; after 5 fails the notification is dropped. unread counts deliverable plus in-flight, excluding acked/dropped/future-retry. Target: enqueue/ack/fail O(log n), poll O(k log n). Edge cases: (1) dedupe boundary at exactly +3600; (2) in-flight expiry boundary; (3) backoff sequence and drop after the 5th fail (the 3600 cap is defensive only: scheduled delays are 30/60/120/240 and the 5th fail drops, so the cap never binds); (4) ack of unknown key; (5) poll limit 0; (6) same dedupe_key for different users is independent. Spec pins: if a live (un-acked, undropped) notification exists for (user, dedupe_key), enqueue returns False regardless of the dedupe window and does not update the dedupe timestamp; a new generation is accepted only after the previous one is acked/dropped and >3600s since the last accepted enqueue. ack acts on the current live generation if one exists (any state, including future-retry) and returns True; with no live generation it returns True iff some earlier generation was acked, else False. fail is valid only while in-flight (poll_at <= at < poll_at+60); otherwise False. poll with limit <= 0 returns [] and marks nothing in-flight.",
  "hints": [
   "Keep a per-user heap by visible_at and a dict by dedupe_key; lazy deletion handles acked entries.",
   "Store last_enqueue_at per (user, key) even after ack, because dedupe outlives delivery.",
   "Sequence numbers make ordering total when visible_at ties."
  ],
  "editorial": "Data structures: dict (user, dedupe_key) -> record (kind, payload, visible_at, state, failures, seq, in_flight_until); per-user min-heap of (visible_at, seq, key) with lazy deletion; last-seen enqueue time per (user, key); acked-key set for idempotent ack. Invariants: a live notification has exactly one current heap entry that matches its visible_at; dedupe window is checked against the last accepted enqueue, not the last attempt; in-flight items are invisible strictly before in_flight_until. Complexity: enqueue/ack/fail O(log n), poll O((k + stale) log n), unread cannot be a pure O(1) counter because future-retry items become deliverable as time passes with no intervening write: promote due items from the heap on read (amortised O((promoted) log n)) and maintain the counter between promotions, or scan. Boundary handling: duplicate iff at - last_at <= 3600; deliverable iff visible_at <= at and (not in-flight or at >= in_flight_until); backoff computed before incrementing failures. Worked mini example: enqueue(u, 'mail', 'k1', 0, p) succeeds; enqueue again at 3600 returns False (3600 - 0 = 3600, still within window); at 3601 it would succeed only if the first generation were already acked/dropped; while it is still live, enqueue returns False. poll(u, 10, 5) returns it and hides it until 70; poll(u, 69, 5) returns [], poll(u, 70, 5) returns it again. poll(u, 70, 5) returns it again, and fail at 70 (while in-flight) sets visible_at = 70 + 30 = 100; poll at 100 returns it and a second fail at 100 sets 100 + 60 = 160.",
  "followups": [
   "Add per-kind rate limits (at most 3 'promo' per user per day) without breaking dedupe.",
   "Support priority kinds that jump the queue but cannot starve normal notifications forever."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "anthropic-452",
  "company": "anthropic",
  "title": "File version store with snapshots and quota",
  "role": "ML Engineer",
  "topic": "Coding systems",
  "difficulty": "Hard",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 60,
  "prompt": "Implement a stateful FileVersionStore. API: put(path, content, at, author) -> version_id or None; get(path, at) -> content or None; get_version(path, version_id) -> content or None; history(path, start, end) -> [(version_id, at, author)]; delete(path, at) -> bool; restore(path, version_id, at, author) -> version_id or None; usage(author) -> int (bytes). Versions are numbered per path starting at 1, increasing by 1, never reused even after delete. put is idempotent for identical (path, content, author) as the current head: it returns the existing head version_id and creates no new version. Each author has a quota of 1,000,000 bytes counting the sum of sizes of all versions they authored that still exist (deleting a path frees its versions' bytes); a put that would exceed quota returns None and changes nothing — exactly reaching the quota is allowed. get(path, at) returns the content of the latest version with version_at <= at (inclusive), or None if none exists yet or the path was deleted at or before at with no later put; a delete at time d hides versions for get at >= d, but get at < d still returns history. history returns versions with start <= version_at < end ordered by version_id asc. restore creates a new version whose content equals the target version's content (subject to quota and the idempotency rule). Writes have non-decreasing at per path. Target: put/get/history O(log n + k). Edge cases: (1) get exactly at a version time and exactly at delete time; (2) quota exactly met vs exceeded by 1 byte; (3) idempotent put after restore; (4) history on unknown path returns []; (5) restore of a version from a deleted path fails; (6) same content by a different author is a new version. Spec pins: content is bytes and size is len(content). delete on an unknown or already-deleted path returns False; put after delete resurrects the path with a fresh version (never idempotent against the pre-delete head). Versions are retained after delete for history/get_version and past-time get, but restore while deleted returns None; quota is refunded on delete only for versions not already refunded, so retained archival versions are not quota-counted. get(path, at) reflects the last write event (put/restore/delete) with event time <= at, so same-timestamp put/delete order is call order, and a delete interval remains visible to past-time gets even after resurrection. Idempotent put returns the head even if quota is full. usage(unknown author) is 0; get_version on unknown path/version is None.",
  "hints": [
   "Per-path sorted list of (at, version_id) plus a version dict gives binary-search get.",
   "Quota is per author across paths — maintain a running byte counter, adjusted on put and delete.",
   "Delete is a tombstone with a timestamp, not erasure, because past gets must still work."
  ],
  "editorial": "Data structures: dict path -> {versions: list of records (version_id, at, author, content, size), head_id, deleted_at or None, next_id}; per-author byte counter. Invariants: version ids per path are strictly increasing and never reused; author usage equals sum of sizes of that author's quota-counted versions (versions refunded by a delete stay retained for history but leave the quota sum, tracked with a per-version counted flag); head is the last version while not deleted. A per-path event log (put/restore/delete with timestamps and call order) is needed so past-time get sees delete intervals correctly even after resurrection and same-timestamp writes. Complexity: put O(1) amortised append plus O(1) quota check, get O(log v) binary search over version times, history O(log v + k), delete O(v) to refund quota (or maintain per-path author subtotals for O(1)). Boundary handling: get uses bisect_right on times so version_at == at is included; delete hides when at >= deleted_at; quota check is usage + size > 1_000_000 rejects, equality passes. Worked mini example: put('/a', 'hello', 10, 'sam') -> version 1, usage(sam) = 5. put('/a', 'hello', 20, 'sam') returns 1 again (idempotent head), usage stays 5. put('/a', 'hello!', 30, 'sam') -> version 2, usage = 5 + 6 = 11. get('/a', 29) returns 'hello', get('/a', 30) returns 'hello!'. delete('/a', 40) frees 11 bytes, usage(sam) = 0; get('/a', 40) is None but get('/a', 39) still returns 'hello!'.",
  "followups": [
   "Add branching: fork a path at a version and merge histories.",
   "Add content-addressed dedupe so identical bytes across paths count once toward quota."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-453",
  "company": "openai",
  "title": "Token-bucket rate limiter with per-key quotas",
  "role": "AI Engineer",
  "topic": "Coding systems",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 45,
  "prompt": "Implement a stateful RateLimiter. API: configure(key, capacity, refill_per_second, at) -> bool; allow(key, at, cost=1) -> bool; tokens(key, at) -> float; reset(key, at) -> bool. Each key has a token bucket starting full at first configure. Tokens refill continuously: tokens(at) = min(capacity, stored + refill_per_second * (at - last_at)) for at >= last_at; timestamps are floats and calls for a key have non-decreasing at (a call with earlier at is treated as at == last_at, no negative refill). allow succeeds iff tokens(at) >= cost, deducting cost; exactly equal tokens succeeds and leaves 0. cost <= 0 is rejected (False, no deduction); cost > capacity can never succeed and must not drain the bucket. configure on an existing key first applies refill under the old capacity/rate up to `at`, then updates capacity/refill and clamps current tokens to the new capacity. reset restores the bucket to full at time at and is idempotent. Unknown keys: allow/tokens/reset return False/0.0/False. Different keys are fully independent. Target: O(1) per operation, O(number of keys) memory. Edge cases: (1) refill capped at capacity after long idle; (2) fractional tokens accumulating across calls; (3) boundary tokens == cost; (4) reconfigure shrinking capacity below current tokens; (5) out-of-order timestamp; (6) floating-point tolerance: compare with epsilon 1e-9 so 0.1+0.2 style error does not reject a legitimate request. Spec pins: capacity and refill_per_second must be finite and >= 0 and cost finite, else configure/allow returns False with no change. tokens() is a pure read: it does not advance last_at, so a future-dated tokens() call cannot mint tokens for an earlier allow. reset on a known key returns True and sets last_at to max(last_at, at).",
  "hints": [
   "Lazy refill: store (tokens, last_at) and only materialise on access — no timers or threads.",
   "Clamp on every read, not just on allow, so tokens() never exceeds capacity.",
   "Use an epsilon in the >= comparison and clamp tiny negative residue to 0."
  ],
  "editorial": "Data structures: dict key -> [capacity, refill_rate, stored_tokens, last_at]. Invariants: 0 <= stored_tokens <= capacity after every operation; last_at never moves backwards; tokens are only deducted on a successful allow. Complexity: O(1) time per call, O(keys) space. Boundary handling: refill = min(capacity, stored + rate * max(0, at - last_at)); success iff refilled + 1e-9 >= cost; on success store refilled - cost (clamped at 0), on failure store refilled so fractional progress is not lost. tokens() must not materialise/advance last_at (pure read), and a cost above capacity + 1e-9 never succeeds, so the epsilon cannot be used to overdraw a full bucket. Worked mini example: configure('k', 10, 2.0, at=0) starts with 10 tokens. allow('k', 0, cost=10) succeeds, leaving 0. allow('k', 2.5, cost=5): refill = 0 + 2.0 * 2.5 = 5.0, exactly enough, succeeds leaving 0. allow('k', 3.0, cost=1): refill = 2.0 * 0.5 = 1.0, succeeds. tokens('k', 100) = min(10, 0 + 2.0 * 97) = 10, capped. A cost of 11 at any time returns False and leaves tokens unchanged.",
  "followups": [
   "Add a global bucket shared across keys plus per-key buckets, both must pass.",
   "Support borrowing: allow negative balance down to -capacity with debt repaid by refill."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-454",
  "company": "openai",
  "title": "TTL cache with LRU eviction and size quotas",
  "role": "ML Engineer",
  "topic": "Coding systems",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 50,
  "prompt": "Implement a stateful Cache with capacity in entries and per-entry TTL. API: put(key, value, at, ttl_seconds) -> bool; get(key, at) -> value or None; delete(key, at) -> bool; size(at) -> int; keys_by_recency(at) -> [key] most-recently-used first. An entry put at time at with ttl t expires at at + t: get at time < at+t hits, get at exactly at+t misses and the entry is removed. ttl <= 0 means put stores nothing and returns False. put on an existing live key updates value, resets expiry from the new at, and makes it most-recently-used; put on an expired key behaves as a fresh insert. When inserting a new key would exceed capacity, evict least-recently-used live entries first; expired entries encountered during eviction are dropped without counting as evictions but also free space. get on a hit makes the key most-recently-used; get on a miss changes nothing. size(at) counts only live entries at time at (purging expired ones). Capacity 0 cache stores nothing. Re-putting the same key/value is idempotent in content but still refreshes recency and expiry. Target: get/put/delete O(1) amortised. Edge cases: (1) expiry boundary exactly at at+ttl; (2) eviction order after a get refreshes recency; (3) updating existing key at full capacity evicts nobody; (4) size() after time jumps past many expiries; (5) delete of expired key returns False; (6) ties in recency are impossible — define order by operation sequence, not timestamps. Spec pins: the constructor is Cache(capacity) with capacity >= 0. delete takes the current time: delete(key, at). Timestamps are non-decreasing across operations. Values may be None (a stored None is a hit for recency/size purposes even though get returns None). put into a capacity-0 cache returns False. Before evicting, all entries expired at `at` are purged, so a live LRU entry is never evicted while an expired entry occupies space. keys_by_recency purges expired entries and does not change recency.",
  "hints": [
   "OrderedDict or hash map + doubly linked list gives O(1) move-to-front and evict-from-back.",
   "Check expiry lazily on access; size() may need a purge pass — decide and justify.",
   "Recency is operation order: two puts at the same timestamp still have a definite LRU order."
  ],
  "editorial": "Data structures: OrderedDict key -> (value, expires_at) ordered LRU-first to MRU-last, or dict plus doubly linked list. Invariants: dict and recency order contain exactly the same keys; size never exceeds capacity after a put; an entry with expires_at <= at is treated as absent everywhere. Complexity: get/put/delete O(1) amortised; size(at) needs a min-heap of expiries (with version stamps for updates) to purge e expired entries in O(e log n); each entry is purged once, so this is amortised across operations. Purging all expired entries before any eviction is required by the spec pins. Boundary handling: live iff at < expires_at; update-in-place never triggers eviction; evict from LRU end until size < capacity before inserting a new key. Worked mini example: capacity 2. put(a, 1, at=0, ttl=10); put(b, 2, at=0, ttl=100); get(a, at=1) hits and makes b the LRU. put(c, 3, at=2, ttl=100) evicts b, leaving {a, c}. get(a, at=10) misses because 10 is not < 0+10, and a is removed, so size(at=10) = 1 (only c).",
  "followups": [
   "Add byte-size capacity where values have sizes and eviction frees enough bytes.",
   "Add stale-while-revalidate: expired entries are served once while a refresh is pending."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-455",
  "company": "openai",
  "title": "Leaderboard with sliding-window scores",
  "role": "AI Engineer",
  "topic": "Coding systems",
  "difficulty": "Hard",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 55,
  "prompt": "Implement a stateful Leaderboard. API: record(user, points, at) -> bool; score(user, at, window) -> int; top(k, at, window) -> [(user, score)]; rank(user, at, window) -> int or None; reset(user) -> bool. Points may be negative; record with points == 0 is a no-op returning False. score sums the user's recorded points with timestamps in (at - window, at]: the left edge is exclusive, the right edge inclusive — an event at exactly at-window does not count, an event at exactly at counts. window must be > 0 else score/top/rank return 0/[]/None. top(k, ...) returns users with score > 0 only, ordered by score desc, then earliest first-scoring event in the window asc, then user asc; k <= 0 returns []. rank is 1-based competition ranking ('1224'): tied scores share a rank and the next rank skips; rank of a user with score <= 0 or no events in window is None. record is not idempotent by default, but each call may carry an event_id: record(user, points, at, event_id) with a previously seen event_id is ignored returning False. Events may arrive out of order by at. reset(user) removes all their events and their event_ids become reusable. Target: record O(log n), score O(log n), top O(u log k) for u users — justify. Edge cases: (1) both window boundaries; (2) negative points pulling a user out of top; (3) tie on score and first-event time; (4) duplicate event_id with different points; (5) rank skipping after ties; (6) out-of-order event landing inside a previously queried window. Spec pins: points are non-zero integers; event_id=None means no dedup, otherwise event_ids are globally unique across users (a duplicate under another user is ignored) until the owning user is reset. The tie-break 'first-scoring event' means the earliest event of any sign in the window. reset returns True only if the user had events. rank counts users with strictly greater score, plus 1.",
  "hints": [
   "Per-user sorted event list with prefix sums gives O(log n) window score via binary search.",
   "First-scoring event in window is the first event after at-window — binary search finds it too.",
   "top over all users is the expensive part; discuss when a heap or segment tree would beat a scan."
  ],
  "editorial": "Data structures: dict user -> sorted list of (at, points) with parallel prefix-sum list (rebuild lazily if out-of-order inserts are frequent, or use a balanced tree / sortedcontainers-style structure); set of seen event_ids mapped to user. Invariants: prefix sums match event points in timestamp order; an event_id affects scores at most once until its user is reset; top/rank/score all use the same (at-window, at] interval. Complexity: record O(log n) search plus O(n) list insert worst case (state this; a balanced BST keyed by time with subtree point-sums fixes it (a Fenwick tree over compressed times only works if all event times are known in advance)), score O(log n) via two binary searches and prefix difference, top O(u log n + u log k) (each user's window score costs O(log n) via binary search, then a bounded heap), rank O(u log n). Boundary handling: left index = bisect_right(times, at-window), right index = bisect_right(times, at); score = prefix[right] - prefix[left]. Worked mini example: record(A, 10, at=100), record(A, 5, at=200), record(B, 15, at=150). score(A, at=200, window=100): interval (100, 200] excludes the t=100 event, so score = 5. score(B, 200, 100) = 15. top(2, 200, 100) = [(B, 15), (A, 5)]. With window=101, A's interval is (99, 200], score = 10 + 5 = 15, tying B; A ranks first on earlier first event (100 < 150), both rank 1.",
  "followups": [
   "Maintain top-k incrementally as time advances and events expire from the window.",
   "Add per-team leaderboards where a user's points count toward exactly one team at record time."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "openai-456",
  "company": "openai",
  "title": "Experiment assignment with sticky bucketing and quotas",
  "role": "ML Engineer",
  "topic": "Coding systems",
  "difficulty": "Hard",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 55,
  "prompt": "Implement a stateful ExperimentAssigner. API: create(exp_id, variants, weights, salt) -> bool; assign(exp_id, user_id, at) -> variant or None; set_weights(exp_id, weights, at) -> bool; counts(exp_id) -> {variant: int}; exclude(exp_id, user_id) -> bool. variants is a list of names, weights are non-negative integers summing to 10000 (basis points); create fails (False) if the sum is not exactly 10000, variants are empty/duplicated, or exp_id exists. Assignment is deterministic and sticky: bucket = hash(salt + ':' + exp_id + ':' + user_id) mod 10000, mapped through cumulative weights in variant order; the same user always gets the same variant while weights are unchanged, regardless of at or call order, and repeat assign does not double-count in counts. When set_weights changes weights, users whose bucket falls in a changed region may move variant; counts must reflect each user's current variant, and a user who has already been assigned keeps their original variant if their bucket region's variant is unchanged (mover handling is pinned below). Quota: each variant may cap enrolment via create(..., caps={variant: max_users}); once a variant is full, new users who would land there get None (not reassigned to another variant), but already-enrolled users keep theirs. exclude removes a user: later assign returns None, counts decrement, and exclusion is idempotent. assign to unknown experiment returns None. Target: assign O(v) for v variants or O(log v), counts O(v). Edge cases: (1) weights summing to 9999 or 10001; (2) zero-weight variant gets nobody but remains in counts; (3) cap exactly reached; (4) assign after exclude then re-include is not supported — excluded is permanent; (5) bucket exactly on a cumulative boundary belongs to the next variant (intervals are [lo, hi)); (6) duplicate assign under a full cap still returns the enrolled variant. Spec pins: bucket uses a stable hash — the first 8 bytes of SHA-256(salt + ':' + exp_id + ':' + user_id) as a big-endian integer, mod 10000 — never Python's salted hash(). create also accepts caps; caps must name known variants with non-negative integer caps, else create returns False. set_weights validates length/sum/unknown experiment (False, no change) and recomputes every enrolled non-excluded user's variant from their bucket under the new weights; movers are grandfathered even if a variant then exceeds its cap (the cap then blocks only new enrolments until counts fall below it). counts(unknown experiment) is {}; exclude on an unknown experiment returns False, but excluding a never-assigned user pre-excludes them and returns True. The `at` arguments do not affect assignment.",
  "hints": [
   "Deterministic hashing gives stickiness for free; stored assignments are only needed for counts, caps and exclusions.",
   "Cumulative intervals [lo, hi) make boundary buckets unambiguous — test bucket == hi.",
   "Counts must be derived from current assignments, so weight changes need a recomputation strategy."
  ],
  "editorial": "Data structures: dict exp_id -> {variants, cumulative weights, salt, caps, assignments: dict user -> variant, excluded: set, counts per variant}. Invariants: weights sum to 10000; counts[v] equals number of assigned non-excluded users currently in v and never exceeds cap[v]; after set_weights every enrolled non-excluded user's variant is recomputed from bucket and current weights, so counts are a pure function of buckets and current weights; counts may temporarily exceed a cap after a weight change (grandfathered movers), and the cap then blocks only new enrolments. Complexity: assign O(log v) binary search over cumulative weights plus O(1) dict work, set_weights O(u) if all assignments are recomputed or O(1) lazy with version stamps — discuss the trade-off, counts O(v). Boundary handling: bucket in [cum[i-1], cum[i]) maps to variant i, so bucket == cum[i-1] belongs to variant i, not i-1; cap check is counts[v] >= cap[v] blocks new enrolment only. Worked mini example: variants [control, treatment], weights [5000, 5000]. A user with bucket 4999 -> control; bucket 5000 -> treatment (boundary belongs to the next interval); bucket 9999 -> treatment. If treatment cap is 1 and one treatment user is enrolled, the next treatment-bucket user gets None, while the enrolled user re-assigning still gets treatment and counts stay {control: c, treatment: 1}.",
  "followups": [
   "Add mutual-exclusion layers so a user is in at most one experiment per layer.",
   "Support gradual ramp: increase treatment weight over time while keeping enrolled users stable."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "google-457",
  "company": "google",
  "title": "Calendar booking with conflict and quota rules",
  "role": "ML Engineer",
  "topic": "Coding systems",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 50,
  "prompt": "Implement a stateful Calendar. API: book(event_id, room, start, end, organiser) -> bool; cancel(event_id) -> bool; free_slots(room, day_start, day_end, min_duration) -> [(start, end)]; events(room, start, end) -> [event_id]; organiser_load(organiser, start, end) -> int (minutes). Times are integer minutes. An event occupies [start, end): start inclusive, end exclusive, so an event ending at 60 and another starting at 60 in the same room do not conflict. book fails if end <= start, event_id was ever used, the room has an overlapping live event, or the organiser would exceed 480 booked minutes overlapping [start, end)'s day window [floor(start/1440)*1440, +1440) — exactly 480 is allowed. Overlap is start < other_end and other_start < end. cancel frees the room and organiser quota and is idempotent-false: cancelling twice returns False the second time, cancelling unknown returns False. events(room, start, end) returns live events overlapping [start, end), ordered by (start asc, end asc, event_id asc). free_slots returns maximal gaps within [day_start, day_end) not covered by live events, clipped to the window, keeping only gaps with length >= min_duration, ordered by start. organiser_load sums overlap minutes of the organiser's live events with [start, end), counting partial overlaps proportionally. Target: book/cancel O(log n), queries O(log n + k). Edge cases: (1) back-to-back events; (2) event spanning midnight and quota day attribution by start day; (3) free slot exactly min_duration long is kept; (4) cancel then rebook same slot with new id succeeds; (5) quota exactly 480 vs 481; (6) events partially overlapping the query window are included. Spec pins: an event's full duration counts against the organiser quota of the UTC day containing its start, even if it spans midnight. Queries with start >= end return [] (organiser_load returns 0); free_slots with min_duration <= 0 returns all maximal positive-length gaps.",
  "hints": [
   "Per-room sorted intervals: check only predecessor and successor for overlap.",
   "Quota needs organiser minutes per day — maintain counters keyed by (organiser, day).",
   "free_slots is a sweep over clipped intervals merging coverage."
  ],
  "editorial": "Data structures: dict event_id -> record (room, start, end, organiser, live); per-room sorted list of (start, end, event_id) with lazy deletion or balanced tree; per-(organiser, day) booked-minutes counter (full duration attributed to the start day) and per-organiser sorted intervals for organiser_load; seen-id set. Invariants: live events in a room never overlap; organiser day counter equals sum of durations of live events starting that day; cancelled events appear in no query. Complexity: book O(log n) to find neighbours plus O(1) quota check, cancel O(log n), events/free_slots O(log n + k), organiser_load O(log n + k) over the organiser's events overlapping the range (checking the predecessor interval that starts before the window). Sorted-list insertion is O(n) worst case; a balanced tree is needed for the O(log n) book/cancel target. Boundary handling: half-open intervals everywhere, so overlap test is start < other_end and other_start < end, and touching endpoints pass; quota rejects only when total > 480. Worked mini example: book(e1, R, 0, 60, sam) and book(e2, R, 60, 120, sam) both succeed (back-to-back). book(e3, R, 30, 90, sam) fails on overlap. free_slots(R, 0, 240, 60) returns [(120, 240)] since the gap length 120 >= 60. organiser_load(sam, 30, 90) = overlap of e1 (30..60 = 30) + e2 (60..90 = 30) = 60 minutes.",
  "followups": [
   "Add recurring weekly events with exceptions for single occurrences.",
   "Support room capacity: up to c overlapping events allowed, find earliest slot for a duration."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "google-458",
  "company": "google",
  "title": "Inventory reservation with expiry and oversell guard",
  "role": "AI Engineer",
  "topic": "Coding systems",
  "difficulty": "Hard",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 55,
  "prompt": "Implement a stateful Inventory. API: add_stock(sku, qty, at) -> bool; reserve(res_id, sku, qty, at, ttl) -> bool; confirm(res_id, at) -> bool; release(res_id, at) -> bool; available(sku, at) -> int; search(prefix, at) -> [(sku, available)]. qty must be positive. A reservation holds qty units during [at, at+ttl): at exactly at+ttl it has expired and units return to the pool. available = total_stock - confirmed_sold - sum of live reservations. reserve succeeds iff qty <= available(sku, at) at that moment; exactly equal succeeds. res_id is unique forever: reusing an id (even after expiry/release) returns False. confirm converts a live reservation to sold; confirm at exactly expiry time fails (already expired); confirm is idempotent — confirming an already confirmed reservation returns True without double-selling. release frees a live reservation; releasing a confirmed/expired/unknown reservation returns False; releasing twice returns False the second time. add_stock increases total and never makes available negative. search returns skus with the prefix and available > 0 at time at, ordered by available desc then sku asc. Calls may have non-decreasing at globally. Target: reserve/confirm/release O(log n), available O(1) amortised with lazy expiry. Edge cases: (1) expiry boundary; (2) reserve exactly all available; (3) confirm after release; (4) expired reservations freeing stock for a later reserve at the same timestamp; (5) unknown sku available is 0 and reserve fails; (6) ttl <= 0 reserve fails. Spec pins: only a successful reserve consumes its res_id — a reserve rejected for insufficient stock, unknown sku, qty <= 0 or ttl <= 0 may be retried with the same res_id. add_stock creates the sku if needed and returns False for qty <= 0. Calls have non-decreasing `at`. Confirming an already-confirmed reservation returns True even after its original expiry time.",
  "hints": [
   "Lazy expiry with a min-heap of (expiry, res_id) per sku, purged on each access.",
   "Maintain available as a counter adjusted on reserve/confirm/release/expiry rather than summing.",
   "State machine per reservation: live -> confirmed / released / expired, transitions only from live (plus idempotent confirm)."
  ],
  "editorial": "Data structures: dict sku -> {total, sold, reserved_live, expiry heap}; dict res_id -> record (sku, qty, expires_at, state). Invariants: available = total - sold - reserved_live >= 0 always; reserved_live equals sum of qty over reservations in live state not yet expired as of last purge; each res_id transitions at most once out of live. Complexity: reserve/confirm/release O(log n) for heap push, available O(e log n) for e expiries purged on that call (each reservation is purged once, so amortised O(log n) per reservation over its life — not O(1) per available call in the worst case), search O(s log s) over matching skus after purging each matching sku. A failed reserve does not consume its res_id, as the example shows. Boundary handling: purge expiries with expires_at <= at before any operation at time at, so a reservation expiring at T frees stock for a reserve also at T, and confirm at T sees it expired. Worked mini example: add_stock('A', 10, 0); reserve(r1, 'A', 7, at=0, ttl=60) succeeds, available = 3. reserve(r2, 'A', 4, at=10, ttl=60) fails (4 > 3); reserve(r2, 'A', 3, at=10, ttl=60) succeeds, available = 0. At at=60, r1 expires (60 <= 60), freeing 7, so available('A', 60) = 7 and confirm(r1, 60) returns False. confirm(r2, 60) succeeds, sold = 3, available stays 7.",
  "followups": [
   "Add waitlist: when stock frees, grant queued reservations in FIFO order with fairness across skus.",
   "Support multi-sku atomic reservation: all items reserved or none."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "google-459",
  "company": "google",
  "title": "Log search with ranking, time windows and quotas",
  "role": "ML Engineer",
  "topic": "Coding systems",
  "difficulty": "Hard",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 60,
  "prompt": "Implement a stateful LogSearch. API: ingest(doc_id, text, at, severity) -> bool; search(query, start, end, limit) -> [doc_id]; delete(doc_id) -> bool; count(term, start, end) -> int. Documents are tokenised on non-alphanumeric boundaries, lowercased. ingest with an existing live doc_id replaces its text/severity but keeps its original at (idempotent re-ingest of identical content changes nothing and returns True); ingest after delete creates a fresh doc with the new at. search matches documents containing ALL query terms (AND semantics), with at in [start, end): start inclusive, end exclusive. Ranking: score = sum over query terms of term frequency in the doc, plus severity bonus (error=3, warn=1, info=0); order by score desc, then at desc (newer first), then doc_id asc. Empty query or limit <= 0 returns []. count(term, start, end) returns number of live docs in the window containing term at least once. Per-caller quota is out of scope, but ingest quota: at most 10000 live docs; ingest of a new doc beyond that evicts the oldest live doc by (at asc, doc_id asc) — replacement never triggers eviction. Target: ingest O(tokens), search must use an inverted index, not scan all docs; state complexity in posting-list sizes. Edge cases: (1) window boundaries; (2) duplicate terms in query count once for matching and scoring; (3) replaced doc's old terms no longer match; (4) eviction of a doc that is then searched; (5) case and punctuation in query vs text; (6) tie on score and at. Spec pins: severity must be one of error/warn/info, else ingest returns False with no change. Duplicate query terms are deduplicated for both matching and scoring. count normalises its term the same way as documents and returns 0 unless it tokenises to exactly one term. delete on unknown/already-deleted doc returns False. When ingest of a new doc would exceed 10000 live docs, the oldest existing live doc is evicted before inserting, so the new doc is always retained. Search with start >= end returns [].",
  "hints": [
   "Inverted index term -> set/dict of doc_id -> frequency; intersect smallest posting list first.",
   "Replacement means removing old postings — store per-doc term counts to undo exactly.",
   "Eviction needs an oldest-first structure keyed by (at, doc_id) with lazy deletion."
  ],
  "editorial": "Data structures: dict doc_id -> {at, severity, term_counts}; inverted index dict term -> dict doc_id -> freq; min-heap of (at, doc_id) for eviction with lazy checks. Invariants: index postings exactly reflect live docs' current term counts; live doc count <= 10000; a replaced doc keeps original at so window membership is stable. Complexity: ingest O(tokens) plus O(old tokens) on replace, search O(smallest posting list × number of query terms) by intersecting from the rarest term and probing the other postings, then O(m log limit) to rank m matches; count O(posting size) for the window filter. Ingest is O(tokens + old tokens + log N) including the eviction heap. Boundary handling: window filter at >= start and at < end applied during scoring; duplicate query terms deduplicated for both matching and scoring (state it); eviction only on genuinely new doc_id when at capacity. Worked mini example: ingest(d1, 'disk disk full', at=10, 'error'); ingest(d2, 'disk ok', at=20, 'info'); ingest(d3, 'disk full', at=30, 'warn'). search('disk full', 0, 100, 10): d1 score = freq(disk)=2 + freq(full)=1 + 3 = 6; d3 score = 1 + 1 + 1 = 3; d2 lacks 'full'. Result [d1, d3]. search('disk', 10, 20, 10) returns [d1] only: d2 at=20 is excluded by end-exclusive, d1 at=10 included.",
  "followups": [
   "Add phrase queries requiring adjacent terms using positional postings.",
   "Add time-decayed ranking and discuss how it changes index design."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "google-460",
  "company": "google",
  "title": "Feature-flag rollout with percentage and allowlists",
  "role": "AI Engineer",
  "topic": "Coding systems",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 50,
  "prompt": "Implement a stateful FeatureFlags. API: create(flag, percent, salt) -> bool; is_enabled(flag, user, at) -> bool; set_percent(flag, percent, at) -> bool; allow(flag, user) -> bool; deny(flag, user) -> bool; clear_override(flag, user) -> bool; enabled_count(flag) -> int. percent is an integer 0..100. A user is bucketed by hash(salt + ':' + flag + ':' + user) mod 10000; enabled by rollout iff bucket < percent * 100 (so percent=100 enables everyone, percent=0 nobody; bucket exactly percent*100 is disabled). Rollout is monotonic: raising percent never disables a previously rollout-enabled user, lowering may. Overrides beat rollout: deny beats allow if both were set — the most recent override call wins, so allow after deny re-enables. clear_override removes any override and is idempotent (True even if none existed, False only for unknown flag). enabled_count counts distinct users who have ever called is_enabled and are currently enabled (by override or rollout) — it must update correctly when percent changes or overrides change, without recounting users who never checked. create on existing flag returns False; set_percent outside 0..100 returns False and changes nothing; is_enabled on unknown flag returns False. Assignment must be deterministic across calls and independent of at (at is recorded for audit only). Target: is_enabled O(1), set_percent O(u) worst case for u seen users — justify or improve. Edge cases: (1) percent 0 and 100; (2) bucket boundary; (3) deny then allow then clear; (4) enabled_count after percent drop; (5) same user checking repeatedly counts once; (6) different flags bucket the same user independently via salt/flag in hash. Spec pins: bucket uses a stable hash — first 8 bytes of SHA-256(salt + ':' + flag + ':' + user) big-endian, mod 10000. create returns False for percent outside 0..100. allow/deny/set_percent on an unknown flag return False; enabled_count(unknown flag) is 0. An override for a user who has never called is_enabled does not count in enabled_count until they check.",
  "hints": [
   "Store seen users per flag with their bucket so percent changes can recompute counts.",
   "Override state is a per-user tri-state: none / allow / deny, last write wins.",
   "Monotonicity falls out of bucket < threshold — never rehash on percent change."
  ],
  "editorial": "Data structures: dict flag -> {percent, salt, seen: dict user -> bucket, overrides: dict user -> bool}. Invariants: bucket per (flag, user) is fixed once computed; enabled(user) = override if present else bucket < percent*100; enabled_count equals number of seen users currently enabled. Complexity: is_enabled O(1) hash plus dict ops, allow/deny/clear O(1), set_percent O(u) to recompute count over seen users (or maintain a sorted bucket list for O(log u) rollout count plus override adjustments — discuss), enabled_count O(1) if maintained: allow/deny/clear adjust it only for already-seen users, and set_percent recomputes it over seen users (O(u)) or via a sorted bucket list plus override adjustments. Boundary handling: strict inequality bucket < percent*100 gives exactly percent*100 of 10000 buckets enabled; percent validated before mutation. Worked mini example: flag f at percent=25: threshold = 2500. User with bucket 2499 enabled, bucket 2500 disabled, bucket 0 enabled. Raising percent to 50 (threshold 5000) keeps the 2499 user enabled and enables the 2500 user. If the 2499 user is then denied, is_enabled returns False despite rollout; clear_override restores True. If 3 seen users have buckets 100, 2600, 9000 at percent=25 with no overrides, enabled_count = 1.",
  "followups": [
   "Add scheduled ramps: percent increases automatically at specified times.",
   "Add group targeting where membership changes over time but bucketing stays stable."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "meta-461",
  "company": "meta",
  "title": "Sliding-window metrics aggregator with late events",
  "role": "ML Engineer",
  "topic": "Coding systems",
  "difficulty": "Hard",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 55,
  "prompt": "Implement a stateful MetricsAggregator. API: record(metric, value, at, event_id) -> bool; sum(metric, at, window) -> float; count(metric, at, window) -> int; average(metric, at, window) -> float or None; top_metrics(at, window, k) -> [(metric, sum)]. Events count toward a query if at_event in (at - window, at]: left exclusive, right inclusive. window must be > 0. record is idempotent per event_id globally: a repeated event_id is ignored (False) even if value/metric differ. Events may arrive out of order, but an event more than 3600 seconds older than the newest event seen for that metric is rejected as too late (False); exactly 3600 older is accepted. average returns None when count is 0. top_metrics orders by sum desc, then metric name asc, includes only metrics with count > 0 in window, k <= 0 returns []. Values may be negative. Memory must be bounded: events older than max_window=86400 relative to the newest event for that metric may be pruned, and queries with window > 86400 are clamped to 86400 — state this in behaviour. Target: record O(log n), sum/count/average O(log n), top_metrics O(m log k). Edge cases: (1) both window boundaries; (2) late-event boundary at exactly 3600; (3) duplicate event_id after pruning — ids of pruned events may be forgotten, state the consequence; (4) average of empty window; (5) negative values in top_metrics ordering; (6) out-of-order event changing a past query result. Spec pins: window <= 0 gives sum 0, count 0, average None, top_metrics []. Pruning drops events with at_event <= newest_at - 86400 for that metric; historical queries whose window reaches into pruned time therefore undercount, by design. A duplicate event_id whose original was pruned is forgotten: replaying it with its original timestamp is rejected as too late, but reusing the id with a fresh timestamp is accepted as a new event. Values must be finite.",
  "hints": [
   "Per-metric sorted timestamps with prefix sums; out-of-order inserts are the design tension.",
   "Pruning and prefix sums interact: keep a base offset so sums stay correct after dropping a prefix.",
   "Track newest_at per metric separately for the lateness rule."
  ],
  "editorial": "Data structures: dict metric -> sorted list of (at, value) with prefix sums and a pruned-base offset; global set of live event_ids; per-metric newest_at. Invariants: prefix sums reflect retained events in timestamp order; an event_id is counted at most once while retained; retained events are within 86400 of the metric's newest event. Complexity: record O(log n) search, O(n) insert worst case with lists (a balanced tree or bucketed-by-second arrays fix this — discuss), queries O(log n) via bisect_right on both edges, top_metrics O(m log n + m log k) since each metric's window sum costs O(log n). Boundary handling: left = bisect_right(times, at-window), right = bisect_right(times, at); lateness rejects iff newest_at - at > 3600. Worked mini example: record('cpu', 10, at=100, e1); record('cpu', 20, at=200, e2); record('cpu', 30, at=300, e3). sum('cpu', at=300, window=200): interval (100, 300] excludes t=100, sum = 20 + 30 = 50, count = 2, average = 25.0. Re-recording e2 with value 999 returns False and changes nothing. If newest is 300, an event at -3300 is exactly 3600 older (300 - (-3300) = 3600) and accepted; at -3301 it is rejected.",
  "followups": [
   "Add percentile queries (p95) over the window — what structure replaces prefix sums?",
   "Support downsampling: minute buckets rolled into hour buckets with bounded error."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "meta-462",
  "company": "meta",
  "title": "Feed ranking with dedupe, quotas and recency decay",
  "role": "AI Engineer",
  "topic": "Coding systems",
  "difficulty": "Hard",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 60,
  "prompt": "Implement a stateful FeedRanker. API: publish(post_id, author, at, quality) -> bool; follow(user, author) -> bool; unfollow(user, author) -> bool; feed(user, at, limit) -> [post_id]; hide(user, post_id) -> bool. quality is a float 0..1. feed considers posts by followed authors with post_at in (at - 86400, at]: exactly 24h old is excluded, a post at exactly at is included, future posts excluded. Score = quality * 100 - age_hours, where age_hours = (at - post_at)/3600. Order by score desc, then post_at desc, then post_id asc. Author quota: at most 2 posts per author in the returned feed; extra posts from that author are skipped, and later authors fill the limit. Dedupe: identical (author, quality, post_at) posts are near-duplicates — only the smallest post_id of such a group is eligible. hide removes a post for that user only, is idempotent, and hidden posts do not consume author quota. publish with duplicate post_id returns False; follow is idempotent (True if already following); unfollow of a non-followed author returns False. limit <= 0 returns []. Target: publish/follow/hide O(1)-ish, feed O(p log limit) for p candidate posts — justify candidate generation. Edge cases: (1) 24h boundary; (2) author quota interacting with limit filling; (3) near-duplicate group where smallest id is hidden — state whether the next duplicate becomes eligible (spec: yes, dedupe applies after hide filtering); (4) score ties; (5) unfollow then feed excludes author immediately; (6) quality outside 0..1 rejected. Spec pins: duplicate post_id is rejected forever (there is no delete). follow(user, user) is allowed and makes the user's own posts eligible. hide on an unknown post returns False and records no tombstone; hide on a known post returns True and is idempotent. Quality must be finite and within 0..1. Dedupe equality on quality is exact float equality.",
  "hints": [
   "Candidate generation from per-author recent-post lists beats scanning all posts.",
   "Apply filters in spec order: window, hide, dedupe, rank, author quota — order changes results.",
   "A bounded heap with quota skipping needs care: you may need more than limit candidates."
  ],
  "editorial": "Data structures: dict post_id -> (author, at, quality); per-author list of post_ids sorted by at; per-user followed set and hidden set. Invariants: feed output respects window, hide, dedupe and per-author cap simultaneously; a post appears at most once; ordering is total via the tie-break chain. Complexity: publish O(1) append if post times are non-decreasing per author, otherwise ordered insertion into the per-author list (O(n) list insert, O(log n) balanced tree), feed O(p log p) naive sort of p candidates or O(p log limit) with a heap plus quota-aware oversampling — since quota can skip arbitrarily many, worst case remains O(p log p), which should be stated honestly. Boundary handling: window is post_at > at-86400 and post_at <= at; score uses exact float age_hours; dedupe key (author, quality, post_at) keeps min post_id among non-hidden. Worked mini example: user follows A and B; at=36000. Posts: p1 A quality 0.9 at 36000 score 90; p2 A 0.8 at 36000 score 80; p3 A 0.7 at 36000 score 70; p4 B 0.6 at 32400, age 1h, score 60 - 1 = 59. feed(limit=3) ranks p1, p2, p3, p4 but author cap 2 skips p3, returning [p1, p2, p4]. A post at at-86400 = -50400 would be excluded entirely.",
  "followups": [
   "Add seen-tracking so already-viewed posts are demoted but not removed.",
   "Add diversity re-ranking (MMR) over topics while keeping author quota."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "meta-463",
  "company": "meta",
  "title": "Moderation queue with SLA deadlines and reviewer quotas",
  "role": "ML Engineer",
  "topic": "Coding systems",
  "difficulty": "Hard",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 55,
  "prompt": "Implement a stateful ModerationQueue. API: submit(item_id, reporter, severity, at) -> bool; claim(reviewer, at) -> item_id or None; resolve(item_id, reviewer, at, action) -> bool; escalate(item_id, at) -> bool; queue_stats(at) -> {severity: count}; search(reporter, limit) -> [item_id]. severity in {low, medium, high, critical} with SLA seconds {low: 86400, medium: 21600, high: 3600, critical: 600}; deadline = at + SLA. claim returns the pending item with earliest deadline; ties by severity rank desc, then submitted_at asc, then item_id asc. An item is breached when at > deadline (at exactly deadline is not yet breached); breached items are claimed before non-breached regardless of deadline order — equivalently earliest deadline first already implies this, verify and state it. Each reviewer may hold at most 5 claimed items; claim by a reviewer at quota returns None. resolve only by the claiming reviewer; resolving frees quota; resolve is idempotent for the same reviewer/action (second call True, no state change), but a different reviewer resolving an already resolved item returns False. escalate raises severity one level (critical stays critical, returns True), recomputes deadline as min(old deadline, at + new SLA), and works on pending or claimed items; escalating resolved/unknown returns False. submit duplicate item_id returns False forever. search returns that reporter's unresolved items ordered by deadline asc, item_id asc. Target: submit/claim/resolve/escalate O(log n). Edge cases: (1) breach boundary at exactly deadline; (2) reviewer quota full; (3) escalate shortening deadline below current time; (4) resolve by wrong reviewer; (5) claim from empty queue; (6) severity tie at same deadline. Spec pins: submit with an unknown severity returns False. queue_stats counts pending (unclaimed) items only and always includes all four severities (0 if none). search includes pending and claimed items; limit <= 0 returns []. resolve on a pending item returns False; after resolution, the same reviewer with a different action returns False. Escalating a critical item returns True and still applies deadline = min(old deadline, at + 600).",
  "hints": [
   "Heap by (deadline, -severity_rank, submitted_at, item_id) with lazy deletion for escalations.",
   "Escalation changes the key — push a new heap entry and version-stamp items.",
   "Reviewer quota is a counter checked before popping, so a full reviewer does not consume an item."
  ],
  "editorial": "Data structures: dict item_id -> record (reporter, severity, submitted_at, deadline, state, claimed_by, version); min-heap of (deadline, -severity_rank, submitted_at, item_id, version); per-reviewer claimed counter; per-reporter item set. Invariants: heap entries with stale version or non-pending state are skipped on claim; reviewer counter equals their claimed-unresolved items and never exceeds 5; deadline never increases on escalate. Complexity: submit/escalate O(log n) heap push, claim O(log n) amortised including stale pops, resolve O(1), queue_stats O(1) with maintained per-severity pending counters (adjusted on submit/claim/escalate/resolve), search O(r log r) for the reporter's r unresolved items. Boundary handling: breached iff at > deadline; earliest-deadline-first automatically prioritises breached items because their deadlines are in the past — the spec's two rules coincide, which the solution should note. Worked mini example: submit(i1, r, 'high', at=0) deadline 3600; submit(i2, r, 'critical', at=100) deadline 700; submit(i3, r, 'low', at=0) deadline 86400. claim at 200 returns i2 (earliest deadline). escalate(i1, at=3000): severity becomes critical, deadline = min(3600, 3000+600) = 3600. At at=3600 i1 is not breached; at 3601 it is. If a reviewer already holds 5 items, claim returns None even though i1 and i3 are pending.",
  "followups": [
   "Add reviewer specialisation: some severities only claimable by senior reviewers.",
   "Add auto-assignment balancing load while respecting SLA order."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "meta-464",
  "company": "meta",
  "title": "Presence store with heartbeat expiry and friend search",
  "role": "AI Engineer",
  "topic": "Coding systems",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 50,
  "prompt": "Implement a stateful PresenceStore. API: heartbeat(user, at, status) -> bool; set_friends(user, friends) -> bool; online_friends(user, at) -> [user]; last_seen(user) -> int or None; search_online(prefix, at, limit) -> [user]; go_offline(user, at) -> bool. status in {online, busy, away}. A user is present at time at if their last heartbeat hb satisfies at - hb < 45 (strictly): at hb+44 present, at hb+45 absent. heartbeat with at earlier than the stored last heartbeat is ignored (False) — presence never moves backwards; equal at updates status and returns True. go_offline marks absent immediately regardless of heartbeat recency, until the next heartbeat with at >= offline_at; a heartbeat with at < offline_at after going offline is ignored. online_friends returns friends currently present (any status), ordered by status rank (online, then busy, then away), then last heartbeat desc, then user asc; the user themself is never included even if in their friend list. set_friends replaces the friend list (deduplicated) and is idempotent. search_online returns present users whose name starts with prefix, ordered by user asc, up to limit; limit <= 0 returns []. Quota: a user may heartbeat at most once per second — a second heartbeat with the same at but different status still updates status (same-second rule), but more than 10 heartbeats within any 10-second window [at-9, at] are rate-limited: excess returns False and does not update presence. Target: heartbeat O(1), online_friends O(f log f), search_online must not scan all users if a trie/sorted structure is claimed — justify. Edge cases: (1) expiry boundary hb+45; (2) out-of-order heartbeat; (3) offline then stale heartbeat; (4) rate-limit window boundary; (5) self in friend list; (6) status ordering ties. Spec pins: presence requires 0 <= at - hb < 45 (a future heartbeat does not make a user present before it). heartbeat with an unknown status returns False and does not count toward the rate limit; every accepted heartbeat, including same-second status updates, counts toward the 10-per-10s limit. go_offline with at earlier than the last heartbeat is ignored (False); go_offline for an unknown user returns False. last_seen is the last accepted heartbeat time (go_offline does not change it), or None. set_friends creates the user if needed and returns True.",
  "hints": [
   "Presence is derived from last heartbeat at query time — no expiry timers needed.",
   "Rate limiting needs recent heartbeat times per user; a small deque suffices.",
   "Sorted user list + bisect gives prefix search without a trie."
  ],
  "editorial": "Data structures: dict user -> {last_hb, status, offline_at, recent_hb deque}; dict user -> friend set; sorted list of usernames for prefix search (bisect on prefix range). Invariants: last_hb never decreases; a user is present iff not offline-after-last-hb and 0 <= at - last_hb < 45; recent_hb contains accepted heartbeat times within the rate window. Complexity: heartbeat O(1) amortised except a first heartbeat inserting into the sorted username list is O(u) (use a balanced tree/trie to avoid it), online_friends O(f log f) for f friends, search_online O(log u + m) to find the prefix range plus O(m) presence checks, last_seen O(1). Boundary handling: present iff at - hb <= 44; rate limit counts accepted heartbeats in [at-9, at] and rejects when that count would exceed 10; offline wins until a heartbeat at >= offline_at. Worked mini example: heartbeat(amy, at=100, 'online'); heartbeat(ben, at=120, 'busy'); both friends of sam. online_friends(sam, at=144): amy 144-100=44 < 45 present, ben present; order [amy, ben] by status rank. At at=145: amy 145-100=45, absent; result [ben]. go_offline(ben, 130) then heartbeat(ben, 129, 'online') is ignored (129 < 130), so ben stays absent until a heartbeat at >= 130.",
  "followups": [
   "Add multi-device presence: user is present if any device heartbeat is fresh, status from the freshest device.",
   "Add typing indicators with a 5-second expiry layered on presence."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-465",
  "company": "microsoft",
  "title": "Meeting-room booking with quotas and half-open intervals",
  "role": "Software Engineer",
  "topic": "Coding systems",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 50,
  "prompt": "Implement a stateful `RoomBooker(rooms, max_active_per_user)` where `rooms` maps room_id to seat capacity and all times are integer epoch seconds. API: `book(request_id, user_id, room_id, start, end, attendees, now) -> booking_id or None`, `cancel(booking_id, now) -> bool`, and `available(start, end, min_capacity, now) -> list[room_id]`. A booking occupies the half-open interval [start, end), so a meeting ending at 10:00 and another starting at 10:00 in the same room do not conflict. Reject (return None) when end <= start, start < now, attendees < 1 or attendees > capacity, the room is unknown, the interval overlaps an existing non-cancelled booking in that room, or the user already holds `max_active_per_user` non-cancelled bookings with end > now (bookings that have already ended never count against the quota). Booking ids are assigned sequentially as \"b1\", \"b2\", ... only to successful bookings. Idempotency: replaying `book` with the same request_id and identical arguments returns the original booking_id without consuming quota again; the same request_id with different arguments returns None. `cancel` returns True for a known booking that has not started yet (now < start), including on repeat calls; it returns False for unknown ids and once now >= start. `available` returns rooms with capacity >= min_capacity and no overlapping booking, sorted by (capacity, room_id). State your time complexity per operation and handle out-of-order `now` values gracefully (a later call may carry an earlier clock). Spec pins: only successful bookings are ledgered — a failed request_id may be retried and can later succeed; replaying a successful request_id after cancellation returns the original (cancelled) booking_id without rebooking. Repeat cancel of an already-cancelled booking returns True even after its start time; cancel of a never-cancelled booking at/after start returns False. available with end <= start returns []; `now` does not filter available (past intervals are answered as recorded).",
  "hints": [
   "Store each room's bookings sorted by start; with non-overlapping intervals, checking the neighbours of the insertion point is enough.",
   "Half-open intervals make the overlap test `start < other_end and other_start < end`; touching endpoints pass automatically.",
   "Keep a request_id -> (arguments, booking_id) ledger for idempotent replay, and count quota from live bookings rather than a counter you must decrement on expiry."
  ],
  "editorial": "Data structures: per room, a sorted list of (start, end, booking_id) for non-cancelled bookings, plus dicts booking_id -> record and request_id -> (payload, booking_id). Invariant: intervals within a room never overlap, so an overlap check only needs the predecessor and successor of the candidate start (bisect), giving O(log n) search and O(n) worst-case list insertion, or O(log n) with a balanced tree. Quota: maintain per-user sets of booking ids and count those with end > now at book time; because `now` may move backwards, do not destructively expire bookings, just filter. Boundaries: [start, end) means end == other_start is legal; start == now is legal; cancel at now == start is refused. Idempotent replay is checked before all validation so a retry after the meeting start still returns the original id. Mini example: rooms {A:4, B:10}, quota 2. book(r1,u,A,100,200,3,50) -> b1; book(r2,u,A,200,300,3,50) -> b2 (touching is fine); book(r3,u,B,150,250,5,50) -> None (quota full, both end after 50); available(200,300,2,50) -> [B] since A is busy 200-300 and B fits; cancel(b2,60) -> True, then book(r3,...) with the same arguments succeeds because a failed request_id is not ledgered — only successful outcomes are replayed (spec pin).",
  "followups": [
   "How do you support recurring weekly bookings without materialising a year of intervals?",
   "Two replicas receive bookings for the same room concurrently. What locking or versioning keeps the no-overlap invariant?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-466",
  "company": "microsoft",
  "title": "Chat unread and mention counts with monotonic read cursors",
  "role": "Software Engineer",
  "topic": "Coding systems",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 50,
  "prompt": "Implement `ChatState()` for a team-chat product. API: `create_channel(channel_id, members)`, `add_member(channel_id, user_id)`, `remove_member(channel_id, user_id)`, `post(request_id, channel_id, message_id, author_id, mentions, ts) -> seq or None`, `mark_read(user_id, channel_id, up_to_message_id) -> int`, `unread(user_id, channel_id) -> int`, and `unread_mentions(user_id, channel_id) -> int`. Each channel assigns sequence numbers 1, 2, 3, ... in post order. Timestamps must be non-decreasing within a channel; a post with ts earlier than the channel's last accepted ts is rejected (None), as is a post by a non-member or to an unknown channel. Posting is idempotent: the same request_id with identical arguments returns the original seq and creates no duplicate; the same message_id under a different request_id is rejected. A member's own messages never count as unread for them. `mark_read` advances the user's read cursor to that message's seq but never backwards, and returns the resulting unread count; marking an unknown message is a no-op returning current unread. A user who joins a channel starts with the cursor at the current tail (no historical unread); a removed member's unread queries return -1, and if they rejoin they again start at the tail. `unread_mentions` counts messages after the cursor whose mentions list contains the user (excluding self-mentions). Give complexity per operation for a channel with n messages and m members. Spec pins: create_channel returns False if the channel exists; add_member returns False for unknown channel or existing member; remove_member returns False for unknown channel or non-member. message_id uniqueness is per channel. Mentions are deduplicated and self-mentions dropped before counting. mark_read/unread/unread_mentions for a non-member or unknown channel return -1. A failed post does not consume its request_id; replaying a successful request_id with different arguments returns None.",
  "hints": [
   "Unread is arithmetic on sequence numbers, not a scan: tail_seq - cursor - (own messages after cursor).",
   "Keep per-user sorted lists of their own message seqs and of seqs mentioning them; bisect gives counts after any cursor.",
   "The cursor only moves forward, so mark_read is max(cursor, target_seq) and rejoining resets it to the tail."
  ],
  "editorial": "Data structures: per channel, dict message_id -> seq, last_ts, tail seq, member set, and per-user cursor; per (channel, user) sorted lists own_seqs and mention_seqs. Invariants: seqs are dense from 1; cursor <= tail; cursor never decreases while membership is continuous. unread = (tail - cursor) - (own messages with seq > cursor), the second term via bisect_right on own_seqs, so queries are O(log n) and post is O(1 + number of mentions) amortised appends. Boundaries: a message exactly at the cursor is read; equal timestamps are allowed (non-decreasing, order broken by arrival seq); a post with ts equal to last_ts but arriving later gets the higher seq. Idempotency ledger maps request_id -> (payload, seq); message_id uniqueness is checked separately. Mini example: channel c with members {a,b}; post(r1,c,m1,a,[],10) -> 1; post(r2,c,m2,b,[a],10) -> 2; post(r3,c,m3,b,[],9) -> None (ts went backwards); unread(a,c) = 1 (only m2), unread_mentions(a,c) = 1, unread(b,c) = 1 (m1; own m2 excluded); mark_read(a,c,m2) -> 0; add_member(c,d) then unread(d,c) = 0 despite history; remove_member(c,b) then unread(b,c) = -1.",
  "followups": [
   "Messages can be edited to add a mention after some users read past them. How do counts change?",
   "A user is in 5,000 channels; design `total_unread(user)` without scanning all of them per call."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-467",
  "company": "microsoft",
  "title": "Code-review assignment under load caps and expiry",
  "role": "Software Engineer, Developer Platform",
  "topic": "Coding systems",
  "difficulty": "Hard",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 60,
  "prompt": "Implement `ReviewAssigner(reviewers_per_pr, max_open_per_reviewer)`. API: `add_reviewer(reviewer_id, tags)`, `set_available(reviewer_id, available, ts)`, `submit(request_id, pr_id, author_id, tags, ts) -> list[reviewer_id]`, `complete(pr_id, reviewer_id, ts) -> bool`, and `reassign_expired(now, sla_seconds) -> list[(pr_id, old_reviewer, new_reviewer)]`. On submit, choose exactly `reviewers_per_pr` distinct reviewers who are available, are not the author, and have open assignments < max_open_per_reviewer; assignment is atomic — if fewer than required are eligible, assign nobody and return []. Ranking of eligible reviewers: more overlapping tags with the PR first, then fewer open assignments, then earlier last-assigned timestamp (never assigned counts as -infinity), then reviewer_id ascending. Submitting the same request_id with identical arguments returns the original list without double-counting load; a second submit for an already-open pr_id under a new request_id returns the current assignees. `complete` frees one slot and is idempotent (repeat returns True, unknown pair returns False). `reassign_expired` finds open assignments with now - assigned_ts > sla_seconds (strictly greater; exactly sla is still valid), processes them in (assigned_ts, pr_id, reviewer_id) order, and for each moves it to the best currently-eligible reviewer by the same ranking, excluding the author, current assignees of that PR, and anyone who previously held this PR; if nobody is eligible the assignment stays and is reported with new_reviewer = None. Reassigned slots get assigned_ts = now. State complexity in terms of reviewers R and open assignments A. Spec pins: add_reviewer on an existing reviewer updates their tags and returns True; set_available on an unknown reviewer returns False. A failed (atomic, []) submit creates no PR and does not consume its request_id, so it may be retried. Once every assignee of a PR has completed, the PR is closed and a new submit for that pr_id returns []. Selection is the top reviewers_per_pr by the ranking computed at submit time. complete by a reviewer who was reassigned away from the PR returns False; complete by a reviewer who already completed that slot returns True. In reassign_expired, an assignment with no eligible replacement keeps its original assigned_ts and is reported again on the next call.",
  "hints": [
   "Atomicity means: select the full set first, mutate load counters only once you know the set is complete.",
   "Ranking keys change as load changes, so a static heap goes stale; either sort eligible reviewers per submit or use lazy heap entries with version stamps.",
   "Track per-PR history of past assignees so expiry reassignment never bounces a PR back to someone who already sat on it."
  ],
  "editorial": "Data structures: dict reviewer -> {tags, available, open_count, last_assigned}; dict pr -> {author, tags, assignees: reviewer -> assigned_ts, history set}; request ledger for idempotency. Invariants: open_count equals the number of open (pr, reviewer) pairs for that reviewer and never exceeds the cap; assignees of a PR are distinct and exclude the author and history. Submit filters eligible reviewers O(R) and sorts O(R log R) — acceptable and simpler than a heap whose keys (overlap depends on PR tags, load changes constantly) invalidate entries; mention the heap-with-versions optimisation and why overlap makes it awkward. Boundaries: open == cap is ineligible; age == sla is not expired; a reviewer set unavailable keeps existing assignments but receives no new ones. Mini example: reviewers_per_pr=2, cap=1; reviewers ann{py}, bob{py,ml}, cy{ml}, author dan. submit(r1,pr1,dan,{py,ml},100): overlaps bob=2, ann=1, cy=1; ann before cy on id tie-break, so [bob, ann]. submit(r2,pr2,dan,{ml},110): only cy is under cap, need 2, so [] and cy's load stays 0. complete(pr1,ann,120) frees ann; reassign_expired(100+3601, 3600) moves bob's slot to cy (ann is in history, dan is author), returning [(pr1,bob,cy)].",
  "followups": [
   "Reviewers have time zones and working hours; how does eligibility change without breaking atomicity?",
   "Fairness audit: how would you detect that the ranking starves new reviewers of context-building reviews?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-468",
  "company": "microsoft",
  "title": "Library holds queue with pickup-window expiry",
  "role": "Software Engineer",
  "topic": "Coding systems",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 55,
  "prompt": "Implement `Library(copies, hold_ttl, pickup_window, loan_seconds, max_holds_per_user)` where `copies` maps title_id to total copies. All times are integer seconds and every method first processes expirations as of its `now` argument: a waiting hold placed at t expires when now >= t + hold_ttl, and a reserved copy whose pickup deadline is d is released when now >= d. API: `place_hold(request_id, user_id, title_id, now) -> position or None`, `checkout(request_id, user_id, title_id, now) -> loan_id or None`, `return_item(loan_id, now) -> bool`, `cancel_hold(user_id, title_id, now) -> bool`, `queue_position(user_id, title_id, now) -> int` (1-based, 0 if not queued), and `available_copies(title_id, now) -> int`. Holds queue FIFO by (placed_ts, arrival order). A user may hold at most max_holds_per_user active holds (waiting or reserved) and at most one active hold per title; re-placing an existing hold returns its current position. When a copy is free and the queue is non-empty it is reserved for the head of the queue with pickup deadline now + pickup_window; only that user may check it out, and checkout before the deadline converts the reservation into a loan due now + loan_seconds. If the queue is empty and a copy is free, anyone may check out directly. Returning a loan frees the copy, which is immediately reserved for the next waiting hold if any; return is idempotent (repeat True, unknown loan False). When a reservation expires or is cancelled, the copy passes to the next waiting hold with a fresh pickup window starting at the current now, cascading within the same call. place_hold/checkout are idempotent per request_id with identical arguments. State your invariants and complexity. Spec pins: `now` is non-decreasing across calls. place_hold enqueues and immediately reserves a free copy for the head of the queue (so a hold placed when a copy is free is reserved at once, position 1); reserved holds count in queue_position in FIFO order. Replaying place_hold with the same request_id while the hold is active returns its current position; after the hold ends (checkout/cancel/expiry) the same request_id may place a fresh hold. Replaying a successful checkout returns the original loan_id even after return; a failed checkout does not consume its request_id. Loan ids are \"loan1\", \"loan2\", ... for successful checkouts only. Unknown title: place_hold/checkout return None, available_copies 0, queue_position 0. A reserved hold is exempt from hold_ttl (only the pickup deadline applies). There is no per-user loan limit.",
  "hints": [
   "Maintain the accounting identity per title: copies = available + on_loan + reserved, and update it in exactly one place.",
   "Expiry is lazy: before serving any call, pop expired holds/reservations from the front of the queue and cascade the freed copy.",
   "A reserved head-of-queue hold is still 'in the queue' for position purposes until checkout, cancel, or expiry."
  ],
  "editorial": "Data structures: per title a deque of hold records (user, placed_ts, state waiting/reserved, deadline), counters available/on_loan/reserved, dict loan_id -> (user,title), per-user active-hold count, and a request ledger. Invariant: available + on_loan + reserved == copies; a copy is available only if the waiting queue is empty (fairness: walk-ins never jump the queue); at most one reserved hold per free copy, always the earliest non-expired hold. Expiry processing is amortised O(1) per hold over its lifetime since each hold leaves the deque once; queue_position is O(queue length) unless you index positions, which is the honest trade-off to state. Boundaries are exclusive at the deadline: at now == deadline the reservation is already gone, so checkout at exactly the deadline fails for the expired holder; the copy cascades to the next waiting hold in the same call, and only that user may then check out. Mini example: copies {T:1}, hold_ttl=1000, pickup_window=100, loan=5000, max_holds=3. checkout(r1,amy,T,0) -> loan1. place_hold(r2,ben,T,10) -> 1; place_hold(r3,cy,T,20) -> 2. return_item(loan1,100) reserves T for ben until 200; checkout(r4,cy,T,150) -> None (not her turn); at now=200 ben's reservation has expired, so queue_position(ben,T,200)=0 and cy is reserved until 300; checkout(r5,cy,T,250) succeeds with due 5250.",
  "followups": [
   "A title gets extra copies mid-queue. How do reservations fan out fairly?",
   "Users game holds with multiple accounts. What signals and limits would you add?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-469",
  "company": "amazon",
  "title": "Warehouse picker assignment with capacity and deadlines",
  "role": "Software Development Engineer",
  "topic": "Coding systems",
  "difficulty": "Hard",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 60,
  "prompt": "Implement `PickerDispatch(per_item_seconds)` for a fulfilment centre. API: `add_picker(picker_id, zone, capacity_items, shift_end)`, `submit_task(request_id, task_id, zone, items, priority, deadline, now) -> bool`, `assign(now, travel) -> list[(task_id, picker_id)]`, `complete(task_id, now) -> bool`, and `cancel_task(task_id, now) -> bool`. `travel` maps (from_zone, to_zone) to seconds; a missing pair means unreachable. A picker may carry several assigned tasks at once provided the sum of their items <= capacity_items. `assign` considers queued tasks in order (priority descending, deadline ascending, submission order ascending) and for each task picks, among pickers with enough remaining capacity, the one minimising (estimated_finish, current_load_items, picker_id), where estimated_finish = now + travel[(picker_zone, task_zone)] + items * per_item_seconds. A picker is eligible only if estimated_finish <= deadline and estimated_finish <= shift_end (both inclusive). If no picker is eligible the task stays queued and assignment continues with the next task (no head-of-line blocking); assignments made earlier in the same `assign` call consume capacity for later tasks. Submitting an existing task_id returns False; replaying the same request_id with identical arguments returns the original result. `complete` frees the task's items from its picker and is idempotent for known tasks (repeat True); completing a queued-but-unassigned task returns False. `cancel_task` removes a queued or assigned task, freeing capacity if assigned, and is likewise idempotent. A picker's zone never changes. Give complexity for T queued tasks and P pickers. Spec pins: add_picker on an existing picker_id returns False and changes nothing. submit_task returns False for items <= 0 or priority not an integer; a failed submit does not consume its request_id, and replaying a successful request_id with different arguments returns False. Task ids are never reusable, even after completion/cancellation. complete on a cancelled/queued/unknown task returns False (repeat complete of a completed task True); cancel_task on a completed/unknown task returns False (repeat cancel of a cancelled task True). A missing travel pair means unreachable even within the same zone. assign returns pairs in task-consideration order. Note estimated_finish does not include work already assigned to the picker beyond the capacity check — that is the specified model.",
  "hints": [
   "Sort the queue once per assign call; capacity and load mutate as you place tasks, so eligibility is re-evaluated per task.",
   "Estimated finish, not travel alone, is the ranking key — a nearby but loaded picker may finish later; load is only the tie-break.",
   "Keep per-picker load counters and a task record with state queued/assigned/done/cancelled so complete/cancel adjust counters exactly once."
  ],
  "editorial": "Data structures: dict picker -> {zone, capacity, load, shift_end}; dict task -> record with state and assignee; submission sequence counter; request ledger. Invariants: picker load equals sum of items of its assigned tasks and never exceeds capacity; a task is assigned to at most one picker; done/cancelled tasks hold no capacity. Complexity: sorting O(T log T) plus O(T*P) eligibility scanning; note that indexing pickers by zone prunes unreachable ones, and a heap does not directly work because the key depends on the task's zone and deadline. Boundaries: finish exactly at deadline or shift_end is allowed; items exactly filling remaining capacity is allowed. Mini example: per_item=10; pickers p1 zone A cap 10 shift_end 10000, p2 zone B cap 10 shift_end 10000; travel A->A=0, B->A=300. Tasks t1 zone A items 6 prio 1 deadline 1000, t2 zone A items 6 prio 2 deadline 1000, both submitted at 0. assign(0): t2 first (higher priority): p1 finish=60, p2 finish=360, so t2->p1 (load 6). t1: p1 has 4 capacity left < 6, so t1->p2 with finish 360 <= 1000. Result [(t2,p1),(t1,p2)]. complete(t2,100) drops p1 load to 0; a repeat complete(t2,101) still returns True and changes nothing.",
  "followups": [
   "Pickers move: after completing a task a picker is in that task's zone. What breaks in your estimates?",
   "Priorities starve low-priority tasks forever. Design aging that keeps deadlines feasible."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-470",
  "company": "amazon",
  "title": "Delivery-locker reservations with size fit and expiry",
  "role": "Software Development Engineer",
  "topic": "Coding systems",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 50,
  "prompt": "Implement `LockerBank(lockers, hold_seconds, pickup_window, max_active_per_user)` where `lockers` maps locker_id to size \"S\", \"M\", or \"L\" (S < M < L). API: `reserve(request_id, user_id, size, now) -> reservation_id or None`, `mark_deposited(reservation_id, now) -> bool`, `collect(reservation_id, now) -> bool`, `cancel(reservation_id, now) -> bool`, and `free_count(size, now) -> int`. Reserving picks the smallest sufficient free locker (exact size preferred, then larger), tie-broken by locker_id ascending, and holds it until now + hold_seconds; at now >= that expiry a not-yet-deposited reservation lapses and the locker becomes free. `mark_deposited` succeeds only while the reservation is live and not yet deposited, and sets a pickup deadline of now + pickup_window; if that deadline passes uncollected the parcel is overdue but the locker stays occupied (and still counts against the user's quota) until collected. `collect` frees the locker and is idempotent (repeat True; unknown id False; collecting before deposit returns False). `cancel` frees a live, not-yet-deposited reservation and is idempotent in the same way. A user may have at most max_active_per_user active reservations (reserved, deposited, or overdue); exceeding it returns None. Reservation ids are \"r1\", \"r2\", ... for successes only. Replaying `reserve` with the same request_id and identical arguments returns the original reservation_id even if it has since expired, without reserving again; same request_id with different arguments returns None. Every method first applies expirations as of its `now`. State complexity and invariants. Spec pins: free_count(size, now) counts free lockers of exactly that size. mark_deposited repeat returns False. cancel returns True only for a live undeposited reservation or a repeat cancel of an already-cancelled one; cancel of a deposited/collected/expired/unknown reservation returns False. collect of a cancelled/expired/unknown reservation returns False. A failed reserve does not consume its request_id. State transitions are irreversible if `now` moves backwards. A deposited parcel is overdue when now >= pickup deadline, but collect remains allowed.",
  "hints": [
   "Keep free lockers in per-size sorted sets so smallest-sufficient is: check exact size, then the next size up.",
   "An expiry heap of (expiry, reservation_id, version) lets each call lazily release lapsed holds; version stamps ignore stale entries after deposit/cancel.",
   "Quota counts states, not just reservations: overdue parcels still occupy a locker and a quota slot."
  ],
  "editorial": "Data structures: per-size sorted set (or heap with lazy deletion) of free locker ids; dict reservation -> {user, locker, state, expiry/deadline}; expiry heap with version stamps; per-user active count; request ledger. Invariants: a locker is in exactly one of free-set or held-by-one-reservation; active count per user equals their reservations in reserved/deposited/overdue states and never exceeds the quota at creation. Reserve/collect/cancel are O(log n); expiry processing is amortised O(log n) per lapsed reservation. Boundaries: deposit at exactly the hold expiry fails (the hold lapsed at that instant); collect at exactly the pickup deadline succeeds; the parcel is overdue from that instant (spec pin) but collect is allowed any time after deposit. Mini example: lockers {L1:S, L2:M, L3:M}, hold=100, pickup=1000, quota=2. reserve(q1,u1,S,0) -> r1 in L1; reserve(q2,u1,S,0) -> r2 in L2 (smallest sufficient, L2 before L3); reserve(q3,u1,M,0) -> None (quota). mark_deposited(r1,50) True, pickup deadline 1050. At now=100 r2 lapses, so free_count(M,100)=2 (L2, L3) while free_count(S,100)=0. collect(r1,2000) -> True despite being overdue, freeing L1; collect(r1,2001) -> True again.",
  "followups": [
   "Lockers are spread across sites and users prefer the nearest site with a fit. Extend the ranking.",
   "How do you prevent reservation squatting (reserve, let lapse, re-reserve) from starving others?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-471",
  "company": "amazon",
  "title": "Sponsored-ads auction with budgets, caps and second pricing",
  "role": "Software Development Engineer, Ads",
  "topic": "Coding systems",
  "difficulty": "Hard",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 60,
  "prompt": "Implement `AdAuction(slots, reserve_cents)` for sponsored placements. API: `add_campaign(campaign_id, advertiser_id, budget_cents, daily_impression_cap)`, `run_auction(request_id, auction_id, now, bids) -> list[(campaign_id, payment_cents)]`, and `spent(campaign_id) -> int`. Each bid is (campaign_id, bid_cents, quality) with quality a positive float; unknown campaigns and non-positive bids are ignored. Rank score = bid_cents * quality. Eligibility: a campaign may win only if its remaining budget >= its bid_cents (checked against the bid, not the eventual payment) and it has won fewer than daily_impression_cap auctions in the current UTC day, where day = now // 86400 and the cap resets when the day changes. Select up to `slots` winners greedily by (score desc, bid_cents desc, campaign_id asc), at most one slot per advertiser. Each winner pays second-price style: payment = min(bid_cents, max(reserve_cents + 1, floor(next_score / own_quality) + 1)), where next_score is the score of the highest-ranked eligible bid that did not win a slot because slots ran out or its advertiser already won (if none, the reserve floor applies, so payment = reserve_cents + 1). Winners are charged immediately and their daily impression count increments. Idempotency: replaying run_auction with the same auction_id returns the original result with no further charges, regardless of the bids passed the second time; request_id is accepted for symmetry but auction_id is the dedup key. Budgets never reset. Give complexity in bids B and explain your rounding choices. Spec pins: add_campaign returns False for an existing campaign_id or negative budget/cap and changes nothing; spent(unknown campaign) is 0. If a campaign bids multiple times in one auction, only its highest-ranked bid (score, then bid) is considered. A bid is eligible only if bid_cents > reserve_cents, and payment = min(bid_cents, max(reserve_cents + 1, floor(next_score / own_quality) + 1)), so the reserve is a real floor even when a low loser sets next_score. The same first eligible loser sets next_score for every winner (this is the specified simplification, not slot-by-slot pricing). Daily impression counts are stored per (campaign, day), so out-of-order `now` cannot reset a cap. slots <= 0 returns [] and is ledgered under its auction_id.",
  "hints": [
   "Filter eligibility before ranking, but remember ineligible bids must not set the price either.",
   "The price-setting 'next' bid is the first eligible loser in ranked order — including one skipped only because its advertiser already won.",
   "Store per-campaign impression counts keyed by day; a lazily reset single counter breaks if `now` moves backwards across midnight."
  ],
  "editorial": "Data structures: dict campaign -> {advertiser, budget, spent, cap, day, impressions}; dict auction_id -> result for idempotent replay. Invariants: spent <= budget always (eligibility required remaining >= bid >= payment); impressions_today <= cap within a day; at most one winner per advertiser per auction. Complexity O(B log B) for the sort, O(B) selection. Boundaries: remaining budget exactly equal to bid is eligible; the impression that reaches the cap is allowed, the next is not; an auction at now exactly on a day boundary belongs to the new day. Rounding: floor(...) + 1 makes the winner pay the smallest whole cent that still beats the next score; cap at bid handles quality > 1 cases where the formula could exceed the bid. Mini example: slots=1, reserve=10; campaigns c1 (adv A, budget 10000, cap 100), c2 (adv B, budget 10000, cap 100). Bids: c1 bid 200 quality 1.0 (score 200), c2 bid 150 quality 1.2 (score 180). c1 wins, pays floor(180/1.0)+1 = 181. Replaying the same auction_id returns [(c1,181)] and spent(c1) stays 181. If c2's advertiser were also A, c2 would still set the price as first eligible loser even though it could never win alongside c1. Store impression counts per (campaign, day) rather than a lazily reset counter, so out-of-order `now` across midnight cannot reset a cap.",
  "followups": [
   "Quality scores are re-estimated hourly and can change between bid and charge. What do you snapshot?",
   "Advertisers split one campaign into many to dodge the per-advertiser slot limit. How do you detect it?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "amazon-472",
  "company": "amazon",
  "title": "Yard trailer parking with check-in forfeiture",
  "role": "Software Development Engineer",
  "topic": "Coding systems",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 55,
  "prompt": "Implement `YardParking(slots, max_dwell_seconds, early_grace, late_grace)` where `slots` maps slot_id to max trailer length. API: `reserve(request_id, truck_id, length, start, end, now) -> reservation_id or None`, `check_in(reservation_id, now) -> bool`, `check_out(reservation_id, now) -> bool`, `cancel(reservation_id, now) -> bool`, and `available(length, start, end, now) -> list[slot_id]`. Reservations occupy half-open [start, end); reject when end <= start, end - start > max_dwell_seconds, start < now, no slot fits the length, or the truck already has a reservation overlapping [start, end) (one truck, one place at a time). Choose the smallest sufficient slot that is free for the whole interval, tie-broken by slot_id. `check_in` succeeds only for a live reservation with start - early_grace <= now <= start + late_grace (both inclusive); checking in twice returns True. If now > start + late_grace and the truck never checked in, the reservation is forfeited: the slot is freed from that moment (the remaining interval can be re-booked) and check_in returns False. `check_out` after check-in frees the slot immediately, truncating the reservation so the tail interval becomes bookable; it is idempotent. `cancel` before start frees the slot; cancelling at or after start without check-in counts as a no-show forfeiture and returns False; repeat cancel of an already-cancelled reservation returns True. reserve is idempotent per request_id with identical arguments. `available` lists fitting slots free for [start, end), sorted by (slot length, slot_id), applying forfeitures as of now first. State complexity and how you represent truncated/forfeited intervals. Spec pins: check_out returns True only after check-in (repeat check-out True; check-out before check-in or unknown False). cancel of a checked-in reservation returns False (use check_out), including an early check-in before start. Repeat cancel after a no-show forfeiture returns False (the strike stands); repeat cancel of a cancelled reservation returns True. check_in after cancel/check-out/forfeiture returns False; check_in before the early window returns False and leaves the reservation live. Replaying a successful reserve after cancellation/forfeiture returns the original reservation_id without rebooking; a failed reserve does not consume its request_id. available with end <= start or length <= 0 returns []. Once forfeiture is observed, the reservation no longer blocks any interval.",
  "hints": [
   "A reservation's effective interval shrinks on early check-out or forfeiture; store effective_end separately from booked end.",
   "Per-slot sorted interval lists with neighbour checks handle overlap; smallest-sufficient scans slots in length order.",
   "Forfeiture is lazy: when any call arrives with now past start + late_grace, an unchecked reservation stops blocking."
  ],
  "editorial": "Data structures: slots sorted by (length, slot_id); per-slot sorted list of (start, effective_end, reservation_id); dict reservation -> record with state booked/checked_in/done/cancelled/forfeited; per-truck interval list for the one-place rule; request ledger. Invariants: effective intervals on a slot never overlap; effective_end <= booked end, with equality until check-out/forfeiture truncates it; a truck's live reservations never overlap. Reserve is O(S log n) over S slots in the worst case (length order prunes too-small slots); overlap checks are bisect neighbour checks. Boundaries: check-in at exactly start - early_grace or start + late_grace succeeds; dwell exactly max_dwell_seconds is allowed; touching reservations [a,b) and [b,c) coexist. Mini example: slots {P1:10, P2:20}, max_dwell=10000, early=100, late=200. reserve(q1,truck1,8,1000,2000,0) -> r1 in P1 (smallest fit). reserve(q2,truck2,8,1500,2500,0) -> r2 in P2 (P1 busy). check_in(r1,900) -> True (exactly early bound). check_out(r1,1600) truncates P1, so reserve(q3,truck3,8,1600,2000,1600) fits P1. If instead truck2 never arrives, at now=1201 r2 is forfeited and P2's [1500,2500) tail becomes bookable from 1201 onward.",
  "followups": [
   "Trailers sometimes overstay past end. Design overstay handling that does not cascade into chaos.",
   "Slots have features (reefer plugs, shade). Extend smallest-sufficient to multi-attribute fit."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "netflix-473",
  "company": "netflix",
  "title": "Continue-watching ranking from cross-device watch history",
  "role": "Software Engineer",
  "topic": "Coding systems",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 55,
  "prompt": "Implement `WatchHistory(finish_fraction=0.95, finish_remaining_seconds=60, stale_seconds=90*86400)`. API: `record(request_id, user_id, title_id, position, duration, ts) -> bool`, `continue_watching(user_id, now, limit) -> list[title_id]`, and `remove(user_id, title_id) -> bool`. Events arrive from many devices and may be out of order: an event with ts earlier than the stored last_ts for that (user, title) is ignored (return False); an event with ts equal to last_ts keeps the larger position; duration must be > 0 and 0 <= position <= duration, else reject. Replaying the same request_id with identical arguments returns True without changing state. A title is finished when position/duration >= finish_fraction or duration - position <= finish_remaining_seconds; finished titles leave the row but are remembered with their finish ts, and a later event (ts greater than finish ts) with position/duration < 0.10 starts a fresh watch, while a later event at higher progress is treated as a stray sync and ignored. `continue_watching` considers unfinished titles with progress >= 0.02 or position >= 120 seconds, excludes titles whose age now - last_ts > stale_seconds (exactly stale_seconds is kept), and ranks by score = exp(-age_hours/72) + 0.25 * progress descending, tie-broken by last_ts descending then title_id ascending, returning at most limit titles. `remove` deletes the row entry (but not the finished record) and returns whether an entry existed. State complexity per operation and how you avoid rescanning a user's whole history on every record. Spec pins: at equal ts, the event with the larger position wins as a whole record (position and duration); equal position keeps the stored record. A restart event (progress < 0.10 after finishing) that also satisfies the finished rule for a very short title finishes again immediately. Ignored stray-sync events do not update last_ts. remove on a finished title returns False; remove on an unfinished title returns True and retains a last_ts tombstone, so older/equal-ts events stay ignored and only a strictly later event recreates the entry. Only successful records are ledgered by request_id; the same request_id with different arguments returns False. continue_watching excludes titles with last_ts > now and returns [] for limit <= 0.",
  "hints": [
   "One record per (user, title): latest ts wins, so cross-device dedup is just an upsert with a ts guard.",
   "Finished is a state, not a deletion — you need finish_ts to distinguish a rewatch restart from a late sync event.",
   "Ranking needs a sort of the user's unfinished titles; bound it with a heap of size limit when history is large."
  ],
  "editorial": "Data structures: dict (user,title) -> {position, duration, last_ts, finished_ts or None}; per-user dict of titles; request ledger. Invariants: at most one entry per (user,title); last_ts never decreases; finished entries never appear in the row. Record is O(1); continue_watching filters and scores the user's entries O(H log limit) with a bounded heap for H history entries — precomputing scores is impossible since decay depends on now. Boundaries: progress exactly 0.95 finishes; remaining exactly 60s finishes; age exactly stale_seconds is kept; an event at ts == finish_ts does not restart (needs strictly later). Mini example: record(r1,u,T1,1800,3600,1000) progress 0.5; record(r2,u,T2,2700,3600,1000) progress 0.75; record(r3,u,T1,900,3600,900) ignored (older ts). At now=1000 both ages are 0, scores T1=1+0.125=1.125, T2=1+0.1875=1.1875, so continue_watching(u,1000,10)=[T2,T1]. record(r4,u,T2,3500,3600,2000): remaining 100 > 60 but fraction 0.972 >= 0.95, so T2 finishes and the row becomes [T1]. record(r5,u,T2,100,3600,3000) restarts T2 at progress 0.028, back in the row.",
  "followups": [
   "Profiles share an account and kids' titles must not leak into the adult row. Where does profile scoping live?",
   "Score parameters are tuned by experiment. How do you version ranking without breaking in-flight sessions?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "netflix-474",
  "company": "netflix",
  "title": "Offline download quota across account and devices",
  "role": "Software Engineer",
  "topic": "Coding systems",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 50,
  "prompt": "Implement `DownloadManager(account_limit, device_limit, device_bytes, expiry_seconds, max_devices_per_title)`. API: `download(request_id, account_id, device_id, title_id, size_bytes, now) -> download_id or None`, `renew(download_id, now) -> bool`, `delete(download_id, now) -> bool`, and `active(account_id, now) -> list[download_id]`. A download is active on [created, created + expiry_seconds); at now >= expiry it is inactive and frees all quota it held. Downloading the same title on the same device while active returns the existing download_id (no double quota); the same title on another device is a separate download but a title may be active on at most max_devices_per_title devices per account. Quotas, all checked against active downloads only: at most account_limit per account, at most device_limit per device, and sum of size_bytes per device <= device_bytes. Reject with None if any quota would be exceeded or size_bytes <= 0. `renew` succeeds only while the download is still active (now < expiry) and sets expiry = now + expiry_seconds; renewing an expired or unknown download returns False. `delete` frees quota immediately and is idempotent (repeat True, unknown False). Replaying `download` with the same request_id and identical arguments returns the original download_id even if it has since expired or been deleted, without re-downloading. `active` returns the account's active download ids sorted by (expiry, title_id, device_id), applying expirations as of now first. Download ids are \"d1\", \"d2\", ... for new downloads only. State invariants and complexity, including how expiry is processed without a background timer. Spec pins: device quotas are keyed by device_id alone (device ids are globally unique). Downloading an already-active (account, device, title) returns the existing id even if size_bytes differs, and ledgers the new request_id to that id. A failed download does not consume its request_id. delete returns True for any known download_id (active, expired or already deleted) and False only for unknown ids. Expiry is irreversible if `now` moves backwards. active ties break by download_id after (expiry, title_id, device_id).",
  "hints": [
   "Counters (account, device, device bytes, title-device count) must mirror the active set; adjust them in one place on create/expire/delete.",
   "An expiry heap with version stamps handles lazy expiry and renewals: stale heap entries are skipped by version mismatch.",
   "Same title + same device is a natural idempotency key separate from request_id replay."
  ],
  "editorial": "Data structures: dict download_id -> record {account, device, title, size, expiry, state, version}; index (account,device,title) -> download_id for active downloads; counters per account, per device (count and bytes), per (account,title) device count; expiry heap (expiry, download_id, version); request ledger. Invariants: counters equal aggregates over active downloads; an expired/deleted download holds no quota and is absent from the index. All operations O(log n) amortised; active() is O(k log k) for k returned. Boundaries: at now == expiry the download is gone, so renew at exactly expiry fails and a fresh download of the same title creates a new id; filling device_bytes exactly is allowed. Mini example: account_limit=3, device_limit=2, device_bytes=1000, expiry=100, max_devices_per_title=2. download(q1,acc,phone,T1,400,0) -> d1; download(q2,acc,phone,T1,400,10) -> d1 again; download(q3,acc,tablet,T1,400,10) -> d2; download(q4,acc,phone,T2,700,10) -> None (phone bytes 400+700 > 1000); download(q5,acc,phone,T2,600,10) -> d3 (bytes exactly 1000, account now 3). At now=100 d1 expires (created 0), so active(acc,100) = [d2, d3] sorted by expiry 110, 110 then title.",
  "followups": [
   "Licences can be revoked by the studio mid-download. How does revocation interact with quota and renewals?",
   "A device is lost and replaced. Design quota transfer without letting users exceed limits during the move."
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "netflix-475",
  "company": "netflix",
  "title": "Recommendation slate with dedup, caps and cooldown",
  "role": "ML Engineer, Recommendations",
  "topic": "Coding systems",
  "difficulty": "Hard",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 60,
  "prompt": "Implement `SlateBuilder(slate_size, max_per_genre, max_per_franchise, cooldown_seconds)`. API: `build(request_id, user_id, now, candidates) -> list[title_id]` and `mark_seen(user_id, title_id)`. Each candidate is a dict with title_id, score (float), genre, franchise (may be None), release_ts, and expires_ts (may be None). Filtering: drop candidates the user has seen, with release_ts > now, with expires_ts is not None and expires_ts <= now, and titles shown to this user in a previous slate with now - shown_ts < cooldown_seconds (exactly cooldown_seconds ago is allowed again). Dedup repeated title_ids keeping the highest score (tie: earliest expires_ts, treating None as infinity). Selection is greedy by (score desc, title_id asc) in three passes: pass 1 enforces both genre and franchise caps (franchise None is uncapped); if the slate is not full, pass 2 relaxes the genre cap only; pass 3 relaxes the franchise cap too. Within each pass, candidates are considered in the same ranked order and skipped if already selected or violating that pass's caps. Building a slate records shown_ts = now for every selected title. Idempotency: replaying build with the same request_id and identical arguments returns the cached slate without refreshing shown_ts; the same request_id with different arguments returns the cached slate as well but must not record impressions. `mark_seen` is idempotent. State complexity in candidates C and explain why greedy passes beat a single sort with caps. Spec pins: the request ledger is keyed by (user_id, request_id), so another user reusing a request_id gets their own slate. Filtering (seen/release/expiry/cooldown) happens before dedup, so a live lower-scored copy of a title survives an expired higher-scored copy; dedup ties beyond score/expires keep the earliest candidate in the input list. Pass 3 relaxes both caps. Candidates with non-finite scores are dropped. mark_seen returns None.",
  "hints": [
   "Dedup before ranking: one entry per title, keeping the best-scoring copy, or caps get double-counted.",
   "Three passes over one ranked list is O(C) after the sort; each pass only adds, never removes.",
   "Cooldown and seen are per-user state consulted at filter time; shown_ts updates only on a fresh build."
  ],
  "editorial": "Data structures: per-user seen set and shown_ts dict; request ledger mapping request_id -> (payload fingerprint, slate). Build: filter O(C), dedup via dict O(C), sort O(C log C), three greedy passes O(C) with genre/franchise counters. Invariants: slate has distinct titles; pass-1 selections respect both caps, and caps are only ever relaxed in the documented order, so a genre-cap violation in the final slate means pass 1 could not fill the slate without one (franchise caps may still have excluded genre-legal candidates in pass 1); shown_ts is written exactly once per fresh build. Boundaries: expires_ts == now is already gone; release_ts == now is available; shown exactly cooldown_seconds ago is eligible again. Why passes: a single capped greedy pass can leave slots empty while eligible-but-capped titles exist; relaxing in stages fills the slate while violating the least important constraint first. Mini example: slate_size=3, max_per_genre=1, max_per_franchise=1, cooldown=1000. Candidates at now=5000: A score 9 genre drama franchise F1, B score 8 drama F2, C score 7 comedy F1, D score 6 comedy None. Pass 1 picks A (drama,F1), skips B (genre), skips C (franchise and genre free but F1 capped), picks D -> [A,D]. Pass 2 (genre relaxed, franchise enforced) picks B -> [A,D,B]. A second fresh build at now=5500 excludes A, B, D (cooldown) and returns [C] only.",
  "followups": [
   "Scores come from several models on different scales. Where does calibration belong in this pipeline?",
   "You must guarantee one title from a promoted collection without tanking relevance. How do you slot it in?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "netflix-476",
  "company": "netflix",
  "title": "Edge CDN cache with TTL and LFU eviction",
  "role": "Software Engineer, Open Connect",
  "topic": "Coding systems",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 55,
  "prompt": "Implement `EdgeCache(capacity_bytes, ttl_seconds)`. API: `put(request_id, key, size_bytes, now) -> bool`, `get(key, now) -> bool` (True on hit), `delete(key, now) -> bool`, and `stats() -> (hits, misses, bytes_used, entries)`. An entry stored at t is live on [t, t + ttl_seconds); a get at now >= t + ttl_seconds is a miss and removes the entry. `put` of a new key evicts other entries until the new entry fits within capacity_bytes; eviction order is least-frequently-used first: lowest access_count, then oldest last_access, then key ascending. access_count starts at 0 on put and increments on each get hit; last_access updates on put and on hits. Putting an existing live key updates its size (evicting others if it grew), resets its TTL from now, keeps its access_count, and counts as an access for last_access. A put with size_bytes > capacity_bytes or size_bytes <= 0 returns False and changes nothing (including not evicting). Replaying put with the same request_id and identical arguments returns the original result without resetting TTL or counts. `delete` returns True if a live entry was removed, False otherwise, and is safe to repeat. Expired entries must never be returned by get and must not count in stats bytes/entries after any operation at or past their expiry; eviction should prefer removing expired entries before live ones regardless of frequency. State complexity per operation and your data-structure choice for LFU order with updates. Spec pins: putting an existing but expired key is a fresh entry (access_count resets to 0). Replaying a request_id with different arguments returns False and changes nothing; a failed put (oversize/non-positive) is ledgered, so its replay returns False. All entries expired at `now` are swept before any eviction. Updating a live key does not increment access_count (only last_access). stats() reflects expirations as of the most recent operation's `now`, since it takes no clock.",
  "hints": [
   "LFU with tie-breaks is a total order on (count, last_access, key); a lazy heap with version stamps gives eviction candidates in order.",
   "Expiry is checked on access and swept before eviction, so dead entries never push out live ones.",
   "Updating an existing key is a size delta problem: free the difference by evicting others, never the key itself."
  ],
  "editorial": "Data structures: dict key -> {size, stored_ts, count, last_access, version}; lazy heap of (count, last_access, key, version) pushed on every access/update; expiry heap (expiry, key, version); bytes_used counter; request ledger. Invariants: bytes_used equals sum of live entry sizes and never exceeds capacity after a successful put; heap entries with stale versions are ignored. Put/get are O(log n) amortised (each eviction/expiry is paid once); stats is O(1) after sweeping expirations as of the last seen now — note stats takes no now, so it reflects the most recent operation's clock. Boundaries: get at exactly stored+ttl misses; an entry exactly filling capacity fits; eviction ties on count and last_access break by key so behaviour is deterministic in tests. Mini example: capacity=100, ttl=1000. put(q1,A,60,0), put(q2,B,40,0) fills 100. get(A,10) hit (A count 1), get(B,20) hit (B count 1), get(A,30) hit (A count 2). put(q3,C,50,40): need 50 free; evict B first (count 1 < A's 2) freeing 40, still short, evict A freeing 60; C stored, bytes_used=50. get(B,50) misses. If instead no gets happened, B (last_access 0, key B) vs A (0, A): A evicts first on key order.",
  "followups": [
   "Popularity shifts hourly; pure LFU keeps yesterday's hits forever. Add aging without O(n) sweeps.",
   "Thousands of edge nodes must agree on eviction-ish behaviour. What consistency do you actually need?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "uber-477",
  "company": "uber",
  "title": "Ride dispatch assignment with requeue on driver cancel",
  "role": "Software Engineer, Marketplace",
  "topic": "Coding systems",
  "difficulty": "Hard",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 60,
  "prompt": "Implement `Dispatch(max_pickup_seconds)`. API: `add_driver(driver_id, zone, available_from)`, `request_ride(request_id, rider_id, pickup_zone, now, max_wait_seconds) -> ride_id or None`, `assign(now, travel) -> list[(ride_id, driver_id)]`, `driver_cancel(ride_id, now) -> bool`, `complete(ride_id, dropoff_zone, now) -> bool`, and `cancel_ride(ride_id, now) -> bool`. `travel` maps (driver_zone, pickup_zone) to ETA seconds; missing pair means unreachable. Rides queue FIFO by (request_ts, ride_id). A queued ride expires when now >= request_ts + max_wait_seconds and is dropped during assign. `assign` walks the queue in order; for each ride it picks among drivers who are idle, available_from <= now, and ETA <= max_pickup_seconds (inclusive) the best by (ETA asc, rating desc, idle_since asc, driver_id asc), where rating is supplied as the fourth add_driver argument and idle_since is when the driver last became idle. Assigned drivers leave the idle pool immediately within the same call. A rider may have only one active (queued or assigned) ride; a second request returns None. request_ride is idempotent per request_id with identical arguments. `driver_cancel` on an assigned ride returns the rider to the queue with their original request_ts (priority preserved, expiry still measured from the original request) and marks the driver offline (never assignable again); it returns False for queued/unknown rides. `complete` makes the driver idle in dropoff_zone with idle_since = now and available_from = now. `cancel_ride` removes a queued ride, or frees the driver (idle in their current zone) if assigned; repeat cancels return True, unknown False. Ride ids are \"r1\", \"r2\", ... State complexity for Q queued rides and D drivers and discuss greedy versus optimal matching. Spec pins: add_driver(driver_id, zone, available_from, rating) with rating required; re-adding an existing driver returns False. A driver's initial idle_since is available_from. max_wait_seconds <= 0 rejects the request (None). Queued-ride expiry is processed at the start of assign and request_ride. driver_cancel when the ride has already passed its expiry drops the ride (driver still goes offline, returns True). complete returns True only for an assigned ride or a repeat complete of a done ride; cancel_ride on a done/expired ride returns False. Cancelling an assigned ride idles the driver in their pre-assignment zone with idle_since = available_from = now. Queue order ties break by numeric ride sequence, not lexical ride_id (r2 before r10). A failed request_ride does not consume its request_id; replaying a successful one after the ride ends returns the original ride_id.",
  "hints": [
   "Greedy per-ride in FIFO order is the spec; optimal bipartite matching is a follow-up, not a silent upgrade.",
   "Requeue preserves original request_ts, so expiry and fairness both anchor to the first request, not the cancel time.",
   "Bucket idle drivers by zone so ETA lookups only scan reachable zones."
  ],
  "editorial": "Data structures: ride dict with state queued/assigned/done/cancelled/expired and original request_ts; queue ordered by (request_ts, ride_id); driver dict {zone, available_from, rating, idle_since, state idle/assigned/offline}; active-ride-per-rider index; request ledger. Invariants: a driver has at most one assigned ride; a rider has at most one active ride; offline drivers are never assigned. Assign is O(Q*D) naively, pruned by zone buckets; expiry is checked as rides are visited. Boundaries: ETA exactly max_pickup_seconds is assignable; a ride at exactly request_ts + max_wait is expired; available_from == now is idle. Greedy FIFO favours waiting riders and is explainable, but can strand a later rider whose only driver was taken by an earlier rider with alternatives — name that trade-off. Mini example: max_pickup=600; drivers d1 zone A rating 4.9 idle since 0, d2 zone B rating 5.0 idle since 0, both available_from 0; travel A->A=120, B->A=300. request_ride(q1,rider1,A,0,900) -> r1; request_ride(q2,rider2,A,10,900) -> r2. assign(20): r1 takes d1 (ETA 120 beats 300 despite lower rating), r2 takes d2 -> [(r1,d1),(r2,d2)]. driver_cancel(r1,100) requeues r1 with request_ts 0 and takes d1 offline; complete(r2,A,400) idles d2 in A; assign(400) gives r1->d2 with ETA 120, provided 400 < 0+900.",
  "followups": [
   "Batching window: holding rides 5 seconds to optimise matching. What do you gain and who pays?",
   "Drivers cherry-pick by cancelling long pickups. What state do you track to discourage it?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "uber-478",
  "company": "uber",
  "title": "Surge pricing state with sliding window and smoothing",
  "role": "ML Engineer, Marketplace",
  "topic": "Coding systems",
  "difficulty": "Hard",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 60,
  "prompt": "Implement `SurgeEngine(window_seconds, update_interval=60, max_step=0.3, cap=3.0)`. API: `record_demand(request_id, zone, ts) -> bool`, `driver_online(driver_id, zone, ts)`, `driver_offline(driver_id, ts)`, `heartbeat(driver_id, zone, ts)`, and `multiplier(zone, now) -> float`. Demand counts distinct request_ids with ts in the half-open window (now - window_seconds, now]: an event exactly window_seconds old is excluded, one at exactly now is included; duplicate request_ids are ignored (return False), and events arriving with ts in the future relative to a later query are simply not counted until now reaches them. Supply counts drivers currently online in the zone whose last heartbeat (or online time) is within (now - window_seconds, now]; a driver who heartbeats in a new zone moves there; offline drivers never count; going online twice without offline is a no-op that keeps the original online time but updates zone/heartbeat. Target multiplier from ratio = demand / max(supply, 1): ratio <= 1 -> 1.0; <= 1.5 -> 1.2; <= 2 -> 1.5; <= 3 -> 2.0; <= 5 -> 2.5; otherwise cap. If supply is 0 and demand is 0 the target is 1.0. Smoothing: each zone remembers (current_multiplier, last_update_ts), starting at 1.0. A multiplier query recomputes only if now - last_update_ts >= update_interval; when it recomputes, current moves toward target by at most max_step and last_update_ts = now; otherwise the cached value is returned. Round the returned value to 2 decimals. State complexity per operation and how demand events are pruned. Spec pins: a zone's first multiplier query always recomputes (last_update_ts starts unset) and steps from 1.0. Queries with now earlier than last_update_ts return the cached value. heartbeat only updates an online driver (unknown/offline drivers: ignored, returns False); driver_online/driver_offline/heartbeat return True when they change or refresh state. Demand dedup is global by request_id; ids are forgotten once their event is pruned, so reusing an id with a fresh timestamp after pruning counts as new. The stored multiplier is unrounded; only the returned value is rounded to 2 decimals. multiplier for an unknown zone creates its state and returns 1.0 subject to smoothing.",
  "hints": [
   "Demand is a sliding-window count: per-zone deque of timestamps plus a request_id set for dedup, pruned from the left.",
   "Supply is a set with freshness: count online drivers in the zone whose heartbeat is inside the window.",
   "Smoothing state lives per zone; queries inside update_interval are pure reads of the cached multiplier."
  ],
  "editorial": "Data structures: per-zone deque of demand timestamps (kept sorted by insertion; out-of-order ts within the window need insertion care — either accept and sort lazily or bucket by second), global seen request_id set, driver dict {zone, online, last_heartbeat}, per-zone supply sets, per-zone (multiplier, last_update). Invariants: demand count equals distinct request_ids in (now-window, now]; multiplier stays within [1.0, cap] and changes by at most max_step per recomputation and at most once per update_interval. Record is O(1) amortised for non-decreasing ts with pruning, but an out-of-order ts needs sorted insertion into the per-zone demand structure (O(n) list insert or a balanced tree/bucketed counts); multiplier is O(supply in zone) unless heartbeat freshness is maintained with a heap. Boundaries: event at exactly now-window excluded, at now included; ratio exactly 1.5 gives 1.2 (tiers are <=); query at exactly last_update + update_interval recomputes. Mini example: window=300. Zone Z: 10 demand events at ts=1000, 4 drivers online with heartbeats at 1000. multiplier(Z,1000): demand 10, supply 4, ratio 2.5 -> target 2.0, but smoothing from 1.0 moves at most 0.3 -> 1.3. multiplier(Z,1030) returns cached 1.3. multiplier(Z,1060) recomputes (60s elapsed): window (760,1060] still contains all events, target 2.0, current -> 1.6. At now=1300 the demand events are exactly 300 old, excluded, and heartbeats are stale, so demand=0, supply=0, target 1.0, current steps down to 1.3.",
  "followups": [
   "Riders wait out surge and demand collapses when it drops. How do you avoid oscillation?",
   "Zones are hexagons; surge leaks across borders. How do neighbouring zones share state?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "uber-479",
  "company": "uber",
  "title": "Airport curb pickup slots with no-show strikes",
  "role": "Software Engineer",
  "topic": "Coding systems",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 55,
  "prompt": "Implement `PickupCurb(slots, early_grace, late_grace, strike_limit=3, strike_window=7*86400, ban_seconds=86400)` where `slots` is a list of slot_ids. API: `reserve(request_id, driver_id, start, end, now) -> reservation_id or None`, `check_in(reservation_id, now) -> bool`, `depart(reservation_id, now) -> bool`, `cancel(reservation_id, now) -> bool`, and `is_banned(driver_id, now) -> bool`. Reservations occupy half-open [start, end) on one slot; choose the free slot with smallest slot_id. Reject when end <= start, start < now, no slot is free for the whole interval, the driver already has a reservation overlapping [start, end), or the driver is currently banned. `check_in` succeeds when start - early_grace <= now <= start + late_grace (inclusive), repeat check-in returns True. If now > start + late_grace without check-in, the reservation is a no-show: the slot frees from that moment and the driver records a strike timestamped start + late_grace. `cancel` before start frees the slot with no strike; cancel at or after start without check-in is treated as a no-show (strike, returns False). `depart` after check-in frees the slot immediately, truncating the interval; idempotent. When a driver's strikes within (now - strike_window, now] reach strike_limit, they are banned until the strike that triggered the ban plus ban_seconds; is_banned reflects that, and banned drivers' existing future reservations are kept but they cannot make new ones. reserve is idempotent per request_id with identical arguments. Every method applies no-show processing as of its now before acting. State complexity and invariants. Spec pins: banned drivers may still check in to existing reservations; the ban blocks only new reserves. Cancel after check-in returns False (use depart), including early check-in before start. depart before check-in or unknown returns False; repeat depart returns True. check_in after cancel/depart/no-show returns False. Replaying a successful reserve after no-show/cancel returns the original reservation_id without a new strike; a failed reserve does not consume its request_id. Each strike that brings the in-window count to at least strike_limit sets ban_until = max(ban_until, strike_ts + ban_seconds), so a later strike after a ban expires can re-ban. No-show processing uses strike_ts = start + late_grace even when first observed much later, so a ban may already have expired by the observing call.",
  "hints": [
   "Strikes are a sliding window over timestamps: a per-driver deque pruned to (now - strike_window, now].",
   "No-show processing is lazy and must run before availability checks, or dead reservations block slots.",
   "Ban expiry is derived from the triggering strike, so store ban_until explicitly when the limit is hit."
  ],
  "editorial": "Data structures: per-slot sorted interval lists with effective_end for truncation/forfeiture; reservation dict with state; per-driver interval list, strike deque, ban_until; request ledger. Invariants: effective intervals per slot never overlap; a strike is recorded exactly once per no-show reservation (state transition guards it); ban_until is set only when the in-window strike count reaches the limit. Reserve scans slots O(S log n); strike checks are amortised O(1) with deque pruning. Boundaries: check-in at exactly start + late_grace succeeds, one second later is a no-show; a strike exactly strike_window old falls out of the window; ban lifts at now == ban_until. Mini example: slots [S1], early=60, late=120. reserve(q1,d1,1000,1600,0) -> r1 on S1; reserve(q2,d2,1200,1800,0) -> None (slot busy). check_in(r1,940) -> True (exactly early bound); depart(r1,1300) frees S1 early, so reserve(q3,d2,1300,1800,1300) succeeds. Separately, if d1 no-shows three reservations with strike times 1120, 200000, 400000 (all within 7 days), the third strike bans d1 until 400000 + 86400; reserve attempts before that return None, at exactly ban_until they succeed again.",
  "followups": [
   "Flights land late and windows shift. How do you re-time reservations without breaking slot invariants?",
   "Fleets reserve in bulk under many driver ids. How do you keep the strike system meaningful?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "uber-480",
  "company": "uber",
  "title": "Driver quest progress with late-trip grace and one-time reward",
  "role": "Software Engineer, Incentives",
  "topic": "Coding systems",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025–2026",
  "minutes": 55,
  "prompt": "Implement `QuestEngine(grace_seconds=86400)`. API: `create_quest(quest_id, target_trips, start, end, reward_cents, min_rating=3)`, `enroll(request_id, driver_id, quest_id, now) -> bool`, `record_trip(request_id, trip_id, driver_id, completed_ts, rating, now) -> bool`, `progress(driver_id, quest_id, now) -> (count, target, status)`, and `claim_reward(driver_id, quest_id, now) -> (amount_cents, already_claimed)`. A quest window is [start, end): trips completed exactly at start count, exactly at end do not. Enrollment is allowed only while start <= now < end, once per driver per quest; re-enrolling returns True without resetting progress, and enroll is idempotent per request_id. `record_trip` counts a trip toward every quest the driver is enrolled in whose window contains completed_ts, provided rating >= that quest's min_rating and the trip is recorded by end + grace_seconds (now <= end + grace_seconds, inclusive); later recordings are ignored for that quest. trip_id is globally unique: recording the same trip_id again returns False and never double-counts, even with different arguments. Trips completed before enrollment still count if inside the window (enrollment is not retroactively disqualifying) — but only trips recorded after enrollment are evaluated, so state that clearly. Status is \"active\" before completion, \"completed\" once count >= target_trips (completion moment is the `now` of the recording that reached the target), and \"expired\" when now > end + grace_seconds without completion; progress for a non-enrolled driver returns (0, target, \"not_enrolled\"). `claim_reward` pays reward_cents exactly once: first claim after completion returns (reward_cents, False), repeats return (reward_cents, True), and claims before completion return (0, False). State complexity and invariants. Spec pins: create_quest returns False for a duplicate quest_id, target_trips <= 0, end <= start, or reward_cents < 0. Re-enrolling an already-enrolled driver returns True even after the window ends. record_trip returns True for a first-seen trip_id whether or not it counted toward any quest, and False only for a duplicate trip_id or an invalid rating (ratings are 1..5; an invalid rating does not consume the trip_id); its request_id is not a dedup key. progress for an unknown quest returns (0, 0, \"not_enrolled\"); claim_reward for unknown/not-enrolled returns (0, False). A completed quest stays \"completed\" after end + grace and its reward remains claimable. Count may exceed target_trips.",
  "hints": [
   "Trip dedup is global by trip_id, but counting is per (driver, quest): one trip can advance several quests.",
   "Completion is an event at record time, not completed_ts — late-recorded trips complete the quest when they arrive.",
   "Keep per-enrollment count and claimed flag; status is derived from count, now, and window plus grace."
  ],
  "editorial": "Data structures: quest dict; enrollment dict (driver, quest) -> {count, completed_at, claimed}; global seen trip_id set; per-driver enrollment list so record_trip only scans that driver's quests; request ledger for enroll. Invariants: count equals distinct counted trip_ids for that enrollment; reward is paid at most once (claimed flag flips atomically with the first successful claim); a trip_id is processed at most once globally. record_trip is O(quests enrolled by driver); progress/claim O(1). Boundaries: completed_ts == start counts, == end does not; rating exactly min_rating counts; recording at exactly end + grace_seconds counts, one second later does not; status flips to expired only after end + grace, so late trips can still complete during grace. Mini example: quest Q target 3, window [1000, 2000), reward 5000, min_rating 3, grace 86400. enroll(q1,d1,Q,1000) True. record_trip(t1,trip1,d1,1000,5,1100) counts (at start); record_trip(t2,trip2,d1,1500,2,1600) does not (rating); record_trip(t3,trip3,d1,1999,4,5000) counts (recorded late but within grace); record_trip(t4,trip1,d1,1000,5,5100) False (duplicate trip). progress -> (2,3,\"active\"). record_trip(t5,trip4,d1,1800,5,5200) reaches 3 -> completed at 5200; claim_reward -> (5000, False), again -> (5000, True).",
  "followups": [
   "Quests overlap and a trip counting everywhere feels too generous. Design exclusivity rules.",
   "Fraudulent trips are voided days later, after reward claim. How do you claw back fairly?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 }
];
