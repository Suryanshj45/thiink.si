/**
 * Landing entry point for the shared motion primitives.
 * SplitWords, CountUp and EquationDraw (e^iπ + 1 = 0) now live in
 * `@/components/Motion` so the v4 motion language is one system across
 * the whole site, not a landing-only copy. Landing keeps importing
 * from here; other surfaces import the shared module directly.
 */
export { CountUp, EquationDraw, SplitWords, type WordPart } from "../Motion";
