import { assistantViews, cptChecks, earlier, pbiViews, projects, stats } from '../data/site.js'
import { Chip, Img, useLang } from '../components/ui.jsx'
import Carousel from '../components/Carousel.jsx'
import Cover from '../components/Cover.jsx'
import { useLightbox } from '../components/Lightbox.jsx'

const cptScreens = [
  { group: 'Decision 1.1', title: 'Asking for suggestions', caption: 'The clinician asks for suggestions while writing the note.', src: '/work/cpt/before.webp' },
  { group: 'Decision 1.1', title: 'Suggested codes', caption: 'Codes with probabilities; the clinician adds the ones they agree with.', src: '/work/cpt/after.webp' },
  ...cptChecks,
]

function Notes({ rows }) {
  const { t } = useLang()
  return (
    <dl className="notes">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{t(k)}</dt>
          <dd>{Array.isArray(v) ? <ul>{v.map(x => <li key={x}>{t(x)}</li>)}</ul> : t(v)}</dd>
        </div>
      ))}
    </dl>
  )
}

function Flow({ steps, label }) {
  const { t } = useLang()
  return (
    <ol className="flow" aria-label={t(label)}>
      {steps.map(([head, sub], i) => (
        <li key={head}><span className="flow-n">{i + 1}</span><b>{t(head)}</b>{sub && <span>{t(sub)}</span>}</li>
      ))}
    </ol>
  )
}

function CaseHead({ n, kicker, title, chips, summary }) {
  const { t } = useLang()
  return (
    <header className="case-head">
      <p className="kicker">{n} · {t(kicker)}</p>
      <h2>{title}</h2>
      <div className="case-chips">{chips.map(c => <Chip key={c}>{c}</Chip>)}</div>
      <p className="lede">{t(summary)}</p>
    </header>
  )
}

function Shot({ src, title, caption, ratio }) {
  const open = useLightbox()
  const { t } = useLang()
  return (
    <figure className="single-shot">
      <button type="button" className="mat mat-button" style={ratio ? { aspectRatio: ratio } : undefined} onClick={() => open([{ src, title, caption }])} aria-label={`${t('Enlarge')}: ${t(title)}`}>
        <span className="mat-fit"><Img className="shot" src={src} alt={t(title)} /></span>
        <span className="zoom-hint" aria-hidden="true">{t('Enlarge')}</span>
      </button>
      <figcaption><strong>{t(title)}.</strong> {t(caption)}</figcaption>
    </figure>
  )
}

