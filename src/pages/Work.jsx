import { assistantViews, cptChecks, earlier, pbiViews, projects, stats } from '../data/site.js'
import { Chip, Img } from '../components/ui.jsx'
import Carousel from '../components/Carousel.jsx'
import Cover from '../components/Cover.jsx'
import { useLightbox } from '../components/Lightbox.jsx'

const cptScreens = [
  { group: 'Decision 1.1', title: 'Asking for suggestions', caption: 'The clinician clicks Suggest CPT(s) while writing the note.', src: '/work/cpt/before.webp' },
  { group: 'Decision 1.1', title: 'Suggested codes', caption: 'Procedure codes and the supported visit level, each with a probability. The clinician adds the codes they agree with.', src: '/work/cpt/after.webp' },
  ...cptChecks,
]

function Notes({ rows }) {
  return (
    <dl className="notes">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{Array.isArray(v) ? <ul>{v.map(x => <li key={x}>{x}</li>)}</ul> : v}</dd>
        </div>
      ))}
    </dl>
  )
}

function Flow({ steps, label }) {
  return (
    <ol className="flow" aria-label={label}>
      {steps.map(([t, s], i) => (
        <li key={t}><span className="flow-n">{i + 1}</span><b>{t}</b>{s && <span>{s}</span>}</li>
      ))}
    </ol>
  )
}

function CaseHead({ n, kicker, title, chips, summary }) {
  return (
    <header className="case-head">
      <p className="kicker">{n} · {kicker}</p>
      <h2>{title}</h2>
      <div className="case-chips">{chips.map(c => <Chip key={c}>{c}</Chip>)}</div>
      <p className="lede">{summary}</p>
    </header>
  )
}

function Shot({ src, title, caption, ratio }) {
  const open = useLightbox()
  return (
    <figure className="single-shot">
      <button type="button" className="mat mat-button" style={ratio ? { aspectRatio: ratio } : undefined} onClick={() => open([{ src, title, caption }])} aria-label={`Enlarge: ${title}`}>
        <span className="mat-fit"><Img className="shot" src={src} alt={title} /></span>
        <span className="zoom-hint" aria-hidden="true">Enlarge</span>
      </button>
      <figcaption><strong>{title}.</strong> {caption}</figcaption>
    </figure>
  )
}

