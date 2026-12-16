import { Link } from 'react-router-dom';

export const meta = {
  slug: 'finding-functional-medicine-doctor',
  title: "How to Find a Functional Medicine Doctor: A Medical Scientist's Honest Guide",
  description:
    "A licensed MD with 232 peer-reviewed citations walks through the questions, credentials, and red flags that actually matter when choosing a functional medicine doctor.",
  excerpt:
    "Most checklists for picking a functional medicine doctor are written by marketers. This one is written by a physician and medical scientist who built two provider networks. Here is what actually separates legitimate functional medicine from theatre.",
  category: 'Functional Medicine',
  tags: ['functional medicine', 'integrative medicine', 'patient guide', 'how to choose a doctor'],
  date: '2026-05-23',
  readMinutes: 11,
  author: 'Dr. Erick Kaufman, MD',
  pillar: true,
};

export default function Post() {
  return (
    <>
      <p className="lead">
        I have spent thirty years inside American medicine — as a physician, a medical scientist
        with 232 peer-reviewed citations, an educator, and the founder of two provider networks
        (<Link to="/holistically-rx">Holistically Rx</Link> and{' '}
        <Link to="/docs-of-cannabis">Doctors of Cannabis</Link>). I do not see patients directly
        anymore. I build and vet the networks that do. That gives me an unusual vantage point on a
        question patients ask me almost every week:
      </p>

      <blockquote>
        <p>"How do I find a real functional medicine doctor — and how do I know they are not just
        selling supplements?"</p>
      </blockquote>

      <p>
        Functional medicine is having a moment. Mark Hyman, MD made it mainstream. Andrew Huberman
        made root-cause language go viral. And in the gap, thousands of providers — some excellent,
        some unqualified, some frankly predatory — have started calling themselves "functional" or
        "integrative" doctors. The label means almost nothing on its own.
      </p>

      <p>This guide is what I tell my own family. Use it on any practice you are considering — including ours.</p>

      <h2 id="what-is-functional-medicine">What functional medicine actually is</h2>

      <p>
        Functional medicine is not a specialty board. It is a <strong>clinical approach</strong>:
        a licensed physician (MD, DO, or authorized nurse practitioner) investigates root causes —
        diet, environment, microbiome, sleep, stress, genetics, lifestyle — instead of stopping at
        symptom-matching and prescription. Done well, it is rigorous, evidence-based, and
        complementary to conventional medicine. Done badly, it is a thin wrapper around an MLM
        supplement business.
      </p>

      <p>
        The difference between the two is not the label on the door. It is the seven questions
        below.
      </p>

      <h2 id="question-1-licensure">1. Are they actually licensed — and as what?</h2>

      <p>
        Start here. Every state lets you verify a medical license in under a minute. Search the
        provider's full name on the state medical board website. You are looking for:
      </p>

      <ul>
        <li>An <strong>active</strong> license (not lapsed, suspended, or "in good standing pending
        review").</li>
        <li>The degree they advertise. "DR." in front of a name on a website is not a credential.
        MD, DO, NP, PA, ND, DC, PharmD, PhD all mean different things and have different
        prescribing authority.</li>
        <li>Any public board actions. Most are minor; a few are not.</li>
      </ul>

      <p>
        If a "functional medicine clinic" lists no MD or DO and the founder's credentials are vague
        — that is your first red flag. You cannot get root-cause medicine without someone who can
        order the labs, read them in clinical context, and prescribe when needed.
      </p>

      <h2 id="question-2-training">2. What is their actual training in functional medicine?</h2>

      <p>
        "Functional medicine certification" is not regulated. There are reputable programs (the
        Institute for Functional Medicine, the American Academy of Anti-Aging Medicine for some
        coursework, fellowships through the University of Arizona Center for Integrative Medicine).
        There are also weekend certificates that mean almost nothing.
      </p>

      <p>Ask directly:</p>

      <ul>
        <li>Where did you do your residency, and in what specialty?</li>
        <li>What functional or integrative medicine training have you completed, and over how
        many hours?</li>
        <li>Do you keep up with continuing medical education in this area?</li>
      </ul>

      <p>
        A confident clinician answers these in two sentences. Evasion is data.
      </p>

      <h2 id="question-3-labs">3. Do they explain — and own — their lab philosophy?</h2>

      <p>
        Functional medicine often uses panels that conventional primary care does not order
        routinely: comprehensive thyroid (not just TSH), nutrient and micronutrient status,
        advanced lipid panels, hormone panels, food sensitivity testing, stool analysis, organic
        acids. Some of these have strong evidence in specific clinical contexts. Some are oversold.
      </p>

      <p>A good functional medicine doctor will:</p>

      <ul>
        <li>Explain <strong>why</strong> they want each test in your case, not in general.</li>
        <li>Tell you which labs are covered by insurance and which are out-of-pocket.</li>
        <li>Acknowledge where the evidence is strong, where it is emerging, and where it is weak.</li>
        <li>Be willing to <em>not</em> order a test if you ask why and the answer is thin.</li>
      </ul>

      <p>
        Beware the provider whose intake protocol orders thousands of dollars of identical labs on
        every patient before the first visit. That is a revenue model, not a clinical decision.
      </p>

      <h2 id="question-4-supplements">4. What is their relationship with supplements?</h2>

      <p>
        This is the single biggest tell. Supplements are not bad — many are evidence-supported and
        clinically useful. But how a clinic sells them matters enormously.
      </p>

      <p>
        Reasonable: they recommend specific, professional-grade supplements through a third-party
        dispensary like <strong>Fullscript</strong> (which is what we use through HRx), they
        disclose any markup, and they prescribe targeted regimens — not "take all twenty of these."
      </p>

      <p>
        Unreasonable: they sell the supplements directly out of the office, the "treatment plan"
        is mostly a SKU list, the same brand and product mix is recommended to nearly every patient,
        or you are pressured into an autoship subscription.
      </p>

      <p>
        Ask: <em>"What percentage of your patient revenue comes from supplements?"</em> An honest
        provider will give you an honest answer.
      </p>

      <h2 id="question-5-conventional">5. How do they work with your conventional doctors?</h2>

      <p>
        Real functional medicine is not anti-medicine. It is additive. Your functional medicine
        doctor should:
      </p>

      <ul>
        <li>Coordinate with your primary care physician and specialists, with your consent.</li>
        <li>Not tell you to stop prescribed medications without a clinical rationale and a plan.</li>
        <li>Refer out — to cardiology, endocrinology, oncology, psychiatry — when you need it.</li>
        <li>Use conventional diagnostic tools (imaging, biopsy, conventional labs) when those are
        the right tool.</li>
      </ul>

      <p>
        If a provider's first move is to discredit everything your other doctors have done, walk
        out. Confidence and humility look like cooperation, not contempt.
      </p>

      <h2 id="question-6-evidence">6. Can they show you the evidence?</h2>

      <p>
        This one matters more than people realize. When a provider recommends an intervention —
        a botanical, a peptide, a hormone, an unusual diet — you should be able to ask "what is
        the best evidence for this in someone like me?" and get a specific answer. Not "studies
        have shown." Not "in my experience." A real reference: a study, a guideline, a meta-analysis,
        or an honest "the evidence here is preliminary and here is what we are watching for."
      </p>

      <p>
        I publish in this space. I know what the literature does and does not say. Patients deserve
        the same intellectual respect a colleague would get.
      </p>

      <h2 id="question-7-money">7. How do they handle money?</h2>

      <p>
        Most functional medicine is out-of-network. That is not, by itself, a problem — many
        providers cannot deliver hour-long visits and direct access on insurance reimbursement.
        What matters is transparency. Before you book, you should know:
      </p>

      <ul>
        <li>The full cost of the initial visit and follow-ups.</li>
        <li>Whether labs are billed through insurance and what your out-of-pocket exposure looks like.</li>
        <li>What is included in any "program" or "membership" — and what is added on top.</li>
        <li>Whether you can use FSA / HSA funds.</li>
      </ul>

      <p>
        A clinic that is vague about money up front will be vague about money downstream. There are
        no exceptions to this rule.
      </p>

      <h2 id="red-flags">Quick red-flag checklist</h2>

      <ul>
        <li>"Doctor" with no verifiable medical license.</li>
        <li>The same lab panel and supplement regimen for every patient.</li>
        <li>Pressure to stop conventional medications immediately.</li>
        <li>Refusal to coordinate with your primary care physician.</li>
        <li>Promises of cure for chronic disease.</li>
        <li>Supplement revenue {'>'} 40% of the practice.</li>
        <li>Vague pricing or surprise charges after the visit.</li>
      </ul>

      <h2 id="skip-the-vetting">If you would rather skip the vetting</h2>

      <p>
        I built <Link to="/holistically-rx">Holistically Rx</Link> precisely because patients kept
        asking me where to send them. Every provider in the network has already been evaluated
        against the seven questions above. They are independently licensed, they coordinate with
        your conventional doctors, they use Fullscript for any supplement recommendations, and
        their pricing is published before you book.
      </p>

      <p>
        I am no longer in clinical practice. That is intentional. My job now is to keep the
        standards high across the networks I built — so the next functional medicine doctor a
        patient meets is one I would send my own family to.
      </p>

      <h2 id="related-reading">Related reading from Dr. Kaufman</h2>
      <ul>
        <li><Link to="/blog/functional-vs-conventional-medicine">Functional vs. conventional medicine — what the data actually says</Link></li>
        <li><Link to="/blog/biological-age-test-longevity-blood-panel">Biological age test: what a longevity blood panel actually measures</Link></li>
        <li><Link to="/blog/leaky-gut-symptoms-and-healing">Leaky gut symptoms — what's real, what's hype</Link></li>
        <li><Link to="/blog/perimenopause-vs-menopause">Perimenopause vs. menopause — the physician's guide</Link></li>
      </ul>


      <p className="text-sm italic mt-12">
        <strong>Medical disclaimer.</strong> This article is educational only. It is not medical
        advice and does not create a doctor-patient relationship. See the full{' '}
        <Link to="/medical-disclaimer">medical disclaimer</Link> for details.
      </p>
    </>
  );
}