export default function Work() {
  const { t } = useLang()
  return (
    <>
      <Cover>
      <section className="container page-head" aria-labelledby="work-title">
        <p className="kicker">{t("Selected work · 2025 to today")}</p>
        <h1 id="work-title">{t("Analytics, models and assistants for healthcare teams")}</h1>
        <p className="lede">{t("Work from my current role at a US healthcare company, each labeled with its real stage. Screenshots use de-identified data.")}</p>
      </section>
      </Cover>

      <section className="container" aria-label={t("In numbers")}>
        <dl className="stats">
          {stats.map(([n, label]) => <div key={n}><dt>{t(label)}</dt><dd>{n}</dd></div>)}
        </dl>
      </section>

      <nav className="container project-index" aria-label={t("Projects on this page")}>
        <ol>
          {projects.map((p, i) => (
            <li key={p.id}>
              <a href={`#${p.id}`}>
                <span className="index-thumb mat"><Img className="shot" src={p.thumb} alt="" /></span>
                <span className="index-n">0{i + 1}</span>
                <span className="index-title">{t(p.title)}</span>
                <Chip>{p.chip}</Chip>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* 01 CPT */}
      <article id="cpt" className="container case" aria-labelledby="cpt-title">
        <CaseHead n="01" kicker="Machine learning" title={<span id="cpt-title">{t("CPT code prediction")}</span>} chips={['In production', 'Testing soon']}
          summary="Suggests CPT codes from the visit note. Version 1 is in production; version 2 checks the note against AMA rules instead of past billing." />

        <div className="case-part">
          <div className="case-notes">
            <h3>{t('Current model')} <Chip>In production</Chip></h3>
            <Notes rows={[
              ['Problem', 'Every visit needs CPT codes, and the evidence is already in the note.'],
              ['Approach', [
                'TF-IDF features feed one logistic-regression classifier per code, each tuned to 80%+ precision.',
                'Billing rules keep one visit level, and each suggestion shows the words behind it.',
              ]],
              ['Stack', 'Python · scikit-learn · TF-IDF · One-vs-rest logistic regression'],
            ]} />
          </div>
          <div className="case-media">
            <div className="result">
              <p className="result-n">93.7%</p>
              <p>{t("of suggested codes matched billed codes on 12,676 held-out notes.")}</p>
            </div>
            <Flow label="How the current model works" steps={[
              ['Past notes and billed codes'], ['TF-IDF features'], ['One classifier per code'], ['Billing rules'], ['The clinician decides'],
            ]} />
            <aside className="callout">
              <p className="callout-title">{t("Where it falls short")}</p>
              <p>{t("Only 12 of 37 codes clear the precision bar, and the model copies billing habits, like defaulting to 99309.")}</p>
            </aside>
          </div>
        </div>

        <div className="case-part">
          <div className="case-notes">
            <h3>Decision 1.1 <Chip>Testing soon</Chip></h3>
            <Notes rows={[
              ['Problem', 'Version 1 can’t say what the note is missing.'],
              ['Approach', [
                'Microsoft Decision 1.1 answers 34 set questions about the note, plus one per procedure code.',
                'Python rules from the AMA E/M table turn the answers into a visit level, traceable to the note.',
                'A language model explains gaps but never picks the code.',
              ]],
              ['Result', 'None yet; integrated testing starts soon.'],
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
        <CaseHead n="02" kicker="LLM tools" title={<span id="assistant-title">{t("Clinical assistant: RAG and data agent")}</span>} chips={['Prototype']}
          summary="One chat for two kinds of questions: counting goes to SQL, reading goes to the notes." />
        <div className="case-part">
          <div className="case-notes">
            <Notes rows={[
              ['Problem', 'Staff ask counting and reading questions. SQL can’t read notes; retrieval can’t count.'],
              ['Approach', [
                'A router picks the agent for each question.',
                'The data agent writes one read-only SELECT, checked before it runs.',
                'The note agent searches 50,000 notes and cites its passages.',
              ]],
              ['Result', 'The router chose correctly on 41 of 42 test questions. Wider use waits on privacy and security review.'],
              ['Stack', 'Python · Streamlit · LangChain + OpenAI · Chroma · PostgreSQL · Plotly'],
            ]} />
          </div>
          <div className="case-media">
            <figure className="diagram" aria-label={t("How a question is routed")}>
              <div className="dg-top"><span className="dg-node">{t("Question")}</span><span className="dg-arrow" aria-hidden="true">→</span><span className="dg-node dg-strong">{t("Router")}</span></div>
              <div className="dg-branches">
                <div className="dg-branch"><b>{t("Data agent")}</b><span>{t("Read-only SQL, checked first")}</span><em>{t("Table, chart and the SQL")}</em></div>
                <div className="dg-branch"><b>{t("Note agent · RAG")}</b><span>{t("50,000 clinical notes")}</span><em>{t("Answer with cited passages")}</em></div>
                <div className="dg-branch dg-muted"><b>{t("Out of scope")}</b><span>{t("Explains what the app can answer")}</span><em>{t("No guess")}</em></div>
              </div>
            </figure>
            <Carousel items={assistantViews} label="Clinical assistant screens" ratio="16 / 9.5" />
          </div>
        </div>
      </article>

      {/* 03 Power BI */}
      <article id="power-bi" className="container case" aria-labelledby="pbi-title">
        <CaseHead n="03" kicker="Analytics" title={<span id="pbi-title">{t("Power BI reporting")}</span>} chips={['In use']}
          summary="About 20 reports that billing, audit, QA and management teams use to explore 550K+ encounters." />
        <div className="case-part case-part-wide">
          <div className="case-notes">
            <Notes rows={[
              ['Problem', 'Four teams needed answers from the same encounter data.'],
              ['Approach', 'SQL, data models and DAX, from operations to billing.'],
              ['Inside the reports', [
                'Forecasting: 30 days ahead per facility, using Ridge regression and Google’s TimesFM 2.5.',
                'Instability review: an Isolation Forest flags unusual encounters for review, not diagnosis.',
              ]],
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
        <CaseHead n="04" kicker="Automation" title={<span id="auto-title">{t("Report automation")}</span>} chips={['In use']}
          summary="Recurring reports that build, format and send themselves." />
        <div className="case-part">
          <div className="case-notes">
            <Notes rows={[
              ['Problem', 'Recurring reports had to be exported, formatted and sent by hand.'],
              ['Approach', 'Power BI, Power Automate and an Excel Office Script build the workbook and email it on schedule.'],
              ['Result', 'An estimated 10+ staff hours saved each week.'],
              ['Stack', 'Power BI · Power Automate · Excel Office Scripts'],
            ]} />
          </div>
          <div className="case-media">
            <Flow label="Report automation steps" steps={[
              ['Power BI', 'exports the list'], ['Power Automate', 'sends rows in batches'], ['Office Script', 'builds the workbook'], ['Email', 'arrives on schedule'],
            ]} />
            <Shot src="/work/powerbi/07-follow-up-list.webp" title="Patient Follow-up List" caption="The report behind one of the automated workbooks." ratio="16 / 9.4" />
          </div>
        </div>
      </article>

      {/* 05 Voice */}
      <article id="voice" className="container case" aria-labelledby="voice-title">
        <CaseHead n="05" kicker="Voice" title={<span id="voice-title">{t("Voice assistant")}</span>} chips={['Prototype']}
          summary="A voice call inside the clinical note page." />
        <div className="case-part">
          <div className="case-notes">
            <Notes rows={[
              ['Problem', 'Clinicians need quick answers from the chart, like current medications, without typing.'],
              ['Approach', [
                'The note page streams the call to OpenAI’s GPT Realtime; the note assistant answers from the transcript and chart.',
                'It is told to keep numbers, units and negations intact.',
                'The call ends when visit recording starts, so it stays out of the transcript.',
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
              <figcaption><strong>{t('Demo with sound.')}</strong> {t('A medication question, then an allergy follow-up.')}</figcaption>
            </figure>
          </div>
        </div>
      </article>

      <section className="container earlier" aria-labelledby="earlier-title">
        <p className="kicker">{t("Before healthcare")}</p>
        <h2 id="earlier-title">{t("Earlier work")}</h2>
        <ul>
          {earlier.map(([title, where, text, link]) => (
            <li key={title}>
              <p className="earlier-where">{t(where)}</p>
              <div>
                <h3>{t(title)}</h3>
                <p>{t(text)}{link && <> <a href={link[0]} target="_blank" rel="noreferrer">{t(link[1])}</a></>}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
