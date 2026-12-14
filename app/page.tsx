import {
  ArrowDownRight,
  ArrowRight,
  ChartNoAxesCombined,
  Compass,
  ChartCandlestick,
  ShieldCheck,
} from "lucide-react";
import Signup from "./Signup";
const courses = [
  [
    Compass,
    "Trading fundamentals",
    "Get to know markets, orders and the language traders use.",
  ],
  [
    ChartCandlestick,
    "Technical analysis",
    "Read candlestick charts and identify trends using historical prices.",
  ],
  [
    ShieldCheck,
    "Risk management",
    "Explore position sizing and how potential losses affect your capital.",
  ],
] as const;
export default function Page() {
  return (
    <>
      <header>
        <nav>
          <b>
            <ChartNoAxesCombined />
            Trading Academy
          </b>
          <a href="#courses">Courses</a>
          <a href="#signup">
            Sign up <ArrowDownRight />
          </a>
        </nav>
      </header>
      <main>
        <section className="hero">
          <div className="wrap grid md:grid-cols-2 items-center gap-8">
            <div>
              <small>ONLINE ACADEMY · BEGINNER LEVEL</small>
              <h1>
                Learn to trade
                <br />
                <em>step by step.</em>
              </h1>
              <p>
                From your first chart to managing risk, build your knowledge
                with three online courses for beginners.
              </p>
              <a className="cta" href="#signup">
                Get started <ArrowRight />
              </a>
            </div>
            <svg viewBox="0 0 500 390" aria-hidden="true" className="w-full">
              <defs>
                <pattern
                  id="grid"
                  width="50"
                  height="50"
                  patternUnits="userSpaceOnUse"
                >
                  <path d="M50 0H0V50" fill="none" stroke="#ffffff20" />
                </pattern>
              </defs>
              <rect width="500" height="390" fill="url(#grid)" />
              <circle cx="267" cy="192" r="166" fill="#69f2bd" />
              <path
                d="M5 306 Q120 330 209 203 T490 84"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeDasharray="6 7"
              />
              {[270, 224, 250, 195, 146, 169, 195, 136, 85].map((y, i) => (
                <g
                  key={i}
                  transform={`translate(${50 + i * 50} ${y})`}
                  fill={i === 2 || i === 5 || i === 6 ? "#faf6e8" : "#143653"}
                  stroke="#0b2035"
                  strokeWidth="3"
                >
                  <path d="M0 -54V68" />
                  <rect
                    x="-14"
                    y="-29"
                    width="28"
                    height={i % 2 ? 75 : 58}
                    rx="4"
                  />
                </g>
              ))}
            </svg>
          </div>
        </section>
        <section id="courses" className="wrap">
          <small>THE CURRICULUM</small>
          <h2>Explore the courses</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {courses.map(([Icon, title, desc], i) => (
              <article key={title}>
                <small>
                  <Icon /> COURSE 0{i + 1}
                </small>
                <h3>{title}</h3>
                <p>{desc}</p>
                <a href="#signup">
                  Join the academy <ArrowRight />
                </a>
              </article>
            ))}
          </div>
        </section>
        <section id="signup">
          <div className="wrap grid md:grid-cols-2 gap-10">
            <div>
              <small>REGISTRATION</small>
              <h2>Ready to begin?</h2>
              <p>
                Sign up for Trading Academy online courses in Nigeria, South
                Africa or Kenya.
              </p>
            </div>
            <Signup />
          </div>
        </section>
      </main>
      <footer className="wrap">
        © 2026 Trading Academy · Educational content only. Trading involves risk
        of loss.
      </footer>
    </>
  );
}
