import { Reveal } from "./Reveal";
import { Section } from "./Section";

export const curriculum = [
  ["L0", "Probability & Bayes", "Expectation, distributions, conditional independence, proof"],
  ["L1", "Linear algebra & gradients", "Projections, eigen/SVD, convexity, optimisation"],
  ["L2", "Regression & regularisation", "Bias–variance, validation, leakage"],
  ["L3", "Classification & metrics", "Logistic regression, calibration, imbalance"],
  ["L4", "Trees & ensembles", "Random forests, gradient boosting, importance"],
  ["L5", "Classical ML depth", "SVM/kernels, clustering, PCA, EM, symmetry & invariance"],
  ["L6", "Neural networks", "Backprop from scratch, optimisers, real-analysis bounds"],
  ["L7", "Deep architectures", "CNNs, sequence models, attention, transformers"],
  ["L8", "Applied ML", "NLP, vision, recommenders, time series, RL basics"],
  ["L9", "Production & research", "Experimentation, MLOps, evals, paper implementation"],
] as const;

export const companyTracks = [
  ["Product companies", "ML breadth, metrics, experimentation, ranking/recsys, plus a DSA bridge problem."],
  ["AI labs", "Deep learning depth, transformers, training dynamics, evals, implementing papers from scratch."],
  ["Startups", "Messy data, modelling tradeoffs, cost/latency, debugging models in production."],
] as const;

export function CurriculumList() {
  return (
    <ol className="grid gap-x-10 md:grid-cols-2">
      {curriculum.map(([level, title, body]) => (
        <li key={level} className="row-hover flex gap-4 rounded-lg border-t border-white/8 py-4">
          <span className="w-8 shrink-0 font-mono text-sm text-machine">{level}</span>
          <div>
            <p className="font-medium text-snow">{title}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-fog">{body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function CompanyTracks() {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {companyTracks.map(([title, body]) => (
        <div key={title} className="card card-hover p-5">
          <h3 className="font-medium text-snow">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-fog">{body}</p>
        </div>
      ))}
    </div>
  );
}

export function MLCurriculum() {
  return (
    <Section
      id="curriculum"
      index="02"
      label="ML + core maths curriculum"
      title={<>Cover all of ML and its maths, <em className="text-machine">one interesting problem at a time.</em></>}
      intro="Like Codeforces teaches DSA through problems, thiink.si teaches ML concepts and the core mathematics under them through application: derive and prove, implement from scratch, debug the model, design the experiment, defend the tradeoff. Problems imitate realistic company interview decisions; every round ends with an editorial that teaches the concept in detail, plus upsolve and topic mastery."
    >
      <Reveal>
        <CurriculumList />
        <p className="mt-8 max-w-3xl leading-relaxed text-fog">
          Round 1, <strong className="text-snow">Break the AI</strong>, is the calibration opener: it measures
          you against a published AI baseline before the ladder starts. From ML-1 (Probability &amp; Bayes)
          we climb the curriculum, fortnightly, with company tracks for product companies, AI labs and startups.
          No job guarantee and no &ldquo;AI-proof&rdquo; claims — measurable ML skill, topic mastery and
          interview readiness, earned in public.
        </p>
        <div className="mt-12">
          <h3 className="text-xl font-semibold tracking-tight text-snow">Realistic company decisions, by track</h3>
          <div className="mt-6"><CompanyTracks /></div>
        </div>
      </Reveal>
    </Section>
  );
}
