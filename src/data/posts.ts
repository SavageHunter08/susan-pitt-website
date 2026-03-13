export interface ArticleSection {
  type: 'paragraph' | 'heading' | 'pull-quote' | 'callout' | 'list'
  text?: string
  items?: string[]
  quote?: string
  attribution?: string
  level?: 2 | 3
}

export interface BlogPost {
  slug: string
  title: string
  category: string
  readTime: string
  date: string
  excerpt: string
  content: ArticleSection[]
}

export const CATEGORIES = [
  'All',
  'Patient Guides',
  'Equity & Access',
  'Overdiagnosis',
  'Life in Surgery',
  'Women in Surgery',
]

export const POSTS: BlogPost[] = [
  {
    slug: 'thyroid-nodule-what-to-ask',
    title: 'What Your Doctor Means by "Thyroid Nodule" \u2014 and What to Ask Next',
    category: 'Patient Guides',
    readTime: '8 min',
    date: 'January 2026',
    excerpt:
      'A thyroid nodule sounds alarming. But most are harmless, and the first step is understanding what questions to ask.',
    content: [
      {
        type: 'paragraph',
        text: 'You were probably not expecting the phone call. Maybe you went in for an unrelated scan \u2014 a CT of your chest, an ultrasound of your neck \u2014 and somewhere in the radiology report, a phrase appeared that you had never thought about before: thyroid nodule. For most people, those two words carry an immediate, visceral weight. They sound like something is wrong. They sound like cancer.',
      },
      {
        type: 'paragraph',
        text: 'Here is the first thing I want you to know: most thyroid nodules are not cancer. In fact, thyroid nodules are extraordinarily common. Studies suggest that up to 65% of the general population has at least one thyroid nodule, and the vast majority of these are completely benign. Many people live their entire lives with thyroid nodules and never know it.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'So What Exactly Is a Thyroid Nodule?',
      },
      {
        type: 'paragraph',
        text: 'Your thyroid is a butterfly-shaped gland at the base of your neck, just below your Adam\u2019s apple. It produces hormones that regulate your metabolism, heart rate, and body temperature. A thyroid nodule is simply a growth of cells within the thyroid gland. It can be solid, filled with fluid, or a mix of both.',
      },
      {
        type: 'paragraph',
        text: 'Nodules form for many reasons \u2014 iodine deficiency, inflammation, overgrowth of normal thyroid tissue, or, less commonly, cancer. The challenge is that you can\u2019t tell why a nodule formed just by knowing it exists. That\u2019s why the next steps matter.',
      },
      {
        type: 'callout',
        text: 'Key fact: Roughly 5\u201315% of thyroid nodules turn out to be cancerous. Even among those that are cancer, the majority are slow-growing papillary thyroid cancers with excellent long-term outcomes.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'The Questions You Should Ask',
      },
      {
        type: 'paragraph',
        text: 'When your doctor tells you about a thyroid nodule, it\u2019s natural to feel anxious. But this is also a moment to slow down and gather information. Here are the questions I encourage every patient to ask:',
      },
      {
        type: 'list',
        items: [
          'How was the nodule found, and how big is it?',
          'Does it have any features on ultrasound that are concerning?',
          'Do I need a biopsy (fine needle aspiration), or can we monitor it?',
          'What will the biopsy tell us, and what won\u2019t it tell us?',
          'If it is cancer, what kind, and what does that mean for treatment?',
          'Is active surveillance (watching carefully) an option for me?',
        ],
      },
      {
        type: 'paragraph',
        text: 'These questions aren\u2019t just about information \u2014 they\u2019re about partnership. Understanding your situation puts you in a position to participate meaningfully in decisions about your own care.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'The Ultrasound: What Your Doctor Is Looking For',
      },
      {
        type: 'paragraph',
        text: 'Thyroid ultrasound is the most important tool for evaluating a nodule. It\u2019s painless, doesn\u2019t involve radiation, and gives your doctor a detailed look at the nodule\u2019s characteristics. Radiologists use scoring systems \u2014 like TI-RADS \u2014 to categorize nodules based on features such as composition, echogenicity, shape, margins, and the presence of calcifications.',
      },
      {
        type: 'pull-quote',
        quote: 'The goal of evaluation is not to eliminate uncertainty entirely \u2014 it\u2019s to gather enough information to make a thoughtful decision together.',
      },
      {
        type: 'paragraph',
        text: 'A nodule that is purely cystic (fluid-filled), for example, is almost always benign. A nodule that is solid, hypoechoic (darker than surrounding tissue), taller than it is wide, and has irregular margins is more concerning. Most nodules fall somewhere in between \u2014 and that\u2019s where clinical judgment comes in.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'When a Biopsy Is Recommended',
      },
      {
        type: 'paragraph',
        text: 'Not every thyroid nodule needs a biopsy. Guidelines from the American Thyroid Association recommend biopsy based on a combination of the nodule\u2019s size and its ultrasound appearance. Small nodules with reassuring features can often be followed with repeat ultrasound over time.',
      },
      {
        type: 'paragraph',
        text: 'If a biopsy is recommended, the procedure is called a fine needle aspiration (FNA). A thin needle is inserted into the nodule, usually under ultrasound guidance, to collect a small sample of cells. It takes about 15\u201320 minutes and is done in the office. Most patients describe it as uncomfortable but tolerable \u2014 similar to having blood drawn.',
      },
      {
        type: 'heading',
        level: 3,
        text: 'Understanding Biopsy Results',
      },
      {
        type: 'paragraph',
        text: 'Biopsy results are reported using the Bethesda System, which categorizes findings into six categories ranging from non-diagnostic to malignant. The most straightforward results are "benign" (Bethesda II) and "malignant" (Bethesda VI). The categories in between \u2014 especially "atypia of undetermined significance" and "follicular neoplasm" \u2014 represent areas of genuine uncertainty.',
      },
      {
        type: 'callout',
        text: 'An "indeterminate" biopsy result does not mean you have cancer. It means the cells don\u2019t look entirely normal but don\u2019t clearly look cancerous either. Additional testing, such as molecular markers, can help clarify the picture.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'The Most Important Thing',
      },
      {
        type: 'paragraph',
        text: 'If I could tell every patient one thing about thyroid nodules, it would be this: you have time. With very few exceptions, thyroid nodules and even thyroid cancers are not emergencies. There is time to get a second opinion, time to ask questions, time to process your emotions, and time to make a decision that feels right for you.',
      },
      {
        type: 'pull-quote',
        quote: 'You have time. With very few exceptions, thyroid nodules and even thyroid cancers are not emergencies.',
        attribution: 'Susan C. Pitt, MD',
      },
      {
        type: 'paragraph',
        text: 'The discovery of a thyroid nodule is the beginning of a conversation \u2014 not an endpoint. And in that conversation, your voice matters as much as any test result.',
      },
    ],
  },
  {
    slug: 'equity-gap-endocrine-surgery',
    title: 'The Equity Gap in Endocrine Surgery',
    category: 'Equity & Access',
    readTime: '12 min',
    date: 'December 2025',
    excerpt:
      "Not everyone who needs thyroid surgery gets the same care. Here\u2019s what the data shows \u2014 and what we can do about it.",
    content: [
      {
        type: 'paragraph',
        text: 'In endocrine surgery, as in so much of medicine, the care you receive depends in part on who you are and where you live. This is not a comfortable truth, but it is one that the data makes impossible to ignore.',
      },
      {
        type: 'paragraph',
        text: 'Over the past decade, my research group has studied disparities in thyroid and parathyroid surgery across the United States. What we have found is consistent and troubling: Black patients, patients with lower incomes, patients on Medicaid, and patients living in rural areas are less likely to receive guideline-concordant surgical care for endocrine conditions. The gaps are real, they are measurable, and they have consequences.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'What the Numbers Tell Us',
      },
      {
        type: 'paragraph',
        text: 'Consider thyroid cancer. When we look at national surgical databases, Black patients with thyroid cancer are more likely to undergo total thyroidectomy rather than the more conservative lobectomy that guidelines now recommend for many low-risk cases. They are more likely to present with advanced disease. They are less likely to be treated at high-volume centers, where outcomes tend to be better.',
      },
      {
        type: 'paragraph',
        text: 'For primary hyperparathyroidism, the pattern is equally stark. Despite clear evidence that parathyroidectomy is the only definitive cure, referral rates vary dramatically by race and insurance status. Patients who are uninsured or underinsured are far less likely to be referred to a surgeon at all, let alone an experienced endocrine surgeon.',
      },
      {
        type: 'pull-quote',
        quote: 'Disparities in surgical care are not accidents. They are the predictable result of systems that were not designed with equity in mind.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Beyond Access: The Quality Gap',
      },
      {
        type: 'paragraph',
        text: 'It would be tempting to reduce this problem to access alone. If we could just get more patients through the door, the thinking goes, the gap would close. But the evidence suggests something more complex. Even among patients who do reach the operating room, there are differences in the quality of care they receive.',
      },
      {
        type: 'paragraph',
        text: 'Surgeon volume matters enormously in endocrine surgery. Patients treated by high-volume surgeons have fewer complications, shorter hospital stays, and better oncologic outcomes. But high-volume surgeons tend to practice at academic medical centers in urban areas, creating a geographic lottery that disadvantages patients in rural communities.',
      },
      {
        type: 'callout',
        text: 'Research shows that patients treated by surgeons who perform more than 25 thyroidectomies per year have significantly lower complication rates, including reduced risk of recurrent laryngeal nerve injury and hypoparathyroidism.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'The Role of Implicit Bias',
      },
      {
        type: 'paragraph',
        text: 'We also have to talk about bias. Studies across medicine have demonstrated that clinicians make different recommendations for different patients based on race, language, and socioeconomic status. In surgery, this can manifest as differences in who gets referred, who gets offered minimally invasive approaches, and whose pain is taken seriously in the postoperative period.',
      },
      {
        type: 'paragraph',
        text: 'I do not believe most of this is intentional. That is precisely what makes it so difficult to address. Implicit bias operates below the level of conscious awareness, and it thrives in systems that are under-resourced, time-pressured, and structurally fragmented.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'What Can We Do?',
      },
      {
        type: 'paragraph',
        text: 'Acknowledging the problem is a necessary first step, but it is not sufficient. We need structural interventions. Based on our research and the broader literature, several approaches show promise:',
      },
      {
        type: 'list',
        items: [
          'Standardized referral pathways that reduce the role of individual clinician discretion in who gets sent to surgery.',
          'Regionalization of complex endocrine surgery to ensure patients have access to experienced surgeons, regardless of geography.',
          'Community health worker programs that help patients navigate the surgical care pathway from diagnosis through follow-up.',
          'Diversifying the surgical workforce, because representation matters for patient trust and communication.',
          'Routine collection and reporting of equity metrics at the institutional level, making disparities visible and trackable.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'The Moral Urgency',
      },
      {
        type: 'paragraph',
        text: 'I often hear colleagues express surprise when presented with these data. Surgery feels meritocratic from the inside. But the evidence is clear that outcomes look different depending on who the patient is, and that is something we must reckon with.',
      },
      {
        type: 'pull-quote',
        quote: 'Equal treatment is not the same as equitable care. Equity requires us to account for the unequal conditions patients face before they ever reach our operating rooms.',
        attribution: 'Susan C. Pitt, MD',
      },
      {
        type: 'paragraph',
        text: 'The work of closing these gaps is not glamorous. It does not involve breakthrough technologies or Nobel Prize-winning discoveries. It involves the slow, deliberate labor of redesigning systems, examining our own assumptions, and centering the patients who have been most poorly served. It is, I believe, among the most important work in surgery today.',
      },
    ],
  },
  {
    slug: 'surgeons-case-for-doing-less',
    title: "A Surgeon\u2019s Case for Doing Less",
    category: 'Overdiagnosis',
    readTime: '10 min',
    date: 'November 2025',
    excerpt:
      'Sometimes the bravest thing a surgeon can do is recommend not operating.',
    content: [
      {
        type: 'paragraph',
        text: 'I am a surgeon. I trained for years to operate, and I believe deeply in the power of surgery to change lives. But I have also come to believe that one of the most important things a surgeon can do is know when not to operate.',
      },
      {
        type: 'paragraph',
        text: 'This is a counterintuitive position for someone in my profession. Surgery is what we do. It is how we define ourselves, how we measure our productivity, and often how we are compensated. The entire infrastructure of surgical training is built around the assumption that more operating is better. But the evidence, particularly in endocrine surgery, tells a more complicated story.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'The Overdiagnosis Problem',
      },
      {
        type: 'paragraph',
        text: 'Overdiagnosis occurs when we detect a condition that would never have caused harm during a patient\u2019s lifetime. It is not a misdiagnosis \u2014 the finding is real. The problem is that treatment provides no benefit while exposing the patient to real risks. In thyroid cancer, overdiagnosis has become one of the defining challenges of modern endocrine surgery.',
      },
      {
        type: 'paragraph',
        text: 'The incidence of thyroid cancer has tripled over the past three decades, driven almost entirely by the detection of small papillary thyroid cancers through increasingly sensitive imaging. Yet the mortality rate has remained essentially flat. We are finding more cancers, but we are not saving more lives. What we are doing is operating on more people.',
      },
      {
        type: 'callout',
        text: 'Autopsy studies have found that up to 36% of people who die of unrelated causes have incidental papillary thyroid cancer that was never detected or treated during their lifetimes. Many of these cancers simply never would have mattered.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'The Hidden Costs of Doing More',
      },
      {
        type: 'paragraph',
        text: 'Every thyroid surgery carries risk. The two most significant complications are injury to the recurrent laryngeal nerve, which controls the vocal cords, and permanent hypoparathyroidism, which requires lifelong calcium supplementation. These are not trivial. A singer who loses vocal range, a teacher who can no longer project, a patient who spends years adjusting calcium doses \u2014 these are real harms caused by well-intentioned surgery.',
      },
      {
        type: 'paragraph',
        text: 'Beyond the physical risks, there is the psychological burden. A cancer diagnosis reshapes how people think about their bodies and their futures. It can affect employment, insurance, and relationships. When the cancer in question was one that would never have progressed, we have caused all of this disruption for nothing.',
      },
      {
        type: 'pull-quote',
        quote: 'The question is not whether we can operate. It is whether we should. And answering that honestly requires a kind of courage that surgical training rarely teaches.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Learning to Recommend Less',
      },
      {
        type: 'paragraph',
        text: 'The shift toward less aggressive management of low-risk thyroid cancer is supported by robust evidence. Studies from Japan, South Korea, and the United States have demonstrated that active surveillance \u2014 monitoring small, low-risk papillary thyroid cancers with regular ultrasound rather than immediately operating \u2014 is safe for carefully selected patients.',
      },
      {
        type: 'paragraph',
        text: 'But implementing this approach requires more than just reading the literature. It requires surgeons to have honest conversations with patients about uncertainty, to sit with ambiguity, and to resist the pressure \u2014 both internal and external \u2014 to default to action. It also requires us to confront our own biases about what it means to be a good surgeon.',
      },
      {
        type: 'heading',
        level: 3,
        text: 'Redefining Surgical Virtue',
      },
      {
        type: 'paragraph',
        text: 'In surgical culture, decisiveness is prized above almost everything else. The surgeon who hesitates, who suggests waiting, who recommends not operating can be perceived as lacking conviction. But I would argue that knowing when to hold back requires more judgment, not less. It demands a thorough understanding of the natural history of disease, a genuine commitment to patient-centered care, and the willingness to measure success not by what we do, but by what we prevent.',
      },
      {
        type: 'list',
        items: [
          'Not every diagnosis requires treatment.',
          'Not every treatment requires surgery.',
          'Not every surgery requires the most extensive procedure available.',
          'The absence of intervention is itself a form of care.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'A Different Kind of Bravery',
      },
      {
        type: 'paragraph',
        text: 'I still operate. I operate regularly, and I am grateful for the privilege. But I have also learned to take pride in the operations I do not perform \u2014 the patients I counsel through active surveillance, the conversations where we decide together that watching is the right choice, the moments where restraint is the most honest form of care I can offer.',
      },
      {
        type: 'pull-quote',
        quote: 'Doing less is not the same as doing nothing. Active surveillance is an active commitment \u2014 to monitoring, to communication, and to trust.',
        attribution: 'Susan C. Pitt, MD',
      },
      {
        type: 'paragraph',
        text: 'If surgery is going to earn the trust of the patients and the public it serves, we need to be honest about what we know and what we don\u2019t. That means being willing to say: this may not need an operation. It means redefining bravery not as the willingness to cut, but as the willingness to wait.',
      },
    ],
  },
  {
    slug: 'burnout-purpose-staying-human',
    title: 'On Burnout, Purpose, and Staying Human in Academic Medicine',
    category: 'Life in Surgery',
    readTime: '7 min',
    date: 'October 2025',
    excerpt:
      'The pressures of academic medicine are real. So is the work of finding meaning in them.',
    content: [
      {
        type: 'paragraph',
        text: 'There are days when academic medicine feels like an endurance test. The early mornings, the grant deadlines, the emotional weight of patient care, the committee meetings that could have been emails \u2014 it adds up.',
      },
      {
        type: 'paragraph',
        text: 'I want to be honest about this because I think our profession suffers from a culture of performative resilience. We are expected to absorb an enormous amount of difficulty without complaint, to treat exhaustion as a personal failing rather than a systemic problem, and to keep producing \u2014 papers, grants, clinical volume \u2014 regardless of the cost.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Naming the Problem',
      },
      {
        type: 'paragraph',
        text: 'Burnout in medicine is not new, but we are finally talking about it more openly. Surveys consistently show that roughly half of practicing physicians report at least one symptom of burnout: emotional exhaustion, depersonalization, or a reduced sense of personal accomplishment. Among surgeons, the rates are at least as high. Among academic surgeons who also carry research and teaching responsibilities, the pressures multiply.',
      },
      {
        type: 'paragraph',
        text: 'What I have learned over two decades in this field is that burnout is rarely about any single demand. It is about the relentless accumulation of demands without adequate recovery. It is about the gap between the work you came to do and the work the system asks of you. It is about losing touch with the parts of the job that made you choose it in the first place.',
      },
      {
        type: 'pull-quote',
        quote: 'Burnout is not a failure of individual resilience. It is a signal that the systems we work in were not designed for the humans who inhabit them.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'The Particular Weight of Surgery',
      },
      {
        type: 'paragraph',
        text: 'Surgery adds layers that other specialties do not always face. There is the physical toll: long hours standing, the precision required, the adrenaline cycle of the operating room. There is the emotional toll: the conversations with patients before and after surgery, the weight of knowing that your hands caused a complication, the cases that go badly despite everything you did right.',
      },
      {
        type: 'paragraph',
        text: 'And there is a particular loneliness to surgical practice. The operating room can feel like a bubble \u2014 you are surrounded by a team, but the responsibility is ultimately yours. When things go wrong, the isolation can be profound.',
      },
      {
        type: 'callout',
        text: 'A 2023 survey found that 62% of academic surgeons reported work-life conflict as their primary source of distress \u2014 higher than income concerns, malpractice worry, or clinical volume.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'What Has Helped Me',
      },
      {
        type: 'paragraph',
        text: 'I do not have a tidy formula for avoiding burnout. Anyone who claims to has probably not been tested hard enough yet. But I can share what has helped me stay connected to the work over the years:',
      },
      {
        type: 'list',
        items: [
          'Protecting the parts of the job that give energy. For me, that means patient conversations and mentoring trainees. I guard those fiercely.',
          'Saying no without guilt. Not every committee, review, or collaboration needs my involvement. Selectivity is not selfishness.',
          'Being honest with colleagues. Some of the most sustaining moments of my career have come from simply telling a trusted colleague that I was struggling.',
          'Investing in life outside the hospital. My family, my friendships, the non-medical parts of my identity are not luxuries. They are infrastructure.',
          'Remembering why I started. Not the idealized version, but the real reasons \u2014 curiosity, the desire to help, the fascination with how the body works.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'The Systemic Part',
      },
      {
        type: 'paragraph',
        text: 'Individual strategies matter, but I want to be clear: the solution to burnout is not better self-care. The solution is better systems. We need institutions that treat physician well-being as a structural priority, not a wellness initiative. We need workload models that account for the full scope of academic work. We need leaders who are willing to say publicly that the current pace is unsustainable.',
      },
      {
        type: 'paragraph',
        text: 'Until those changes come \u2014 and they are coming, slowly \u2014 we owe it to each other to be honest about the difficulty. Not as a performance, not as a competition, but as a practice of mutual recognition. You are not weak for feeling tired. You are human.',
      },
      {
        type: 'pull-quote',
        quote: 'The goal is not to be invulnerable. It is to remain present \u2014 to your patients, your colleagues, and yourself \u2014 even when the work is hard.',
        attribution: 'Susan C. Pitt, MD',
      },
      {
        type: 'paragraph',
        text: 'I still love this job. Most days, I feel lucky to do it. But I have stopped pretending it does not cost something, and I have found that the honesty, paradoxically, makes the work more sustainable. Purpose is not a shield against burnout. It is the thing that makes the struggle worth having.',
      },
    ],
  },
  {
    slug: 'michigan-womens-surgical-collaborative',
    title: "Why I Co-Founded the Michigan Women\u2019s Surgical Collaborative",
    category: 'Women in Surgery',
    readTime: '9 min',
    date: 'September 2025',
    excerpt:
      "Building a collaborative wasn\u2019t about adding one more thing. It was about changing the conditions that make everything else harder.",
    content: [
      {
        type: 'paragraph',
        text: 'The idea started, as many good ideas do, with frustration. Not the kind that makes you want to quit \u2014 the kind that makes you want to build something.',
      },
      {
        type: 'paragraph',
        text: 'When I arrived at the University of Michigan, I was one of a small number of women in the Department of Surgery. The challenges were familiar to any woman who has spent time in a surgical environment: the subtle questioning of competence, the assumption that you must be the nurse, the invisible tax of being the only woman in the room and feeling responsible for representing all women everywhere.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'The Numbers Behind the Frustration',
      },
      {
        type: 'paragraph',
        text: 'Women now make up roughly half of medical school graduates, yet they remain dramatically underrepresented in surgery, particularly at senior ranks. Only about 22% of full professors in academic surgery are women. The attrition rate for women in surgical training exceeds that of men, and the reasons are structural, not personal: inflexible schedules, inadequate parental leave policies, a culture that conflates dedication with self-sacrifice, and a persistent gap in sponsorship and promotion.',
      },
      {
        type: 'callout',
        text: 'Women surgeons report higher rates of burnout, are more likely to reduce clinical hours after having children, and are promoted more slowly than male peers with equivalent publication records. These are not individual failures \u2014 they are system failures.',
      },
      {
        type: 'paragraph',
        text: 'I had been having conversations about these issues with colleagues for years \u2014 in hallways, over coffee, at conferences. The conversations were always cathartic but rarely led to change. I realized that what we lacked was not awareness but infrastructure. We needed a formal structure that could translate shared frustration into collective action.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Building the Collaborative',
      },
      {
        type: 'paragraph',
        text: 'The Michigan Women\u2019s Surgical Collaborative was founded on a simple premise: women in surgery face specific, identifiable barriers, and those barriers respond to specific, evidence-based interventions. We did not want to create a support group, though support matters. We wanted to create a working group \u2014 one that could produce research, influence policy, and change the conditions that women in surgery navigate every day.',
      },
      {
        type: 'paragraph',
        text: 'Our founding members included surgeons at various career stages, from residents to full professors, across multiple surgical subspecialties. This diversity was intentional. The challenges facing a trainee who is pregnant during residency are different from those facing a mid-career surgeon negotiating for leadership roles. We needed to address the full spectrum.',
      },
      {
        type: 'pull-quote',
        quote: 'We did not want sympathy. We wanted data, structure, and the institutional will to act on both.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'What We Have Done',
      },
      {
        type: 'paragraph',
        text: 'In the years since its founding, the collaborative has focused on several concrete areas:',
      },
      {
        type: 'list',
        items: [
          'Conducting original research on gender disparities in surgical training and practice, including studies on promotion timelines, operative autonomy, and mentorship patterns.',
          'Developing a formal mentorship and sponsorship program that pairs junior women surgeons with senior advocates.',
          'Advocating for institutional policy changes, including improved parental leave, lactation support, and flexible scheduling.',
          'Creating a speaker series and workshop program that addresses topics from salary negotiation to managing microaggressions.',
          'Building a longitudinal database to track the career trajectories of women in surgery at Michigan.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Why Collaboratives Matter',
      },
      {
        type: 'paragraph',
        text: 'I am sometimes asked why a formal collaborative is necessary. Why not just mentor individually, advocate when opportunities arise, and trust that progress will come? The answer is that individual effort, while essential, is insufficient. Systems change when organizations decide to change them, and organizations change when they are presented with evidence they cannot ignore and structures that hold them accountable.',
      },
      {
        type: 'paragraph',
        text: 'A collaborative provides both. It generates the data that makes invisible problems visible. It creates the collective voice that individual women often lack. And it signals to trainees and junior faculty that their institution takes gender equity seriously \u2014 not as a talking point, but as an operational commitment.',
      },
      {
        type: 'heading',
        level: 3,
        text: 'The Ripple Effect',
      },
      {
        type: 'paragraph',
        text: 'Since we started, several other departments and institutions have reached out to learn about our model. This is the most gratifying part. The problems we face at Michigan are not unique to Michigan. They are structural features of surgical culture everywhere. If our model can be adapted and replicated, the impact extends far beyond any single institution.',
      },
      {
        type: 'pull-quote',
        quote: 'The goal was never to make one institution better. It was to demonstrate that change is possible \u2014 and to give others a blueprint.',
        attribution: 'Susan C. Pitt, MD',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Looking Forward',
      },
      {
        type: 'paragraph',
        text: 'We are not finished. The collaborative continues to expand its research portfolio, and we are now exploring intersectionality \u2014 how gender interacts with race, ethnicity, and other dimensions of identity to shape the surgical experience. We are also beginning to address the culture of surgery itself: the norms, the expectations, the unwritten rules that determine who thrives and who leaves.',
      },
      {
        type: 'paragraph',
        text: 'I co-founded this collaborative because I believe surgery is better when it includes everyone. Not as a feel-good platitude, but as an empirical claim: diverse teams make better decisions, and patients receive better care when their surgeons reflect the communities they serve. The collaborative is one small contribution to making that vision real.',
      },
    ],
  },
  {
    slug: 'active-surveillance-thyroid-cancer',
    title: 'Active Surveillance for Thyroid Cancer: What Patients Should Know',
    category: 'Patient Guides',
    readTime: '6 min',
    date: 'August 2025',
    excerpt:
      'For some low-risk thyroid cancers, watching carefully may be just as safe as surgery.',
    content: [
      {
        type: 'paragraph',
        text: 'For decades, the standard approach to thyroid cancer has been surgery. But a growing body of evidence suggests that for certain small, low-risk papillary thyroid cancers, active surveillance \u2014 careful monitoring without immediate surgery \u2014 may be a safe and reasonable alternative.',
      },
      {
        type: 'paragraph',
        text: 'If your doctor has mentioned active surveillance as an option, you probably have questions. This guide is designed to help you understand what active surveillance involves, who it is appropriate for, and how to think about the decision.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'What Is Active Surveillance?',
      },
      {
        type: 'paragraph',
        text: 'Active surveillance means closely monitoring a known cancer with regular ultrasounds and clinical visits, rather than treating it with surgery right away. It is not the same as ignoring the cancer or hoping it goes away. It is a structured program of observation, with surgery remaining an option if the cancer shows signs of growing or changing.',
      },
      {
        type: 'callout',
        text: 'Active surveillance is not "doing nothing." It is a deliberate, monitored approach with clear criteria for when to intervene. You and your doctor will follow a specific schedule of check-ups and imaging.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Who Is a Candidate?',
      },
      {
        type: 'paragraph',
        text: 'Active surveillance is generally considered appropriate for patients who meet specific criteria. Not every thyroid cancer is a candidate. The approach works best for:',
      },
      {
        type: 'list',
        items: [
          'Small papillary thyroid cancers, typically less than 1.5 centimeters.',
          'Cancers that are confined to the thyroid gland with no evidence of spread to lymph nodes or other structures.',
          'Cancers that are not located near the trachea or recurrent laryngeal nerve, where growth could cause problems.',
          'Patients who are comfortable with the idea of monitoring rather than immediate surgery.',
          'Patients who have access to reliable follow-up care, including regular ultrasound monitoring.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Your doctor will review your specific situation \u2014 the size and location of the cancer, your overall health, and your personal preferences \u2014 to help determine whether active surveillance is right for you.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'What Does the Evidence Say?',
      },
      {
        type: 'paragraph',
        text: 'The strongest evidence for active surveillance comes from Japan, where large studies have followed patients with small papillary thyroid cancers for more than 20 years. These studies have shown that the vast majority of small papillary thyroid cancers do not grow significantly over time. Only about 8% of cancers under observation grew by more than 3 millimeters over a 10-year period, and fewer than 4% developed lymph node spread.',
      },
      {
        type: 'paragraph',
        text: 'Critically, patients who eventually did need surgery after a period of surveillance had outcomes that were just as good as patients who had surgery immediately. In other words, waiting did not compromise their care.',
      },
      {
        type: 'pull-quote',
        quote: 'The evidence shows that for carefully selected patients, active surveillance does not compromise outcomes. Surgery remains available if and when it is needed.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'What Monitoring Looks Like',
      },
      {
        type: 'paragraph',
        text: 'If you and your doctor choose active surveillance, you can expect a monitoring schedule that typically includes:',
      },
      {
        type: 'list',
        items: [
          'Neck ultrasound every 6 months for the first 1\u20132 years, then annually if the cancer remains stable.',
          'Regular clinical appointments to discuss your symptoms, concerns, and any changes.',
          'Blood tests to monitor thyroid function.',
          'Clear criteria for when to consider surgery: significant growth, development of lymph node involvement, or patient preference to proceed with treatment.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'The Emotional Side',
      },
      {
        type: 'paragraph',
        text: 'I want to acknowledge something that the medical literature sometimes overlooks: living with a known cancer, even a low-risk one, is emotionally complex. Some patients find active surveillance empowering \u2014 they feel informed, involved, and reassured by regular monitoring. Others find the uncertainty difficult to tolerate. Both responses are completely valid.',
      },
      {
        type: 'paragraph',
        text: 'If you find that the anxiety of surveillance is affecting your quality of life, that is important information. It does not mean you made the wrong choice. It means your circumstances have changed, and you should discuss surgery with your doctor. The option to operate is always on the table.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Making the Decision',
      },
      {
        type: 'paragraph',
        text: 'There is no single right answer. Both surgery and active surveillance are reasonable options for appropriate candidates, and the best choice depends on your individual circumstances, values, and preferences. Some questions that may help you think through the decision:',
      },
      {
        type: 'list',
        items: [
          'How do I feel about living with a known cancer that is being monitored?',
          'Am I comfortable with regular follow-up visits and ultrasounds?',
          'What matters most to me: avoiding surgery or resolving the diagnosis?',
          'Do I have reliable access to follow-up care?',
        ],
      },
      {
        type: 'pull-quote',
        quote: 'The best treatment decision is one that reflects both the evidence and your values. You are the expert on your own life.',
        attribution: 'Susan C. Pitt, MD',
      },
      {
        type: 'paragraph',
        text: 'Whatever you decide, know that you are not alone in this process. Your medical team is there to provide information, answer questions, and support you through the decision. And if your feelings change over time \u2014 as they often do \u2014 that is okay. Good care adapts to the patient, not the other way around.',
      },
    ],
  },
]

export function getPostBySlug(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug)
}

export function getRelatedPosts(currentSlug: string, count = 3): BlogPost[] {
  const current = getPostBySlug(currentSlug)
  if (!current) return POSTS.slice(0, count)
  const sameCategory = POSTS.filter(
    (p) => p.slug !== currentSlug && p.category === current.category
  )
  const others = POSTS.filter(
    (p) => p.slug !== currentSlug && p.category !== current.category
  )
  return [...sameCategory, ...others].slice(0, count)
}
