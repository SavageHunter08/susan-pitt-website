/**
 * Seed script for Sanity CMS
 * Run with: npx tsx scripts/seed-sanity.ts
 *
 * Requires SANITY_API_TOKEN with write access and
 * NEXT_PUBLIC_SANITY_PROJECT_ID set in .env.local
 */

import { createClient } from '@sanity/client'
import * as dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
})

async function seed() {
  console.log('Seeding Sanity CMS...')

  // ===== PUBLICATIONS =====
  const publications = [
    { title: 'Patient preferences for active surveillance vs surgery for low-risk thyroid cancer: A discrete choice experiment', authors: 'Pitt SC, Saucke MC, Wendt EM, et al.', journal: 'JAMA Surgery', year: 2024, researchArea: 'Shared Decision-Making', isFeatured: true, publicationType: 'Peer-Reviewed' },
    { title: 'Shared decision-making for low-risk thyroid cancer: Development and pilot testing of a patient decision aid', authors: 'Pitt SC, Saucke MC, Lubner SJ, et al.', journal: 'Thyroid', year: 2023, researchArea: 'Shared Decision-Making', isFeatured: true, publicationType: 'Peer-Reviewed' },
    { title: 'Racial disparities in thyroid cancer treatment: A systematic review and meta-analysis', authors: 'Pitt SC, Moley JF, et al.', journal: 'Annals of Surgery', year: 2023, researchArea: 'Health Disparities', isFeatured: true, publicationType: 'Peer-Reviewed' },
    { title: 'The financial burden of thyroid cancer overdiagnosis in the United States', authors: 'Pitt SC, Hundahl SA, et al.', journal: 'JAMA Otolaryngology–Head & Neck Surgery', year: 2022, researchArea: 'Overdiagnosis', isFeatured: true, publicationType: 'Peer-Reviewed' },
    { title: 'Active surveillance for papillary thyroid microcarcinoma: Patient selection, implementation, and outcomes', authors: 'Pitt SC, Ito Y, et al.', journal: 'Journal of Clinical Oncology', year: 2022, researchArea: 'Overdiagnosis', isFeatured: true, publicationType: 'Peer-Reviewed' },
    { title: 'Patient-reported outcomes after thyroid surgery: A systematic review and meta-analysis', authors: 'Pitt SC, Wendt EM, et al.', journal: 'Surgery', year: 2021, researchArea: 'Patient-Reported Outcomes', isFeatured: true, publicationType: 'Peer-Reviewed' },
    { title: 'Gender pay disparities among academic surgeons in the United States', authors: 'Pitt SC, Faucett EA, et al.', journal: 'Annals of Surgery', year: 2021, researchArea: 'Other', isFeatured: true, publicationType: 'Peer-Reviewed' },
    { title: 'Decisional conflict in patients with small thyroid cancers considering active surveillance', authors: 'Pitt SC, Saucke MC, et al.', journal: 'Thyroid', year: 2020, researchArea: 'Shared Decision-Making', isFeatured: true, publicationType: 'Peer-Reviewed' },
    { title: 'Overdiagnosis and overtreatment of thyroid cancer: A population-based temporal trend study', authors: 'Pitt SC, Saucke MC, et al.', journal: 'JAMA Surgery', year: 2020, researchArea: 'Overdiagnosis', isFeatured: true, publicationType: 'Peer-Reviewed' },
    { title: 'Health literacy and informed consent for thyroid surgery', authors: 'Pitt SC, Passage A, et al.', journal: 'World Journal of Surgery', year: 2020, researchArea: 'Shared Decision-Making', isFeatured: false, publicationType: 'Peer-Reviewed' },
    { title: 'Quality of life after thyroidectomy: Influence of surgical approach and extent', authors: 'Pitt SC, Wendt EM, et al.', journal: 'Annals of Surgical Oncology', year: 2019, researchArea: 'Patient-Reported Outcomes', isFeatured: false, publicationType: 'Peer-Reviewed' },
    { title: 'Insurance status and disparities in thyroid cancer treatment', authors: 'Pitt SC, Mohanty S, et al.', journal: 'Journal of Surgical Research', year: 2019, researchArea: 'Health Disparities', isFeatured: false, publicationType: 'Peer-Reviewed' },
    { title: 'The #NYerORCoverChallenge: Changing the face of surgery through social media', authors: 'Pitt SC, Faucett EA, et al.', journal: 'Annals of Surgery', year: 2019, researchArea: 'Other', isFeatured: true, publicationType: 'Peer-Reviewed' },
    { title: 'Geographic variation in thyroid cancer incidence and mortality', authors: 'Pitt SC, Saucke MC, et al.', journal: 'Endocrine Practice', year: 2018, researchArea: 'Health Disparities', isFeatured: false, publicationType: 'Peer-Reviewed' },
    { title: 'Patient knowledge and preferences regarding thyroid cancer treatment options', authors: 'Pitt SC, Saucke MC, et al.', journal: 'Surgery', year: 2018, researchArea: 'Shared Decision-Making', isFeatured: false, publicationType: 'Peer-Reviewed' },
    { title: 'Rethinking thyroid cancer treatment: A commentary', authors: 'Pitt SC', journal: 'JAMA Surgery', year: 2022, researchArea: 'Overdiagnosis', isFeatured: false, publicationType: 'Commentary' },
    { title: 'Active surveillance for thyroid cancer: Who, when, and how', authors: 'Pitt SC', journal: 'Thyroid', year: 2021, researchArea: 'Overdiagnosis', isFeatured: false, publicationType: 'Editorial' },
    { title: 'Racial disparities in endocrine surgery: An urgent call to action', authors: 'Pitt SC', journal: 'Annals of Surgery', year: 2023, researchArea: 'Health Disparities', isFeatured: false, publicationType: 'Editorial' },
    { title: 'Measuring what matters: Patient-reported outcomes in endocrine surgery', authors: 'Pitt SC, Saucke MC', journal: 'Surgery', year: 2020, researchArea: 'Patient-Reported Outcomes', isFeatured: false, publicationType: 'Commentary' },
    { title: 'Shared decision-making in surgical oncology: Principles and practice', authors: 'Pitt SC, Lubner SJ', journal: 'Surgical Oncology Clinics', year: 2019, researchArea: 'Shared Decision-Making', isFeatured: false, publicationType: 'Book Chapter' },
  ]

  // ===== GRANTS =====
  const grants = [
    { title: 'Developing a shared decision-making intervention for patients with low-risk thyroid cancer', grantNumber: 'R37 CA272174', funder: 'NCI', amount: '$2,100,000', dateRange: '2023–2028', role: 'PI', isCurrent: true, isMeritAward: true, description: 'R37 MERIT Award extending an R01 for exceptional investigators. Developing and testing a patient decision aid for low-risk thyroid cancer treatment choices.' },
    { title: 'Reducing overtreatment of low-risk thyroid cancer through patient-centered communication', grantNumber: 'R01 CA251734', funder: 'NCI', amount: '$1,200,000', dateRange: '2021–2026', role: 'PI', isCurrent: true, isMeritAward: false, description: 'Testing communication interventions to reduce unnecessary surgery for indolent thyroid cancers.' },
    { title: 'Mentored Research Scholar Grant: Thyroid cancer shared decision-making', grantNumber: 'MRSG-21-033-01', funder: 'American Cancer Society', amount: '$400,000', dateRange: '2021–2025', role: 'PI', isCurrent: true, isMeritAward: false, description: 'Career development and research support for shared decision-making research.' },
    { title: 'Health disparities in thyroid cancer treatment patterns', grantNumber: 'UL1 TR002345', funder: 'NCATS/CTSA', amount: '$150,000', dateRange: '2022–2025', role: 'PI', isCurrent: true, isMeritAward: false, description: 'Investigating racial and socioeconomic disparities in thyroid cancer management.' },
    { title: 'Career development in shared decision-making for thyroid cancer', grantNumber: 'K07 CA216326', funder: 'NCI', amount: '$700,000', dateRange: '2018–2023', role: 'PI', isCurrent: false, isMeritAward: false, description: 'Mentored career development award supporting training in shared decision-making research.' },
    { title: 'Pilot study of a thyroid cancer patient decision aid', grantNumber: '', funder: 'AHRQ', amount: '$50,000', dateRange: '2017–2019', role: 'PI', isCurrent: false, isMeritAward: false, description: 'Pilot testing of a decision aid prototype for thyroid cancer patients.' },
  ]

  // ===== MEDIA =====
  const mediaAppearances = [
    { title: 'Shared Decision-Making in Thyroid Cancer', venue: 'American Thyroid Association Annual Meeting', type: 'Keynote', date: '2025-10-15', location: 'Chicago, IL', isInternational: false },
    { title: 'The Case Against Overtreatment', venue: 'Mayo Clinic, Department of Surgery', type: 'Grand Rounds', date: '2025-09-20', location: 'Rochester, MN', isInternational: false },
    { title: 'Women in Surgery: Progress and Persistence', venue: 'Association of Women Surgeons Annual Conference', type: 'Keynote', date: '2025-11-10', location: 'San Francisco, CA', isInternational: false },
    { title: 'Thyroid Nodules Explained', venue: 'The Surgery Podcast', type: 'Podcast', date: '2025-08-05', isInternational: false },
    { title: 'Reducing Unnecessary Thyroid Surgery', venue: 'International Thyroid Congress', type: 'Conference Talk', date: '2025-06-18', location: 'Brussels, Belgium', isInternational: true },
    { title: 'Gender Pay Equity in Academic Surgery', venue: 'American College of Surgeons Clinical Congress', type: 'Panel', date: '2025-10-22', location: 'San Diego, CA', isInternational: false },
    { title: 'Active Surveillance: A Patient-Centered Approach', venue: 'Endocrine Society', type: 'Webinar', date: '2025-07-12', isInternational: false },
    { title: 'On Being a Surgeon-Writer', venue: 'Annals of Surgery Podcast', type: 'Interview', date: '2025-05-28', isInternational: false },
    { title: 'Health Disparities in Endocrine Surgery', venue: 'Academic Surgical Congress', type: 'Conference Talk', date: '2025-02-10', location: 'Phoenix, AZ', isInternational: false },
    { title: 'The #NYerORCoverChallenge Story', venue: "Midwest Women's Surgical Conference", type: 'Keynote', date: '2025-04-15', location: 'Ann Arbor, MI', isInternational: false },
  ]

  // ===== BLOG POSTS =====
  const blogPosts = [
    { title: 'What Your Doctor Means by "Thyroid Nodule" — and What to Ask Next', slug: 'thyroid-nodule-questions', excerpt: 'A thyroid nodule sounds alarming. But most are harmless, and the first step is understanding what questions to ask.', category: 'Patient Guides', publishDate: '2026-01-15', readTime: '8 min' },
    { title: 'The Equity Gap in Endocrine Surgery', slug: 'equity-gap-endocrine-surgery', excerpt: "Not everyone who needs thyroid surgery gets the same care. Here's what the data shows — and what we can do about it.", category: 'Equity & Access', publishDate: '2025-12-10', readTime: '12 min' },
    { title: "A Surgeon's Case for Doing Less", slug: 'surgeons-case-for-doing-less', excerpt: 'Sometimes the bravest thing a surgeon can do is recommend not operating.', category: 'Overdiagnosis', publishDate: '2025-11-08', readTime: '10 min' },
    { title: 'On Burnout, Purpose, and Staying Human in Academic Medicine', slug: 'burnout-purpose-staying-human', excerpt: 'The pressures of academic medicine are real. So is the work of finding meaning in them.', category: 'Life in Surgery', publishDate: '2025-10-01', readTime: '7 min' },
  ]

  // ===== AWARDS =====
  const awards = [
    { title: 'Clinician Scientist Award', organization: 'American Thyroid Association', year: 2024, level: 'National' },
    { title: 'Young Investigator Award', organization: 'American Association of Clinical Endocrinology', year: 2023, level: 'National' },
    { title: 'Surgical Research Faculty Scholar Award', organization: 'American College of Surgeons', year: 2022, level: 'National' },
    { title: 'James IV Traveling Fellowship', organization: 'James IV Association of Surgeons', year: 2022, level: 'National' },
    { title: 'Research Award', organization: 'Association for Academic Surgery', year: 2021, level: 'National' },
    { title: 'Junior Member Award', organization: 'Society of University Surgeons', year: 2020, level: 'National' },
    { title: 'Best Paper Award', organization: 'American Association of Endocrine Surgeons', year: 2020, level: 'National' },
    { title: 'Research Award', organization: 'Midwest Surgical Association', year: 2021, level: 'Regional' },
    { title: 'Young Investigator Award', organization: 'Central Surgical Association', year: 2020, level: 'Regional' },
    { title: 'Faculty Excellence Award', organization: 'University of Michigan Department of Surgery', year: 2023, level: 'Institutional' },
    { title: 'Innovation in Teaching Award', organization: 'UW-Madison School of Medicine', year: 2020, level: 'Institutional' },
    { title: 'Rising Star Award', organization: 'UW-Madison Department of Medicine', year: 2019, level: 'Institutional' },
    { title: 'Teaching Award', organization: 'Washington University GME', year: 2012, level: 'Institutional' },
    { title: 'Outstanding Research Presentation', organization: 'Michigan Department of Surgery', year: 2022, level: 'Departmental' },
    { title: 'Excellence in Mentoring', organization: 'Michigan Department of Surgery', year: 2024, level: 'Departmental' },
  ]

  // ===== TEAM MEMBERS =====
  const teamMembers = [
    { name: 'Emily R. Chen, MD', role: 'Postdoc', institution: 'University of Michigan', project: 'Health disparities in endocrine surgery access', dateRange: '2023–Present', isCurrent: true },
    { name: 'Marcus J. Williams, PhD', role: 'Postdoc', institution: 'University of Michigan', project: 'Patient-reported outcomes measurement development', dateRange: '2022–Present', isCurrent: true },
    { name: 'Sarah K. Ortiz, MD', role: 'Clinical Fellow', institution: 'University of Michigan', project: 'Thyroid cancer shared decision-making trial', dateRange: '2024–Present', isCurrent: true },
    { name: 'James L. Park, MD', role: 'Clinical Fellow', institution: 'University of Michigan', project: 'Active surveillance outcomes tracking', dateRange: '2023–Present', isCurrent: true },
    { name: 'Aisha M. Johnson, MD', role: 'Resident', institution: 'University of Michigan', project: 'Quality of life after thyroidectomy', dateRange: '2024–Present', isCurrent: true },
    { name: 'David A. Nguyen, MD', role: 'Resident', institution: 'University of Michigan', project: 'Temporal trends in thyroid cancer overdiagnosis', dateRange: '2024–Present', isCurrent: true },
    { name: 'Rachel T. Patel', role: 'Medical Student', institution: 'University of Michigan', project: 'Systematic review of decision aids in surgical oncology', dateRange: '2024–Present', isCurrent: true },
    { name: 'Connor W. Davis', role: 'Medical Student', institution: 'University of Michigan', project: 'Disparities in parathyroid surgery referral patterns', dateRange: '2024–Present', isCurrent: true },
    { name: 'Sofia L. Martinez', role: 'Undergraduate', institution: 'University of Michigan', project: 'Data analysis for thyroid cancer treatment patterns', dateRange: '2024–Present', isCurrent: true },
    { name: 'Tyler J. Robinson, MD', role: 'Faculty', institution: 'University of Michigan', project: 'Co-investigator on health disparities research', dateRange: '2022–Present', isCurrent: true },
  ]

  // Seed all documents
  const transaction = client.transaction()

  publications.forEach((pub, i) => {
    transaction.createOrReplace({
      _id: `publication-${i}`,
      _type: 'publication',
      ...pub,
    })
  })

  grants.forEach((grant, i) => {
    transaction.createOrReplace({
      _id: `grant-${i}`,
      _type: 'grant',
      ...grant,
    })
  })

  mediaAppearances.forEach((media, i) => {
    transaction.createOrReplace({
      _id: `media-${i}`,
      _type: 'mediaAppearance',
      ...media,
    })
  })

  blogPosts.forEach((post, i) => {
    transaction.createOrReplace({
      _id: `blog-${i}`,
      _type: 'blogPost',
      ...post,
      slug: { _type: 'slug', current: post.slug },
      body: [
        {
          _type: 'block',
          _key: `block-${i}`,
          style: 'normal',
          markDefs: [],
          children: [{ _type: 'span', _key: `span-${i}`, text: post.excerpt, marks: [] }],
        },
      ],
    })
  })

  awards.forEach((award, i) => {
    transaction.createOrReplace({
      _id: `award-${i}`,
      _type: 'award',
      ...award,
    })
  })

  teamMembers.forEach((member, i) => {
    transaction.createOrReplace({
      _id: `team-${i}`,
      _type: 'teamMember',
      ...member,
    })
  })

  // Site settings singleton
  transaction.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
    name: 'Susan C. Pitt',
    title: 'MD, MPHS',
    institution: 'University of Michigan',
    email: 'susanpitt@med.umich.edu',
    phone: '(734) 936-5738',
    address: '1500 E. Medical Center Dr.\nAnn Arbor, MI 48109',
    twitterHandle: '@susieqp8',
    universityProfileUrl: 'https://medicine.umich.edu/dept/surgery/susan-pitt-md',
    heroHeadline: 'Better decisions. Less unnecessary treatment. More equitable care.',
    heroBody: "I'm Susan Pitt — an endocrine surgeon and health services researcher at the University of Michigan.",
    pullQuote: 'The question that drives my work is not whether we can operate — but whether we should, and how to help each patient navigate that question for themselves.',
  })

  try {
    await transaction.commit()
    console.log('Seeding complete!')
    console.log(`  ${publications.length} publications`)
    console.log(`  ${grants.length} grants`)
    console.log(`  ${mediaAppearances.length} media appearances`)
    console.log(`  ${blogPosts.length} blog posts`)
    console.log(`  ${awards.length} awards`)
    console.log(`  ${teamMembers.length} team members`)
    console.log('  1 site settings document')
  } catch (err) {
    console.error('Seeding failed:', err)
    process.exit(1)
  }
}

seed()