export default function Work() {
  return (
    <>
      <Cover>
      <section className="container page-head" aria-labelledby="work-title">
        <p className="kicker">Selected work · 2025 to today</p>
        <h1 id="work-title">Analytics, models and assistants for healthcare teams</h1>
        <p className="lede">Most of this work comes from my current role at a US healthcare company. Each project shows its real stage: in use, in production, being finalized or prototype. Names and values in every screenshot are fictional; the report designs are the originals.</p>
      </section>
      </Cover>

      <section className="container" aria-label="In numbers">
        <dl className="stats">
          {stats.map(([n, t]) => <div key={n}><dt>{t}</dt><dd>{n}</dd></div>)}
        </dl>
      </section>

      <nav className="container project-index" aria-label="Projects on this page">
        <ol>
          {projects.map((p, i) => (
            <li key={p.id}>
              <a href={`#${p.id}`}>
                <span className="index-thumb mat"><Img className="shot" src={p.thumb} alt="" /></span>
                <span className="index-n">0{i + 1}</span>
                <span className="index-title">{p.title}</span>
                <Chip>{p.chip}</Chip>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* 01 CPT */}
      <article id="cpt" className="container case" aria-labelledby="cpt-title">
        <CaseHead n="01" kicker="Machine learning" title={<span id="cpt-title">CPT code prediction</span>} chips={['In production', 'Testing soon']}
          summary="Suggests CPT codes from the visit note when the clinician asks. The current model runs in production; the next version checks the note against the AMA rules instead of imitating past billing." />

        <div className="case-part">
          <div className="case-notes">
            <h3>Current model <Chip>In production</Chip></h3>
            <Notes rows={[
              ['Problem', 'Every visit note needs CPT codes: a visit level, plus procedures such as a chest ultrasound. Most of the evidence is already in the note.'],
              ['Approach', [
                'Clicking Suggest CPT(s) turns the note’s free text into TF-IDF features.',
                'One logistic-regression classifier per code, each with its own threshold tuned to keep validation precision at 80% or higher.',
                'Billing rules keep exactly one visit level.',
                'Each suggestion shows the words that raised its score, and the clinician decides.',
              ]],
              ['Stack', 'Python · scikit-learn · TF-IDF · One-vs-rest logistic regression'],
            ]} />
          </div>
          <div className="case-media">
            <div className="result">
              <p className="result-n">93.7%</p>
              <p>of the codes it suggested matched the billed codes, on 12,676 held-out notes.</p>
            </div>
            <Flow label="How the current model works" steps={[
              ['Past notes and billed codes'], ['TF-IDF features'], ['One classifier per code'], ['Billing rules'], ['The clinician decides'],
            ]} />
            <aside className="callout">
              <p className="callout-title">Where it falls short</p>
              <ul>
                <li>Only 12 of 37 codes clear the precision bar. Some codes have too few examples to train on.</li>
                <li>A default level like 99309 is often billed even when the note supports another level, so the model learns that habit.</li>
              </ul>
            </aside>
          </div>
        </div>

        <div className="case-part">
          <div className="case-notes">
            <h3>Decision 1.1 <Chip>Testing soon</Chip></h3>
            <Notes rows={[
              ['Problem', 'The current model copies billing habits and can’t say what documentation is missing.'],
              ['Approach', [
                'Microsoft Decision 1.1 answers typed questions about the note, each with a probability, in seconds.',
                'For the visit level it answers 34 questions on visit type, problems, data and risk. Python rules based on the AMA E/M table turn the answers into a level, so every code traces back to findings.',
                'Procedure codes get one question each.',
                'A separate language model explains gaps, quoting the note. It never chooses the code; the provider decides.',
              ]],
              ['Result', 'Not yet. Integrated testing starts soon, and I’m not claiming results until then.'],
              ['Stack', 'Microsoft Decision 1.1 · Python · AMA E/M rules · Language model'],
            ]} />
          </div>
          <div className="case-media">
            <Carousel items={cptScreens} label="Decision 1.1 screens" ratio="16 / 11" />
          </div>
        </div>
      </article>

      {/* 02 Assistant */}
      <article id="assistant" className="container case" aria-labelledby="assistant-title">
        <CaseHead n="02" kicker="LLM tools" title={<span id="assistant-title">Clinical assistant: RAG and data agent</span>} chips={['Prototype']}
          summary="One chat for two kinds of questions: counting goes to SQL, reading goes to the notes." />
        <div className="case-part">
          <div className="case-notes">
            <Notes rows={[
              ['Problem', 'Staff ask both counting and reading questions. SQL can’t read note text, and retrieval reads only about ten excerpts, so it can’t count.'],
              ['Approach', [
                'A router sends each question to one agent, or explains what the app can’t answer.',
                'The data agent writes one SELECT against a curated view. A SQL parser checks it, and PostgreSQL runs it read-only with a timeout and a row cap.',
                'The note agent searches 436,569 chunks from 50,000 completed notes and shows only the passages it cites.',
              ]],
              ['Result', 'The router chose the right agent for 41 of 42 labeled test questions, and offline tests cover the SQL guard and citations. It runs locally in Streamlit; privacy and security review come before wider use.'],
              ['Stack', 'Python · Streamlit · LangChain + OpenAI · Chroma · PostgreSQL · Plotly'],
            ]} />
          </div>
          <div className="case-media">
            <figure className="diagram" aria-label="How a question is routed">
              <div className="dg-top"><span className="dg-node">Question</span><span className="dg-arrow" aria-hidden="true">→</span><span className="dg-node dg-strong">Router</span></div>
              <div className="dg-branches">
                <div className="dg-branch"><b>Data agent</b><span>One read-only SELECT on a curated view, checked before it runs</span><em>Table, chart and the SQL</em></div>
                <div className="dg-branch"><b>Note agent · RAG</b><span>436,569 chunks from 50,000 completed notes</span><em>Answer with cited passages</em></div>
                <div className="dg-branch dg-muted"><b>Out of scope</b><span>Explains what the app can answer</span><em>No guess</em></div>
              </div>
            </figure>
            <Carousel items={assistantViews} label="Clinical assistant screens" ratio="16 / 9.5" />
          </div>
        </div>
      </article>

      {/* 03 Power BI */}
      <article id="power-bi" className="container case" aria-labelledby="pbi-title">
        <CaseHead n="03" kicker="Analytics" title={<span id="pbi-title">Power BI reporting</span>} chips={['In use']}
          summary="About 20 reports that give billing, audit, QA and management teams one place to explore 550K+ clinical encounters." />
        <div className="case-part case-part-wide">
          <div className="case-notes">
            <Notes rows={[
              ['Problem', 'Four teams needed answers from the same encounter data.'],
              ['Approach', 'Reports on SQL, data models and DAX, covering operations, remote monitoring, census and QA, billing and finance.'],
              ['Inside the reports', [
                'Forecasting encounters: a daily 30-day forecast per facility. Ridge regression handles weekday and holiday effects; Google’s pretrained TimesFM 2.5 forecasts the rest, with an 80% range.',
                'Clinical instability review: an Isolation Forest flags unusual encounters for review. It is a signal to look, never a diagnosis or a probability.',
              ]],
              ['Result', 'Measured by reach: billing, audit, QA and management teams use them.'],
              ['Stack', 'Power BI · DAX · SQL · Data modeling'],
            ]} />
          </div>
          <div className="case-media">
            <Carousel items={pbiViews} label="Power BI reports" ratio="16 / 9.4" tabs />
          </div>
        </div>
      </article>

      {/* 04 Automation */}
      <article id="automation" className="container case" aria-labelledby="auto-title">
        <CaseHead n="04" kicker="Automation" title={<span id="auto-title">Report automation</span>} chips={['In use']}
          summary="Recurring reports that build, format and send themselves." />
        <div className="case-part">
          <div className="case-notes">
            <Notes rows={[
              ['Problem', 'Recurring reports had to be exported, formatted and sent by hand.'],
              ['Approach', 'The patient follow-up list is one of several reports I automated. Power BI exports it, Power Automate sends the rows in batches to an Excel Office Script that builds and formats the workbook, and the team receives it by email on schedule.'],
              ['Result', 'An estimated 10+ staff hours saved each week across all of them. An estimate, not a time study.'],
              ['Stack', 'Power BI · Power Automate · Excel Office Scripts'],
            ]} />
          </div>
          <div className="case-media">
            <Flow label="Report automation steps" steps={[
              ['Power BI', 'exports the list'], ['Power Automate', 'sends rows in batches'], ['Office Script', 'builds and formats the workbook'], ['Email', 'arrives on schedule'],
            ]} />
            <Shot src="/work/powerbi/07-follow-up-list.webp" title="Patient Follow-up List" caption="The report behind one of the automated workbooks." ratio="16 / 9.4" />
          </div>
        </div>
      </article>

      {/* 05 Voice */}
      <article id="voice" className="container case" aria-labelledby="voice-title">
        <CaseHead n="05" kicker="Voice" title={<span id="voice-title">Voice assistant</span>} chips={['Prototype']}
          summary="A voice call inside the clinical note page." />
        <div className="case-part">
          <div className="case-notes">
            <Notes rows={[
              ['Problem', 'During a visit, a clinician may need a quick answer from the chart, such as current medications, without stopping to type.'],
              ['Approach', [
                'I integrated a voice call into the note page. The browser streams audio to OpenAI’s GPT Realtime model.',
                'Visit questions go to the note assistant, which reads the transcript, chart and notes.',
                'The voice layer is instructed to keep numbers, units and negations intact.',
                'The call ends when visit recording starts, so its speech never enters the clinical transcript.',
              ]],
              ['Result', 'Not measured yet; this is a working demo.'],
              ['Stack', 'OpenAI GPT Realtime · Django · Browser audio streaming'],
            ]} />
          </div>
          <div className="case-media">
            <figure className="video">
              <div className="mat">
                <video className="shot" controls playsInline preload="none" poster="/work/voice/poster.webp" width="1700" height="1022">
                  <source src="/work/voice/demo.mp4" type="video/mp4" />
                </video>
              </div>
              <figcaption><strong>Demo with sound.</strong> A medication question, then an allergy follow-up. Answers link to timestamps in the transcript.</figcaption>
            </figure>
          </div>
        </div>
      </article>

      <section className="container earlier" aria-labelledby="earlier-title">
        <p className="kicker">Before healthcare</p>
        <h2 id="earlier-title">Earlier work</h2>
        <ul>
          {earlier.map(([title, where, text, link]) => (
            <li key={title}>
              <p className="earlier-where">{where}</p>
              <div>
                <h3>{title}</h3>
                <p>{text}{link && <> <a href={link[0]} target="_blank" rel="noreferrer">{link[1]}</a></>}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
