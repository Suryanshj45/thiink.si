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
   }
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
   }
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
   }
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
   }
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
   }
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
   }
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
   }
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
   }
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
   }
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
 }
];
