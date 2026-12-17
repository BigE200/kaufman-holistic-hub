import { Fragment, type ReactNode } from 'react';

export const meta = {
  slug: 'time-under-temperature-artemis-t-shape-2',
  title: 'Time Under Temperature: The Thermal Biology Behind the Artemis T-Shape 2',
  description:
    "A physician's look at the thermal biology behind the Artemis T-Shape 2: heat shock proteins, CEM43 thermal dose, RF collagen data, and honest limits.",
  excerpt:
    'A physician\'s look at what the literature does, and does not, tell us about warming tissue on purpose.',
  category: 'Thermal Biology',
  tags: [
    'Artemis T-Shape 2',
    'mild hyperthermia',
    'heat shock proteins',
    'CEM43 thermal dose',
    'radiofrequency',
    'photobiomodulation',
  ],
  date: '2026-12-17',
  readMinutes: 9,
  author: 'Dr. Erick Kaufman, MD',
  clinician: true,
};

/** Inline citation such as [5,6], each number linked to its reference. */
const Cite = ({ n }: { n: number[] }) => (
  <span className="whitespace-nowrap">
    [
    {n.map((num, i) => (
      <Fragment key={num}>
        {i > 0 && ','}
        <a href={`#ref-${num}`} aria-label={`Reference ${num}`}>
          {num}
        </a>
      </Fragment>
    ))}
    ]
  </span>
);

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="break-words">
    {children}
  </a>
);

const Doi = ({ id }: { id: string }) => <Ext href={`https://doi.org/${id}`}>doi:{id}</Ext>;
const Pmid = ({ id }: { id: string }) => (
  <Ext href={`https://pubmed.ncbi.nlm.nih.gov/${id}/`}>PMID: {id}</Ext>
);
const Pmcid = ({ id }: { id: string }) => (
  <Ext href={`https://pmc.ncbi.nlm.nih.gov/articles/${id}/`}>PMCID: {id}</Ext>
);

