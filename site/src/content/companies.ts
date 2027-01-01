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
  "recency": "2024\u20132026",
  "minutes": 25,
  "prompt": "A fraud model reports 99.1% accuracy on 2M daily transactions where fraud is 0.2%. The team wants to auto-block its top 5,000 scores. What do you compute before agreeing, and what threshold policy do you propose?",
  "hints": [
   "Accuracy is dominated by the majority class. Start from capacity: 5,000 reviews/blocks per day.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Compute precision@5000, recall at that capacity, expected loss prevented vs good users blocked, and calibration in the top score decile. Propose threshold by expected cost, with a review band below auto-block and guardrails on false-positive rate by segment. Accuracy never enters the decision.",
  "followups": [
   "What changes if fraud prevalence doubles during a sale?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2024\u20132026",
  "minutes": 45,
  "prompt": "Design ranking for a video home feed: 50M candidates, 200ms budget, watch time is the stated goal. Scope your answer to labels, retrieval, ranking features and evaluation \u2014 and name where watch time misleads.",
  "hints": [
   "Business metric \u2192 labels/bias \u2192 retrieval \u2192 ranking \u2192 offline/online eval.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Retrieval (two-tower + ANN, recall@k) then ranker with position-bias correction; labels as multi-task (click, watch, satisfaction survey) to avoid clickbait optimum; offline NDCG + interleaving, online A/B with retention guardrail. Watch time rewards outrage and autoplay traps.",
  "followups": [
   "How do you handle a brand-new creator with no history?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2025\u20132026",
  "minutes": 35,
  "prompt": "Implement scaled dot-product multi-head attention in NumPy for x of shape (2, 16, 64), 4 heads, with a causal mask. State every intermediate shape and why the scale factor is sqrt(d_k).",
  "hints": [
   "Split heads before transposing; mask before softmax, not after.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Q,K,V projections \u2192 reshape (2,4,16,16) \u2192 scores (2,4,16,16)/sqrt(16) \u2192 add -inf mask \u2192 softmax rows \u2192 weighted V \u2192 concat \u2192 output projection. Scaling keeps softmax gradients alive as d_k grows.",
  "followups": [
   "What breaks numerically if you mask after softmax?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2024\u20132026",
  "minutes": 45,
  "prompt": "Design 'places near you' recommendations: sparse check-ins, strong distance decay, new city launch next month. Cover objective, candidate generation, features, loss and evaluation.",
  "hints": [
   "Distance is a feature and a bias. Separate retrieval radius from ranking score.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Objective: visits, not taps. Candidates by geo-index + popularity + social graph; features distance, category affinity, freshness, open-now; listwise/pairwise loss with position-bias handling; offline recall@k + NDCG by city slice, online A/B on visit rate with diversity guardrail. Cold city: popularity + category priors, explore slots.",
  "followups": [
   "How do you detect the model just learned 'closest wins'?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2024\u20132026",
  "minutes": 35,
  "prompt": "A classifier flags harmful posts. Prevalence 0.05%, reviewers can see 20k/day, a missed viral post costs far more than a wrong removal \u2014 but wrong removals of journalists are a PR incident. Design loss, threshold and evaluation.",
  "hints": [
   "Two error types, two different costs, two different populations.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Cost-sensitive thresholding with separate bands: auto-remove only very high precision slice, review queue ranked by expected harm (score \u00d7 reach velocity), appeal path. Evaluate precision@capacity, recall on viral subset, slice metrics for news accounts; calibrate scores so thresholds mean probabilities.",
  "followups": [
   "How do adversarial users probing the threshold change your design?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2024\u20132026",
  "minutes": 40,
  "prompt": "Implement top-k frequent items from a stream with bounded memory, then AUC from raw scores and labels including ties. Explain complexity and the tie rule.",
  "hints": [
   "Heap of size k; AUC is a ranking probability \u2014 ties count half.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Counter + heap O(n log k); AUC via Mann-Whitney: P(score_pos > score_neg) + 0.5\u00b7P(equal), computed by sorted ranks with average ranks for ties. State streaming approximation error if memory is truly bounded (count-min sketch).",
  "followups": [
   "Why is AUC insensitive to calibration, and when does that hurt?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2023\u20132024",
  "minutes": 25,
  "prompt": "Tabular churn, 40k rows, 60 features, many categoricals. A gradient-boosted tree beats logistic regression offline by 0.03 AUC. When do you still ship logistic, and what do you check first?",
  "hints": [
   "Interrogate the offline win before defending either model.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Check leakage (post-churn features), time-based split, calibration, slice performance, latency/interpretability needs, and drift sensitivity. Ship logistic if the tree's gain is leakage or unstable across time folds, or if coefficients are needed for intervention. Otherwise ship tree with calibration + monitoring.",
  "followups": [
   "Derive why L2 shrinks coefficients but rarely zeroes them.",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2023\u20132024",
  "minutes": 25,
  "prompt": "Your network uses dropout 0.5 and batch norm. Validation is strong, production scores shifted after deployment with batch size 1. Diagnose both mechanisms and the fix.",
  "hints": [
   "Dropout and batch norm behave differently in train vs eval \u2014 and batch norm depends on batch statistics.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Dropout must be off (scaled) at inference; batch norm must use running statistics, not batch-1 statistics. Production shift suggests eval mode not set or running stats stale under drift. Fix: model.eval(), freeze BN, monitor activation stats, consider layer/group norm for small-batch serving.",
  "followups": [
   "Why does input scaling change optimisation, not just numerics?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2024\u20132026",
  "minutes": 35,
  "prompt": "A fulfilment model can cut cost 4% but adds 0.8 days delivery for 6% of orders. Formulate the decision: objective, constraints, validation in production, and how you present the trade-off.",
  "hints": [
   "One scalar objective hides who pays. Make the frontier explicit.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Multi-objective: minimise cost subject to delivery-promise constraint per segment; show Pareto frontier, not one point. Validate with geo-split experiment, guardrails on late rate and cancellations, shadow mode first. Present decision as priced trade-off: \u20b9 saved per late order, by segment.",
  "followups": [
   "What if the 6% are your highest-value customers?",
   "What would you do with half the time and a simpler baseline?"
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
   "Second derivative of softplus form is p(1-p) \u2265 0.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "L(z)=log(1+e^z)-yz; L'=\u03c3(z)-y; L''=\u03c3(z)(1-\u03c3(z))\u22650, so convex in z. Composition with a nonlinear network destroys convexity in parameters \u2014 guarantees about global optimum vanish, but the per-example loss geometry still gives clean gradients.",
  "followups": [
   "Where does label smoothing change the optimum?",
   "What would you do with half the time and a simpler baseline?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "microsoft-11",
  "company": "microsoft",
  "title": "Code the precision\u2013recall curve",
  "role": "Data Scientist",
  "topic": "ML coding",
  "difficulty": "Medium",
  "type": "ML coding",
  "recency": "2025",
  "minutes": 30,
  "prompt": "Without sklearn, compute precision and recall at every distinct threshold for scores/labels, then average precision. Handle ties correctly and state complexity.",
  "hints": [
   "Sort once, sweep thresholds, update TP/FP incrementally; ties move together.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Sort descending O(n log n); group equal scores before updating counts; precision=TP/(TP+FP), recall=TP/P; AP = \u03a3 (R_n-R_{n-1})P_n. Ties handled as one threshold step or AP is inflated.",
  "followups": [
   "When is PR-AUC more honest than ROC-AUC?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2024\u20132026",
  "minutes": 35,
  "prompt": "A feature shows +2.1% clicks, p=0.03, after the team peeked daily for 9 days, ran 14 metrics, and assignment logs show 52/48 split. Give your launch verdict and the analysis you redo.",
  "hints": [
   "Peeking, multiplicity and SRM \u2014 each alone can manufacture p=0.03.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Verdict: do not launch on this. SRM (52/48) signals assignment/logging bug \u2014 investigate first. Peeking inflates false positives; use sequential boundaries or fixed horizon. 14 metrics need a pre-declared primary + correction. Re-run clean with CUPED variance reduction and guardrails.",
  "followups": [
   "How much power did the test actually have for a 1% effect?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2025\u20132026",
  "minutes": 35,
  "prompt": "Homepage ranker improves offline NDCG 1.8% but A/B shows flat viewing and slightly worse retention in new members. List hypotheses in order and the cuts you run.",
  "hints": [
   "Offline logs carry position bias and the old policy's choices.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Hypotheses: position/selection bias in training labels, objective mismatch (click vs satisfaction), novelty effect, new-member cold-start slice harm, feedback loop narrowing catalogue. Cuts: IPS-weighted offline eval, slice by tenure, long-term retention metric, exploration bucket comparison.",
  "followups": [
   "What exploration policy keeps future training data honest?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2025\u20132026",
  "minutes": 35,
  "prompt": "Count title plays in a stream too large to store, answer 'plays in last hour' approximately, and bound your error. Then say when exact counting is actually required.",
  "hints": [
   "Sliding window buckets or count-min sketch; error bound is the answer.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Bucketed counters (minute buckets, expire old) exact within bucket granularity, or count-min sketch with width/depth from \u03b5,\u03b4. State overcount-only property. Exact needed for billing/royalties \u2014 approximate for ranking features.",
  "followups": [
   "How do late-arriving events break the bucket scheme?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2025\u20132026",
  "minutes": 30,
  "prompt": "Why divide attention scores by sqrt(d_k)? Then estimate LoRA trainable parameters and optimizer memory for adapting a 7B model, rank 16, on q and v projections only.",
  "hints": [
   "Variance of dot product grows with d_k; LoRA params are 2\u00b7r\u00b7d per matrix.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Dot product of d_k unit-variance terms has variance d_k; scaling restores unit variance so softmax doesn't saturate. LoRA: per layer 2 matrices \u00d7 2\u00b716\u00b74096 \u2248 262k, \u00d732 layers \u2248 8.4M params; Adam states ~16 bytes/param trainable vs full fine-tune 7B\u00d716B=112GB. Base weights frozen, still stored.",
  "followups": [
   "When does LoRA rank become the bottleneck?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2024\u20132026",
  "minutes": 45,
  "prompt": "Design ETA prediction: GPS pings, traffic, driver behaviour. Cover features without leakage, training labels, serving latency, drift monitoring and safe frequent updates.",
  "hints": [
   "Label is realised trip time; features must exist at prediction time.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Features: route segments, time, weather, historical speeds with strict as-of timestamps. Labels from completed trips, censoring handled. Serving: precomputed segment speeds + light model, p95 budget. Monitor input drift, residual by city/hour, calibration of ETA quantiles; canary updates with rollback.",
  "followups": [
   "How does surge pricing contaminate ETA training data?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2024\u20132026",
  "minutes": 35,
  "prompt": "You A/B test a driver incentive by randomising drivers. Treated drivers take trips control drivers would have taken. Design an experiment whose estimate you would defend.",
  "hints": [
   "Interference: units compete for the same riders.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Randomise by geo-zone \u00d7 time blocks (switchback) or cluster randomisation; measure marketplace-level outcomes (completed trips, rider wait, driver earnings distribution), washout between switches, variance from cluster count not trip count.",
  "followups": [
   "What does SUTVA violation do to your standard errors?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2025\u20132026",
  "minutes": 35,
  "prompt": "Implement logistic regression with L2 in NumPy: stable sigmoid, gradient, standardisation, and a convergence check. Then explain calibration of its output.",
  "hints": [
   "Stable sigmoid branches on sign of z; gradient is X\u1d40(p-y)/n + \u03bbw.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Standardise features (fit on train only), stable sigmoid, full-batch or SGD with decaying lr, check gradient norm / loss plateau. Output is a probability only if model is well-specified and calibrated \u2014 verify with reliability bins, fix with Platt/isotonic.",
  "followups": [
   "Why exclude the intercept from L2 penalty?",
   "What would you do with half the time and a simpler baseline?"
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
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Candidates: geo + popularity + personalised embedding retrieval. Objective multi-task: booking probability, revenue, host fairness/diversity constraints; price-bias correction since expensive homes convert differently. Offline: booking-weighted NDCG with position bias correction; online: bookings + host earnings spread guardrail.",
  "followups": [
   "How do you explore new listings without hurting conversion?",
   "What would you do with half the time and a simpler baseline?"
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
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Treat self-declaration as noisy label; train on verified + weak supervision, evaluate only on verified with sampling weights, audit label noise by segment. Features from photos/amenities/reviews text. Report precision at operating threshold with confidence intervals from the small verified set.",
  "followups": [
   "What is PU learning and does it fit here?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2024\u20132026",
  "minutes": 35,
  "prompt": "Offline AUC 0.91, online 0.74 from day one. No code change in the model. Walk your skew-hunting checklist in order.",
  "hints": [
   "Same model, different data path. Compare distributions feature by feature.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Check feature freshness/defaults at serving, join keys, timezone/unit mismatches, categorical encoding versions, null handling, label definition drift, population shift (offline filtered, online all traffic). Log serving features and replay offline; the diff localises the bug.",
  "followups": [
   "Which single log would you add first?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2025\u20132026",
  "minutes": 30,
  "prompt": "Estimate KV-cache memory for a 32-layer model, hidden 4096, 32 heads, context 8192, batch 16, fp16. Then decide: halve batch, quantise cache to int8, or use grouped-query attention with 8 KV heads?",
  "hints": [
   "Cache = 2 (K,V) \u00d7 layers \u00d7 batch \u00d7 seq \u00d7 kv_dim \u00d7 bytes.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "2\u00d732\u00d716\u00d78192\u00d74096\u00d72B \u2248 68.7GB. GQA 8/32 KV heads cuts to ~17GB with small quality cost; int8 halves again with dequant overhead; halving batch halves throughput headroom. Prefer GQA + int8 cache, measure quality on eval set.",
  "followups": [
   "How does paged attention change fragmentation, not total bytes?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2025\u20132026",
  "minutes": 35,
  "prompt": "Loss plateaus 20% above a previous run at same scale. Data pipeline unchanged on paper. Give your debugging order: what you plot, bisect, and ablate first.",
  "hints": [
   "Bisect by reproducing the old run's first 100 steps exactly.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Compare configs diff, data order/seed, LR schedule and warmup, gradient norms per layer, activation stats, loss on a fixed held-out batch, precision (bf16 vs fp32 master weights), mask/padding bugs. Ablate one change at a time from the known-good checkpoint.",
  "followups": [
   "What signature separates LR-too-high from data corruption?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2025\u20132026",
  "minutes": 35,
  "prompt": "Design an eval for a coding agent that vendors cannot trivially game, covering contamination, grader design, variance and reporting.",
  "hints": [
   "If the grader is public and static, it becomes the training set.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Private rotating tasks, execution-based tests plus held-out variants, contamination checks (canary strings, n-gram overlap), multiple seeds with confidence intervals, cost/latency reported beside score, human audit sample of passes. Publish methodology, not items.",
  "followups": [
   "How do you detect a model trained on your eval?",
   "What would you do with half the time and a simpler baseline?"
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
  "prompt": "Design an LLM inference API: streaming, batching, queueing, GPU utilisation, fairness between customers, and overload behaviour. Capacity maths first.",
  "hints": [
   "Throughput vs latency is a queueing decision before it is a model decision.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Estimate tokens/sec/GPU, continuous batching, prefix caching, admission control with per-customer quotas, priority queues with aging, shed load with honest 429s, stream first token fast. Measure p95 TTFT and tokens/sec separately; autoscale on queue depth not CPU.",
  "followups": [
   "Where does batching hurt tail latency most?",
   "What would you do with half the time and a simpler baseline?"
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
  "prompt": "Build a ledger supporting deposits, withdrawals, transfers and balance-at-time queries, then extend to concurrent transfers without negative balances. Clean code, tests as you go.",
  "hints": [
   "Invariants first: money conserved, balances never negative, history immutable.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Append-only entries, idempotency keys, atomic transfer as paired entries, balance-at-time via prefix sums/binary search, locking or serialisable transactions for concurrency, property tests for conservation.",
  "followups": [
   "How do you make retries safe after a timeout?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2025\u20132026",
  "minutes": 35,
  "prompt": "A model passes your refusal eval 98% but red-teamers find a jailbreak family. Design the reporting and release decision process.",
  "hints": [
   "A point estimate without an attack budget is marketing.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Report pass rate by attack family with sample sizes and CIs, attacker effort budget, severity weighting, regression suite from every found jailbreak, staged release with monitoring and rollback criteria pre-committed. Decision memo separates measured risk from residual unknown.",
  "followups": [
   "What would make you block release despite 98%?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2025\u20132026",
  "minutes": 40,
  "prompt": "Personalise an on-device feature with a 50MB model budget, no raw user data leaving the phone. Cover model choice, updates, privacy and evaluation.",
  "hints": [
   "Constraints are the design: memory, battery, privacy.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Distilled/quantised small model, on-device embeddings updated locally, federated or aggregate-only telemetry with differential privacy, evaluation via on-device A/B buckets reporting aggregates. Fallback to popularity when confidence low.",
  "followups": [
   "What breaks if the model updates weekly but users update monthly?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2025\u20132026",
  "minutes": 25,
  "prompt": "Explain TF-IDF, then when embeddings beat it for search and when they lose. Include a hybrid design and evaluation.",
  "hints": [
   "Exact-match terms (names, codes) are where embeddings lose.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "TF-IDF: term frequency \u00d7 inverse document frequency, sparse exact match. Embeddings: semantic recall, synonymy. Hybrid reciprocal-rank fusion; evaluate recall@k and MRR on judged queries, slice by query type (navigational vs exploratory).",
  "followups": [
   "Why does IDF use a logarithm?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2025\u20132026",
  "minutes": 30,
  "prompt": "Design evaluation for an on-device note summariser: faithfulness, omission, privacy of eval data, and a ship bar.",
  "hints": [
   "Faithfulness and coverage trade off; measure both.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Claim-level entailment checks against source, omission rate on key points, human rating sample with inter-rater agreement, synthetic + consented eval sets only. Ship bar pre-set per metric with worst-slice reporting, not averages alone.",
  "followups": [
   "How do you eval without collecting users' notes?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2024\u20132025",
  "minutes": 20,
  "prompt": "In five minutes: when does Adam beat SGD, when does SGD generalise better, and what does weight decay do differently in AdamW?",
  "hints": [
   "Adaptive per-parameter steps vs noise structure of SGD.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Adam: per-coordinate scaling helps sparse/ill-conditioned gradients, fast early progress. SGD+momentum often better final generalisation in vision. AdamW decouples decay from adaptive scaling so regularisation is uniform. Answer with conditions, not slogans.",
  "followups": [
   "Why does Adam need bias correction early?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2024\u20132026",
  "minutes": 45,
  "prompt": "Design feed ranking where new users have no history and new posts have no engagement. Cover objective, features, exploration and integrity guardrails.",
  "hints": [
   "Cold start on both sides; engagement objective invites clickbait.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Objective: meaningful interactions + dwell + survey satisfaction, demote clickbait via post-click signals. Cold user: onboarding topics, popularity by segment, explore slots. Cold post: content embeddings, author priors, staged exposure. Integrity classifiers as hard filters before ranking.",
  "followups": [
   "How do you measure long-term value vs session clicks?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2024\u20132026",
  "minutes": 25,
  "prompt": "Logistic regression training loss goes NaN after 200 steps. Features include income (0\u201310^7) and one-hot city. Diagnose in order and fix.",
  "hints": [
   "Scale first, then learning rate, then label/feature bugs.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Unstandardised income \u2192 huge logits \u2192 overflow in naive sigmoid/exp; use stable loss (log-sum-exp), standardise, lower LR, gradient clipping, check label leakage/duplicated rows, class weights. Plot loss and gradient norm per step.",
  "followups": [
   "Why is log-loss with logits more stable than with probabilities?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2025\u20132026",
  "minutes": 45,
  "prompt": "Given a playlist's first tracks, recommend continuations. Cover candidate generation, sequence features, objective, and evaluation beyond accuracy.",
  "hints": [
   "Co-occurrence, audio content and sequence order all matter.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Candidates: item-item co-occurrence, embedding ANN, artist/genre pools. Ranker with sequence context (last tracks weighted), diversity and artist-cap constraints. Offline: recall@k on held-out continuations; online: saves, skips, session length. Skip is a strong negative signal.",
  "followups": [
   "How do you avoid recommending the same artist ten times?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2025\u20132026",
  "minutes": 30,
  "prompt": "Write SQL for per-variant users, conversion, revenue per user and guardrail crash rate from events and assignments tables, handling users assigned twice.",
  "hints": [
   "Assignment integrity first: first assignment wins, or the experiment is broken.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Dedupe assignments by first timestamp, join events in experiment window, aggregate per user then per variant (not per event) for correct variance, ratio metrics via user-level sums. Window functions/CTEs, explicit timezone.",
  "followups": [
   "Why is per-event aggregation wrong for significance?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2025\u20132026",
  "minutes": 35,
  "prompt": "Loosely defined take-home: define playlist success, explore data, propose one product change and the experiment to test it. Structure your presentation.",
  "hints": [
   "Define the metric before touching the data.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Success = saves + repeat listens + follower growth, not streams alone. Segment by creator type/genre, find leading indicators, propose change (e.g. cover/title prompts), design A/B with primary/guardrail metrics and power estimate. Present decisions and limitations, not chart dumps.",
  "followups": [
   "What confound makes popular playlists look 'better made'?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2022\u20132026",
  "minutes": 30,
  "prompt": "Derive binary cross-entropy from Bernoulli likelihood, add L2 as a Gaussian prior (MAP), and explain calibration and hard negatives in the same breath.",
  "hints": [
   "MLE: maximise product; log turns it into BCE. Prior adds the penalty.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "p(y|x)=\u03c3(z)^y(1-\u03c3(z))^(1-y); negative log-likelihood = BCE. Gaussian prior on w adds \u03bb||w||\u00b2 (MAP). Well-specified logistic outputs calibrated probabilities; hard-negative mining focuses capacity on boundary cases but distorts prevalence \u2014 recalibrate after.",
  "followups": [
   "Where does Bayes' rule enter discriminative training?",
   "What would you do with half the time and a simpler baseline?"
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
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Time-based split, leakage audit, missingness indicators, target encoding with CV, gradient boosting baseline vs logistic, PR-AUC + precision@review-capacity, threshold by cost. Skip deep learning and exhaustive tuning; narrate trade-offs, leave a reproducible pipeline.",
  "followups": [
   "What do you do in the last 15 minutes?",
   "What would you do with half the time and a simpler baseline?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "flipkart-39",
  "company": "flipkart",
  "title": "Cold-start EMI credit risk",
  "role": "Data Scientist",
  "topic": "Case",
  "difficulty": "Hard",
  "type": "Case",
  "recency": "2024\u20132026",
  "minutes": 35,
  "prompt": "Score EMI credit risk for users with no credit history using commerce behaviour. Cover features, labels, bias, rejection inference and launch policy.",
  "hints": [
   "No history is the segment, not missing data.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Features: tenure, order frequency/returns, payment method success, address stability. Labels from approved cohort only \u2014 rejection inference problem; use bureau overlap sample or reject-inference weighting cautiously. Start with low limits, learn from repayment, fairness audit by segment, manual review band.",
  "followups": [
   "Why is training only on approved users biased?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2025\u20132026",
  "minutes": 30,
  "prompt": "Write SQL: for each city, top 5 restaurants by 30-day repeat-order rate among users with \u22652 orders, minimum 500 users. Window functions expected.",
  "hints": [
   "Define cohort, denominator and minimum support before ranking.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "CTE user-restaurant first order, repeat flag within 30 days, aggregate rate with HAVING count\u2265500, ROW_NUMBER() OVER (PARTITION BY city ORDER BY rate DESC), filter \u22645. State timezone and cancelled-order handling.",
  "followups": [
   "How does Simpson's paradox appear across cities?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2025\u20132026",
  "minutes": 30,
  "prompt": "Build ETA features for food delivery: prep time, rider assignment, traffic, weather. Which features leak, and how do you validate honestly?",
  "hints": [
   "Anything known only after delivery is leakage.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Leak: actual prep completion, rider's realised route, final assignment if reassigned. Use as-of features at order time, historical prep-time distributions by restaurant-hour. Validate time-split by week, error by distance band, quantile loss for promise time.",
  "followups": [
   "Why predict a quantile, not the mean ETA?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2025\u20132026",
  "minutes": 35,
  "prompt": "Dinner peak: demand exceeds partners in 3 zones. Design allocation/incentive policy and the experiment to evaluate it without starving one zone.",
  "hints": [
   "Optimise marketplace outcome, not one zone's fill rate.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Forecast demand by zone-hour, repositioning incentives priced by marginal value, fairness floor per zone, switchback experiment by zone-time. Metrics: completed orders, wait p90, partner earnings variance, cancellation rate.",
  "followups": [
   "When does a bigger incentive reduce total completions?",
   "What would you do with half the time and a simpler baseline?"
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
  "recency": "2022\u20132026",
  "minutes": 35,
  "prompt": "Recommend dishes to a user opening the app at 8pm: history, location, dietary constraints, restaurant availability. Cover cold start and evaluation.",
  "hints": [
   "Hard constraints first (dietary, open, deliverable), then ranking.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Candidate filter by constraints/geo, rank by taste embeddings + popularity + prep time; cold user: segment popularity + onboarding; cold dish: content features + explore slot. Evaluate order completion and repeat rate, not clicks; retrain cadence with drift checks.",
  "followups": [
   "Why can CTR optimisation reduce orders?",
   "What would you do with half the time and a simpler baseline?"
  ],
  "frequency": "Reported pattern",
  "confidence": "Medium"
 },
 {
  "id": "zomato-44",
  "company": "zomato",
  "title": "Word2Vec, then bagging vs boosting",
  "role": "Data Scientist",
  "topic": "Fundamentals",
  "difficulty": "Medium",
  "type": "Fundamentals",
  "recency": "2022",
  "minutes": 25,
  "prompt": "Explain how Word2Vec learns embeddings, then contrast bagging and boosting with bias-variance reasoning and a case for each.",
  "hints": [
   "Negative sampling turns co-occurrence into classification.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Skip-gram predicts context, negative sampling makes it tractable; embeddings capture co-occurrence geometry. Bagging: parallel, variance reduction, deep trees. Boosting: sequential, bias reduction, shallow trees, sensitive to noise/label errors. Choose by data size, noise, latency.",
  "followups": [
   "Why does boosting overfit label noise faster?",
   "What would you do with half the time and a simpler baseline?"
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
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Multi-task objective: P(click)\u00d7P(order|click)\u00d7expected value, position-bias correction, query-intent slices. Offline: order-weighted NDCG; online A/B primary orders/session, guardrails AOV and cancellation. Investigate clickbait listings gaming photos/titles.",
  "followups": [
   "What label delay problem hits order-based training?",
   "What would you do with half the time and a simpler baseline?"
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
  "prompt": "Payment fraud 0.1% of transactions. Model flags 2% for review; precision 8%, recall 70%. Should you tighten or loosen? Answer with costs.",
  "hints": [
   "Convert percentages to counts and rupees before deciding.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Per 100k txns: 100 fraud, 2,000 flags, 70 caught, 1,930 false alarms. Decision by cost ratio: fraud loss vs review cost + good-user friction. Rank by expected loss (score\u00d7amount), review top capacity, auto-approve low band, step-up auth middle band.",
  "followups": [
   "How does amount change the optimal threshold per transaction?",
   "What would you do with half the time and a simpler baseline?"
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
  "prompt": "Payment success rate falls 3 points overnight. Model unchanged. Walk diagnosis: data, banks, traffic mix, instrumentation \u2014 in order, with the cut that proves each.",
  "hints": [
   "Mix shift can fake a model failure. Segment before concluding.",
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Check instrumentation/logging change, bank/issuer downtime, traffic mix shift (new merchant, payment method mix), feature pipeline freshness, then model scores distribution. Simpson check: within-segment rates stable + mix changed = composition effect. Communicate with timeline and owner per hypothesis.",
  "followups": [
   "What single chart do you send leadership first?",
   "What would you do with half the time and a simpler baseline?"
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
   "Name the metric, the constraint and the failure mode before naming a model.",
   "End with evaluation: offline check, online experiment, guardrail."
  ],
  "editorial": "Randomise by user (or merchant cluster if merchant-level effect), analyse user-level aggregates, cluster-robust errors, stratify by merchant size, pre-declare primary metric success rate and guardrail fraud. Power from user count and intra-cluster correlation, not transaction count.",
  "followups": [
   "When is merchant-level randomisation unavoidable?",
   "What would you do with half the time and a simpler baseline?"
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
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Accuracy hides the rare class. Rank by expected harm, set threshold from review capacity, report recall at capacity, precision in auto-alert band and missed-hazard rate by slice; reserve exploration reviews to estimate false negatives.",
 "followups": [
  "How do you estimate hazards the model never surfaced?",
  "What counterexample would break your explanation?"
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
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Model cells as graph nodes, edge cost time+risk. Dijkstra/A* with admissible heuristic; BFS only unweighted. Replan on risk updates, invalidate cache by map version and bound staleness; test unreachable and equal-cost paths.",
 "followups": [
  "What if risk estimates are probabilities, not costs?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
 "prompt": "Two almost identical features predict clicks. Derive how L1 and L2 solutions differ as penalty grows and which feature survives.",
 "hints": [
  "Draw penalty contours against loss ellipses.",
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "L2 spreads weight across correlated features due quadratic penalty; L1 diamond corners select sparse representative, choice can flip with noise. Show KKT/subgradient intuition and stability selection/bootstrap before interpreting selected feature causally.",
 "followups": [
  "Why can prediction stay stable while coefficients jump?",
  "What counterexample would break your explanation?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Two-stage retrieval (course graph, popularity, embedding ANN) then ranker predicting completion+mastery gain, diversity re-rank. Features point-in-time, cache user/course embeddings, fallback popular. Offline NDCG/recall by cold slice; online completion and retention guardrails.",
 "followups": [
  "How do you avoid recommending only easy lectures?",
  "What do you cut first under half the latency/cost budget?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Fingerprint audio/video segments, ANN candidate matching, sequence alignment verification, confidence bands: block, review, allow. Evaluate recall on transformed copies, false-positive rate on legitimate similar lectures, appeal overturn rate; adversarial test set refreshed.",
 "followups": [
  "What evidence should an uploader see in appeal?",
  "What do you cut first under half the latency/cost budget?"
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
 "prompt": "A search ranking change raises offline NDCG 4% but online clicks are flat. Diagnose position bias, label leakage and novelty effects before deciding.",
 "hints": [
  "Offline labels may encode old ranker exposure.",
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Check label definition vs click logging, train/test time split, features available at serving, position-bias correction, query-mix shift and experiment SRM. Use interleaving or unbiased logged bandit evaluation; segment head/tail queries.",
 "followups": [
  "Which single diagnostic would you run first?",
  "What evidence would reverse your decision?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Freeze data versions, compare feature distributions/nulls, point-in-time joins, duplicated entities across splits, target-derived fields. Ablate new features, time-split validation, train simple model; fix contract tests and feature lineage.",
 "followups": [
  "How do you prove leakage rather than drift?",
  "What evidence would reverse your decision?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Segment by subject/risk, require citations/retrieval for factual answers, abstain on low confidence, human-reviewed eval set, monitor wrong-answer reports. Limited rollout with predefined rollback thresholds; do not trade exam harm for engagement.",
 "followups": [
  "What hallucination rate is acceptable, and who decides?",
  "What evidence would reverse your decision?"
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
 "prompt": "Write SQL for daily experiment health: assigned users, exposure rate, SRM check inputs, primary metric and guardrail by variant, excluding bots and duplicate assignments.",
 "hints": [
  "Assignment unit and analysis unit must match.",
  "Fix grain, denominator, time window and duplicate handling before writing joins.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Dedupe first assignment, join exposures point-in-time, aggregate users not events for primary metric, compute expected split counts for SRM chi-square, bot filter versioned. Show nulls and late-arriving data handling.",
 "followups": [
  "How do late events change yesterday's readout?",
  "How do late or duplicated events change the answer?"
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
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Bucket counts by minute, deque expiries, heap/lazy deletion for top-k; exact version memory O(events in window), approximate count-min if bounded. Handle out-of-order/late events and tie stability.",
 "followups": [
  "When is approximate top-k acceptable?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Candidates from locality, groups, freshness; predict helpful reply, report risk, repeat participation. Value function weights trust outcomes minus harm, diversity/locality constraints, integrity pre-filter. Evaluate retention, successful help, reports; explore cold creators.",
 "followups": [
  "How do you measure trust without gaming it?",
  "What do you cut first under half the latency/cost budget?"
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
 "prompt": "Explain why batch norm can help optimisation yet hurt small-batch online inference. Propose alternative and test.",
 "hints": [
  "Ask which statistics are used at serving.",
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Normalisation smooths scale and allows larger LR, but train/eval statistics mismatch and batch dependence hurt small/nonstationary batches. Compare layer/group norm, frozen BN, EMA stats; slice by batch size/domain shift.",
 "followups": [
  "Why does BN interact badly with dropout sometimes?",
  "What counterexample would break your explanation?"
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
 "prompt": "A notification change raises opens 6% but lowers 28-day retention 0.4%. Design experiment readout and ship decision.",
 "hints": [
  "Short-term proxy can cannibalise long-term value.",
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Predeclare retention primary, opens diagnostic; check SRM, novelty, notification fatigue, segments by prior activity, opt-outs/uninstalls guardrails. Longer horizon or holdout; ship only if long-term value net positive.",
 "followups": [
  "How long must you wait before deciding?",
  "What evidence would reverse your decision?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Entity graph features, device/payment overlap, burst behaviour, listing text/image similarity; semi-supervised and anomaly signals, review queue by expected harm. Evaluate precision@capacity, time-to-detect, adversarial evasion; avoid guilt-by-association slices.",
 "followups": [
  "How do you avoid punishing shared households?",
  "What do you cut first under half the latency/cost budget?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Held-out tasks, canary/private-code probes, decontamination, reward for tests passed minus leakage/unsafe code, human review. Measure pass@k, regression, memorisation extraction rate; rotate evals and audit training lineage.",
 "followups": [
  "How can reward hacking hide memorisation?",
  "What evidence would reverse your decision?"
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
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Algorithm R: fill k, i-th item enters with k/i replacing uniform slot; induction gives k/n. Weighted A-Res uses key u^(1/w), keep top-k keys. Test distribution and seed reproducibility.",
 "followups": [
  "What changes with duplicate examples?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
 "prompt": "Diagnose sudden drop in group-post creation from event logs. Write funnel queries separating instrumentation, seasonality and ranking causes.",
 "hints": [
  "Find first funnel step that breaks.",
  "Fix grain, denominator, time window and duplicate handling before writing joins.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Compare eligible users→composer open→submit→publish by platform/version/country, event completeness, release markers, same weekday baseline. SQL with cohort denominators, not raw counts; check logging schema changes.",
 "followups": [
  "What if only Android drops after release?",
  "How do late or duplicated events change the answer?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Segment creator tenure, quantify long-term supply risk, propose capped rollout/exploration slots, guardrail new-creator reach. Document dissent, decision owner, rollback trigger; sacrifice short-term engagement if ecosystem health declines.",
 "followups": [
  "How much engagement loss is worth creator diversity?",
  "What evidence would reverse your decision?"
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
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Boosting often strong tabular interactions; bagging stable noisy/high-variance; NN needs data/embeddings/tuning and calibration. Use time split, PR-AUC/calibration, latency, slice stability, cost; choose simplest within uncertainty.",
 "followups": [
  "Why can AUC winner be worse for decisions?",
  "What counterexample would break your explanation?"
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
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Use log-sum-exp/stable sigmoid, gradient X^T(p-y)/n+lambda w, feature scaling, class weights alter intercept/calibration. Recalibrate Platt/isotonic on validation, report Brier/PR metrics.",
 "followups": [
  "How do you choose threshold after calibration?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
 "prompt": "Schedule warehouse picking robots to minimise makespan with precedence constraints. Choose structures and analyse worst case.",
 "hints": [
  "Precedence makes greedy order matter.",
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "DAG topological order, critical-path lower bound, list scheduling by priority; NP-hard generally, heuristics/approx. Detect cycles, update dynamically, test starvation and robot idle time.",
 "followups": [
  "When would exact optimisation be worth it?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Extract aspect-sentiment spans with citations, aggregate counts, generate only from supported spans, entailment/faithfulness eval, human audit. Refresh incremental, handle fake reviews and aspect drift.",
 "followups": [
  "How do you show disagreement among reviewers?",
  "What evidence would reverse your decision?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Retrieval lexical+ANN, ranker relevance/conversion, ads auction with relevance floor, blending constraints. Features point-in-time, cache head queries, degrade gracefully. Evaluate NDCG, conversion, ad revenue, latency/cost and user trust guardrails.",
 "followups": [
  "How do you detect sponsored cannibalisation?",
  "What do you cut first under half the latency/cost budget?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Structure claim→baseline→ablation→slices→production evidence→risk. Prioritise cheapest decisive experiment, power/sample, stopping rule. Admit unknowns and what would falsify approach.",
 "followups": [
  "Which result would make you abandon it?",
  "What evidence would reverse your decision?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Primary net value per customer: margin minus return/logistics cost, delayed returns window, segment product categories, guardrails satisfaction/repeat. Randomise user, account interference/inventory, predeclare horizon.",
 "followups": [
  "How long before returns data is mature?",
  "What evidence would reverse your decision?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Check traffic mix, feature freshness, label maturity, score calibration by segment, attack patterns. Rank review by expected loss, temporary threshold with guardrails, retrain with mature labels, monitor precision@capacity.",
 "followups": [
  "What do you change before retraining?",
  "What evidence would reverse your decision?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Compare total cost/query, latency, data residency, accuracy slices, vendor lock-in, failure fallback. Shadow test on representative traffic, contract exit/data deletion, decision reversible stages.",
 "followups": [
  "What privacy fact would veto vendor?",
  "What evidence would reverse your decision?"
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
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Broadcast distances or matmul identity, assign/update until tolerance, reinitialise empty cluster to farthest point, scale features, k-means++/seed. Complexity O(nkdT), test duplicates/outliers.",
 "followups": [
  "Why can lower inertia be worse clustering?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Permission-aware retrieval/index ACLs, chunk citations, freshness/version, generation constrained to sources, human approval workflow, audit logs. Evaluate citation faithfulness, permission leakage tests, latency/cost.",
 "followups": [
  "How do you test permission leakage?",
  "What do you cut first under half the latency/cost budget?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Cluster randomisation/stepped wedge, pre-trends, diff-in-diff/synthetic control, spillover mapping, outcome quality not just speed. Sensitivity to adoption definition and Hawthorne effects.",
 "followups": [
  "Which productivity metric can be gamed?",
  "What evidence would reverse your decision?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Prefix trie/cache, local personalisation, small ranker, context features on device, global popularity fallback. Measure acceptance, latency p95, privacy leakage; degrade to lexical when uncertain.",
 "followups": [
  "What personal data should never leave device?",
  "What do you cut first under half the latency/cost budget?"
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
 "prompt": "Using telemetry tables determine whether metric drop is client release, logging change or real behaviour. Write queries/checks.",
 "hints": [
  "Instrumentation breaks usually have sharp version boundaries.",
  "Fix grain, denominator, time window and duplicate handling before writing joins.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Segment version/platform/region, event volume per active user, schema/null rates, release timestamps, unaffected control metrics. SQL cohort denominators and change-point comparison.",
 "followups": [
  "What control metric proves logging issue?",
  "How do late or duplicated events change the answer?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Task sampling by risk, blind pairwise/absolute rubric, rater calibration, adjudication, inter-rater agreement, severity-weighted errors. Release gates by slice, regression set, drift monitoring.",
 "followups": [
  "How do you handle rater disagreement?",
  "What evidence would reverse your decision?"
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
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Inspect gradient norms by layer, LR/warmup, residual/LN placement, attention entropy/scale, activation saturation. Ablate one change at time, overfit tiny batch sanity check.",
 "followups": [
  "Why can attention become uniform?",
  "What counterexample would break your explanation?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Lead decision, effect size/CI, guardrails, what was learned, alternative next test, cost of delay. Separate hypothesis failure from team failure; document dissent and decision owner.",
 "followups": [
  "What evidence would reopen launch?",
  "What evidence would reverse your decision?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Check label maturity, prevalence by slice, calibration intercept/slope, feature drift. Recalibrate on mature recent window, validate forward in time, monitor Brier/ECE and decision threshold impact.",
 "followups": [
  "When is Platt enough vs isotonic?",
  "What evidence would reverse your decision?"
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
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Offline NDCG/recall plus calibration, coverage, diversity, novelty, popularity bias; online completion, retention, churn, member satisfaction. Slice new vs tenured, catalogue regions; guardrail against clickbait thumbnails.",
 "followups": [
  "Which metric would you sacrifice first?",
  "What counterexample would break your explanation?"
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
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Circular buckets per second/minute, aggregate window, expire old; exact timestamps memory heavy. Shard hot keys, clock skew, late events; choose bucket size from error tolerance.",
 "followups": [
  "What breaks across distributed servers?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Candidate rows/titles, multi-task play/completion/satisfaction, artwork contextual bandit, position-bias correction, diversity/business constraints. Offline replay limits, online A/B retention and completion; fallback editorial rows.",
 "followups": [
  "How do you separate title quality from thumbnail effect?",
  "What do you cut first under half the latency/cost budget?"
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
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "CSR rows indices/values, iterate nonzeros O(nnz), cache locality; CSC for column ops. Dense wins high density/BLAS, sparse overhead low density. Test empty rows, shapes, numeric types.",
 "followups": [
  "How would you parallelise skewed rows?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Long-term holdout, surrogate metrics validated against churn, sequential monitoring, segment tenure, guardrails satisfaction/cancel starts. Predeclare interim ship criteria and reversal cost.",
 "followups": [
  "When is viewing lift enough to ship?",
  "What evidence would reverse your decision?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Contextual+consented signals, on-device/cohort features, frequency caps, auction relevance floor, privacy budget/noise where appropriate. Evaluate incremental conversions, member experience, latency/cost; audit sensitive inference.",
 "followups": [
  "How do you measure incrementality?",
  "What do you cut first under half the latency/cost budget?"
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
 "prompt": "Implement rotating homepage title selector balancing predicted satisfaction, freshness and repeated exposure fatigue.",
 "hints": [
  "Fatigue is state, not static score.",
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Score decay by exposures, exploration bonus, constraints per genre/row, deterministic seed for reproducibility. Simulate member sessions, measure repeat rate/coverage; avoid starvation.",
 "followups": [
  "How do you test selector offline?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
 "prompt": "Write SQL/features to forecast weekly viewing demand by region/title age, handling launches, holidays and missing days.",
 "hints": [
  "Missing days are not zero demand automatically.",
  "Fix grain, denominator, time window and duplicate handling before writing joins.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Calendar spine, lag/rolling features point-in-time, launch/holiday flags, region hierarchy, backtest rolling origin. SQL aggregates with complete date dimension; evaluate MAPE by slice and prediction intervals.",
 "followups": [
  "How do global launches leak future info?",
  "How do late or duplicated events change the answer?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Check serving errors/latency, feature freshness, traffic mix, cache hit, model version. Rollback if guardrails breach, preserve logs, shadow compare, postmortem with blast radius and canary improvements.",
 "followups": [
  "What threshold triggers automatic rollback?",
  "What evidence would reverse your decision?"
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
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Distance/route, live traffic, time, weather, driver/restaurant prep, historical segment speeds. Point-in-time joins, freshness SLA, missing indicators; evaluate MAE by horizon/city and calibration of ETA intervals.",
 "followups": [
  "Which feature looks predictive but leaks outcome?",
  "What counterexample would break your explanation?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Forecast supply-demand gap, price elasticity, caps/communication, segment geography/time, driver incentives alternative. Experiment geo clusters, guardrails cancellation, complaints, earnings distribution.",
 "followups": [
  "How do you test fairness across neighbourhoods?",
  "What evidence would reverse your decision?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Stream ingestion, map matching, segment speed aggregates, model serving cache, stale-data fallback, p95 latency. Monitor MAE by city/horizon, GPS dropout, drift; replay incidents.",
 "followups": [
  "What if GPS stream lags 2 minutes?",
  "What do you cut first under half the latency/cost budget?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Two-stage retrieval geo/open, ranker multi-objective expected completed order value minus lateness/cancellation, supply-aware re-rank. Offline NDCG/order simulation, online conversion/ETA accuracy guardrails.",
 "followups": [
  "How does courier scarcity change ranking?",
  "What do you cut first under half the latency/cost budget?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Labels only for shown offers, features distance/pay/traffic/driver state point-in-time; inverse propensity/exploration, calibration slices. Evaluate log loss, acceptance lift, earnings and wait-time impact.",
 "followups": [
  "How do you explore without harming drivers?",
  "What evidence would reverse your decision?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Cluster/geo randomisation, buffer zones, switchback design, measure spillover, supply-demand equilibrium. Predeclare primary marketplace value, guardrails driver earnings/wait; sensitivity by cluster size.",
 "followups": [
  "When is switchback better than geo split?",
  "What evidence would reverse your decision?"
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
 "prompt": "Implement reliability bins, ECE and Brier score from predicted probabilities/labels. Handle empty bins and ties.",
 "hints": [
  "ECE without bin counts misleads.",
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Equal-width vs quantile bins, weighted absolute calibration gap, Brier decomposition intuition. Return bin counts; test perfect/constant predictions and prevalence.",
 "followups": [
  "Why can ECE hide slice miscalibration?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
 "prompt": "Write SQL for zone-hour supply-demand gap: requests, completed trips, online driver minutes, wait time and cancellation rate.",
 "hints": [
  "Driver minutes require interval clipping.",
  "Fix grain, denominator, time window and duplicate handling before writing joins.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Time bucket, zone mapping version, distinct requests/drivers, online minutes from intervals clipped to hour, percentiles. Handle timezone/DST, late events, denominator zero.",
 "followups": [
  "How do cross-zone trips count?",
  "How do late or duplicated events change the answer?"
 ],
 "frequency": "Reported pattern",
 "confidence": "Medium"
},
{
 "id": "uber-102",
 "company": "uber",
 "title": "Demand forecast for new city",
 "role": "ML Engineer",
 "topic": "Case",
 "difficulty": "Hard",
 "type": "Case",
 "recency": "2025–2026",
 "minutes": 45,
 "prompt": "Forecast demand for new city launch with no local history. Use transfer, uncertainty and launch staffing decisions.",
 "hints": [
  "Point forecast hides launch risk.",
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Similar-city priors, demographics/POI/airport/events, hierarchical Bayesian/transfer model, prediction intervals. Update rapidly with early data, staffing under asymmetric shortage cost, monitor calibration.",
 "followups": [
  "Which similar city is misleading?",
  "What evidence would reverse your decision?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Define rubric, multi-rater labels, image/text features, calibration, review bands and host feedback/appeal. Evaluate precision@review, slice by region/property type, drift in photography styles.",
 "followups": [
  "How do you avoid penalising budget listings?",
  "What evidence would reverse your decision?"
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
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Co-view/co-book sequences, content features, contrastive/two-tower, ANN index, cold content tower. Offline recall@k, online booking/search success, diversity/price/location constraints.",
 "followups": [
  "When are embeddings worse than filters?",
  "What counterexample would break your explanation?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Retrieve current policy chunks with version, cite, abstain/escalate, PII redaction, conversation state. Eval faithfulness, resolution, escalation precision, policy-change regression tests.",
 "followups": [
  "What if policies conflict by region?",
  "What do you cut first under half the latency/cost budget?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Compare candidate generation recall, logged position bias, feature skew, label delay/cancellation, query mix. Interleaving/A/B, slice by market/device; inspect top changed listings.",
 "followups": [
  "Which diagnostic distinguishes skew from bias?",
  "What evidence would reverse your decision?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Mature label window, censoring, expected loss ranking, review capacity, step-up verification bands. Precision@capacity, recall on loss, calibration by market/payment; adversarial monitoring.",
 "followups": [
  "How do you train before labels mature?",
  "What evidence would reverse your decision?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Geo index, availability filters, ranker booking probability/value, map viewport bias, cache tiles, debounce requests. Evaluate booking, search refinement, latency; fallback popularity.",
 "followups": [
  "How do you avoid empty-map frustration?",
  "What do you cut first under half the latency/cost budget?"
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
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Normalise embeddings, matrix multiply, mask self/positives, temperature softmax cross-entropy. Complexity, ANN approximation, test identical vectors and duplicate listings.",
 "followups": [
  "How do you correct sampling bias?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
 "prompt": "Write SQL for inquiry→host response→booking funnel by market, response-time bucket and host tenure, avoiding duplicate inquiries.",
 "hints": [
  "Funnel denominators must be explicit.",
  "Fix grain, denominator, time window and duplicate handling before writing joins.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "First inquiry per guest-listing-trip, response timestamp, booking attribution window, denominators per stage, market/timezone. Percentiles and censoring for unanswered inquiries.",
 "followups": [
  "How do cancelled bookings count?",
  "How do late or duplicated events change the answer?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Demand forecast, comparable listings, seasonality/events, price elasticity, host constraints, uncertainty ranges. Experiment host clusters, guardrails occupancy/revenue/complaints; explain drivers.",
 "followups": [
  "How do you avoid race-to-bottom pricing?",
  "What evidence would reverse your decision?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Predict delight/save/repeat, candidate familiar+discovery, fatigue/cooldown, context time/device. Evaluate save/skip, 28-day retention, diversity; explore with bandit guardrails.",
 "followups": [
  "When should familiar beat discovery?",
  "What evidence would reverse your decision?"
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
 "prompt": "Build daily pipeline ranking popular artists per country. Handle bots, timezone, late streams and ties.",
 "hints": [
  "Popularity definition precedes pipeline.",
  "Fix grain, denominator, time window and duplicate handling before writing joins.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Stream events dedupe, bot filters, country attribution, rolling windows, rank with ties, data quality checks. SQL/window functions, backfill idempotence, publish completeness SLA.",
 "followups": [
  "How do viral bots distort charts?",
  "How do late or duplicated events change the answer?"
 ],
 "frequency": "Reported pattern",
 "confidence": "Medium"
},
{
 "id": "spotify-114",
 "company": "spotify",
 "title": "Forecast monthly active users",
 "role": "Data Scientist",
 "topic": "Case",
 "difficulty": "Medium",
 "type": "Case",
 "recency": "2025–2026",
 "minutes": 35,
 "prompt": "Forecast MAU for next quarter with seasonality, marketing, churn and uncertainty. Present decision use.",
 "hints": [
  "MAU is stock-flow, not just time series.",
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Cohort retention/new user model, seasonality/holiday, campaign scenarios, prediction intervals, backtest. Separate forecast from target; monitor leading indicators.",
 "followups": [
  "Which assumption dominates uncertainty?",
  "What evidence would reverse your decision?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Precompute embeddings/candidates, online context ranker, cache by user/context, feature freshness, fallback popularity. Latency/cost, canary, monitoring skip/save and stale model.",
 "followups": [
  "What can be precomputed safely?",
  "What do you cut first under half the latency/cost budget?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Define retention/saves/listening per exposure, cohort by creation context, confounders follower count/genre, causal caution. Validate temporal split, creator-actionable insights, uncertainty.",
 "followups": [
  "How do you avoid survivorship bias?",
  "What evidence would reverse your decision?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Hybrid lexical/embedding retrieval, transcript chunks, ranker relevance/completion, freshness, safety filters, personalisation. Evaluate NDCG, play/completion, reformulation; cold episodes content features.",
 "followups": [
  "How do transcripts create false matches?",
  "What do you cut first under half the latency/cost budget?"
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
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "A-Res keys u^(1/w) top-k or sequential renormalisation; handle zero weights/duplicates. Complexity and reproducibility, simulation tests for inclusion probabilities.",
 "followups": [
  "Why is shuffle-then-sort by weight wrong?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Primary retained listening/saves, streams diagnostic, novelty, segment free/premium/new users, cannibalisation. Longer holdout, guardrails skips/unsubscribes; decision by long-term value.",
 "followups": [
  "How do you measure discovery quality?",
  "What evidence would reverse your decision?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Graph signals releases/labels/genre/audience overlap, anomaly detection, human review queue, split/merge provenance. Evaluate precision of corrections, downstream recsys impact, ingestion validation.",
 "followups": [
  "How do you undo a bad merge?",
  "What evidence would reverse your decision?"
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
 "prompt": "Implement byte-pair encoding training/encoding for small corpus. Handle unknown bytes, merges and round-trip tests.",
 "hints": [
  "Bytes avoid unknown tokens.",
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Start bytes, count adjacent pairs, merge most frequent iteratively, encode greedily by merge rank. Test round-trip, unicode bytes, empty, performance; discuss vocab size/compression tradeoff.",
 "followups": [
  "Why can BPE hurt numbers/code?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
 "prompt": "Implement LRU cache, then extend to TTL expiry and per-key size limits. Analyse complexity and edge cases.",
 "hints": [
  "Extension changes invariants.",
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Hashmap+doubly linked list O(1), TTL lazy heap/version stamps, size accounting/eviction loop. Test expiration, update recency, oversized item, concurrency assumptions.",
 "followups": [
  "What if TTL cleanup must be exact?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Batch×seq×d_model, heads split, MLP expansion, params approx 12d²/block. Pre-LN stability, residual identity path, activation memory; diagnose shape mismatch and attention entropy.",
 "followups": [
  "Where does memory blow up with sequence length?",
  "What counterexample would break your explanation?"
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
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Scale logits, truncate sorted cumulative mass, renormalise, sample; repetition penalty modifies logits. Seed determinism limits, batching nondeterminism; evaluate diversity vs task success.",
 "followups": [
  "Why can temperature hurt reasoning evals?",
  "What counterexample would break your explanation?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Per-rank step time breakdown, all-reduce wait, dataloader queue, GPU util/memory, network, checkpoint overlap. Isolate by disabling components, synthetic batch, straggler mitigation and fault tolerance.",
 "followups": [
  "How do you prove network vs compute?",
  "What evidence would reverse your decision?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Representative tasks with verifiable milestones, partial credit, tool-use traces, cost/time limits, contamination controls, multiple seeds/CI. Human audit failures, regression suite, avoid benchmark overfitting.",
 "followups": [
  "How many runs before difference is real?",
  "What evidence would reverse your decision?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Structure-aware chunks, BM25+embedding, reranker, citation span verification, abstain low evidence, index versioning. Eval retrieval recall, faithfulness, latency/cost; adversarial stale docs.",
 "followups": [
  "When is fine-tuning better than RAG?",
  "What do you cut first under half the latency/cost budget?"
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
 "prompt": "A process succeeds with probability p each attempt but attempts take random time. Derive expected time with restart policy and when restarting helps.",
 "hints": [
  "Restart value depends on hazard shape.",
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Renewal/Wald reasoning, expected remaining time equations, compare hazard rate; restart helps heavy-tail/decreasing hazard. Simulate and state independence assumptions.",
 "followups": [
  "What if attempts learn from failure?",
  "What counterexample would break your explanation?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Continuous batching, prefill/decode scheduling, KV paging, admission control, priority/fairness, speculative decoding optional. Capacity maths tokens/sec, queueing, SLO degradation modes.",
 "followups": [
  "How do long prompts starve short requests?",
  "What do you cut first under half the latency/cost budget?"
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
 "prompt": "Implement account ledger supporting deposits, withdrawals, transfers, then scheduled payments and rollback. Keep invariants clear.",
 "hints": [
  "Append-only history simplifies rollback.",
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Model balances/transactions atomically, validate funds/idempotency, scheduled queue, rollback via compensating entries not deletion. Tests overdraft, duplicate request, partial failure.",
 "followups": [
  "What changes under concurrency?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Stratified probes, paraphrase consistency, confidence elicitation, adversarial slices, cost-aware sampling. Report uncertainty, avoid overclaiming internals; replicate with seeds/settings.",
 "followups": [
  "How do you avoid probe overfitting?",
  "What evidence would reverse your decision?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Principle rubric, diverse prompts, critique-revision pairs, disagreement adjudication, bias audits, held-out human preference. Monitor sycophancy/verbosity, safety-utility tradeoff.",
 "followups": [
  "How do you detect principle gaming?",
  "What evidence would reverse your decision?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Token bucket per key/org, queue priority, admission by estimated tokens, retry-after, abuse signals. Metrics latency, rejection, GPU utilisation; protect small users from bursts.",
 "followups": [
  "How do you estimate output tokens fairly?",
  "What do you cut first under half the latency/cost budget?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Held-out generalisation, random-label/control probes, activation patching/ablation, counterfactual inputs, effect size. Separate decodability from use; preregister predictions.",
 "followups": [
  "What intervention would falsify claim?",
  "What evidence would reverse your decision?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Paired benign/harmful prompts, severity taxonomy, refusal precision/recall, partial safe completion quality, slice languages/domains. Tune policy with human review and regression set.",
 "followups": [
  "How do you score partial compliance?",
  "What evidence would reverse your decision?"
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
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Moments m/v, bias correction, epsilon placement, clip grads before step by global norm. Test scalar trajectory, sparse grads, LR interaction.",
 "followups": [
  "Why can Adam amplify tiny gradients?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Claim-evidence structure, strongest baseline, ablation table, failure analysis, limitations, reproducibility. Next experiment cheapest decisive test with stopping criteria.",
 "followups": [
  "What would change your conclusion?",
  "What evidence would reverse your decision?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Least-privilege tools, allowlists, human approval high-impact, untrusted content isolation, structured calls, audit/rollback. Red-team injection, eval task success vs unsafe actions.",
 "followups": [
  "Which actions require human approval?",
  "What do you cut first under half the latency/cost budget?"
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
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "On-device features/model updates, differential privacy/federated aggregates, data minimisation, consent, secure enclave where relevant. Evaluate utility/privacy leakage, cold start, battery.",
 "followups": [
  "What can still leak from aggregates?",
  "What counterexample would break your explanation?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Small embedding model, quantised vectors, ANN/flat search by corpus size, incremental indexing idle/charging, encrypted storage. Eval recall/latency/energy, deletion handling.",
 "followups": [
  "When is exact search better than ANN?",
  "What do you cut first under half the latency/cost budget?"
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
 "prompt": "Compress model 4× for phone with minimal quality loss. Compare quantisation, pruning, distillation and architecture change.",
 "hints": [
  "Size reduction is not latency reduction automatically.",
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Profile latency/memory/energy, PTQ/QAT int8, structured pruning, distillation, smaller architecture. Slice quality by language/device, thermal throttling, fallback cloud privacy tradeoff.",
 "followups": [
  "Which layer should stay high precision?",
  "What evidence would reverse your decision?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Slice accent, noise, device, age, language; confidence intervals, targeted data augmentation/collection consent, acoustic/language model adaptation. Release gates per slice, user correction feedback privacy.",
 "followups": [
  "How do you collect representative data ethically?",
  "What evidence would reverse your decision?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Secure aggregation, DP noise, client sampling, robust aggregation, update clipping, on-device validation. Evaluate utility, participation bias, attack resilience, battery/network.",
 "followups": [
  "How do you detect poisoned updates privately?",
  "What do you cut first under half the latency/cost budget?"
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
  "IDF smoothing avoids division blowups.",
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Vocabulary, df/idf log((1+N)/(1+df))+1, sparse vectors, norm, inverted index. Test empty docs, repeated terms, unseen query terms; compare BM25.",
 "followups": [
  "When does TF-IDF beat embeddings?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Personal baselines, robust statistics, context activity/sleep, alert bands, clinician/user feedback, prospective validation. Sensitivity at false-alarm rate, slice devices/demographics, safety escalation.",
 "followups": [
  "How do you validate without many labels?",
  "What evidence would reverse your decision?"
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
 "prompt": "Write SQL for crash-free session rate by app version/device/OS, handling duplicate events and session definitions.",
 "hints": [
  "Session definition drives metric.",
  "Fix grain, denominator, time window and duplicate handling before writing joins.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Dedupe session start/crash, denominator sessions, version attribution at start, confidence intervals, late crash reports. Segment device/OS, exclude internal builds.",
 "followups": [
  "How do late crashes revise history?",
  "How do late or duplicated events change the answer?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Quantised small model, local retrieval, constrained decoding/tool schema, confidence/router to cloud with consent/redaction. Eval latency/energy/faithfulness, offline behaviour, safety filters.",
 "followups": [
  "What tasks must never leave device?",
  "What do you cut first under half the latency/cost budget?"
 ],
 "frequency": "Reported pattern",
 "confidence": "Medium"
},
{
 "id": "linkedin-148",
 "company": "linkedin",
 "title": "Linear regression assumptions",
 "role": "AI Engineer",
 "topic": "Fundamentals",
 "difficulty": "Easy",
 "type": "Fundamentals",
 "recency": "2024–2026",
 "minutes": 20,
 "prompt": "State linear regression assumptions, closed form, and what breaks with multicollinearity/heteroscedasticity.",
 "hints": [
  "Prediction can survive assumption violations; inference may not.",
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Linearity, independent errors, homoscedasticity, exogeneity; normal equations/pseudoinverse. Multicollinearity inflates variance, heteroscedasticity invalidates SEs; use robust SE/regularisation/diagnostics.",
 "followups": [
  "When is closed form numerically unstable?",
  "What counterexample would break your explanation?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Graph embeddings/content features, job-skill demand, prerequisites, exploration. Evaluate course completion, skill assessment, job application quality; avoid credential inflation.",
 "followups": [
  "How do you validate skill learned?",
  "What do you cut first under half the latency/cost budget?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Slice exposure/application/interview by protected proxies carefully/legal review, relevance-adjusted fairness, feedback loops, feature ablation. Mitigate biased labels, exploration, constraints; monitor utility.",
 "followups": [
  "Which stage introduces disparity?",
  "What evidence would reverse your decision?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Multi-task meaningful interaction, dwell, reports, creator diversity, misinformation/engagement bait classifiers. Guardrails trust/survey, long-term retention; demotion transparency/appeals.",
 "followups": [
  "How do you define quality without editorial bias?",
  "What evidence would reverse your decision?"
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
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Store train, scale features, distance matrix chunking, heap top-k, vote/weighted average. Complexity O(nd), ANN tradeoff, test ties/empty/k>n.",
 "followups": [
  "When does kNN fail in high dimensions?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Gradient direction, curvature, momentum smoothing, Adam adaptive scaling, warmup/decay. Diagnose divergence/plateau/oscillation from curves and gradient norms.",
 "followups": [
  "Why can larger batch need LR change?",
  "What counterexample would break your explanation?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Candidate generation graph neighbourhoods, common connections, workplace/school, interaction; rank acceptance quality, privacy controls, anti-spam. Evaluate accepted connections, dismissals/reports, cold users.",
 "followups": [
  "How do you avoid recommending blocked/unsafe people?",
  "What do you cut first under half the latency/cost budget?"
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
 "prompt": "Write SQL for creator cohort retention: first post week, active weeks 1/2/4, follower growth and post quality guardrails.",
 "hints": [
  "Recent cohorts are censored.",
  "Fix grain, denominator, time window and duplicate handling before writing joins.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Cohort by first post, left join activity weeks, distinct creators, censoring recent cohorts, median follower growth. Segment creator size/topic; avoid survivorship.",
 "followups": [
  "What defines active creator?",
  "How do late or duplicated events change the answer?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Prefix trie/inverted index, popularity+personal graph, fuzzy correction, entity disambiguation, cache. Eval success@k, latency, privacy; cold entities content features.",
 "followups": [
  "How do you rank same-name people?",
  "What do you cut first under half the latency/cost budget?"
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
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "ROC can look high with many false positives; PR focuses positives, precision@k matches review capacity, calibration supports thresholds. Report prevalence baseline and slice/time stability.",
 "followups": [
  "Why can PR-AUC change with prevalence alone?",
  "What counterexample would break your explanation?"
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
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Centre data, covariance eigenvectors, projection variance; scaling sensitivity, linear/global structure, class signal in low-variance directions. Validate downstream, reconstruction vs discrimination.",
 "followups": [
  "Why must PCA fit only on train?",
  "What counterexample would break your explanation?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Retrieval lexical/ANN, ranker relevance/conversion, inventory/delivery constraints, ads relevance floor, cache/degrade. Eval NDCG, conversion, cancellation, latency/cost; freshness of stock/price.",
 "followups": [
  "How do you handle stock changing mid-session?",
  "What do you cut first under half the latency/cost budget?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Primary orders/revenue per user, category substitution, position bias, novelty, segment new/returning. Holdout/interleaving, guardrails returns/margin; inspect query/session paths.",
 "followups": [
  "Which metric proves incremental value?",
  "What evidence would reverse your decision?"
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
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Align matched pairs, in-batch/hard negatives, temperature sharpness, false negatives same product. Eval recall@k by category, zero-shot vs fine-tuned, duplicate listings.",
 "followups": [
  "Why do false negatives hurt?",
  "What counterexample would break your explanation?"
 ],
 "frequency": "Reported pattern",
 "confidence": "Medium"
},
{
 "id": "flipkart-162",
 "company": "flipkart",
 "title": "End-to-end classifier in two hours",
 "role": "Data Scientist",
 "topic": "Classical ML",
 "difficulty": "Medium",
 "type": "ML coding",
 "recency": "2025–2026",
 "minutes": 35,
 "prompt": "Given messy tabular dataset, build binary classifier in 2 hours narrating EDA, leakage, features, model, evaluation and next steps.",
 "hints": [
  "Narrated decisions matter as much as score.",
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Timebox EDA, target/leakage audit, time/group split, baseline, pipeline impute/encode, model comparison, calibration/threshold, error slices. Communicate assumptions and reproducibility.",
 "followups": [
  "What do you cut when time runs low?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
 "prompt": "Write SQL for monthly customer cohort repeat purchase rate at 30/60/90 days, excluding cancelled orders and censoring recent cohorts.",
 "hints": [
  "Recent cohorts cannot have 90-day outcome yet.",
  "Fix grain, denominator, time window and duplicate handling before writing joins.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "First valid order cohort, left join repeat orders in windows, distinct customers, mature cohort filters. Segment acquisition channel/category; handle refunds.",
 "followups": [
  "How do partial refunds count?",
  "How do late or duplicated events change the answer?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Randomise price discounts/user clusters, demand/margin/returns, competitor/seasonality confounders, heterogeneity. Guardrails complaints/fairness, inventory constraints; elasticity CI not point.",
 "followups": [
  "How do stockouts bias elasticity?",
  "What evidence would reverse your decision?"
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
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "PPO online RL reward model complexity/instability; DPO offline preference pairs simpler but distribution shift. Eval helpfulness, faithfulness, refusal, reward hacking; human preference held-out.",
 "followups": [
  "When is PPO worth complexity?",
  "What counterexample would break your explanation?"
 ],
 "frequency": "Reported pattern",
 "confidence": "Medium"
},
{
 "id": "swiggy-166",
 "company": "swiggy",
 "title": "L1 vs L2 in ETA model",
 "role": "Data Scientist",
 "topic": "Fundamentals",
 "difficulty": "Easy",
 "type": "Fundamentals",
 "recency": "2024–2026",
 "minutes": 20,
 "prompt": "Explain L1/L2 regularisation for ETA regression with correlated distance/time features. How choose penalty?",
 "hints": [
  "Correlated features make selection unstable.",
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "L1 sparsity/feature selection unstable correlated; L2 shrinkage stable. Time-based CV, scale features, MAE by horizon/city, interpretability vs performance.",
 "followups": [
  "Why scale before penalising?",
  "What counterexample would break your explanation?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Predict useful facets, availability-aware filters, ranking of filter chips, cold user defaults. Eval search success, time-to-order, filter usage quality, guardrail choice overload.",
 "followups": [
  "How do you personalise without hiding options?",
  "What evidence would reverse your decision?"
 ],
 "frequency": "Reported pattern",
 "confidence": "Medium"
},
{
 "id": "swiggy-168",
 "company": "swiggy",
 "title": "Instamart demand forecast",
 "role": "Data Scientist",
 "topic": "Case",
 "difficulty": "Hard",
 "type": "Case",
 "recency": "2025–2026",
 "minutes": 45,
 "prompt": "Forecast Instamart demand by store-SKU-hour with promotions, weather, stockouts and perishability.",
 "hints": [
  "Observed sales censor true demand.",
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Hierarchical forecast, promo/weather/event features, censored demand during stockouts, quantile forecast for inventory cost asymmetry. Backtest rolling, waste/stockout tradeoff.",
 "followups": [
  "Which quantile should inventory use?",
  "What evidence would reverse your decision?"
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
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Log-sum-exp, softmax stable, gradient p-y, label smoothing variant. Test large positive/negative logits, class weights, reduction mean/sum.",
 "followups": [
  "Why gradient simplifies to p-y?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Assignment optimisation/min-cost flow, predicted prep/travel, batching constraints, fairness earnings, dynamic reoptimisation. Simulate peak, guardrails partner utilisation/customer wait.",
 "followups": [
  "How do you price batching delay?",
  "What evidence would reverse your decision?"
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
 "prompt": "Write SQL for order funnel search→cart→checkout→delivered by city/hour, with cancellation reasons and denominators.",
 "hints": [
  "Funnel stages need consistent grain.",
  "Fix grain, denominator, time window and duplicate handling before writing joins.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Session/user denominators, stage timestamps, timezone city, duplicate events, cancellation attribution. Percentiles delivery time, mature orders only.",
 "followups": [
  "How do retries count?",
  "How do late or duplicated events change the answer?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "User/cluster randomisation, primary contribution per user over horizon, frequency/retention, partner supply interference. Segment price sensitivity/city, guardrails complaints/cancellations.",
 "followups": [
  "How long to measure frequency?",
  "What evidence would reverse your decision?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Features order size/items, kitchen load, time, restaurant history point-in-time; robust loss/quantiles, missing indicators. Eval MAE/coverage by peak, feedback to ETA, drift.",
 "followups": [
  "Which feature leaks actual completion?",
  "What evidence would reverse your decision?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Geo retrieval, open/availability filters, ranker order probability/value, ETA/supply re-rank, cache invalidation. Eval conversion, cancellation, ETA accuracy, latency; fallback nearby popular.",
 "followups": [
  "How fresh must availability be?",
  "What do you cut first under half the latency/cost budget?"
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
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Bagging parallel variance reduction robust; boosting sequential bias reduction sensitive noise/outliers. Time split, MAE/quantile, calibration, feature leakage; choose by slice stability.",
 "followups": [
  "Why use MAE over MSE for ETA?",
  "What counterexample would break your explanation?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Content/location/cuisine priors, exploration slots, uncertainty bonus, quality checks, gradual exposure. Eval conversion, complaints, new-restaurant survival; cap exploration risk.",
 "followups": [
  "How much traffic should new restaurants get?",
  "What evidence would reverse your decision?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Graph/account behaviour, text similarity, burst timing, reviewer history; review bands, appeal, precision@capacity. Eval by restaurant size/language, adversarial adaptation, false accusation harm.",
 "followups": [
  "How do genuine viral reviews differ?",
  "What evidence would reverse your decision?"
 ],
 "frequency": "Reported pattern",
 "confidence": "Medium"
},
{
 "id": "zomato-178",
 "company": "zomato",
 "title": "Zone-hour partner demand forecast",
 "role": "Data Scientist",
 "topic": "Case",
 "difficulty": "Medium",
 "type": "Case",
 "recency": "2024–2026",
 "minutes": 35,
 "prompt": "Forecast delivery-partner demand by zone-hour for incentives. Cover weather/events, uncertainty and cost.",
 "hints": [
  "Forecast drives incentive spend.",
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Hierarchical time series, weather/events/promotions, quantile forecasts, incentive elasticity. Backtest, staffing cost asymmetry, monitor calibration by zone.",
 "followups": [
  "Which error is costlier: over or under?",
  "What evidence would reverse your decision?"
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
 "prompt": "A/B test shows 2% lift, p=0.08. Ship, extend or kill? Explain power, practical significance and guardrails.",
 "hints": [
  "p-value alone is not decision rule.",
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "CI includes worthwhile and null effects; check power/MDE, peeking, SRM, guardrails, cost/risk. Extend if value of information exceeds delay, ship if low risk and posterior expected value positive.",
 "followups": [
  "What prior evidence changes decision?",
  "What evidence would reverse your decision?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Hybrid lexical/embedding retrieval, synonym taxonomy, dietary/allergen filters hard constraints, availability/geo rank. Eval NDCG, order success, filter violation zero tolerance.",
 "followups": [
  "How do regional dish names map?",
  "What do you cut first under half the latency/cost budget?"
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
 "prompt": "Write SQL to find restaurants rating drop >0.5 stars last 30 days vs previous 30, with minimum reviews and fake-review flags.",
 "hints": [
  "Small samples create fake drops.",
  "Fix grain, denominator, time window and duplicate handling before writing joins.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Window aggregates, review counts, Bayesian shrinkage, exclude flagged reviews sensitivity, timezone. Rank by drop×volume, confidence intervals.",
 "followups": [
  "Why shrink ratings toward prior?",
  "How do late or duplicated events change the answer?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Candidate geo/cuisine/history, multi-objective ranker order value/satisfaction, diversity/exploration re-rank, real-time availability. Eval conversion/retention/complaints, cold user/city.",
 "followups": [
  "How do offers distort taste learning?",
  "What do you cut first under half the latency/cost budget?"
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
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Positive dot product sigmoid, k negatives from unigram^0.75, gradient updates, subsample frequent items. Test learning on toy co-occurrence, embedding similarity.",
 "followups": [
  "Why exponent 0.75?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
  "State assumptions, then apply them to the numbers in the prompt.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Confusion matrix at capacity, expected loss prevented vs review/false decline cost, calibration. PR curve, precision@k, recall on high-value fraud; threshold by marginal value.",
 "followups": [
  "Why accuracy is useless here?",
  "What counterexample would break your explanation?"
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
  "Name objective, constraints, data flow, failure mode and evaluation before components.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Streaming aggregates point-in-time, feature store freshness, model score+rules, step-up authentication bands, fallback conservative. Eval precision@capacity, latency, drift/adversarial.",
 "followups": [
  "What if feature store is stale?",
  "What do you cut first under half the latency/cost budget?"
 ],
 "frequency": "Reported pattern",
 "confidence": "Medium"
},
{
 "id": "razorpay-186",
 "company": "razorpay",
 "title": "Merchant churn root cause",
 "role": "Data Scientist",
 "topic": "Case",
 "difficulty": "Medium",
 "type": "Case",
 "recency": "2025–2026",
 "minutes": 35,
 "prompt": "Merchant churn rises in one segment. Diagnose product, pricing, support, success-rate and competitor causes.",
 "hints": [
  "Churn definition and cohort maturity first.",
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Cohort/segment decomposition, survival analysis, payment success/support tickets/pricing changes, interviews. Causal caution, leading indicators, intervention experiment.",
 "followups": [
  "Which segment comparison is unfair?",
  "What evidence would reverse your decision?"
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
 "prompt": "Write SQL for payment failure rate by method/bank/hour vs previous week, handling retries and duplicate attempts.",
 "hints": [
  "Retries inflate failure denominator.",
  "Fix grain, denominator, time window and duplicate handling before writing joins.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Attempt vs order grain, first/final attempt, method/bank dimensions, timezone, denominator attempts. Change decomposition mix vs within-segment rate.",
 "followups": [
  "How separate mix shift from bank outage?",
  "How do late or duplicated events change the answer?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Time split, PR/calibration, monotonic constraints, reason codes, stability/fairness slices, reject inference. Logistic baseline, tree if gain stable and explainable enough.",
 "followups": [
  "How handle applicants with no history?",
  "What evidence would reverse your decision?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Merchant baselines, robust seasonal models, amount/velocity/device features, alert ranking expected loss, feedback labels. Eval precision@alerts, time-to-detect, drift/growth adaptation.",
 "followups": [
  "How do festivals change baselines?",
  "What evidence would reverse your decision?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Cluster by merchant/customer as appropriate, exposure definition, spillover, primary success/revenue per merchant, guardrails fraud/support. Power with intracluster correlation, pre-period CUPED.",
 "followups": [
  "Why user randomisation may be wrong?",
  "What evidence would reverse your decision?"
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
 "prompt": "Implement rolling counts/sums per card/device over 10m/1h/24h windows for streaming transactions.",
 "hints": [
  "Window boundaries and duplicates matter.",
  "Write the invariant/complexity first, then edge cases and tests.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "Deque per entity/window, expire old, out-of-order handling watermark, memory bounds, idempotency duplicate events. Test boundary timestamps and late events.",
 "followups": [
  "How scale hot entities?",
  "How does your solution behave at 100× scale or with adversarial inputs?"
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
  "Separate diagnosis, decision metric, guardrails and next experiment.",
  "End with evaluation: offline check, online experiment or test, and a guardrail."
 ],
 "editorial": "PSI/KS with sample-size caution, score/calibration by slice, label delay maturity, outcome/business guardrails. Alert severity/runbook, retrain triggers, champion-challenger.",
 "followups": [
  "Which drift requires immediate rollback?",
  "What evidence would reverse your decision?"
 ],
 "frequency": "Reported pattern",
 "confidence": "Medium"
}

];
