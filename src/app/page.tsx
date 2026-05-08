"use client";

import { useEffect, useState } from "react";
import { VOICES, type Voice } from "@/lib/models";

const HERO_QUESTION = "What future are you secretly longing for?";
const TYPE_INTERVAL_MS = 28;

export default function Landing() {
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(HERO_QUESTION.slice(0, i));
      if (i >= HERO_QUESTION.length) {
        clearInterval(id);
        setDone(true);
      }
    }, TYPE_INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header />

      <section
        style={{
          padding: "6rem 1.5rem 3rem",
          maxWidth: 1100,
          width: "100%",
          margin: "0 auto",
        }}
      >
        <p
          style={{
            fontFamily: '"Diatype Mono Variable", monospace',
            fontSize: "0.78rem",
            color: "var(--text-hint)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            margin: "0 0 1.25rem 0",
          }}
        >
          A futuring project by Halim Madi
        </p>
        <h1 className="hero-question" aria-label={HERO_QUESTION}>
          {typed}
          {!done && <span className="hero-cursor" aria-hidden />}
        </h1>
        <p
          style={{
            fontFamily: '"Standard", sans-serif',
            fontSize: "1.25rem",
            lineHeight: 1.4,
            color: "var(--text-secondary)",
            maxWidth: 720,
            marginTop: "2rem",
          }}
        >
          At each performance, audiences answer that one question. Their answers
          are fine-tuned, live, into a model that becomes the voice of their
          longing. Each voice below is one such audience, dreaming with its eyes
          open.
        </p>
      </section>

      <section
        style={{
          padding: "0 1.5rem",
          maxWidth: 1100,
          width: "100%",
          margin: "0 auto",
        }}
      >
        <Explainer />
      </section>

      <section
        style={{
          padding: "4rem 1.5rem 2rem",
          maxWidth: 1100,
          width: "100%",
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            fontFamily: '"Diatype Mono Variable", monospace',
            fontSize: "0.78rem",
            color: "var(--text-hint)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            margin: "0 0 1.5rem 0",
          }}
        >
          The voices, so far
        </h2>
        <div className="voice-grid">
          {VOICES.map((voice) => (
            <VoiceCard key={voice.slug} voice={voice} />
          ))}
        </div>
      </section>

      <SubmissionFooter />
    </main>
  );
}

function Header() {
  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1.5rem 1.5rem 0",
        maxWidth: 1100,
        width: "100%",
        margin: "0 auto",
      }}
    >
      <a
        href="/"
        style={{
          fontFamily: '"Diatype Mono Variable", monospace',
          fontSize: "0.85rem",
          fontWeight: 600,
          letterSpacing: "0.02em",
        }}
      >
        future voices
      </a>
      <a
        href="/chat"
        style={{
          fontFamily: '"Diatype Mono Variable", monospace',
          fontSize: "0.82rem",
          color: "var(--text-secondary)",
        }}
      >
        chat &rarr;
      </a>
    </header>
  );
}

function Explainer() {
  const blocks: { kicker: string; body: string }[] = [
    {
      kicker: "the mechanic",
      body: "An audience answers one question. The answers become a dataset. The dataset becomes a fine-tune. The fine-tune becomes a voice that speaks back from the future the audience just imagined together.",
    },
    {
      kicker: "what the voice is",
      body: "Not a forecast. Not a prediction. The voice is a hybrid - a chimera made of every longing that walked into the room that night. It contradicts itself the way a crowd does.",
    },
    {
      kicker: "why it matters",
      body: "Because future is a verb. Tomorrow's models will be trained on what we write today. Futuring is the practice of slipping our desires into that substrate, on purpose, together.",
    },
  ];
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "2rem",
        borderTop: "1px solid var(--border-light)",
        paddingTop: "2.5rem",
      }}
    >
      {blocks.map((b) => (
        <div key={b.kicker}>
          <p
            style={{
              fontFamily: '"Diatype Mono Variable", monospace',
              fontSize: "0.72rem",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "var(--text-hint)",
              margin: "0 0 0.75rem 0",
            }}
          >
            {b.kicker}
          </p>
          <p
            style={{
              fontFamily: '"Standard", sans-serif',
              fontSize: "1.05rem",
              lineHeight: 1.45,
              color: "var(--text-primary)",
              margin: 0,
            }}
          >
            {b.body}
          </p>
        </div>
      ))}
    </div>
  );
}