export default function Post() {
  return (
    <>
      <p className="lead">
        <em>
          A physician's look at what the literature does, and does not, tell us about warming
          tissue on purpose
        </em>
      </p>

      <p>
        Erick Kaufman, MD | Internal medicine physician, ophthalmology-trained | Co-Founder,
        Holistically Rx, Springfield, Missouri
      </p>

      <h2 id="treatment-room">A question from the treatment room</h2>

      <p>
        A patient recently sat up from the table after her Artemis T-Shape 2 session, one visit
        in a planned series. For most of that session, the treated skin had been held several
        degrees above its normal resting temperature.
      </p>

      <p>She felt fine: warm, a little flushed, ready to go home.</p>

      <p>
        I spent years working with lasers, starting with four years of ophthalmology residency,
        where the gap between a therapeutic dose and a burn is narrow. So I wanted to know: what
        is actually happening in tissue held a few degrees above normal for most of an hour,
        repeatedly, over weeks? This is my attempt to answer that from the literature, including
        where the answer is still "we don't know."
      </p>

      <h2 id="device">The device, and what it is cleared for</h2>

      <p>
        The T-Shape 2 is made by B&amp;M S.R.L. in Milan, Italy, and distributed in the United
        States by Artemis. It received FDA 510(k) clearance as a Class II device (K231092) in
        September 2023 <Cite n={[1]} />. It combines four modalities:
      </p>

      <ul>
        <li>
          <strong>Bipolar radiofrequency (RF)</strong> at selectable frequencies of 500 kHz, 1 MHz
          and 1.5 MHz (the FDA summary also lists 2 MHz) <Cite n={[1]} />
        </li>
        <li>
          <strong>Low-level laser therapy (LLLT)</strong> at 650 nm and 980 nm, continuous wave{' '}
          <Cite n={[1]} />
        </li>
        <li>
          <strong>Endodermic vacuum massage</strong> with motorized rollers <Cite n={[1]} />
        </li>
        <li>
          <strong>Mesospheric activation</strong>, a handpiece with 45 motorized rotating spheres{' '}
          <Cite n={[1]} />
        </li>
      </ul>

      <p>
        The cleared indications are relief of minor muscle aches and pain, relief of muscle
        spasms, temporary improvement of local blood circulation, and temporary reduction in the
        appearance of cellulite <Cite n={[1]} />.
      </p>

      <p>
        <strong>The clearance does not cover fat reduction or skin tightening.</strong> What
        follows about collagen and remodeling is mechanistic reasoning from the broader
        literature, not a cleared claim for this device.
      </p>

      <p>
        Treatment is given as a series. The manufacturer's own studies used 10 sessions{' '}
        <Cite n={[2]} />, and published guidance generally runs from 6 to 18 sessions, tailored
        by the provider. Artemis's materials list target skin temperatures of roughly 40–43 °C,
        with some protocols reaching 45 °C.
      </p>

      <h2 id="zone">The 40–45 °C zone</h2>

      <p>Mild hyperthermia is one of the better-characterized ranges in cell biology.</p>

      <p>
        At around 41 °C, cells begin rapid changes in gene expression, including production of
        heat shock proteins (HSPs) <Cite n={[3]} />. HSPs are molecular chaperones. They help
        refold proteins that heat has partly unfolded, they blunt apoptotic signaling, and they
        help stabilize the cytoskeleton. In a mouse laser model, Sajjadi and colleagues tracked
        two of them over time: HSP70 outlined the zone of thermal injury, while HSP47, a
        collagen-specific chaperone, tracked recovery and healing <Cite n={[4]} />.
      </p>

      <p>
        Xu and colleagues describe 40–42 °C as a range that causes no damage at the cellular
        level while increasing blood flow and the rate of ion diffusion across cell membranes{' '}
        <Cite n={[3]} />.
      </p>

      <p>
        Above that, the curve bends. In Dewhirst's classic cell-survival data, there is very
        little cytotoxicity after five hours at 42 °C. At 42.5 °C, five hours produces three logs
        of cell kill <Cite n={[6]} />. For most mammalian cells in vitro, the inflection sits
        near 42.5–43 °C <Cite n={[5, 6]} />.
      </p>

      <p>
        A surface target in the low 40s °C is aimed at the stimulatory side of that line, not the
        destructive side.
      </p>

      <h2 id="cem43">"Time under temperature" has a name: CEM43</h2>

      <p>
        The hyperthermia field formalized time-and-temperature dosing decades ago. Sapareto and
        Dewey proposed a thermal isoeffect dose based on Arrhenius kinetics <Cite n={[7]} />. Any
        time-temperature history can be converted into{' '}
        <strong>cumulative equivalent minutes at 43 °C (CEM43)</strong>:
      </p>

      <div
        role="math"
        aria-label="CEM43 equals t times R to the power of 43 minus T"
        className="not-prose my-8 rounded-xl border border-medical-gray-200 bg-medical-primary/5 px-6 py-5 text-center font-mono text-xl sm:text-2xl text-professional-navy overflow-x-auto"
      >
        CEM43 = <em>t</em> × R<sup>(43 − <em>T</em>)</sup>
      </div>

      <p>
        Here <em>t</em> is minutes at average temperature <em>T</em>. In the standard
        rodent-derived convention, <strong>R = 0.25 below 43 °C</strong> (each degree lower needs
        about four times the exposure) and <strong>R = 0.5 above 43 °C</strong> (each degree
        higher roughly halves the time) <Cite n={[5, 6, 7]} />. CEM43 has been used to relate
        thermal exposure to tissue effects and outcomes in experimental and clinical hyperthermia{' '}
        <Cite n={[5, 6]} />. Intervals are summed across the whole heating history{' '}
        <Cite n={[6]} />.
      </p>

      <p>
        <strong>An illustrative example, not a measurement:</strong> 45 minutes at a steady 41 °C
        works out to 45 × 0.25² ≈ 2.8 CEM43. At 42 °C, it is about 11 CEM43.
      </p>

      <p>
        Two cautions: a surface temperature is not a tissue temperature, and a session is not a
        steady plateau.
      </p>

      <p>
        What about a full series? The framework supports the idea that exposure accumulates, but
        not simply adding the session totals together. Sessions days apart are separate
        exposures, and thermotolerance, the acquired resistance that follows heat stress, shifts
        the Arrhenius curve right by about 1–2 °C <Cite n={[6]} />. Repeated, spaced, sub-damage
        exposures fit the framework conceptually; they are not one dose to be totaled.
      </p>

      <h2 id="collagen">What RF does to collagen</h2>

      <p>
        In a Wistar rat study, Meyer and colleagues applied capacitive RF and took biopsies 30
        days later. Treated skin showed significant FGF2 overexpression, increased microvessel
        density (neoangiogenesis), higher COX-2 and increased dermal thickness compared with
        controls <Cite n={[8]} />. The groups were small (n = 5 each), and the device type
        differed from bipolar RF.
      </p>

      <p>
        Human work is thinner but consistent. Zelickson's pilot study found collagen fibrils with
        increased diameter and loss of distinct borders after RF, plus increased type I collagen
        mRNA <Cite n={[9]} />. Meshkinpour treated hypertrophic scars and keloids in 10 subjects
        and found increased collagen production (type III &gt; type I). It peaked at 6–10 weeks
        and had not returned to baseline at 12 weeks, although clinical appearance did not change
        significantly <Cite n={[10]} />.
      </p>

      <p>
        Temperature is the dividing line. Immediate collagen contraction is linked to dermal
        temperatures near 65 °C, while a slower mechanism, heated fibroblasts increasing collagen
        production, is proposed at lower temperatures <Cite n={[11]} />. Dayan and colleagues
        also found no compromise of perfusion or lymphatic drainage on imaging after RF in 37
        patients <Cite n={[11]} />. A surface-targeted, low-40s °C protocol is plausibly working
        through the slower pathway, not acute contraction.
      </p>

      <h2 id="lymphedema">A clue from lymphedema</h2>

      <p>
        Li and colleagues treated 64 patients with late stage II–III extremity lymphedema using
        far-infrared thermotherapy alone: 20 two-hour sessions with the machine held at 42 °C{' '}
        <Cite n={[12]} />.
      </p>

      <p>
        Limb circumference improved significantly (p &lt; 0.001), along with skin elasticity and
        ultrasound signs of fibrosis. In the 12 patients who also had laboratory testing, local
        tissue-fluid TGF-β1 (p = 0.041) and IL-18 (p = 0.049) fell after treatment{' '}
        <Cite n={[12]} />. These are central fibrosis-associated cytokines.
      </p>

      <p>
        There was no control group, and 42 °C was the device setting, not tissue temperature.
        Still, it is human evidence that repeated mild heat can change the fibrotic environment,
        consistent with thermotherapy supporting rather than harming lymphatic function{' '}
        <Cite n={[11, 12]} />.
      </p>

      <h2 id="photonic">The photonic component</h2>

      <p>
        The 650 nm and 980 nm sources fall inside the red-to-near-infrared optical window,
        roughly 600–1100 nm <Cite n={[15]} />. In the leading model, cytochrome c oxidase, the
        terminal enzyme of the mitochondrial electron transport chain, absorbs these photons,
        boosting ATP production and modulating reactive oxygen species and nitric oxide{' '}
        <Cite n={[13, 14, 15]} />. Downstream effects include inflammatory signaling through
        NF-κB <Cite n={[15]} />.
      </p>

      <p>
        A 2024 meta-analysis of 10 placebo-controlled trials (542 participants) with knee
        osteoarthritis found a moderate reduction in pain at rest, though the certainty of
        evidence was very low <Cite n={[16]} />. A 2025 Delphi consensus in the Journal of the
        American Academy of Dermatology graded radiation dermatitis as Level IA and wound healing
        as Level IB <Cite n={[17]} />. MASCC/ISOO guidelines recommend specific PBM protocols for
        preventing oral mucositis in defined cancer populations <Cite n={[18]} />.
      </p>

      <p>
        As Glass puts it, LLLT's "ubiquity and commercial success have outpaced empirical
        approaches" <Cite n={[14]} />, and dosing remains poorly standardized{' '}
        <Cite n={[13, 15]} />.
      </p>

      <h2 id="limitations">Honest limitations</h2>

      <ul>
        <li>
          <strong>Most thermal-threshold data come from animals.</strong> Dewhirst notes there
          are virtually no data that directly measure the thermal sensitivity of human tissues{' '}
          <Cite n={[5]} />. Human in vivo parameters suggest more thermal resistance than rodent
          data <Cite n={[6]} />.
        </li>
        <li>
          <strong>CEM43 is least precise in the range that matters here.</strong> Few in vivo
          studies examine 39–42 °C, so dose estimates in that range are less precise{' '}
          <Cite n={[5, 6]} />.
        </li>
        <li>
          <strong>Thermotolerance is real.</strong> If sessions are too close together, acquired
          thermotolerance could blunt the cumulative effect <Cite n={[6]} />. The ideal interval
          for this kind of protocol is unknown.
        </li>
        <li>
          <strong>The device data are the manufacturer's.</strong> Artemis's March 2024 clinical
          review summarizes small studies of 10 sessions each <Cite n={[2]} />. In an abdomen
          study (n = 20), it reports that 80% "experienced improvements in their body," a 23%
          increase in muscle-to-fat tissue ratio, and a 14% increase in rectus abdominis
          thickness. A separate skin-laxity study (n = 20) reports visible improvement in 85% and
          a 10.6% increase in ultrasound dermis density <Cite n={[2]} />. No device-related
          adverse events are reported in the abdomen and thigh studies <Cite n={[2]} />. These
          are manufacturer-funded, without described control groups, and I found no independent
          peer-reviewed replication.
        </li>
      </ul>

      <h2 id="sun">Back to the sun</h2>

      <p>
        Think of late-afternoon sun on the skin: warm, pleasant, nowhere near a burn. That is a
        fair picture of this protocol, with one difference: the energy is controlled and
        measured. It delivers sub-damage thermal and photonic energy in a range cell biology
        reads as a repair and remodeling signal, repeated across sessions in a way that fits a
        dosing framework with real mathematical and clinical precedent.
      </p>

      <p>
        I think that hypothesis is defensible. It is not proven. It deserves independent,
        controlled study with measured tissue temperatures.
      </p>

      <p>
        <strong>Disclosure:</strong> I am co-founder of Holistically Rx, which offers Artemis
        T-Shape 2 treatments, and I have a financial interest in the device used there. I also
        have a business relationship with Artemis North America.
      </p>

      <p>
        <em>
          This article is for educational purposes for clinicians and is not medical advice.
        </em>
      </p>

      <h2 id="references">References</h2>

      <ol className="text-base [&>li]:scroll-mt-24">
        <li id="ref-1">
          U.S. Food and Drug Administration. 510(k) Premarket Notification K231092: T-SHAPE 2
          (B&amp;M S.R.L. Marketing Nel Benessere). Cleared September 22, 2023.{' '}
          <Ext href="https://www.accessdata.fda.gov/cdrh_docs/pdf23/K231092.pdf">
            https://www.accessdata.fda.gov/cdrh_docs/pdf23/K231092.pdf
          </Ext>{' '}
          ;{' '}
          <Ext href="https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K231092">
            https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K231092
          </Ext>
        </li>
        <li id="ref-2">
          Artemis. T-Shape 2 Clinical Study Review (clinical deck summary). March 2024.
          Manufacturer document, not peer reviewed.{' '}
          <Ext href="https://artemis.co/media/artemis-t-shape2-clinical-study-march-2024.pdf">
            https://artemis.co/media/artemis-t-shape2-clinical-study-march-2024.pdf
          </Ext>
        </li>
        <li id="ref-3">
          Xu N, Zhang X, Qi T, Wu Y, Xie X, Chen F, Shao D, Liao J. Biomedical applications and
          prospects of temperature-orchestrated photothermal therapy. MedComm – Biomaterials and
          Applications. 2022;1(2):e25. <Doi id="10.1002/mba2.25" />. (Corrections published 2026:{' '}
          <Doi id="10.1002/mba2.70068" />.)
        </li>
        <li id="ref-4">
          Sajjadi AY, Mitra K, Grace M. Expression of heat shock proteins 70 and 47 in tissues
          following short-pulse laser irradiation: assessment of thermal damage and healing. Med
          Eng Phys. 2013. PMID: 23587755.{' '}
          <Ext href="https://pubmed.ncbi.nlm.nih.gov/23587755/">
            https://pubmed.ncbi.nlm.nih.gov/23587755/
          </Ext>
        </li>
        <li id="ref-5">
          Dewhirst MW, Viglianti BL, Lora-Michiels M, Hanson M, Hoopes PJ. Basic principles of
          thermal dosimetry and thermal thresholds for tissue damage from hyperthermia. Int J
          Hyperthermia. 2003;19(3):267–294. <Doi id="10.1080/0265673031000119006" />.{' '}
          <Pmid id="12745972" />.
        </li>
        <li id="ref-6">
          Dewhirst MW, Viglianti BL, Lora-Michiels M, Hoopes PJ, Hanson M. Thermal dose
          requirement for tissue effect: experimental and clinical findings. Proc SPIE Int Soc
          Opt Eng. 2003;4954:37. <Doi id="10.1117/12.476637" />. <Pmcid id="PMC4188373" />.
        </li>
        <li id="ref-7">
          Sapareto SA, Dewey WC. Thermal dose determination in cancer therapy. Int J Radiat Oncol
          Biol Phys. 1984;10(6):787–800. <Doi id="10.1016/0360-3016(84)90379-1" />.{' '}
          <Pmid id="6547421" />.
        </li>
        <li id="ref-8">
          Meyer PF, de Oliveira P, Silva FKBA, et al. Radiofrequency treatment induces fibroblast
          growth factor 2 expression and subsequently promotes neocollagenesis and
          neoangiogenesis in the skin tissue. Lasers Med Sci. 2017;32(8):1727–1736.{' '}
          <Doi id="10.1007/s10103-017-2238-2" />. <Pmid id="28569344" />.
        </li>
        <li id="ref-9">
          Zelickson BD, Kist D, Bernstein E, et al. Histological and ultrastructural evaluation
          of the effects of a radiofrequency-based nonablative dermal remodeling device: a pilot
          study. Arch Dermatol. 2004;140(2):204–209. <Doi id="10.1001/archderm.140.2.204" />.{' '}
          <Pmid id="14967794" />.
        </li>
        <li id="ref-10">
          Meshkinpour A, Ghasri P, Pope K, Lyubovitsky JG, Risteli J, Krasieva TB, Kelly KM.
          Treatment of hypertrophic scars and keloids with a radiofrequency device: a study of
          collagen effects. Lasers Surg Med. 2005;37(5):343–349. <Doi id="10.1002/lsm.20268" />.{' '}
          <Pmid id="16365887" />.
        </li>
        <li id="ref-11">
          Dayan E, Theodorou S, Rohrich RJ, Burns AJ. Aesthetic applications of radiofrequency:
          lymphatic and perfusion assessment. Plast Reconstr Surg Glob Open. 2020;8(10):e3193.{' '}
          <Doi id="10.1097/GOX.0000000000003193" />. <Pmcid id="PMC7647541" />.{' '}
          <Pmid id="33173697" />.
        </li>
        <li id="ref-12">
          Li K, Zhang Z, Liu NF, Sadigh P, Evans VJ, Zhou H, Gao W, Zhang YX. Far-infrared
          radiation thermotherapy improves tissue fibrosis in chronic extremity lymphedema.
          Lymphat Res Biol. 2018. <Doi id="10.1089/lrb.2016.0057" />. <Pmid id="28961078" />.
        </li>
        <li id="ref-13">
          Glass GE. Photobiomodulation: a review of the molecular evidence for low level light
          therapy. J Plast Reconstr Aesthet Surg. 2021;74(5):1050–1060.{' '}
          <Doi id="10.1016/j.bjps.2020.12.059" />. <Pmid id="33436333" />.
        </li>
        <li id="ref-14">
          Glass GE. Photobiomodulation: the clinical applications of low-level light therapy.
          Aesthet Surg J. 2021;41(6):723–738. <Doi id="10.1093/asj/sjab025" />.{' '}
          <Pmid id="33471046" />.
        </li>
        <li id="ref-15">
          Shi L, Lu J, Wei B, Zhou P. Red and near-infrared photobiomodulation in precision
          medicine: mechanisms, dosimetry, and clinical translation. Lasers Med Sci.
          2026;41(1):276. <Doi id="10.1007/s10103-026-05077-y" />. <Pmid id="42944934" />.{' '}
          <Pmcid id="PMC13714148" />.
        </li>
        <li id="ref-16">
          Oliveira S, Andrade R, Valente C, et al. Effectiveness of photobiomodulation in
          reducing pain and disability in patients with knee osteoarthritis: a systematic review
          with meta-analysis. Phys Ther. 2024;104(8):pzae073. <Doi id="10.1093/ptj/pzae073" />.
        </li>
        <li id="ref-17">
          Maghfour J, Mineroff J, Ozog DM, et al. Evidence-based consensus on the clinical
          application of photobiomodulation. J Am Acad Dermatol. 2025;93(2).{' '}
          <Doi id="10.1016/j.jaad.2025.04.031" />.
        </li>
        <li id="ref-18">
          Zadik Y, Arany PR, Fregnani ER, et al. Systematic review of photobiomodulation for the
          management of oral mucositis in cancer patients and clinical practice guidelines.
          Support Care Cancer. 2019;27(10):3969–3983. <Doi id="10.1007/s00520-019-04890-2" />.{' '}
          <Pmid id="31286228" />.
        </li>
      </ol>
    </>
  );
}
