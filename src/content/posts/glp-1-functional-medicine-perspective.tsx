import { Link } from 'react-router-dom';

export const meta = {
  slug: 'glp-1-functional-medicine-perspective',
  title: "GLP-1s and Functional Medicine: An Honest Physician's Take on Ozempic",
  description:
    "A physician and medical scientist explains where GLP-1 drugs like Ozempic, Wegovy, Mounjaro and Zepbound fit — what they actually do, who they help, what they cost long-term, and how to use them inside a real metabolic plan.",
  excerpt:
    "GLP-1s are not magic and they are not cheating. They are the most consequential metabolic drugs in a generation — and they are being prescribed at scale by clinicians who have not thought hard about what comes next.",
  category: 'Metabolic Health',
  tags: ['GLP-1', 'Ozempic', 'Wegovy', 'Mounjaro', 'metabolic health', 'weight loss', 'functional medicine'],
  date: '2026-05-28',
  readMinutes: 12,
  author: 'Dr. Erick Kaufman, MD',
  pillar: true,
};

export default function Post() {
  return (
    <>
      <p className="lead">
        GLP-1 receptor agonists — semaglutide (Ozempic, Wegovy), tirzepatide (Mounjaro,
        Zepbound), and the newer dual and triple agonists coming behind them — are the
        most consequential metabolic drugs of the last 30 years. They also expose
        everything broken about how American medicine handles chronic disease: prescribed
        in 7-minute visits, with little nutritional support, no muscle-preservation plan,
        and almost no thinking about year three. As a physician, medical scientist, and
        a co-founder of <Link to="/holistically-rx">Holistically Rx</Link>, here is the
        honest functional-medicine take on these drugs in 2026.
      </p>

      <h2 id="what-they-actually-do">What GLP-1s actually do</h2>

      <p>
        GLP-1 (glucagon-like peptide-1) is a gut hormone released in response to food. It
        signals satiety to the brain, slows gastric emptying, and improves insulin
        secretion in response to glucose. GLP-1 receptor agonists are synthetic analogs
        that bind those receptors much longer and more strongly than the natural
        hormone — so patients feel full earlier, stay full longer, and lose interest in
        the foods that drove most of their excess intake.
      </p>

      <p>
        Newer agents combine GLP-1 with other gut-hormone receptors:
      </p>

      <ul>
        <li><strong>Semaglutide</strong> (Ozempic for diabetes, Wegovy for obesity) —
          GLP-1 only.</li>
        <li><strong>Tirzepatide</strong> (Mounjaro for diabetes, Zepbound for obesity) —
          dual GLP-1 + GIP agonist; meaningfully greater average weight loss.</li>
        <li><strong>Retatrutide and successors</strong> — triple agonists (GLP-1 + GIP +
          glucagon) showing even larger effects in trials.</li>
      </ul>

      <h2 id="what-the-evidence-shows">What the evidence actually shows</h2>

      <ul>
        <li><strong>Weight loss:</strong> ~15% average total body weight at 68 weeks
          with semaglutide 2.4 mg; ~20%+ with tirzepatide at top doses. For comparison,
          lifestyle programs average 3–5%; older anti-obesity meds 5–10%.</li>
        <li><strong>Cardiovascular outcomes:</strong> SELECT trial showed a 20% reduction
          in major adverse cardiovascular events in patients with obesity and preexisting
          cardiovascular disease — a first for an obesity medication.</li>
        <li><strong>Kidney outcomes:</strong> Slowing of chronic kidney disease progression
          in diabetic and non-diabetic patients.</li>
        <li><strong>Sleep apnea:</strong> Clinically meaningful reductions in apnea-
          hypopnea index.</li>
        <li><strong>Liver:</strong> Improvement in MASH (metabolic dysfunction-associated
          steatohepatitis).</li>
        <li><strong>Addiction signals:</strong> Emerging evidence — not yet definitive —
          for reduced alcohol craving, nicotine use, and possibly other reward-driven
          behaviors.</li>
      </ul>

      <p>
        These are not marketing claims. These are randomized controlled trial outcomes
        that have shifted how I — and most physicians I respect — think about obesity as
        a chronic disease. For the right patient, refusing to discuss GLP-1s is no longer
        defensible.
      </p>

      <h2 id="what-they-dont-do">What they do not do</h2>

      <p>
        GLP-1s do not, by themselves, build muscle, fix nutritional deficiencies, repair
        gut health, address sleep, lower cortisol, or solve the behavioral patterns that
        contributed to metabolic disease in the first place. They reduce intake. That is
        a powerful lever — but it is one lever.
      </p>

      <p>
        Used naively, GLP-1s reliably produce a predictable problem: significant lean
        mass loss alongside the fat loss. The standard estimate is that roughly 25–40%
        of weight lost on these drugs is lean mass — including muscle and bone — unless
        protein intake and resistance training are aggressively protected. For a 45-year-
        old woman or a 65-year-old patient already at risk for sarcopenia, that matters
        enormously for the next 20 years.
      </p>

      <h2 id="real-side-effects">The real side-effect profile</h2>

      <ul>
        <li><strong>GI:</strong> Nausea, vomiting, diarrhea, constipation, reflux — common,
          usually dose-dependent, often manageable with slow titration.</li>
        <li><strong>Gallbladder disease:</strong> Increased risk of cholelithiasis and
          cholecystitis, particularly with rapid weight loss.</li>
        <li><strong>Pancreatitis:</strong> Rare but real signal; abdominal pain warrants
          immediate evaluation.</li>
        <li><strong>Gastroparesis-like syndromes:</strong> Persistent in a small subset of
          patients, sometimes beyond drug discontinuation.</li>
        <li><strong>Medullary thyroid carcinoma:</strong> Boxed warning based on rodent
          data; absolute contraindication in MEN-2 and personal/family history of MTC.</li>
        <li><strong>Muscle and bone loss</strong> if no preservation plan.</li>
        <li><strong>Psychological:</strong> Mixed signals on mood; warrants attention in
          patients with active eating-disorder history.</li>
      </ul>

      <h2 id="year-three">The question almost no one is asking: year three</h2>

      <p>
        Discontinuation studies are now clear: patients who stop GLP-1s without an
        intensive maintenance plan regain roughly two-thirds of lost weight within a
        year, with reaccumulation of cardiometabolic risk. These drugs were designed for
        chronic use, the way blood pressure medications are. The honest framing is
        either:
      </p>

      <ul>
        <li>Lifelong therapy with ongoing monitoring, or</li>
        <li>A defined window with a deliberate, supported off-ramp built around muscle
          mass, protein, training, sleep, and behavioral patterns that can carry the
          result.</li>
      </ul>

      <p>
        Most patients are being prescribed these drugs with neither plan articulated. That
        is the gap a competent functional or integrative practice fills.
      </p>

      <h2 id="who-they-help">Who I think they genuinely help</h2>

      <ul>
        <li>Patients with type 2 diabetes — particularly those with cardiovascular or
          kidney disease.</li>
        <li>Patients with obesity (BMI ≥30, or ≥27 with comorbidity) who have not
          succeeded with lifestyle change alone — and who are willing to build the
          surrounding plan.</li>
        <li>Patients with MASH, sleep apnea, or PCOS where weight loss meaningfully
          changes disease trajectory.</li>
        <li>Some patients with longstanding food noise or reward-driven eating who
          describe relief on these drugs that no other intervention has produced.</li>
      </ul>

      <h2 id="who-should-think-twice">Who should think twice</h2>

      <ul>
        <li>Patients with active eating disorder or a recent history of one.</li>
        <li>Patients without a plan to preserve muscle and bone — particularly older
          adults and postmenopausal women.</li>
        <li>Patients seeking 10–15 pounds of cosmetic weight loss; the risk-benefit is
          rarely favorable here regardless of what telehealth marketing implies.</li>
        <li>Patients with gastroparesis, severe reflux, or a personal/family history of
          medullary thyroid carcinoma.</li>
        <li>Patients who cannot afford or sustain ongoing therapy and who do not have a
          maintenance plan.</li>
      </ul>

      <h2 id="what-good-care-looks-like">What good GLP-1 care actually looks like</h2>

      <ol>
        <li><strong>A real evaluation.</strong> Metabolic labs, body composition (DEXA or
          a validated alternative), nutrition history, training history, sleep, stress,
          medications, mental health.</li>
        <li><strong>A protein floor.</strong> Most patients need 1.2–1.6 g/kg of protein
          on these drugs — they will not eat it accidentally because appetite is
          suppressed.</li>
        <li><strong>Resistance training, non-negotiable.</strong> Two to four sessions
          per week, progressive overload. This is the single biggest determinant of how
          much lean mass you keep.</li>
        <li><strong>Slow titration.</strong> Match the dose to symptoms and progress, not
          a calendar.</li>
        <li><strong>Monitoring.</strong> Body composition, not just scale. Metabolic labs
          at baseline, 3 months, 6 months, then annually. Bone density on appropriate
          patients.</li>
        <li><strong>A behavioral and lifestyle layer.</strong> Sleep, alcohol, stress,
          ultra-processed food — because the drug is reducing intake, not retraining
          habits.</li>
        <li><strong>An off-ramp plan from day one</strong> — even if the patient never
          uses it.</li>
        <li><strong>Coordination with the patient's PCP and any specialists.</strong></li>
      </ol>

      <h2 id="compounded">A word on compounded GLP-1s</h2>

      <p>
        Compounded semaglutide and tirzepatide proliferated during the FDA shortage. With
        the shortages now resolved for most products, many compounded formulations are
        operating in a far grayer regulatory space than patients realize. Sourcing,
        purity, and dose accuracy vary widely. If you are using a compounded product,
        verify that the compounding pharmacy is 503A or 503B registered, get clear
        documentation of the active ingredient and source, and understand that this is
        not generic medication — it is a different supply chain with different oversight.
      </p>

      <h2 id="how-we-do-it">How we do this</h2>

      <p>
        Through <Link to="/holistically-rx">Holistically Rx</Link>, GLP-1 therapy — when
        clinically appropriate — sits inside a metabolic plan that includes body
        composition, protein and training, lab monitoring, behavioral coaching, and a
        defined long-term strategy. The goal is not the lowest possible weight on a
        scale. The goal is durable metabolic health that holds up at 70.
      </p>

      <p>
        For how functional and conventional medicine fit together more broadly, see{' '}
        <Link to="/blog/functional-vs-conventional-medicine">functional vs. conventional
        medicine</Link>. For women navigating perimenopause alongside metabolic
        changes — a common and under-addressed combination — see{' '}
        <Link to="/blog/perimenopause-vs-menopause">perimenopause vs. menopause</Link>.
        For a deep dive on oral tirzepatide outcomes from the Holistically Rx clinical
        team, see their{' '}
        <a
          href="https://holisticallyrx.com/health-blog/unlock-your-weight-loss-potential-with-oral-tirzepatide"
          target="_blank"
          rel="noopener"
        >
          oral tirzepatide weight-loss analysis
        </a>.
      </p>

      <h2 id="related-reading">Related reading from Dr. Kaufman</h2>
      <ul>
        <li><Link to="/blog/biological-age-test-longevity-blood-panel">Biological age test — what a longevity blood panel really measures</Link></li>
        <li><Link to="/blog/leaky-gut-symptoms-and-healing">Leaky gut and metabolic health</Link></li>
        <li><Link to="/blog/low-testosterone-symptoms-in-men">Low testosterone in men — symptoms, workup, and what actually works</Link></li>
        <li><Link to="/blog/perimenopause-vs-menopause">Perimenopause and metabolic shift in midlife women</Link></li>
      </ul>


      <p className="text-sm italic mt-12">
        <strong>Medical disclaimer.</strong> This article is educational only. It is not
        medical advice and does not create a doctor-patient relationship. GLP-1
        medications carry real risks and contraindications — discuss with a qualified
        clinician who knows your full history. See the full{' '}
        <Link to="/medical-disclaimer">medical disclaimer</Link> for details.
      </p>
    </>
  );
}