function VoiceCard({ voice }: { voice: Voice }) {
  return (
    <a
      href={`/chat?voice=${voice.slug}`}
      className="voice-card"
      style={
        {
          display: "block",
          padding: "1.75rem",
          border: "1px solid var(--border-light)",
          borderRadius: 12,
          textDecoration: "none",
          color: "inherit",
          background: "var(--background)",
          ["--voice-color" as string]: voice.color,
          position: "relative",
          overflow: "hidden",
        } as React.CSSProperties
      }
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: 4,
          backgroundColor: voice.color,
        }}
      />
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: "0.75rem",
        }}
      >
        <span
          className="voice-number"
          style={{
            fontFamily: '"Diatype Mono Variable", monospace',
            fontSize: "0.75rem",
            color: "var(--text-hint)",
            letterSpacing: "0.06em",
          }}
        >
          voice {voice.number}
        </span>
        <span
          style={{
            fontFamily: '"Diatype Mono Variable", monospace',
            fontSize: "0.72rem",
            color: "var(--text-hint)",
          }}
        >
          {voice.date}
        </span>
      </div>

      <h3
        style={{
          fontFamily: '"Diatype Variable", sans-serif',
          fontSize: "1.7rem",
          fontWeight: 600,
          margin: "0 0 0.4rem 0",
          letterSpacing: "-0.01em",
        }}
      >
        {voice.displayName}
      </h3>
      <p
        style={{
          fontFamily: '"Diatype Mono Variable", monospace',
          fontSize: "0.78rem",
          color: "var(--text-secondary)",
          margin: "0 0 1.25rem 0",
        }}
      >
        {voice.venue}
      </p>

      <p
        style={{
          fontFamily: '"Standard", sans-serif',
          fontSize: "1rem",
          lineHeight: 1.5,
          color: "var(--text-secondary)",
          margin: "0 0 1.5rem 0",
        }}
      >
        {voice.blurb}
      </p>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: "0 0 1.5rem 0",
          display: "flex",
          flexDirection: "column",
          gap: "0.35rem",
        }}
      >
        {voice.examplePrompts.slice(0, 2).map((p, i) => (
          <li
            key={i}
            style={{
              fontFamily: '"Diatype Mono Variable", monospace',
              fontSize: "0.78rem",
              color: "var(--text-tertiary)",
              paddingLeft: "0.85rem",
              borderLeft: `1px solid ${voice.color}`,
            }}
          >
            {p}
          </li>
        ))}
      </ul>

      <span
        style={{
          fontFamily: '"Diatype Mono Variable", monospace',
          fontSize: "0.85rem",
          color: voice.color,
          fontWeight: 600,
        }}
      >
        talk to this voice <span className="voice-arrow">&rarr;</span>
      </span>
    </a>
  );
}

function SubmissionFooter() {
  return (
    <footer
      style={{
        marginTop: "auto",
        padding: "4rem 1.5rem 3rem",
        borderTop: "1px solid var(--border-light)",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          width: "100%",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          gap: "1.5rem",
          justifyContent: "space-between",
          alignItems: "baseline",
        }}
      >
        <p
          style={{
            fontFamily: '"Standard", sans-serif',
            fontSize: "1rem",
            color: "var(--text-secondary)",
            margin: 0,
            maxWidth: 520,
          }}
        >
          Add your future to the next voice.
        </p>
        <a
          href="https://future-seeking-berlin-international.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: '"Diatype Mono Variable", monospace',
            fontSize: "0.9rem",
            border: "1px solid var(--border)",
            borderRadius: 8,
            padding: "0.65rem 1rem",
            color: "var(--text-primary)",
          }}
        >
          submission tool &rarr;
        </a>
      </div>
      <p
        style={{
          fontFamily: '"Diatype Mono Variable", monospace',
          fontSize: "0.72rem",
          color: "var(--text-hint)",
          marginTop: "2rem",
          maxWidth: 1100,
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        Future Voices is part of{" "}
        <a
          href="https://www.oulipo.xyz"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--text-secondary)" }}
        >
          oulipo.xyz
        </a>{" "}
        - the home of experimental computational poetry.
      </p>
    </footer>
  );
}
