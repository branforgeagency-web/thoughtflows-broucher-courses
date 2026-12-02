// ThoughtFlows Medical Coding Academy — course catalogue (Nov 2026)
// 87 courses. Edit any course below; cards and detail pages update automatically.
// Content sourced from the ThoughtFlows course master; durations & fees are the Nov 2026 list.

// Used by every course that has no brochure of its own ("brochure": null).
// File lives in public/brouchers/
export const DEFAULT_BROCHURE = 'brouchers/amct (1).pdf';

export const CONTACT = {
  "phone": "+91 93845 76852",
  "phoneDigits": "919384576852",
  "email": "info@thoughtflows.in",
  "website": "https://thoughtflows.in"
};

// Main categories (AAPC, Specialty Training, AHIMA, HIMAA) are shown first, in brochure order.
export const MAIN_CATEGORIES = ["AAPC", "Specialty Training", "AHIMA", "HIMAA"];

export const categories = ['All', "AAPC", "Specialty Training", "AHIMA", "HIMAA", "AMCT Programme", "Core Coding", "More Specialty Coding", "Inpatient & DRG", "Denials & AR", "Auditing & CDI", "Risk Adjustment", "Billing & RCM", "Home Health", "Global Pathways", "Combo Courses"];

// BROCHURES: put each PDF (or image) in  public/brouchers/  and set the course's
// "brochure" field to its file name, e.g.  "brochure": "brouchers/cpc.pdf"
// Leave it null and the page shows "Brochure coming soon" with a WhatsApp request button.
export const courses = [
  {
    "id": "cpc",
    "code": "CPC",
    "title": "Certified Professional Coder",
    "body": "AAPC",
    "category": "AAPC",
    "duration": "45 days",
    "price": "₹15,000",
    "priceNote": null,
    "level": "Beginner friendly",
    "mode": "Online & Offline",
    "popular": true,
    "tagline": "The gold standard in medical coding certifications — issued by the AAPC (American Academy of Professional Coders).",
    "overview": "The Certified Professional Coder (CPC) credential, issued by the AAPC (American Academy of Professional Coders), is the gold standard in medical coding certifications. This certification validates your expertise in assigning accurate CPT (Current Procedural Terminology), ICD-10-CM (Diagnosis Codes), and HCPCS Level II codes.",
    "modules": [
      "Medical terminology and anatomy across all body systems",
      "ICD-10-CM structure, index and tabular navigation, official guidelines",
      "CPT® coding for E/M, surgery, anaesthesia, radiology and pathology",
      "HCPCS Level II for supplies, drugs and durable medical equipment",
      "Modifiers, code sequencing and payer reporting rules",
      "HIPAA, fraud and abuse, and coding compliance",
      "Case studies on redacted real-world records",
      "Full-length timed mock exams and code-book tabbing drills"
    ],
    "who": "Life-science graduates — B.Sc, B.Pharm, BPT, Nursing, Biotechnology — and career changers from any degree. No prior coding experience is needed; the course starts from medical terminology and anatomy.",
    "careers": [
      "Medical Coder in an RCM company or healthcare BPO",
      "Hospital or physician-group coding department",
      "Coding Quality Associate after a year on the floor",
      "Specialty or audit track once you hold two years of experience"
    ],
    "brochure": null,
    "page": {
      "eyebrow": "Learn with AI-Integrated Medical Coding Curriculum",
      "subtitle": "Certified Professional Coder (CPC) · Online & Offline",
      "whatIs": [
        "The Certified Professional Coder (CPC) credential, issued by the AAPC (American Academy of Professional Coders), is the gold standard in medical coding certifications. This certification validates your expertise in assigning accurate CPT (Current Procedural Terminology), ICD-10-CM (Diagnosis Codes), and HCPCS Level II codes.",
        "Passing the CPC exam demonstrates proficiency in outpatient coding and understanding healthcare regulations, which is essential for working in physician offices, hospitals, and insurance companies."
      ],
      "about": {
        "title": "About Certified Medical Coders",
        "text": "A Certified Professional Coder translates medical documentation into standardized codes used for billing and reporting purposes. CPC-certified professionals ensure accurate coding of services, which is critical for:",
        "items": [
          "Insurance Reimbursements",
          "Public Health Research",
          "Compliance with Healthcare Regulations"
        ]
      },
      "roles": {
        "title": "Roles of a CPC:",
        "items": [
          "Reviewing patient records and assigning correct codes",
          "Ensuring compliance with federal and payer regulations",
          "Helping optimize revenue cycles in healthcare settings"
        ]
      },
      "training": [
        {
          "label": "Class Types",
          "value": "Online & Offline Classes"
        },
        {
          "label": "Batch Options",
          "value": "Weekday : Monday to Friday · Weekend : Saturday and Sunday"
        },
        {
          "label": "Duration",
          "value": "2 hours per session"
        },
        {
          "label": "Language",
          "value": "English"
        }
      ],
      "exam": [
        {
          "label": "Duration",
          "value": "4 hour"
        },
        {
          "label": "Format",
          "value": "100 MCQ"
        },
        {
          "label": "Pass Requirement",
          "value": "70% or higher"
        }
      ],
      "whyChoose": {
        "title": "Why Choose ThoughtFlows for CPC Training?",
        "items": [
          {
            "title": "Official AAPC Licensed Academy",
            "text": "Train with an officially licensed AAPC academy and prepare for the Certified Professional Coder (CPC) certification through structured training and expert guidance."
          },
          {
            "title": "Expert CPC-Certified Trainers",
            "text": "Learn from experienced CPC-certified trainers who provide personalized mentoring and guidance throughout your medical coding training."
          },
          {
            "title": "Comprehensive CPC Training Curriculum",
            "text": "Master essential CPC exam subjects, including medical terminology, anatomy, ICD-10-CM diagnosis coding, CPT procedure coding, HCPCS Level II and medical coding guidelines."
          },
          {
            "title": "Flexible Online and Offline CPC Classes",
            "text": "Choose online or classroom-based CPC training with flexible weekday and weekend batches to suit your learning schedule."
          },
          {
            "title": "Practical Medical Coding Training",
            "text": "Develop hands-on coding skills through real-world medical records, coding scenarios, case studies and practical exercises."
          },
          {
            "title": "CPC Exam Preparation and Mock Tests",
            "text": "Prepare for the AAPC CPC examination with chapter-wise assessments, full-length mock exams, timed practice tests and performance feedback."
          },
          {
            "title": "Medical Coding Placement Assistance",
            "text": "Get career support through resume building, mock interviews and placement assistance to prepare for medical coding opportunities in healthcare organizations."
          }
        ]
      },
      "features": [
        {
          "title": "Live Interactive Classes",
          "intro": "Our live sessions provide a dynamic and engaging learning environment. Each class utilizes:",
          "items": [
            "PowerPoint Presentations to visualize complex concepts and coding guidelines.",
            "Video Tutorials that reinforce coding skills and enhance understanding of medical procedures.",
            "Interactive Q&A sessions to clarify doubts in real-time and ensure personalized attention."
          ]
        },
        {
          "title": "Practice Exams",
          "intro": "We offer a structured approach to mastering medical coding through:",
          "items": [
            "Chapter-wise Assessments designed to solidify your understanding of each module.",
            "Mock CPC Exams that replicate the real exam environment, helping you build confidence and improve time management skills.",
            "Detailed Feedback on practice tests to identify strengths and areas for improvement.",
            "Progress Tracking to ensure you are on the path to CPC certification success."
          ]
        },
        {
          "title": "Self-Study Materials",
          "intro": "Our comprehensive study resources support independent learning and exam preparation:",
          "items": [
            "Code Books: Up-to-date editions of CPT®, ICD-10-CM, and HCPCS Level II manuals.",
            "Chapter-wise Study Plans to organize and streamline your preparation effectively."
          ]
        },
        {
          "title": "Interview Preparation",
          "intro": "Thoughtflows goes beyond training to ensure you secure your first job confidently:",
          "items": [
            "Resume Enhancement: Expert guidance on creating a compelling resume tailored to medical coding roles.",
            "Mock Interviews: Simulated interview sessions to build confidence, refine communication skills, and understand common interview questions.",
            "Job Placement Support:",
            "— Networking Opportunities with healthcare employers and professionals.",
            "— Placement Assistance to help you land positions offering competitive salary packages in physician offices, clinics, hospitals, and insurance companies."
          ]
        }
      ],
      "modules": [
        {
          "title": "Medical Terminology & Anatomy",
          "intro": "Understanding medical terminology and human anatomy is the foundation of medical coding. This module covers:",
          "items": [
            "Medical Word Roots, Prefixes, and Suffixes",
            "Body Systems and Organs (e.g., cardiovascular, musculoskeletal, nervous systems)",
            "Anatomical Positions, Directions, and Planes",
            "Pathological Conditions and Procedures",
            "Medical Abbreviations and Acronyms"
          ],
          "outro": "This knowledge is crucial for accurately interpreting medical records and assigning the correct codes."
        },
        {
          "title": "ICD-10-CM Diagnosis Coding",
          "intro": "This module focuses on coding diagnoses using the ICD-10-CM (International Classification of Diseases, 10th Revision, Clinical Modification) system:",
          "items": [
            "ICD-10-CM Structure and Guidelines",
            "Alphabetic Index and Tabular List Navigation",
            "Coding for Different Diseases and Conditions",
            "Conventions, Symbols, and Notes",
            "Applying Coding Guidelines for Outpatient Services"
          ],
          "outro": "You'll learn how to assign accurate diagnosis codes that reflect patient conditions and justify medical necessity."
        },
        {
          "title": "CPT Coding for Procedures & Services",
          "intro": "Master coding procedures using the CPT (Current Procedural Terminology) system.",
          "items": [
            "Evaluation and Management (E/M) Codes",
            "Surgical Procedures Codes (e.g., general surgery, orthopedics, cardiology)",
            "Anesthesia, Radiology, and Pathology Coding",
            "Modifiers and Their Appropriate Usage",
            "CPT Guidelines and Category I, II, III Codes"
          ],
          "outro": "This ensures you can accurately code physician services and procedures."
        },
        {
          "title": "HCPCS Level II Coding",
          "intro": "Learn the Healthcare Common Procedure Coding System (HCPCS) Level II used for supplies, durable medical equipment (DME), and services not covered by CPT:",
          "items": [
            "Structure and Format of HCPCS Codes",
            "Coding for Supplies, Medications, and Equipment",
            "Modifiers for HCPCS Codes",
            "Compliance and Documentation Requirements"
          ],
          "outro": "This module complements CPT coding for complete outpatient coding expertise."
        },
        {
          "title": "Medical Coding Guidelines",
          "intro": "Understand the rules and principles that govern accurate coding to ensure compliance with industry standards.",
          "items": [
            "General Coding Conventions",
            "Official Guidelines for ICD-10-CM and CPT",
            "Coding Sequencing and Reporting Rules",
            "Common Coding Scenarios and Case Studies"
          ],
          "outro": "Mastering these guidelines ensures coding accuracy and compliance with industry standards."
        },
        {
          "title": "Healthcare Compliance & Regulations",
          "intro": "Learn ethical practices and legal requirements in medical coding to maintain integrity and avoid compliance issues.",
          "items": [
            "HIPAA (Health Insurance Portability and Accountability Act)",
            "Fraud, Abuse, and Upcoding Risks",
            "Medicare and Medicaid Regulations",
            "Coding Ethics and Professionalism"
          ],
          "outro": "You’ll learn how to avoid compliance pitfalls and maintain integrity in your coding practice."
        },
        {
          "title": "Case Studies and Real-World Applications",
          "intro": "Practical experience enhances confidence and prepares you for real-life coding challenges.",
          "items": [
            "Hands-On Coding Exercises",
            "Real-World Medical Records",
            "Case Studies in Various Specialties (e.g., cardiology, orthopedics, pediatrics)",
            "Coding Scenarios with Detailed Feedback"
          ],
          "outro": null
        },
        {
          "title": "Mock Tests",
          "intro": "Mock tests are crucial for assessing your knowledge and ensuring you’re fully prepared for CPC certification.",
          "items": [
            "Full-Length Practice Exams that simulate the actual CPC exam",
            "Chapter-Wise Tests to reinforce learning for each module",
            "Detailed Performance Analysis to identify strengths and weaknesses",
            "Timed Assessments to build exam readiness and improve time management"
          ],
          "outro": null
        }
      ],
      "faqs": [
        {
          "q": "Who is eligible to apply for CPC training?",
          "a": "Anyone interested in a career in medical coding can apply. A background in medical terminology, anatomy, or healthcare is helpful but not mandatory."
        },
        {
          "q": "What is the duration of the CPC training program?",
          "a": "The CPC training at Thoughtflows typically lasts 45 days, with classes running for 2 hours per day. The duration can vary based on your batch selection (weekday or weekend)."
        },
        {
          "q": "What study materials are provided during the course?",
          "list": [
            "AAPC-approved CPC Study Guide",
            "CPT, ICD-10-CM, and HCPCS Level II code books",
            "Chapter-wise self-study materials",
            "Practice exams and mock tests"
          ]
        },
        {
          "q": "Are the classes conducted online or offline?",
          "list": [
            "Online: Interactive live sessions.",
            "Offline: In-person classes at our branches."
          ]
        },
        {
          "q": "What is the format of the CPC exam?",
          "list": [
            "Duration: 4 hours",
            "Questions: 100 multiple-choice questions",
            "Pass Score: 70% or higher"
          ],
          "a": "It is an open-book exam, allowing the use of approved code books."
        },
        {
          "q": "Does Thoughtflows provide placement support?",
          "list": [
            "Resume enhancement",
            "Mock interviews",
            "Job placement support with connections to healthcare employers."
          ]
        },
        {
          "q": "Do you offer mock exams and assessments during the course?",
          "list": [
            "Chapter-wise assessments",
            "Full-length mock CPC exams to help you prepare and track progress."
          ]
        },
        {
          "q": "What is the pass rate for CPC exams at Thoughtflows?",
          "a": "Thoughtflows boasts a high success rate due to rigorous training and preparation."
        },
        {
          "q": "How do I register for the CPC exam?",
          "a": "You can register for the CPC exam through the AAPC website. Thoughtflows will also guide you through the registration process."
        }
      ],
      "whoCanApply": {
        "title": "Who Can Apply for the CPC Program?",
        "items": [
          {
            "title": "Aspiring Medical Coders",
            "text": "Individuals looking to start a career in medical coding."
          },
          {
            "title": "Healthcare Professionals",
            "text": "Nurses, medical assistants, and other healthcare workers looking to expand their skills."
          },
          {
            "title": "Recent Graduates",
            "text": "Those with a background in healthcare, biology, or medical terminology who wish to pursue a career in medical coding."
          },
          {
            "title": "Experienced Coders",
            "text": "Those who have hands-on experience but want to formalize their expertise with certification."
          }
        ]
      },
      "cta": {
        "title": "Start Your CPC Journey with Thoughtflows Today!",
        "text": "Enroll at Thoughtflows Medical Coding Academy for top-notch medical coding training. Our courses are designed to provide comprehensive education and practical experience, ensuring students become proficient and certified medical coders."
      }
    }
  },
  {
    "id": "cic",
    "code": "CIC",
    "title": "Certified Inpatient Coder",
    "body": "AAPC",
    "category": "AAPC",
    "duration": "3 months",
    "price": "₹30,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "The only AAPC credential dedicated to inpatient hospital coding.",
    "overview": "The only AAPC credential dedicated to inpatient hospital coding. CIC covers ICD-10-CM diagnosis coding and ICD-10-PCS procedure coding, MS-DRG assignment and the Inpatient Prospective Payment System. Inpatient coding pays more than outpatient in almost every market because the code set is harder and the revenue at stake per record is larger.",
    "modules": [
      "ICD-10-PCS structure and the seven-character framework",
      "Root operations and how to select the correct one",
      "Inpatient diagnosis coding and principal diagnosis selection",
      "MS-DRG assignment, CC and MCC capture",
      "IPPS reimbursement and how documentation drives payment",
      "Present on admission indicators and quality reporting",
      "Inpatient documentation review and query basics",
      "Full inpatient case abstraction and mock exams"
    ],
    "who": "Coders with solid ICD-10-CM grounding who want the inpatient track, and anyone targeting IP DRG roles in Indian RCM companies.",
    "careers": [
      "IP DRG coder — among the best-paid coding roles in India",
      "Hospital inpatient coding departments",
      "DRG validation and audit teams",
      "Natural route into CDI through CDEI or CDIP"
    ],
    "brochure": null
  },
  {
    "id": "coc",
    "code": "COC",
    "title": "Certified Outpatient Coder",
    "body": "AAPC",
    "category": "AAPC",
    "duration": "45 days",
    "price": "₹15,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "The facility-side counterpart to CPC.",
    "overview": "The facility-side counterpart to CPC. COC covers coding for hospital outpatient departments and ambulatory surgery centres, where reimbursement runs through the Outpatient Prospective Payment System rather than the physician fee schedule. Coders who hold it are paid to understand APCs, status indicators and facility versus professional billing.",
    "modules": [
      "Hospital outpatient department and ASC coding workflows",
      "OPPS, APC groupings and status indicators",
      "Facility versus professional fee billing, and when both apply",
      "CPT® and HCPCS Level II in the facility setting",
      "Modifiers specific to outpatient facility claims",
      "Medicare regulations, NCCI edits and medical necessity",
      "Chargemaster basics and revenue codes",
      "Case studies and timed mock exams"
    ],
    "who": "Certified or experienced coders moving into hospital outpatient work, and freshers who want facility coding rather than physician-office coding from the start.",
    "careers": [
      "Outpatient facility coder in a hospital or ASC",
      "RCM companies handling US hospital outpatient accounts",
      "Chargemaster and revenue integrity teams",
      "Route into CIC for the inpatient side"
    ],
    "brochure": null
  },
  {
    "id": "cpma",
    "code": "CPMA",
    "title": "Certified Professional Medical Auditor",
    "body": "AAPC",
    "category": "AAPC",
    "duration": "50 days",
    "price": "₹20,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "The audit credential.",
    "overview": "The audit credential. CPMA holders review other coders' work, quantify error rates and report findings that change how a practice documents and bills. It is the most common first promotion out of production coding, and it carries a clear salary step.",
    "modules": [
      "Medical record standards and documentation guidelines",
      "Coding and reimbursement concepts for auditors",
      "Audit methodology, scope and sampling",
      "Statistical sampling and extrapolation basics",
      "E/M auditing in detail — the highest-risk area",
      "Fraud, abuse and compliance risk identification",
      "Writing and presenting audit findings",
      "Audit practice sets and mock exams"
    ],
    "who": "Coders with roughly two years of experience who want to move off production targets and into quality, audit or compliance work.",
    "careers": [
      "Coding auditor or quality analyst",
      "Internal audit teams in RCM companies and hospitals",
      "Compliance and risk roles through CPCO",
      "Trainer and SME positions"
    ],
    "brochure": null
  },
  {
    "id": "crc",
    "code": "CRC",
    "title": "Certified Risk Adjustment Coder",
    "body": "AAPC",
    "category": "AAPC",
    "duration": "45 days",
    "price": "₹15,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Risk adjustment coding drives payment in Medicare Advantage and other capitated plans.",
    "overview": "Risk adjustment coding drives payment in Medicare Advantage and other capitated plans. CRC covers the HCC models that translate documented chronic conditions into risk scores, and the documentation standards that survive a RADV audit. Demand in India has grown faster than for almost any other credential because US payers outsource this work at volume.",
    "modules": [
      "Risk adjustment models — CMS-HCC, HHS-HCC and Rx-HCC",
      "How risk scores are calculated and why documentation matters",
      "ICD-10-CM coding for chronic conditions and comorbidities",
      "MEAT criteria and documentation sufficiency",
      "Retrospective and prospective chart review workflows",
      "RADV audits and what auditors look for",
      "Predictive modelling and quality of care concepts",
      "Chart review practice and mock exams"
    ],
    "who": "Certified coders wanting the highest-demand specialisation in Indian RCM, and anyone already working on HCC projects without a credential.",
    "careers": [
      "HCC / risk adjustment coder — consistently high demand in India",
      "Retrospective chart review projects for US payers",
      "Risk adjustment quality and audit roles",
      "Route into home health coding through HCS-D"
    ],
    "brochure": null
  },
  {
    "id": "cpb",
    "code": "CPB",
    "title": "Certified Professional Biller",
    "body": "AAPC",
    "category": "AAPC",
    "duration": "45 days",
    "price": "₹15,000",
    "priceNote": "CPB-only track: ₹12,000",
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "AAPC's billing credential, covering the claim from charge entry through submission, adjudication, denial and payment.",
    "overview": "AAPC's billing credential, covering the claim from charge entry through submission, adjudication, denial and payment. Billing is where coding decisions turn into money, and CPB holders are hired to understand the whole path rather than one step of it.",
    "modules": [
      "The US healthcare payment landscape and insurance types",
      "The full revenue cycle from registration to zero balance",
      "Charge entry, claim forms and electronic submission",
      "Clearinghouses, rejections and scrubbing",
      "Denial management, appeals and follow-up",
      "Accounts receivable and collections",
      "Patient billing, statements and compliance",
      "Practice management workflows and mock exams"
    ],
    "who": "Commerce and arts graduates entering healthcare, and coders who want to understand what happens to a claim after they release it. No science background required.",
    "careers": [
      "Medical Biller, charge entry or payment posting associate",
      "AR caller and denial management roles",
      "Revenue cycle analyst track",
      "Practice management progression through CPPM"
    ],
    "brochure": null
  },
  {
    "id": "cedc",
    "code": "CEDC",
    "title": "Certified Emergency Department Coder",
    "body": "AAPC",
    "category": "AAPC",
    "duration": "45 days",
    "price": "₹23,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "An AAPC specialty credential for coders already working in, or moving into, emergency department coding.",
    "overview": "An AAPC specialty credential for coders already working in, or moving into, emergency department coding. It goes deep where CPC goes broad: ED E/M levels and critical care time, trauma and injury coding, facility versus professional ED billing. Specialty credentials are how certified coders move up a salary band without changing employer.",
    "modules": [
      "ED E/M level selection and critical care time",
      "Trauma, injury and poisoning coding in ICD-10-CM",
      "Procedures commonly performed in the ED",
      "Observation services and admission decisions",
      "Facility versus professional ED billing",
      "ED-specific modifiers and payer edits",
      "Specialty case practice on redacted records",
      "Timed mock exams in the specialty format"
    ],
    "who": "Certified coders — usually CPC holders — who want to specialise, and coders already assigned to emergency department accounts who want the credential that proves it.",
    "careers": [
      "Specialty coder on emergency department accounts, at a higher band than general coding",
      "Quality and audit roles within the specialty",
      "Trainer and SME positions as specialty coders are scarce",
      "Stronger position when negotiating a move"
    ],
    "brochure": null
  },
  {
    "id": "cemc",
    "code": "CEMC",
    "title": "Certified E/M Coder",
    "body": "AAPC",
    "category": "AAPC",
    "duration": "45 days",
    "price": "₹23,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "An AAPC specialty credential for coders already working in, or moving into, evaluation and management coding.",
    "overview": "An AAPC specialty credential for coders already working in, or moving into, evaluation and management coding. It goes deep where CPC goes broad: the E/M guidelines that govern the single highest-volume code family in US healthcare, and the documentation that supports each level. Specialty credentials are how certified coders move up a salary band without changing employer.",
    "modules": [
      "E/M guideline history and the current framework",
      "Medical decision making versus time-based selection",
      "New and established patient distinctions",
      "Hospital, office, consultation and nursing facility E/M",
      "Documentation sufficiency and downcoding risk",
      "E/M audit methodology and common errors",
      "Specialty case practice on redacted records",
      "Timed mock exams in the specialty format"
    ],
    "who": "Certified coders — usually CPC holders — who want to specialise, and coders already assigned to evaluation and management accounts who want the credential that proves it.",
    "careers": [
      "Specialty coder on evaluation and management accounts, at a higher band than general coding",
      "Quality and audit roles within the specialty",
      "Trainer and SME positions as specialty coders are scarce",
      "Stronger position when negotiating a move"
    ],
    "brochure": null
  },
  {
    "id": "cdoe",
    "code": "CDEO",
    "title": "Certified Documentation Expert — Outpatient",
    "body": "AAPC",
    "category": "AAPC",
    "duration": "On request",
    "price": "On request",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Documentation integrity on the outpatient side.",
    "overview": "Documentation integrity on the outpatient side. CDEO holders review physician documentation before it becomes a claim, identify what is missing and query the clinician. It moves a coder from reacting to notes to improving them, and it pays accordingly.",
    "modules": [
      "Outpatient documentation standards and requirements",
      "E/M documentation and level support",
      "Risk adjustment documentation and MEAT criteria",
      "Query construction and compliant physician communication",
      "Documentation review workflow and prioritisation",
      "Quality measures and documentation's role",
      "Regulatory and audit risk in documentation",
      "Review practice and mock exams"
    ],
    "who": "Experienced outpatient coders, particularly those with risk adjustment or E/M depth, who want to work upstream of coding.",
    "careers": [
      "Outpatient CDI specialist",
      "Risk adjustment documentation review roles",
      "Provider education and physician liaison positions",
      "Audit and quality leadership"
    ],
    "brochure": null
  },
  {
    "id": "cdei",
    "code": "CDEI",
    "title": "Certified Documentation Expert — Inpatient",
    "body": "AAPC",
    "category": "AAPC",
    "duration": "On request",
    "price": "On request",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "The inpatient counterpart to CDEO.",
    "overview": "The inpatient counterpart to CDEO. Inpatient CDI is where documentation most directly moves money, because a single captured comorbidity can change the MS-DRG and the payment for the whole admission.",
    "modules": [
      "Inpatient documentation standards and clinical indicators",
      "MS-DRG structure, CC and MCC capture",
      "Principal diagnosis selection and sequencing",
      "Clinical validation and denial defence",
      "Compliant query practice in the inpatient setting",
      "Severity of illness and risk of mortality",
      "Quality reporting and patient safety indicators",
      "Case review practice and mock exams"
    ],
    "who": "Inpatient coders, CIC holders and clinically trained professionals — nurses in particular — moving into CDI.",
    "careers": [
      "Inpatient CDI specialist — among the best-paid non-clinical hospital roles",
      "Clinical validation and DRG denial teams",
      "CDI quality and education positions",
      "Route to CDIP for the AHIMA credential"
    ],
    "brochure": null
  },
  {
    "id": "cppm",
    "code": "CPPM",
    "title": "Certified Physician Practice Manager",
    "body": "AAPC",
    "category": "AAPC",
    "duration": "3 months",
    "price": "₹35,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "A management credential rather than a technical one.",
    "overview": "A management credential rather than a technical one. CPPM covers running a physician practice — operations, finance, human resources, compliance and patient flow. It is the natural destination for experienced coders and billers who want to manage rather than produce.",
    "modules": [
      "Healthcare business processes and practice operations",
      "Revenue cycle management from the practice's side",
      "Financial management, budgeting and reporting",
      "Human resources and staff management",
      "Compliance, risk and regulatory requirements",
      "Health information technology and systems",
      "Patient flow, scheduling and experience",
      "Practice marketing and growth"
    ],
    "who": "Senior coders, billers and RCM professionals moving into operations and team leadership.",
    "careers": [
      "Practice manager or operations manager",
      "Team lead and delivery manager roles in RCM companies",
      "Client relationship and account management",
      "General management track"
    ],
    "brochure": null
  },
  {
    "id": "surgery",
    "code": "SURGERY",
    "title": "Surgery Coding",
    "body": "ThoughtFlows",
    "category": "Specialty Training",
    "duration": "55 days",
    "price": "₹20,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Operative report coding across general surgery, orthopaedics and the common surgical specialties.",
    "overview": "Operative report coding across general surgery, orthopaedics and the common surgical specialties. Surgery is the largest single block of coding work outsourced to India, and the modifier discipline it demands is what separates a coder who passes QA from one who does not.",
    "modules": [
      "Reading and abstracting an operative report",
      "Surgical CPT® code families by specialty",
      "Global surgical package and post-operative periods",
      "Modifiers 22, 51, 52, 58, 59, 78 and 79",
      "Bundling, NCCI edits and unbundling risk",
      "Live case practice on redacted operative notes"
    ],
    "who": "Coders and trainees who want this domain specifically, and students who want to start earning before funding a global exam. Also taken by certified coders moving onto surgical coding training accounts.",
    "careers": [
      "Surgical coder on US provider accounts",
      "Specialty coding teams in RCM companies",
      "Progression to CGSC (AAPC) once you are working"
    ],
    "brochure": null
  },
  {
    "id": "ed",
    "code": "ED",
    "title": "Emergency Department (ED) Coding",
    "body": "ThoughtFlows",
    "category": "Specialty Training",
    "duration": "20–30 days",
    "price": "₹10,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Emergency department coding — high volume, fast turnaround, and its own E/M and critical care rules.",
    "overview": "Emergency department coding — high volume, fast turnaround, and its own E/M and critical care rules. ED accounts hire in volume and are a common first specialty placement.",
    "modules": [
      "ED E/M level selection and critical care time",
      "Trauma, injury and poisoning in ICD-10-CM",
      "Procedures commonly performed in the ED",
      "Observation services and admission decisions",
      "Facility versus professional ED billing",
      "ED-specific modifiers and payer edits"
    ],
    "who": "Coders and trainees who want this domain specifically, and students who want to start earning before funding a global exam. Also taken by certified coders moving onto emergency department coding training accounts.",
    "careers": [
      "ED coder on US hospital and physician-group accounts",
      "High-volume production coding roles",
      "Progression to CEDC (AAPC) once you are working"
    ],
    "brochure": null
  },
  {
    "id": "em",
    "code": "EM",
    "title": "Evaluation & Management (E/M) Coding",
    "body": "ThoughtFlows",
    "category": "Specialty Training",
    "duration": "20–30 days",
    "price": "₹10,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "E/M is the highest-volume code family in US healthcare and the one payers audit hardest.",
    "overview": "E/M is the highest-volume code family in US healthcare and the one payers audit hardest. This module teaches level selection and the documentation that has to support it.",
    "modules": [
      "The current E/M guideline framework",
      "Medical decision making versus time-based selection",
      "New and established patient distinctions",
      "Office, hospital, consultation and nursing facility E/M",
      "Documentation sufficiency and downcoding risk",
      "E/M audit method and the errors auditors find"
    ],
    "who": "Coders and trainees who want this domain specifically, and students who want to start earning before funding a global exam. Also taken by certified coders moving onto evaluation and management coding training accounts.",
    "careers": [
      "E/M coder across primary care and specialty accounts",
      "Strong foundation for audit work",
      "Progression to CEMC (AAPC) once you are working"
    ],
    "brochure": null
  },
  {
    "id": "radiology",
    "code": "RD",
    "title": "Radiology Department Coding",
    "body": "ThoughtFlows",
    "category": "Specialty Training",
    "duration": "30 days",
    "price": "₹20,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Diagnostic and interventional radiology coding, including the component split between technical and professional billing that radiology work depends on.",
    "overview": "Diagnostic and interventional radiology coding, including the component split between technical and professional billing that radiology work depends on.",
    "modules": [
      "Radiology modalities and anatomy",
      "Diagnostic imaging code families",
      "Component coding — technical and professional",
      "Contrast, guidance and supervision rules",
      "Radiology modifiers and payer edits",
      "Case practice on imaging reports"
    ],
    "who": "Coders and trainees who want this domain specifically, and students who want to start earning before funding a global exam. Also taken by certified coders moving onto radiology coding training accounts.",
    "careers": [
      "Radiology coder on imaging and hospital accounts",
      "Route into interventional radiology work",
      "Progression to CIRCC (AAPC) once you are working"
    ],
    "brochure": null
  },
  {
    "id": "anesthesia",
    "code": "AD",
    "title": "Anesthesia Department Coding",
    "body": "ThoughtFlows",
    "category": "Specialty Training",
    "duration": "30 days",
    "price": "₹13,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Anaesthesia billing runs on a formula nothing else in coding uses — base units plus time units plus modifiers.",
    "overview": "Anaesthesia billing runs on a formula nothing else in coding uses — base units plus time units plus modifiers. Get the formula wrong and every claim on the account is wrong.",
    "modules": [
      "Anaesthesia base units, time units and conversion factors",
      "Physical status and qualifying circumstances",
      "Medical direction and supervision rules",
      "Regional and monitored anaesthesia care",
      "Interventional pain management procedures",
      "Anaesthesia record review and case practice"
    ],
    "who": "Coders and trainees who want this domain specifically, and students who want to start earning before funding a global exam. Also taken by certified coders moving onto anaesthesia coding training accounts.",
    "careers": [
      "Anaesthesia coder — a scarce skill with steady demand",
      "Pain management coding accounts",
      "Progression to CANPC (AAPC) once you are working"
    ],
    "brochure": null
  },
  {
    "id": "ipdrg",
    "code": "IP-DRG",
    "title": "Inpatient DRG (IP-DRG) Coding",
    "body": "ThoughtFlows",
    "category": "Specialty Training",
    "duration": "55 days",
    "price": "₹20,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Hospital-side coding, taught as a job skill rather than as exam preparation.",
    "overview": "Hospital-side coding, taught as a job skill rather than as exam preparation. IP-DRG covers inpatient records, ICD-10-PCS and DRG assignment — the work Indian RCM companies hire for in volume on the inpatient side, and the route into CIC and CCS.",
    "modules": [
      "Inpatient record structure and abstraction",
      "ICD-10-CM in the inpatient setting",
      "ICD-10-PCS structure and root operations",
      "MS-DRG assignment and CC/MCC capture",
      "Principal diagnosis selection and sequencing",
      "Inpatient documentation review",
      "Production-style inpatient case practice"
    ],
    "who": "Coders moving from outpatient to inpatient work, and freshers with a clinical background targeting hospital-side roles directly.",
    "careers": [
      "IP-DRG coder — among the best-paid coding roles in India",
      "Hospital inpatient coding teams",
      "Foundation for CIC and CCS at a reduced fee"
    ],
    "brochure": null
  },
  {
    "id": "hcc",
    "code": "HCC",
    "title": "HCC / Risk Adjustment Coding",
    "body": "ThoughtFlows",
    "category": "Specialty Training",
    "duration": "45 days",
    "price": "₹13,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Risk adjustment drives payment in Medicare Advantage, and US payers outsource retrospective chart review at volume.",
    "overview": "Risk adjustment drives payment in Medicare Advantage, and US payers outsource retrospective chart review at volume. Demand in India has grown faster than for almost any other coding skill.",
    "modules": [
      "Risk adjustment models and how risk scores are calculated",
      "ICD-10-CM for chronic conditions and comorbidities",
      "MEAT criteria and documentation sufficiency",
      "Retrospective and prospective chart review workflow",
      "What RADV auditors look for",
      "Chart review practice against real records"
    ],
    "who": "Coders and trainees who want this domain specifically, and students who want to start earning before funding a global exam. Also taken by certified coders moving onto risk adjustment coding training accounts.",
    "careers": [
      "HCC coder — consistently the highest-demand coding skill in India",
      "Retrospective chart review projects for US payers",
      "Progression to CRC (AAPC) once you are working"
    ],
    "brochure": null
  },
  {
    "id": "ivr",
    "code": "IVR",
    "title": "Interventional Radiology (IVR) Coding",
    "body": "ThoughtFlows",
    "category": "Specialty Training",
    "duration": "20 days",
    "price": "₹20,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Interventional vascular coding — catheter placements, selective versus non-selective coding, and the hierarchy rules.",
    "overview": "Interventional vascular coding — catheter placements, selective versus non-selective coding, and the hierarchy rules. The most technically demanding domain in the specialty set, and paid accordingly.",
    "modules": [
      "Vascular anatomy and the catheter placement hierarchy",
      "Selective versus non-selective catheterisation",
      "Diagnostic angiography and interventional procedures",
      "Cardiac catheterisation and electrophysiology",
      "Component and bundling rules specific to IR",
      "Complex case practice"
    ],
    "who": "Coders and trainees who want this domain specifically, and students who want to start earning before funding a global exam. Also taken by certified coders moving onto interventional radiology and vascular coding accounts.",
    "careers": [
      "IVR coder — among the best-paid specialty coding roles",
      "Cardiovascular and vascular accounts",
      "Progression to CIRCC (AAPC) once you are working"
    ],
    "brochure": null
  },
  {
    "id": "cdi",
    "code": "CDI",
    "title": "Clinical Documentation Integrity (CDI)",
    "body": "ThoughtFlows",
    "category": "Specialty Training",
    "duration": "45 days",
    "price": "₹20,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Documentation integrity is where a coder stops reacting to notes and starts improving them.",
    "overview": "Documentation integrity is where a coder stops reacting to notes and starts improving them. This module covers the query process and the documentation standards that drive both payment and quality.",
    "modules": [
      "Documentation standards, outpatient and inpatient",
      "Clinical indicators and documentation sufficiency",
      "Compliant query construction and physician communication",
      "Documentation review workflow and prioritisation",
      "How documentation drives DRG and risk score",
      "Review practice on redacted records"
    ],
    "who": "Coders and trainees who want this domain specifically, and students who want to start earning before funding a global exam. Also taken by certified coders moving onto clinical documentation integrity training accounts.",
    "careers": [
      "CDI specialist — among the best-paid non-clinical hospital roles",
      "Provider education and physician liaison",
      "Progression to CDEO (AAPC) once you are working"
    ],
    "brochure": null
  },
  {
    "id": "ccs",
    "code": "CCS",
    "title": "Certified Coding Specialist",
    "body": "AHIMA",
    "category": "AHIMA",
    "duration": "45 days",
    "price": "₹18,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "AHIMA's hospital-focused mastery credential, covering both inpatient and outpatient coding.",
    "overview": "AHIMA's hospital-focused mastery credential, covering both inpatient and outpatient coding. CCS holders code from full medical records rather than superbills, which is why the credential carries weight with hospital employers and with US clients who audit their outsourced coding.",
    "modules": [
      "ICD-10-CM diagnosis coding to hospital standard",
      "ICD-10-PCS procedure coding and root operations",
      "CPT® and HCPCS Level II for outpatient hospital services",
      "MS-DRG and APC reimbursement methodologies",
      "Health record content and data quality",
      "Regulatory guidelines, compliance and fraud prevention",
      "Coding from complete records rather than abstracts",
      "Timed mock exams in the AHIMA format"
    ],
    "who": "Experienced coders targeting hospital work, and candidates who want the AHIMA route alongside or instead of AAPC.",
    "careers": [
      "Hospital inpatient and outpatient coder",
      "RCM companies handling US hospital accounts",
      "Coding audit and quality roles",
      "Route into HIM through RHIT or RHIA"
    ],
    "brochure": null
  },
  {
    "id": "ccs-p",
    "code": "CCS-P",
    "title": "Certified Coding Specialist — Physician",
    "body": "AHIMA",
    "category": "AHIMA",
    "duration": "On request",
    "price": "On request",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "The physician-office counterpart to CCS.",
    "overview": "The physician-office counterpart to CCS. It focuses on professional-fee coding in clinics, group practices and specialty offices, where E/M coding accuracy and modifier use drive most of the revenue risk.",
    "modules": [
      "Professional-fee coding in clinic and group-practice settings",
      "E/M code selection and documentation support",
      "CPT® surgical and procedural coding",
      "ICD-10-CM for physician office encounters",
      "HCPCS Level II, modifiers and NCCI edits",
      "Reimbursement, compliance and payer policy",
      "Practice sets and mock exams"
    ],
    "who": "Coders working on physician-side accounts who want an AHIMA credential, and CCS holders adding the professional-fee side.",
    "careers": [
      "Physician-group and clinic coder",
      "Professional-fee coding teams in RCM companies",
      "Specialty coding and audit progression"
    ],
    "brochure": null
  },
  {
    "id": "rhia",
    "code": "RHIA",
    "title": "Registered Health Information Administrator",
    "body": "AHIMA",
    "category": "AHIMA",
    "duration": "On request",
    "price": "On request",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "The senior HIM credential.",
    "overview": "The senior HIM credential. RHIA holders manage health information systems, governance and teams rather than performing record work themselves. It is the top of the HIM ladder and the qualification for department leadership.",
    "modules": [
      "Health information governance and strategy",
      "Data management, analytics and information systems",
      "Revenue cycle and reimbursement management",
      "Compliance, privacy and legal requirements",
      "Leadership, project and financial management",
      "Human resources and departmental operations",
      "Quality and performance improvement",
      "Healthcare informatics and emerging technology"
    ],
    "who": "HIM professionals moving into management, and RHIT holders progressing. The most senior credential in this catalogue.",
    "careers": [
      "HIM department manager or director",
      "Health information governance and informatics roles",
      "Consulting and advisory positions",
      "Senior leadership in RCM operations"
    ],
    "brochure": null
  },
  {
    "id": "rhit",
    "code": "RHIT",
    "title": "Registered Health Information Technician",
    "body": "AHIMA",
    "category": "AHIMA",
    "duration": "On request",
    "price": "On request",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "AHIMA's technician-level HIM credential.",
    "overview": "AHIMA's technician-level HIM credential. RHIT holders manage health record content, data quality and release of information — the infrastructure work that coding depends on. It is a broader qualification than a coding credential and opens hospital roles outside coding entirely.",
    "modules": [
      "Health data structure, content and standards",
      "Health record management and documentation requirements",
      "Coding and classification systems overview",
      "Data analytics and quality management",
      "Privacy, confidentiality and release of information",
      "Healthcare statistics and reporting",
      "Compliance and regulatory standards",
      "Information systems and HIM technology"
    ],
    "who": "Graduates wanting healthcare data and records work rather than pure coding, and coders who want to move into HIM.",
    "careers": [
      "Health information technician in a hospital HIM department",
      "Data quality and record management roles",
      "Release of information and privacy functions",
      "Route to RHIA and HIM leadership"
    ],
    "brochure": null
  },
  {
    "id": "ccc-australian",
    "code": "CCC",
    "title": "Australian Clinical Coding",
    "body": "HIMAA",
    "category": "HIMAA",
    "duration": "On request",
    "price": "On request",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Australian clinical coding trains you on ICD-10-AM, ACHI and the Australian Coding Standards used by hospitals in Australia — a pathway for coders targeting the Australian health system.",
    "overview": "Australian clinical coding trains you on ICD-10-AM, ACHI and the Australian Coding Standards used by hospitals in Australia — a pathway for coders targeting the Australian health system.",
    "modules": [
      "ICD-10-AM diagnosis coding",
      "ACHI procedure coding",
      "Australian Coding Standards (ACS)",
      "AR-DRG grouping basics",
      "Australian inpatient case practice"
    ],
    "who": "Experienced coders aiming for Australian clinical coding roles.",
    "careers": [
      "Australian Clinical Coder",
      "AR-DRG coder",
      "HIM professional (AU)"
    ],
    "brochure": null
  },
  {
    "id": "him",
    "code": "HIM",
    "title": "Health Information Management",
    "body": "HIMAA",
    "category": "HIMAA",
    "duration": "On request",
    "price": "On request",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "A Health Information Management foundation covering how clinical data is captured, coded, stored and governed — the broader discipline that coding, CDI and data analytics sit within.",
    "overview": "A Health Information Management foundation covering how clinical data is captured, coded, stored and governed — the broader discipline that coding, CDI and data analytics sit within.",
    "modules": [
      "Health record structure and lifecycle",
      "Classification systems and data standards",
      "Privacy, security and compliance (HIPAA)",
      "Revenue cycle and reimbursement overview",
      "Health data quality and reporting"
    ],
    "who": "Graduates who want a career in health information rather than coding alone.",
    "careers": [
      "HIM Associate",
      "Health Data Technician",
      "Coding / CDI pathway"
    ],
    "brochure": null
  },
  {
    "id": "amct-beginner",
    "code": "AMCT",
    "title": "AMCT — Beginner",
    "body": "ThoughtFlows",
    "category": "AMCT Programme",
    "duration": "45 days",
    "price": "₹15,000",
    "priceNote": null,
    "level": "Beginner",
    "mode": "Classroom & Online",
    "popular": true,
    "tagline": "Our own training programme, taught from zero.",
    "overview": "Our own training programme, taught from zero. AMCT Beginner assumes you have never seen a medical record and builds the subject from terminology upward. It is the right starting point for graduates without a science background, because the first weeks are the ones where untrained students give up.",
    "modules": [
      "Medical terminology and word building",
      "Anatomy and physiology by body system",
      "Introduction to the code sets — ICD-10-CM, CPT®, HCPCS Level II",
      "Reading a clinical note",
      "Coding guidelines and conventions",
      "Practice cases with trainer feedback",
      "Assessment and progress review"
    ],
    "who": "B.Com, B.A., engineering and other non-science graduates. Anyone who has not studied biology since school.",
    "careers": [
      "Foundation to sit CPC or move into the Internship Programme",
      "Entry-level coding trainee roles",
      "The honest route for a fresher with no clinical background"
    ],
    "brochure": null
  },
  {
    "id": "amct-intermediate",
    "code": "AMCT",
    "title": "AMCT — Intermediate",
    "body": "ThoughtFlows",
    "category": "AMCT Programme",
    "duration": "3 months",
    "price": "₹21,000",
    "priceNote": null,
    "level": "Intermediate",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "The standard AMCT level for students who already hold clinical vocabulary.",
    "overview": "The standard AMCT level for students who already hold clinical vocabulary. It moves faster through terminology and spends the time on the code sets and on real case practice instead.",
    "modules": [
      "Medical terminology and word building",
      "Anatomy and physiology by body system",
      "Introduction to the code sets — ICD-10-CM, CPT®, HCPCS Level II",
      "Reading a clinical note",
      "Coding guidelines and conventions",
      "Practice cases with trainer feedback",
      "Assessment and progress review",
      "Specialty case practice across body systems"
    ],
    "who": "Nursing, pharmacy, paramedical, B.Sc and biotech freshers — anyone whose degree already covered anatomy and terminology.",
    "careers": [
      "Medical coder roles in RCM companies and healthcare BPOs",
      "Direct progression into the CPC credential",
      "The most common starting point for a life-science graduate"
    ],
    "brochure": null
  },
  {
    "id": "amct-advanced",
    "code": "AMCT",
    "title": "AMCT — Advanced",
    "body": "ThoughtFlows",
    "category": "AMCT Programme",
    "duration": "4 months",
    "price": "₹27,000",
    "priceNote": null,
    "level": "Advanced",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "The full AMCT programme.",
    "overview": "The full AMCT programme. It covers everything in the earlier levels and adds depth in specialty coding and complex case handling, for students who want the strongest profile rather than the quickest exam. From this intake onward, medical billing is bundled into the programme at no extra fee — you learn to carry a claim through submission, denial and payment, not only to assign the codes. That is what separates a coder an employer has to supervise from one who understands why the claim was rejected.",
    "modules": [
      "Medical terminology and word building",
      "Anatomy and physiology by body system",
      "Introduction to the code sets — ICD-10-CM, CPT®, HCPCS Level II",
      "Reading a clinical note",
      "Coding guidelines and conventions",
      "Practice cases with trainer feedback",
      "Assessment and progress review",
      "Specialty coding across multiple domains",
      "Complex and multi-system case handling",
      "Interview preparation and portfolio building"
    ],
    "who": "Students who want depth rather than speed, and anyone planning to move into specialty or inpatient coding afterwards.",
    "careers": [
      "Coding and billing roles — a wider hiring pool than coding alone",
      "Medical coder with a stronger starting profile",
      "Faster progression to specialty credentials",
      "Better positioned for hospital-side and inpatient roles"
    ],
    "brochure": null
  },
  {
    "id": "amct-beginner-internship",
    "code": "AMCT",
    "title": "AMCT — Beginner Internship Programme",
    "body": "ThoughtFlows",
    "category": "AMCT Programme",
    "duration": "5 months",
    "price": "₹35,000",
    "priceNote": null,
    "level": "Beginner + Internship",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "AMCT plus real work practice.",
    "overview": "AMCT plus real work practice. The internship exists for one reason: a certificate with no experience behind it is the hardest thing to place. This programme puts supervised casework on your CV before you sit in front of an employer.",
    "modules": [
      "Everything in the matching AMCT level",
      "Supervised work practice on real, redacted records",
      "Production-style case flow and turnaround targets",
      "Accuracy review and quality feedback",
      "Workplace tools and documentation standards",
      "Resume building from real casework",
      "Mock interviews with coding-specific questions",
      "Employer introductions"
    ],
    "who": "Non-science graduates who want the strongest possible profile, and anyone who has failed coding interviews before.",
    "careers": [
      "Coding roles with real casework already on your CV",
      "A genuine answer to “what experience do you have?”",
      "The route we recommend for students who have been rejected at interview"
    ],
    "brochure": null
  },
  {
    "id": "amct-intermediate-internship",
    "code": "AMCT",
    "title": "AMCT — Intermediate Internship Programme",
    "body": "ThoughtFlows",
    "category": "AMCT Programme",
    "duration": "6 months",
    "price": "₹42,000",
    "priceNote": null,
    "level": "Intermediate + Internship",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "The internship built on the intermediate AMCT level, for students who already hold clinical vocabulary and want supervised practice on top of it.",
    "overview": "The internship built on the intermediate AMCT level, for students who already hold clinical vocabulary and want supervised practice on top of it.",
    "modules": [
      "Everything in the matching AMCT level",
      "Supervised work practice on real, redacted records",
      "Production-style case flow and turnaround targets",
      "Accuracy review and quality feedback",
      "Workplace tools and documentation standards",
      "Resume building from real casework",
      "Mock interviews with coding-specific questions",
      "Employer introductions"
    ],
    "who": "Nursing, pharmacy, paramedical and life-science graduates who want practice as well as a credential.",
    "careers": [
      "Coder roles with supervised casework on the CV",
      "Stronger interview position than certification alone",
      "Direct progression into CPC or inpatient work"
    ],
    "brochure": null
  },
  {
    "id": "amct-advanced-internship",
    "code": "AMCT",
    "title": "AMCT — Advanced Internship Programme",
    "body": "ThoughtFlows",
    "category": "AMCT Programme",
    "duration": "7 months",
    "price": "₹48,000",
    "priceNote": null,
    "level": "Advanced + Internship",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Our longest and most complete programme.",
    "overview": "Our longest and most complete programme. Full AMCT depth, extended supervised practice, and specialty exposure. For students who want to enter the industry at the strongest possible level. From this intake onward, medical billing is bundled into the programme at no extra fee — you learn to carry a claim through submission, denial and payment, not only to assign the codes. That is what separates a coder an employer has to supervise from one who understands why the claim was rejected.",
    "modules": [
      "Everything in the matching AMCT level",
      "Supervised work practice on real, redacted records",
      "Production-style case flow and turnaround targets",
      "Accuracy review and quality feedback",
      "Workplace tools and documentation standards",
      "Resume building from real casework",
      "Mock interviews with coding-specific questions",
      "Employer introductions",
      "Specialty casework across multiple domains",
      "Extended production practice"
    ],
    "who": "Students who can commit seven months and want the best profile we can build.",
    "careers": [
      "Coding and billing roles — a wider hiring pool than coding alone",
      "The strongest fresher profile we produce",
      "Specialty and inpatient roles reachable earlier",
      "Best position for salary negotiation at entry"
    ],
    "brochure": null
  },
  {
    "id": "cpt",
    "code": "CPT",
    "title": "CPT Code-Set Intensive",
    "body": "ThoughtFlows",
    "category": "Core Coding",
    "duration": "25 days",
    "price": "₹10,000",
    "priceNote": null,
    "level": "Foundation",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "A focused intensive on the CPT® code set — the procedure codes that sit at the heart of outpatient and physician coding.",
    "overview": "A focused intensive on the CPT® code set — the procedure codes that sit at the heart of outpatient and physician coding. You drill the structure of CPT®, its guidelines and the modifiers that change how a procedure is reported and paid.",
    "modules": [
      "CPT® category structure and conventions",
      "Surgery, radiology, pathology and medicine sections",
      "Correct modifier usage and code sequencing",
      "Guideline notes and parenthetical instructions",
      "Hands-on coding from real procedure notes"
    ],
    "who": "Learners who want to master procedure coding on its own, or strengthen CPT® before a full CPC attempt.",
    "careers": [
      "Procedure Coder",
      "CPC exam candidate",
      "Specialty coding trainee"
    ],
    "brochure": null
  },
  {
    "id": "icd",
    "code": "ICD",
    "title": "ICD-10-CM Intensive",
    "body": "ThoughtFlows",
    "category": "Core Coding",
    "duration": "20 days",
    "price": "₹10,000",
    "priceNote": null,
    "level": "Foundation",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "A focused intensive on ICD-10-CM — the diagnosis code set used across every coding specialty.",
    "overview": "A focused intensive on ICD-10-CM — the diagnosis code set used across every coding specialty. You learn to navigate the index and tabular list and apply the official guidelines to assign accurate diagnosis codes.",
    "modules": [
      "ICD-10-CM index and tabular navigation",
      "Official coding guidelines and conventions",
      "Combination codes, laterality and specificity",
      "Sequencing of principal and secondary diagnoses",
      "Practice on redacted clinical records"
    ],
    "who": "Learners who want to build diagnosis-coding accuracy before or alongside a certification course.",
    "careers": [
      "Diagnosis Coder",
      "CPC / CCS exam candidate",
      "Risk-adjustment trainee"
    ],
    "brochure": null
  },
  {
    "id": "pcs",
    "code": "PCS",
    "title": "ICD-10-PCS Intensive",
    "body": "ThoughtFlows",
    "category": "Core Coding",
    "duration": "20 days",
    "price": "₹10,000",
    "priceNote": null,
    "level": "Intermediate",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "A focused intensive on ICD-10-PCS — the inpatient procedure coding system.",
    "overview": "A focused intensive on ICD-10-PCS — the inpatient procedure coding system. You learn the seven-character structure and how to build PCS codes from operative reports, the core skill behind inpatient and DRG coding.",
    "modules": [
      "The seven-character PCS code structure",
      "Root operations and body system tables",
      "Building codes from operative reports",
      "Device, approach and qualifier selection",
      "Inpatient procedure case practice"
    ],
    "who": "Coders moving toward inpatient, CIC, CCS or IP-DRG work.",
    "careers": [
      "Inpatient Procedure Coder",
      "CIC / CCS candidate",
      "IP-DRG coder"
    ],
    "brochure": null
  },
  {
    "id": "cpc-fast-track",
    "code": "CPC",
    "title": "CPC — Fast Track",
    "body": "AAPC",
    "category": "Core Coding",
    "duration": "15 days",
    "price": "₹13,500",
    "priceNote": null,
    "level": "Fast Track",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Accelerated CPC prep for quick certification.",
    "overview": "AAPC's flagship credential and the most widely recognised qualification in outpatient and physician-side coding. It tests one skill: reading a clinical note and assigning the correct CPT®, ICD-10-CM and HCPCS Level II codes under the guidelines that govern them. In India's revenue-cycle industry it is the credential most often written into entry-level job postings.",
    "modules": [
      "Medical terminology and anatomy across all body systems",
      "ICD-10-CM structure, index and tabular navigation, official guidelines",
      "CPT® coding for E/M, surgery, anaesthesia, radiology and pathology",
      "HCPCS Level II for supplies, drugs and durable medical equipment",
      "Modifiers, code sequencing and payer reporting rules",
      "HIPAA, fraud and abuse, and coding compliance",
      "Case studies on redacted real-world records",
      "Full-length timed mock exams and code-book tabbing drills"
    ],
    "who": "Life-science graduates — B.Sc, B.Pharm, BPT, Nursing, Biotechnology — and career changers from any degree. No prior coding experience is needed; the course starts from medical terminology and anatomy.",
    "careers": [
      "Medical Coder in an RCM company or healthcare BPO",
      "Hospital or physician-group coding department",
      "Coding Quality Associate after a year on the floor",
      "Specialty or audit track once you hold two years of experience"
    ],
    "brochure": null
  },
  {
    "id": "cpc-revision",
    "code": "CPC",
    "title": "CPC — Revision",
    "body": "AAPC",
    "category": "Core Coding",
    "duration": "15 days",
    "price": "₹7,000",
    "priceNote": null,
    "level": "Revision",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Focused revision and mock-exam drilling before your CPC attempt.",
    "overview": "AAPC's flagship credential and the most widely recognised qualification in outpatient and physician-side coding. It tests one skill: reading a clinical note and assigning the correct CPT®, ICD-10-CM and HCPCS Level II codes under the guidelines that govern them. In India's revenue-cycle industry it is the credential most often written into entry-level job postings.",
    "modules": [
      "Medical terminology and anatomy across all body systems",
      "ICD-10-CM structure, index and tabular navigation, official guidelines",
      "CPT® coding for E/M, surgery, anaesthesia, radiology and pathology",
      "HCPCS Level II for supplies, drugs and durable medical equipment",
      "Modifiers, code sequencing and payer reporting rules",
      "HIPAA, fraud and abuse, and coding compliance",
      "Case studies on redacted real-world records",
      "Full-length timed mock exams and code-book tabbing drills"
    ],
    "who": "Life-science graduates — B.Sc, B.Pharm, BPT, Nursing, Biotechnology — and career changers from any degree. No prior coding experience is needed; the course starts from medical terminology and anatomy.",
    "careers": [
      "Medical Coder in an RCM company or healthcare BPO",
      "Hospital or physician-group coding department",
      "Coding Quality Associate after a year on the floor",
      "Specialty or audit track once you hold two years of experience"
    ],
    "brochure": null
  },
  {
    "id": "ed-em",
    "code": "ED & EM",
    "title": "ED & E/M Coding",
    "body": "ThoughtFlows",
    "category": "More Specialty Coding",
    "duration": "45 days",
    "price": "₹15,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Both ED and E/M coding in one combined track.",
    "overview": "A combined programme bringing together Emergency Department coding training and Evaluation and Management coding training. Emergency department coding — high volume, fast turnaround, and its own E/M and critical care rules. ED accounts hire in volume and are a common first specialty placement.",
    "modules": [
      "ED E/M level selection and critical care time",
      "Trauma, injury and poisoning in ICD-10-CM",
      "Procedures commonly performed in the ED",
      "Observation services and admission decisions",
      "Facility versus professional ED billing",
      "ED-specific modifiers and payer edits",
      "The current E/M guideline framework",
      "Medical decision making versus time-based selection",
      "New and established patient distinctions",
      "Office, hospital, consultation and nursing facility E/M"
    ],
    "who": "Coders and trainees who want this domain specifically, and students who want to start earning before funding a global exam. Also taken by certified coders moving onto emergency department coding training accounts.",
    "careers": [
      "ED coder on US hospital and physician-group accounts",
      "High-volume production coding roles",
      "Progression to CEDC (AAPC) once you are working",
      "E/M coder across primary care and specialty accounts",
      "Strong foundation for audit work"
    ],
    "brochure": null
  },
  {
    "id": "ed-profee",
    "code": "ED PROFEE",
    "title": "ED Pro-Fee Coding",
    "body": "ThoughtFlows",
    "category": "More Specialty Coding",
    "duration": "10 days",
    "price": "₹5,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Professional-fee (physician-side) ED coding.",
    "overview": "Emergency department coding — high volume, fast turnaround, and its own E/M and critical care rules. ED accounts hire in volume and are a common first specialty placement.",
    "modules": [
      "ED E/M level selection and critical care time",
      "Trauma, injury and poisoning in ICD-10-CM",
      "Procedures commonly performed in the ED",
      "Observation services and admission decisions",
      "Facility versus professional ED billing",
      "ED-specific modifiers and payer edits"
    ],
    "who": "Coders and trainees who want this domain specifically, and students who want to start earning before funding a global exam. Also taken by certified coders moving onto emergency department coding training accounts.",
    "careers": [
      "ED coder on US hospital and physician-group accounts",
      "High-volume production coding roles",
      "Progression to CEDC (AAPC) once you are working"
    ],
    "brochure": null
  },
  {
    "id": "ed-facility",
    "code": "ED FACILITY",
    "title": "ED Facility Coding",
    "body": "ThoughtFlows",
    "category": "More Specialty Coding",
    "duration": "10 days",
    "price": "₹5,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Facility-side ED coding and leveling.",
    "overview": "Emergency department coding — high volume, fast turnaround, and its own E/M and critical care rules. ED accounts hire in volume and are a common first specialty placement.",
    "modules": [
      "ED E/M level selection and critical care time",
      "Trauma, injury and poisoning in ICD-10-CM",
      "Procedures commonly performed in the ED",
      "Observation services and admission decisions",
      "Facility versus professional ED billing",
      "ED-specific modifiers and payer edits"
    ],
    "who": "Coders and trainees who want this domain specifically, and students who want to start earning before funding a global exam. Also taken by certified coders moving onto emergency department coding training accounts.",
    "careers": [
      "ED coder on US hospital and physician-group accounts",
      "High-volume production coding roles",
      "Progression to CEDC (AAPC) once you are working"
    ],
    "brochure": null
  },
  {
    "id": "em-ip",
    "code": "EM IP",
    "title": "E/M Inpatient Coding",
    "body": "ThoughtFlows",
    "category": "More Specialty Coding",
    "duration": "20–30 days",
    "price": "₹13,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Inpatient evaluation & management coding.",
    "overview": "E/M is the highest-volume code family in US healthcare and the one payers audit hardest. This module teaches level selection and the documentation that has to support it.",
    "modules": [
      "The current E/M guideline framework",
      "Medical decision making versus time-based selection",
      "New and established patient distinctions",
      "Office, hospital, consultation and nursing facility E/M",
      "Documentation sufficiency and downcoding risk",
      "E/M audit method and the errors auditors find"
    ],
    "who": "Coders and trainees who want this domain specifically, and students who want to start earning before funding a global exam. Also taken by certified coders moving onto evaluation and management coding training accounts.",
    "careers": [
      "E/M coder across primary care and specialty accounts",
      "Strong foundation for audit work",
      "Progression to CEMC (AAPC) once you are working"
    ],
    "brochure": null
  },
  {
    "id": "sds",
    "code": "SDS",
    "title": "Same Day Surgery (SDS) Coding",
    "body": "ThoughtFlows",
    "category": "More Specialty Coding",
    "duration": "30 days",
    "price": "₹13,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Same Day Surgery (SDS) coding trains you to code ambulatory and day-surgery encounters accurately — a high-volume area for outpatient facilities and surgical centres.",
    "overview": "Same Day Surgery (SDS) coding trains you to code ambulatory and day-surgery encounters accurately — a high-volume area for outpatient facilities and surgical centres.",
    "modules": [
      "Same-day / ambulatory surgery workflow",
      "Operative report abstraction",
      "CPT® surgical coding and modifiers",
      "ICD-10-CM for surgical encounters",
      "Facility vs professional reporting"
    ],
    "who": "Coders who want a surgical specialty track without full inpatient coding.",
    "careers": [
      "SDS Coder",
      "ASC Coder",
      "Surgical coding specialist"
    ],
    "brochure": null
  },
  {
    "id": "circc",
    "code": "CIRCC",
    "title": "Interventional Radiology & Cardiovascular Coder",
    "body": "AAPC",
    "category": "More Specialty Coding",
    "duration": "45 days",
    "price": "₹21,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "An AAPC specialty credential for coders already working in, or moving into, interventional radiology and cardiovascular coding.",
    "overview": "An AAPC specialty credential for coders already working in, or moving into, interventional radiology and cardiovascular coding. It goes deep where CPC goes broad: the most technically demanding specialty in the AAPC set — catheter placements, selective versus non-selective coding, and component billing. Specialty credentials are how certified coders move up a salary band without changing employer.",
    "modules": [
      "Vascular anatomy and catheter placement hierarchy",
      "Selective versus non-selective catheterisation",
      "Component coding — technical and professional",
      "Diagnostic angiography and interventional procedures",
      "Cardiac catheterisation and electrophysiology",
      "Bundling rules specific to interventional radiology",
      "Specialty case practice on redacted records",
      "Timed mock exams in the specialty format"
    ],
    "who": "Certified coders — usually CPC holders — who want to specialise, and coders already assigned to interventional radiology and cardiovascular accounts who want the credential that proves it.",
    "careers": [
      "Specialty coder on interventional radiology and cardiovascular accounts, at a higher band than general coding",
      "Quality and audit roles within the specialty",
      "Trainer and SME positions as specialty coders are scarce",
      "Stronger position when negotiating a move"
    ],
    "brochure": null
  },
  {
    "id": "cgsc",
    "code": "CGSC",
    "title": "Certified General Surgery Coder",
    "body": "AAPC",
    "category": "More Specialty Coding",
    "duration": "60 days",
    "price": "₹25,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "An AAPC specialty credential for coders already working in, or moving into, general surgery coding.",
    "overview": "An AAPC specialty credential for coders already working in, or moving into, general surgery coding. It goes deep where CPC goes broad: operative report abstraction, global surgical packages, and the modifier discipline that surgical coding demands. Specialty credentials are how certified coders move up a salary band without changing employer.",
    "modules": [
      "Reading and abstracting operative reports",
      "General surgery CPT® code families",
      "Global surgical package and post-operative periods",
      "Modifiers 22, 51, 52, 58, 59, 78 and 79 in practice",
      "Bundling, NCCI edits and unbundling risk",
      "Complication and staged-procedure scenarios",
      "Specialty case practice on redacted records",
      "Timed mock exams in the specialty format"
    ],
    "who": "Certified coders — usually CPC holders — who want to specialise, and coders already assigned to general surgery accounts who want the credential that proves it.",
    "careers": [
      "Specialty coder on general surgery accounts, at a higher band than general coding",
      "Quality and audit roles within the specialty",
      "Trainer and SME positions as specialty coders are scarce",
      "Stronger position when negotiating a move"
    ],
    "brochure": null
  },
  {
    "id": "canpc",
    "code": "CANPC",
    "title": "Certified Anesthesia & Pain Mgmt Coder",
    "body": "AAPC",
    "category": "More Specialty Coding",
    "duration": "45 days",
    "price": "₹21,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "An AAPC specialty credential for coders already working in, or moving into, anaesthesia and pain management coding.",
    "overview": "An AAPC specialty credential for coders already working in, or moving into, anaesthesia and pain management coding. It goes deep where CPC goes broad: the base-unit and time-unit formula unique to anaesthesia billing, plus interventional pain procedures. Specialty credentials are how certified coders move up a salary band without changing employer.",
    "modules": [
      "Anaesthesia base units, time units and conversion factors",
      "Physical status and qualifying circumstance modifiers",
      "Medical direction and supervision rules",
      "Regional and monitored anaesthesia care",
      "Interventional pain management procedures",
      "Anaesthesia documentation and record review",
      "Specialty case practice on redacted records",
      "Timed mock exams in the specialty format"
    ],
    "who": "Certified coders — usually CPC holders — who want to specialise, and coders already assigned to anaesthesia and pain management accounts who want the credential that proves it.",
    "careers": [
      "Specialty coder on anaesthesia and pain management accounts, at a higher band than general coding",
      "Quality and audit roles within the specialty",
      "Trainer and SME positions as specialty coders are scarce",
      "Stronger position when negotiating a move"
    ],
    "brochure": null
  },
  {
    "id": "ccc",
    "code": "CCC",
    "title": "Certified Cardiology Coder",
    "body": "AAPC",
    "category": "More Specialty Coding",
    "duration": "On request",
    "price": "On request",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "An AAPC specialty credential for coders already working in, or moving into, cardiology coding.",
    "overview": "An AAPC specialty credential for coders already working in, or moving into, cardiology coding. It goes deep where CPC goes broad: diagnostic cardiology, interventional procedures and the device management codes that carry high reimbursement. Specialty credentials are how certified coders move up a salary band without changing employer.",
    "modules": [
      "Cardiac anatomy, physiology and terminology",
      "Diagnostic cardiology — ECG, echo, stress testing",
      "Cardiac catheterisation and coronary intervention",
      "Pacemaker and defibrillator device coding",
      "Electrophysiology studies and ablation",
      "Cardiology E/M and modifier application",
      "Specialty case practice on redacted records",
      "Timed mock exams in the specialty format"
    ],
    "who": "Certified coders — usually CPC holders — who want to specialise, and coders already assigned to cardiology accounts who want the credential that proves it.",
    "careers": [
      "Specialty coder on cardiology accounts, at a higher band than general coding",
      "Quality and audit roles within the specialty",
      "Trainer and SME positions as specialty coders are scarce",
      "Stronger position when negotiating a move"
    ],
    "brochure": null
  },
  {
    "id": "cemc-fast-track",
    "code": "CEMC",
    "title": "CEMC — Fast Track",
    "body": "AAPC",
    "category": "More Specialty Coding",
    "duration": "30 days",
    "price": "₹18,000",
    "priceNote": null,
    "level": "Fast Track",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Accelerated CEMC certification prep.",
    "overview": "An AAPC specialty credential for coders already working in, or moving into, evaluation and management coding. It goes deep where CPC goes broad: the E/M guidelines that govern the single highest-volume code family in US healthcare, and the documentation that supports each level. Specialty credentials are how certified coders move up a salary band without changing employer.",
    "modules": [
      "E/M guideline history and the current framework",
      "Medical decision making versus time-based selection",
      "New and established patient distinctions",
      "Hospital, office, consultation and nursing facility E/M",
      "Documentation sufficiency and downcoding risk",
      "E/M audit methodology and common errors",
      "Specialty case practice on redacted records",
      "Timed mock exams in the specialty format"
    ],
    "who": "Certified coders — usually CPC holders — who want to specialise, and coders already assigned to evaluation and management accounts who want the credential that proves it.",
    "careers": [
      "Specialty coder on evaluation and management accounts, at a higher band than general coding",
      "Quality and audit roles within the specialty",
      "Trainer and SME positions as specialty coders are scarce",
      "Stronger position when negotiating a move"
    ],
    "brochure": null
  },
  {
    "id": "cedc-fast-track",
    "code": "CEDC",
    "title": "CEDC — Fast Track",
    "body": "AAPC",
    "category": "More Specialty Coding",
    "duration": "30 days",
    "price": "₹18,000",
    "priceNote": null,
    "level": "Fast Track",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Accelerated CEDC certification prep.",
    "overview": "An AAPC specialty credential for coders already working in, or moving into, emergency department coding. It goes deep where CPC goes broad: ED E/M levels and critical care time, trauma and injury coding, facility versus professional ED billing. Specialty credentials are how certified coders move up a salary band without changing employer.",
    "modules": [
      "ED E/M level selection and critical care time",
      "Trauma, injury and poisoning coding in ICD-10-CM",
      "Procedures commonly performed in the ED",
      "Observation services and admission decisions",
      "Facility versus professional ED billing",
      "ED-specific modifiers and payer edits",
      "Specialty case practice on redacted records",
      "Timed mock exams in the specialty format"
    ],
    "who": "Certified coders — usually CPC holders — who want to specialise, and coders already assigned to emergency department accounts who want the credential that proves it.",
    "careers": [
      "Specialty coder on emergency department accounts, at a higher band than general coding",
      "Quality and audit roles within the specialty",
      "Trainer and SME positions as specialty coders are scarce",
      "Stronger position when negotiating a move"
    ],
    "brochure": null
  },
  {
    "id": "coc-fast-track",
    "code": "COC",
    "title": "COC — Fast Track",
    "body": "AAPC",
    "category": "More Specialty Coding",
    "duration": "30 days",
    "price": "₹15,000",
    "priceNote": null,
    "level": "Fast Track",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Accelerated COC certification prep.",
    "overview": "The facility-side counterpart to CPC. COC covers coding for hospital outpatient departments and ambulatory surgery centres, where reimbursement runs through the Outpatient Prospective Payment System rather than the physician fee schedule. Coders who hold it are paid to understand APCs, status indicators and facility versus professional billing.",
    "modules": [
      "Hospital outpatient department and ASC coding workflows",
      "OPPS, APC groupings and status indicators",
      "Facility versus professional fee billing, and when both apply",
      "CPT® and HCPCS Level II in the facility setting",
      "Modifiers specific to outpatient facility claims",
      "Medicare regulations, NCCI edits and medical necessity",
      "Chargemaster basics and revenue codes",
      "Case studies and timed mock exams"
    ],
    "who": "Certified or experienced coders moving into hospital outpatient work, and freshers who want facility coding rather than physician-office coding from the start.",
    "careers": [
      "Outpatient facility coder in a hospital or ASC",
      "RCM companies handling US hospital outpatient accounts",
      "Chargemaster and revenue integrity teams",
      "Route into CIC for the inpatient side"
    ],
    "brochure": null
  },
  {
    "id": "irdrg",
    "code": "IR-DRG",
    "title": "International Refined DRG (IR-DRG) Coding",
    "body": "ThoughtFlows",
    "category": "Inpatient & DRG",
    "duration": "55 days",
    "price": "₹20,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "IR-DRG (International Refined DRG) coding trains you on the DRG grouping logic used across GCC and Gulf payers — the inpatient reimbursement model many Middle East hospitals run on.",
    "overview": "IR-DRG (International Refined DRG) coding trains you on the DRG grouping logic used across GCC and Gulf payers — the inpatient reimbursement model many Middle East hospitals run on.",
    "modules": [
      "IR-DRG grouping logic",
      "ICD-10-CM / PCS for inpatient",
      "Principal diagnosis and complication capture",
      "Documentation that drives the DRG",
      "International payer reporting rules"
    ],
    "who": "Coders targeting inpatient roles with Gulf / international payers.",
    "careers": [
      "IR-DRG Coder",
      "Gulf inpatient coder",
      "DRG validation analyst"
    ],
    "brochure": null
  },
  {
    "id": "cic-fast-track",
    "code": "CIC",
    "title": "CIC — Fast Track",
    "body": "AAPC",
    "category": "Inpatient & DRG",
    "duration": "15 days",
    "price": "₹15,000",
    "priceNote": null,
    "level": "Fast Track",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Accelerated CIC certification prep.",
    "overview": "The only AAPC credential dedicated to inpatient hospital coding. CIC covers ICD-10-CM diagnosis coding and ICD-10-PCS procedure coding, MS-DRG assignment and the Inpatient Prospective Payment System. Inpatient coding pays more than outpatient in almost every market because the code set is harder and the revenue at stake per record is larger.",
    "modules": [
      "ICD-10-PCS structure and the seven-character framework",
      "Root operations and how to select the correct one",
      "Inpatient diagnosis coding and principal diagnosis selection",
      "MS-DRG assignment, CC and MCC capture",
      "IPPS reimbursement and how documentation drives payment",
      "Present on admission indicators and quality reporting",
      "Inpatient documentation review and query basics",
      "Full inpatient case abstraction and mock exams"
    ],
    "who": "Coders with solid ICD-10-CM grounding who want the inpatient track, and anyone targeting IP DRG roles in Indian RCM companies.",
    "careers": [
      "IP DRG coder — among the best-paid coding roles in India",
      "Hospital inpatient coding departments",
      "DRG validation and audit teams",
      "Natural route into CDI through CDEI or CDIP"
    ],
    "brochure": null
  },
  {
    "id": "cic-exp-other",
    "code": "CIC",
    "title": "CIC — Experienced (other field)",
    "body": "AAPC",
    "category": "Inpatient & DRG",
    "duration": "3 months",
    "price": "₹23,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "CIC pathway for professionals from another field.",
    "overview": "The only AAPC credential dedicated to inpatient hospital coding. CIC covers ICD-10-CM diagnosis coding and ICD-10-PCS procedure coding, MS-DRG assignment and the Inpatient Prospective Payment System. Inpatient coding pays more than outpatient in almost every market because the code set is harder and the revenue at stake per record is larger.",
    "modules": [
      "ICD-10-PCS structure and the seven-character framework",
      "Root operations and how to select the correct one",
      "Inpatient diagnosis coding and principal diagnosis selection",
      "MS-DRG assignment, CC and MCC capture",
      "IPPS reimbursement and how documentation drives payment",
      "Present on admission indicators and quality reporting",
      "Inpatient documentation review and query basics",
      "Full inpatient case abstraction and mock exams"
    ],
    "who": "Coders with solid ICD-10-CM grounding who want the inpatient track, and anyone targeting IP DRG roles in Indian RCM companies.",
    "careers": [
      "IP DRG coder — among the best-paid coding roles in India",
      "Hospital inpatient coding departments",
      "DRG validation and audit teams",
      "Natural route into CDI through CDEI or CDIP"
    ],
    "brochure": null
  },
  {
    "id": "anatomy-cic-freshers",
    "code": "CIC",
    "title": "Anatomy + CIC (Freshers)",
    "body": "AAPC",
    "category": "Inpatient & DRG",
    "duration": "45 days",
    "price": "₹35,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Anatomy foundation plus CIC for freshers.",
    "overview": "The only AAPC credential dedicated to inpatient hospital coding. CIC covers ICD-10-CM diagnosis coding and ICD-10-PCS procedure coding, MS-DRG assignment and the Inpatient Prospective Payment System. Inpatient coding pays more than outpatient in almost every market because the code set is harder and the revenue at stake per record is larger.",
    "modules": [
      "ICD-10-PCS structure and the seven-character framework",
      "Root operations and how to select the correct one",
      "Inpatient diagnosis coding and principal diagnosis selection",
      "MS-DRG assignment, CC and MCC capture",
      "IPPS reimbursement and how documentation drives payment",
      "Present on admission indicators and quality reporting",
      "Inpatient documentation review and query basics",
      "Full inpatient case abstraction and mock exams"
    ],
    "who": "Coders with solid ICD-10-CM grounding who want the inpatient track, and anyone targeting IP DRG roles in Indian RCM companies.",
    "careers": [
      "IP DRG coder — among the best-paid coding roles in India",
      "Hospital inpatient coding departments",
      "DRG validation and audit teams",
      "Natural route into CDI through CDEI or CDIP"
    ],
    "brochure": null
  },
  {
    "id": "cic-ip-exp",
    "code": "CIC",
    "title": "CIC — IP Experienced",
    "body": "AAPC",
    "category": "Inpatient & DRG",
    "duration": "2 months",
    "price": "₹23,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "CIC for coders with inpatient experience.",
    "overview": "The only AAPC credential dedicated to inpatient hospital coding. CIC covers ICD-10-CM diagnosis coding and ICD-10-PCS procedure coding, MS-DRG assignment and the Inpatient Prospective Payment System. Inpatient coding pays more than outpatient in almost every market because the code set is harder and the revenue at stake per record is larger.",
    "modules": [
      "ICD-10-PCS structure and the seven-character framework",
      "Root operations and how to select the correct one",
      "Inpatient diagnosis coding and principal diagnosis selection",
      "MS-DRG assignment, CC and MCC capture",
      "IPPS reimbursement and how documentation drives payment",
      "Present on admission indicators and quality reporting",
      "Inpatient documentation review and query basics",
      "Full inpatient case abstraction and mock exams"
    ],
    "who": "Coders with solid ICD-10-CM grounding who want the inpatient track, and anyone targeting IP DRG roles in Indian RCM companies.",
    "careers": [
      "IP DRG coder — among the best-paid coding roles in India",
      "Hospital inpatient coding departments",
      "DRG validation and audit teams",
      "Natural route into CDI through CDEI or CDIP"
    ],
    "brochure": null
  },
  {
    "id": "ccs-fast-track",
    "code": "CCS",
    "title": "CCS — Fast Track",
    "body": "AHIMA",
    "category": "Inpatient & DRG",
    "duration": "30 days",
    "price": "₹18,000",
    "priceNote": null,
    "level": "Fast Track",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Accelerated CCS certification prep.",
    "overview": "AHIMA's hospital-focused mastery credential, covering both inpatient and outpatient coding. CCS holders code from full medical records rather than superbills, which is why the credential carries weight with hospital employers and with US clients who audit their outsourced coding.",
    "modules": [
      "ICD-10-CM diagnosis coding to hospital standard",
      "ICD-10-PCS procedure coding and root operations",
      "CPT® and HCPCS Level II for outpatient hospital services",
      "MS-DRG and APC reimbursement methodologies",
      "Health record content and data quality",
      "Regulatory guidelines, compliance and fraud prevention",
      "Coding from complete records rather than abstracts",
      "Timed mock exams in the AHIMA format"
    ],
    "who": "Experienced coders targeting hospital work, and candidates who want the AHIMA route alongside or instead of AAPC.",
    "careers": [
      "Hospital inpatient and outpatient coder",
      "RCM companies handling US hospital accounts",
      "Coding audit and quality roles",
      "Route into HIM through RHIT or RHIA"
    ],
    "brochure": null
  },
  {
    "id": "ccs-exp-other",
    "code": "CCS",
    "title": "CCS — Experienced (other field)",
    "body": "AHIMA",
    "category": "Inpatient & DRG",
    "duration": "3 months",
    "price": "₹21,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "CCS pathway for professionals from another field.",
    "overview": "AHIMA's hospital-focused mastery credential, covering both inpatient and outpatient coding. CCS holders code from full medical records rather than superbills, which is why the credential carries weight with hospital employers and with US clients who audit their outsourced coding.",
    "modules": [
      "ICD-10-CM diagnosis coding to hospital standard",
      "ICD-10-PCS procedure coding and root operations",
      "CPT® and HCPCS Level II for outpatient hospital services",
      "MS-DRG and APC reimbursement methodologies",
      "Health record content and data quality",
      "Regulatory guidelines, compliance and fraud prevention",
      "Coding from complete records rather than abstracts",
      "Timed mock exams in the AHIMA format"
    ],
    "who": "Experienced coders targeting hospital work, and candidates who want the AHIMA route alongside or instead of AAPC.",
    "careers": [
      "Hospital inpatient and outpatient coder",
      "RCM companies handling US hospital accounts",
      "Coding audit and quality roles",
      "Route into HIM through RHIT or RHIA"
    ],
    "brochure": null
  },
  {
    "id": "anatomy-ccs-freshers",
    "code": "CCS",
    "title": "Anatomy + CCS (Freshers)",
    "body": "AHIMA",
    "category": "Inpatient & DRG",
    "duration": "45 days + 3 months",
    "price": "₹35,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Anatomy foundation plus CCS for freshers.",
    "overview": "AHIMA's hospital-focused mastery credential, covering both inpatient and outpatient coding. CCS holders code from full medical records rather than superbills, which is why the credential carries weight with hospital employers and with US clients who audit their outsourced coding.",
    "modules": [
      "ICD-10-CM diagnosis coding to hospital standard",
      "ICD-10-PCS procedure coding and root operations",
      "CPT® and HCPCS Level II for outpatient hospital services",
      "MS-DRG and APC reimbursement methodologies",
      "Health record content and data quality",
      "Regulatory guidelines, compliance and fraud prevention",
      "Coding from complete records rather than abstracts",
      "Timed mock exams in the AHIMA format"
    ],
    "who": "Experienced coders targeting hospital work, and candidates who want the AHIMA route alongside or instead of AAPC.",
    "careers": [
      "Hospital inpatient and outpatient coder",
      "RCM companies handling US hospital accounts",
      "Coding audit and quality roles",
      "Route into HIM through RHIT or RHIA"
    ],
    "brochure": null
  },
  {
    "id": "ccs-ip-exp",
    "code": "CCS",
    "title": "CCS — IP Experienced",
    "body": "AHIMA",
    "category": "Inpatient & DRG",
    "duration": "4 months",
    "price": "₹30,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "CCS for coders with inpatient experience.",
    "overview": "AHIMA's hospital-focused mastery credential, covering both inpatient and outpatient coding. CCS holders code from full medical records rather than superbills, which is why the credential carries weight with hospital employers and with US clients who audit their outsourced coding.",
    "modules": [
      "ICD-10-CM diagnosis coding to hospital standard",
      "ICD-10-PCS procedure coding and root operations",
      "CPT® and HCPCS Level II for outpatient hospital services",
      "MS-DRG and APC reimbursement methodologies",
      "Health record content and data quality",
      "Regulatory guidelines, compliance and fraud prevention",
      "Coding from complete records rather than abstracts",
      "Timed mock exams in the AHIMA format"
    ],
    "who": "Experienced coders targeting hospital work, and candidates who want the AHIMA route alongside or instead of AAPC.",
    "careers": [
      "Hospital inpatient and outpatient coder",
      "RCM companies handling US hospital accounts",
      "Coding audit and quality roles",
      "Route into HIM through RHIT or RHIA"
    ],
    "brochure": null
  },
  {
    "id": "ip-denials",
    "code": "IP DENIALS",
    "title": "Inpatient (IP) Denials",
    "body": "ThoughtFlows",
    "category": "Denials & AR",
    "duration": "45 days",
    "price": "₹15,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Inpatient denials training teaches you to read a denied inpatient claim, find the coding or documentation root cause, and resolve or appeal it — a core revenue-recovery skill for hospitals and RCM companies.",
    "overview": "Inpatient denials training teaches you to read a denied inpatient claim, find the coding or documentation root cause, and resolve or appeal it — a core revenue-recovery skill for hospitals and RCM companies.",
    "modules": [
      "Inpatient denial reason codes (CARC / RARC)",
      "DRG downgrade and validation denials",
      "Root-cause analysis and corrected coding",
      "Appeal letters and supporting documentation",
      "Live inpatient denial case practice"
    ],
    "who": "Inpatient coders, AR callers and RCM executives moving into denial management.",
    "careers": [
      "Inpatient Denials Analyst",
      "DRG Validation Specialist",
      "RCM executive"
    ],
    "brochure": null
  },
  {
    "id": "em-denials",
    "code": "E&M DENIALS",
    "title": "E&M Denials",
    "body": "ThoughtFlows",
    "category": "Denials & AR",
    "duration": "30 days",
    "price": "₹10,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "E&M denials training focuses on the evaluation-and-management claims that are denied most often — level, medical-necessity and documentation issues — and how to resolve and prevent them.",
    "overview": "E&M denials training focuses on the evaluation-and-management claims that are denied most often — level, medical-necessity and documentation issues — and how to resolve and prevent them.",
    "modules": [
      "Common E/M denial reasons",
      "Medical-necessity and level-of-service review",
      "Documentation gaps that cause denials",
      "Corrected coding and appeals",
      "Live E/M denial case practice"
    ],
    "who": "Coders and billers who handle E/M-heavy physician accounts.",
    "careers": [
      "E/M Denials Analyst",
      "Physician coding QA",
      "AR caller"
    ],
    "brochure": null
  },
  {
    "id": "common-denials",
    "code": "DENIALS",
    "title": "Common Denials",
    "body": "ThoughtFlows",
    "category": "Denials & AR",
    "duration": "45 days",
    "price": "₹15,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "A broad denial-management programme covering the full range of common claim denials across coding, billing and eligibility — the practical skill set behind accounts-receivable recovery.",
    "overview": "A broad denial-management programme covering the full range of common claim denials across coding, billing and eligibility — the practical skill set behind accounts-receivable recovery.",
    "modules": [
      "Denial categories and reason codes",
      "Coding, bundling and modifier denials",
      "Eligibility and authorisation denials",
      "Root-cause analysis and prevention",
      "Appeals, resubmission and A/R follow-up"
    ],
    "who": "Anyone building a career in AR / denial management and revenue recovery.",
    "careers": [
      "Denials Analyst",
      "AR Caller",
      "Revenue Cycle Specialist"
    ],
    "brochure": null
  },
  {
    "id": "cpma-fast-track",
    "code": "CPMA",
    "title": "CPMA — Fast Track",
    "body": "AAPC",
    "category": "Auditing & CDI",
    "duration": "30 days",
    "price": "₹15,000",
    "priceNote": null,
    "level": "Fast Track",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Accelerated CPMA certification prep.",
    "overview": "The audit credential. CPMA holders review other coders' work, quantify error rates and report findings that change how a practice documents and bills. It is the most common first promotion out of production coding, and it carries a clear salary step.",
    "modules": [
      "Medical record standards and documentation guidelines",
      "Coding and reimbursement concepts for auditors",
      "Audit methodology, scope and sampling",
      "Statistical sampling and extrapolation basics",
      "E/M auditing in detail — the highest-risk area",
      "Fraud, abuse and compliance risk identification",
      "Writing and presenting audit findings",
      "Audit practice sets and mock exams"
    ],
    "who": "Coders with roughly two years of experience who want to move off production targets and into quality, audit or compliance work.",
    "careers": [
      "Coding auditor or quality analyst",
      "Internal audit teams in RCM companies and hospitals",
      "Compliance and risk roles through CPCO",
      "Trainer and SME positions"
    ],
    "brochure": null
  },
  {
    "id": "cdip",
    "code": "CDIP",
    "title": "Certified Documentation Integrity Practitioner",
    "body": "AHIMA",
    "category": "Auditing & CDI",
    "duration": "65 days",
    "price": "₹28,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "AHIMA's CDI credential, recognised by US hospitals as the senior qualification in the field.",
    "overview": "AHIMA's CDI credential, recognised by US hospitals as the senior qualification in the field. It carries more weight with hospital employers than any other CDI credential, and it is the natural destination for inpatient coders and clinical staff who have moved into documentation work.",
    "modules": [
      "Clinical documentation integrity programme structure",
      "Clinical coding practice and documentation alignment",
      "Leadership and programme management in CDI",
      "Record review methodology and prioritisation",
      "Compliant querying and escalation",
      "Quality, metrics and programme reporting",
      "Regulatory compliance in documentation",
      "Case review and mock exams"
    ],
    "who": "CDI specialists with experience, inpatient coders, and clinically qualified professionals moving permanently into documentation integrity.",
    "careers": [
      "Senior CDI specialist and CDI programme lead",
      "Hospital documentation integrity departments",
      "CDI consulting and audit roles",
      "HIM leadership through RHIA"
    ],
    "brochure": null
  },
  {
    "id": "crc-fast-track",
    "code": "CRC",
    "title": "CRC — Fast Track",
    "body": "AAPC",
    "category": "Risk Adjustment",
    "duration": "15 days",
    "price": "₹13,500",
    "priceNote": null,
    "level": "Fast Track",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Accelerated CRC certification prep.",
    "overview": "Risk adjustment coding drives payment in Medicare Advantage and other capitated plans. CRC covers the HCC models that translate documented chronic conditions into risk scores, and the documentation standards that survive a RADV audit. Demand in India has grown faster than for almost any other credential because US payers outsource this work at volume.",
    "modules": [
      "Risk adjustment models — CMS-HCC, HHS-HCC and Rx-HCC",
      "How risk scores are calculated and why documentation matters",
      "ICD-10-CM coding for chronic conditions and comorbidities",
      "MEAT criteria and documentation sufficiency",
      "Retrospective and prospective chart review workflows",
      "RADV audits and what auditors look for",
      "Predictive modelling and quality of care concepts",
      "Chart review practice and mock exams"
    ],
    "who": "Certified coders wanting the highest-demand specialisation in Indian RCM, and anyone already working on HCC projects without a credential.",
    "careers": [
      "HCC / risk adjustment coder — consistently high demand in India",
      "Retrospective chart review projects for US payers",
      "Risk adjustment quality and audit roles",
      "Route into home health coding through HCS-D"
    ],
    "brochure": null
  },
  {
    "id": "hcc-fast-track",
    "code": "HCC",
    "title": "HCC — Fast Track",
    "body": "ThoughtFlows",
    "category": "Risk Adjustment",
    "duration": "20 days",
    "price": "₹10,000",
    "priceNote": null,
    "level": "Fast Track",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Accelerated HCC / risk-adjustment training.",
    "overview": "Risk adjustment drives payment in Medicare Advantage, and US payers outsource retrospective chart review at volume. Demand in India has grown faster than for almost any other coding skill.",
    "modules": [
      "Risk adjustment models and how risk scores are calculated",
      "ICD-10-CM for chronic conditions and comorbidities",
      "MEAT criteria and documentation sufficiency",
      "Retrospective and prospective chart review workflow",
      "What RADV auditors look for",
      "Chart review practice against real records"
    ],
    "who": "Coders and trainees who want this domain specifically, and students who want to start earning before funding a global exam. Also taken by certified coders moving onto risk adjustment coding training accounts.",
    "careers": [
      "HCC coder — consistently the highest-demand coding skill in India",
      "Retrospective chart review projects for US payers",
      "Progression to CRC (AAPC) once you are working"
    ],
    "brochure": null
  },
  {
    "id": "cpb-fast-track",
    "code": "CPB",
    "title": "CPB — Fast Track",
    "body": "AAPC",
    "category": "Billing & RCM",
    "duration": "15 days",
    "price": "₹8,000",
    "priceNote": null,
    "level": "Fast Track",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Accelerated CPB certification prep.",
    "overview": "AAPC's billing credential, covering the claim from charge entry through submission, adjudication, denial and payment. Billing is where coding decisions turn into money, and CPB holders are hired to understand the whole path rather than one step of it.",
    "modules": [
      "The US healthcare payment landscape and insurance types",
      "The full revenue cycle from registration to zero balance",
      "Charge entry, claim forms and electronic submission",
      "Clearinghouses, rejections and scrubbing",
      "Denial management, appeals and follow-up",
      "Accounts receivable and collections",
      "Patient billing, statements and compliance",
      "Practice management workflows and mock exams"
    ],
    "who": "Commerce and arts graduates entering healthcare, and coders who want to understand what happens to a claim after they release it. No science background required.",
    "careers": [
      "Medical Biller, charge entry or payment posting associate",
      "AR caller and denial management roles",
      "Revenue cycle analyst track",
      "Practice management progression through CPPM"
    ],
    "brochure": null
  },
  {
    "id": "rcms",
    "code": "RCMS",
    "title": "Revenue Cycle Management Specialist",
    "body": "AAPC",
    "category": "Billing & RCM",
    "duration": "3 months",
    "price": "₹30,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "AAPC's credential for the revenue cycle as a whole rather than one function within it.",
    "overview": "AAPC's credential for the revenue cycle as a whole rather than one function within it. It covers how registration, coding, billing, denials and collections interact, and where revenue leaks between them — the perspective employers look for when promoting someone to analyst or team lead.",
    "modules": [
      "Revenue cycle structure end to end",
      "Patient access, registration and eligibility",
      "Charge capture and coding's revenue impact",
      "Claims management and payer adjudication",
      "Denial analytics and root-cause correction",
      "Accounts receivable strategy and ageing control",
      "Key performance indicators and revenue cycle reporting",
      "Case studies and mock exams"
    ],
    "who": "Billers, AR callers and coders with some experience who want to move from executing one step to managing the cycle.",
    "careers": [
      "Revenue cycle analyst and process specialist",
      "Denial management and AR team lead",
      "Client reporting and quality roles in RCM companies",
      "Route to operations management"
    ],
    "brochure": null
  },
  {
    "id": "rcms-ksa",
    "code": "RCMS-KSA",
    "title": "RCMS — Saudi Arabia (KSA)",
    "body": "AAPC",
    "category": "Billing & RCM",
    "duration": "On request",
    "price": "On request",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "AAPC's revenue cycle credential adapted for the Saudi Arabian healthcare system.",
    "overview": "AAPC's revenue cycle credential adapted for the Saudi Arabian healthcare system. Saudi Arabia is investing heavily in healthcare infrastructure and in the revenue cycle capability to support it, which makes this a genuine placement route rather than a theoretical one.",
    "modules": [
      "Saudi healthcare system structure and payers",
      "Revenue cycle processes in the Saudi context",
      "Local regulatory and insurance requirements",
      "Claims, denials and reimbursement in Saudi Arabia",
      "Documentation and coding standards applied locally",
      "Compliance in the Saudi regulatory environment"
    ],
    "who": "Experienced RCM professionals targeting Gulf employment, and candidates with existing Saudi work eligibility.",
    "careers": [
      "Revenue cycle roles with Saudi providers and payers",
      "Gulf placement at salaries well above the Indian market",
      "A differentiated credential with few Indian holders"
    ],
    "brochure": null
  },
  {
    "id": "cpco",
    "code": "CPCO",
    "title": "Certified Professional Compliance Officer",
    "body": "AAPC",
    "category": "Billing & RCM",
    "duration": "On request",
    "price": "On request",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "A compliance credential rather than a coding one.",
    "overview": "A compliance credential rather than a coding one. It covers building and running a healthcare compliance programme — OIG guidance, HIPAA, fraud and abuse law, investigations and corrective action. Compliance roles sit outside the production floor entirely.",
    "modules": [
      "The seven elements of an effective compliance programme",
      "OIG work plans, advisory opinions and guidance",
      "HIPAA privacy, security and breach response",
      "Fraud and abuse law — False Claims, Stark, Anti-Kickback",
      "Risk assessment and compliance auditing",
      "Investigations, corrective action and reporting",
      "Compliance training and culture"
    ],
    "who": "Auditors and senior coders moving into compliance, and anyone responsible for compliance in an Indian RCM operation serving US clients.",
    "careers": [
      "Compliance officer or analyst in an RCM company",
      "Privacy and security roles alongside CHPS",
      "Risk and governance positions",
      "Client-facing compliance assurance"
    ],
    "brochure": null
  },
  {
    "id": "hhc",
    "code": "HHC",
    "title": "Home Health Coding (HHC)",
    "body": "AHCC",
    "category": "Home Health",
    "duration": "30 days",
    "price": "₹15,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "The primary home health coding credential in the US.",
    "overview": "The primary home health coding credential in the US. Home health diagnosis coding drives payment under the Patient-Driven Groupings Model, and the sequencing rules differ meaningfully from other outpatient coding. Very few Indian academies teach this, and US demand is steady.",
    "modules": [
      "Home health regulatory framework and payment model",
      "ICD-10-CM coding in the home health setting",
      "Diagnosis sequencing rules specific to home care",
      "PDGM clinical groupings and comorbidity adjustment",
      "The relationship between OASIS and diagnosis coding",
      "Documentation requirements and face-to-face encounters",
      "Common home health coding errors",
      "Case practice on home health records"
    ],
    "who": "Certified coders — CRC holders especially — looking for a specialisation with far less competition than mainstream coding.",
    "careers": [
      "Home health coder for US agencies — a thin, well-paid market",
      "Home health coding review and audit roles",
      "Progression across the hospice and OASIS credentials",
      "Strong negotiating position given scarce supply"
    ],
    "brochure": null
  },
  {
    "id": "hhc-fast-track",
    "code": "HHC",
    "title": "Home Health Coding — Fast Track",
    "body": "AHCC",
    "category": "Home Health",
    "duration": "15 days",
    "price": "₹8,000",
    "priceNote": null,
    "level": "Fast Track",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Accelerated home health coding training.",
    "overview": "The primary home health coding credential in the US. Home health diagnosis coding drives payment under the Patient-Driven Groupings Model, and the sequencing rules differ meaningfully from other outpatient coding. Very few Indian academies teach this, and US demand is steady.",
    "modules": [
      "Home health regulatory framework and payment model",
      "ICD-10-CM coding in the home health setting",
      "Diagnosis sequencing rules specific to home care",
      "PDGM clinical groupings and comorbidity adjustment",
      "The relationship between OASIS and diagnosis coding",
      "Documentation requirements and face-to-face encounters",
      "Common home health coding errors",
      "Case practice on home health records"
    ],
    "who": "Certified coders — CRC holders especially — looking for a specialisation with far less competition than mainstream coding.",
    "careers": [
      "Home health coder for US agencies — a thin, well-paid market",
      "Home health coding review and audit roles",
      "Progression across the hospice and OASIS credentials",
      "Strong negotiating position given scarce supply"
    ],
    "brochure": null
  },
  {
    "id": "bcc-h",
    "code": "BCC-H",
    "title": "Board Certified Home Health Coder",
    "body": "WellSky",
    "category": "Home Health",
    "duration": "40 days",
    "price": "₹20,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "An alternative home health coding credential, issued through WellSky.",
    "overview": "An alternative home health coding credential, issued through WellSky. Agencies differ on which credential they prefer, so check client requirements before choosing between this and HCS-D.",
    "modules": [
      "Home health coding standards and conventions",
      "ICD-10-CM application in home care",
      "Diagnosis sequencing for home health",
      "PDGM and payment implications",
      "Documentation and compliance requirements",
      "Case practice and assessment preparation"
    ],
    "who": "Home health coders whose target employers specify this credential.",
    "careers": [
      "Home health coder with an agency-recognised credential",
      "Coding review roles in home health"
    ],
    "brochure": null
  },
  {
    "id": "cpc-m",
    "code": "CPC-M",
    "title": "Certified Professional Coder — Master",
    "body": "AAPC",
    "category": "Global Pathways",
    "duration": "60 days",
    "price": "₹35,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "AAPC's advanced professional-fee credential, aimed at coders who have moved well beyond entry level and want a qualification that says so.",
    "overview": "AAPC's advanced professional-fee credential, aimed at coders who have moved well beyond entry level and want a qualification that says so. It sits above CPC and signals mastery of physician-side coding across multiple specialties rather than competence in one.",
    "modules": [
      "Advanced professional-fee coding across specialties",
      "Complex E/M scenarios and documentation interpretation",
      "Multi-procedure sequencing and modifier strategy",
      "Payer policy interpretation and appeal support",
      "Compliance risk in professional-fee coding",
      "Mock assessment at master level"
    ],
    "who": "Experienced CPC holders with several years on the floor who want a senior credential rather than another specialty.",
    "careers": [
      "Senior coder and team lead roles",
      "Coding quality and training positions",
      "A differentiator when competing for audit and CDI roles"
    ],
    "brochure": null
  },
  {
    "id": "ccp-ksa",
    "code": "CCP-KSA",
    "title": "Clinical Coding Professional — KSA",
    "body": "AAPC",
    "category": "Global Pathways",
    "duration": "4 months",
    "price": "₹49,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "AAPC's clinical coding credential for the Saudi market, reflecting the coding standards and payer requirements in use there rather than the US system alone.",
    "overview": "AAPC's clinical coding credential for the Saudi market, reflecting the coding standards and payer requirements in use there rather than the US system alone.",
    "modules": [
      "Coding standards as applied in Saudi Arabia",
      "Saudi payer requirements and claim rules",
      "Clinical documentation in the local context",
      "Regulatory compliance for Saudi providers",
      "Case practice against local standards"
    ],
    "who": "Certified coders targeting Saudi or wider Gulf employment.",
    "careers": [
      "Clinical coding roles with Saudi providers",
      "Gulf placement with a locally recognised credential",
      "Very limited competition among Indian candidates"
    ],
    "brochure": null
  },
  {
    "id": "chc-b",
    "code": "CHC-B",
    "title": "Certified Hospital Coder — Brazil",
    "body": "AAPC",
    "category": "Global Pathways",
    "duration": "On request",
    "price": "On request",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "AAPC's hospital coding credential for the Brazilian market.",
    "overview": "AAPC's hospital coding credential for the Brazilian market. It is listed for completeness — realistically it matters only for candidates with a specific Brazil connection or for clients operating there.",
    "modules": [
      "Brazilian hospital coding standards",
      "Local classification and documentation requirements",
      "Hospital reimbursement in the Brazilian system",
      "Case practice against local standards"
    ],
    "who": "Candidates with a specific Brazilian market connection or employer requirement.",
    "careers": [
      "Hospital coding roles with Brazilian providers",
      "Highly niche — pursue only with a confirmed destination"
    ],
    "brochure": null
  },
  {
    "id": "cpc-ai",
    "code": "CPC-AI",
    "title": "CPC with AI-Assisted Coding",
    "body": "ThoughtFlows",
    "category": "Global Pathways",
    "duration": "65 days",
    "price": "₹23,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "CPC with AI: the full CPC syllabus plus hands-on training on the AI-assisted and computer-assisted coding (CAC) tools now used in production coding — so you qualify and work the way modern RCM teams do.",
    "overview": "CPC with AI: the full CPC syllabus plus hands-on training on the AI-assisted and computer-assisted coding (CAC) tools now used in production coding — so you qualify and work the way modern RCM teams do.",
    "modules": [
      "Complete CPC syllabus (CPT®, ICD-10-CM, HCPCS)",
      "Computer-assisted coding (CAC) workflows",
      "Working with and auditing AI code suggestions",
      "Accuracy and compliance in AI-assisted coding",
      "CPC exam preparation and mock tests"
    ],
    "who": "New coders who want to be job-ready for AI-enabled coding floors.",
    "careers": [
      "AI-assisted Medical Coder",
      "CPC-certified coder",
      "Coding QA on CAC output"
    ],
    "brochure": null
  },
  {
    "id": "caimc",
    "code": "CAIMC",
    "title": "Certified AI Medical Coder",
    "body": "ThoughtFlows",
    "category": "Global Pathways",
    "duration": "3 months",
    "price": "₹32,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "CAIMC (Certified AI Medical Coder) is an advanced programme blending strong coding fundamentals with AI and automation skills — positioning you for the next generation of coding and coding-QA roles.",
    "overview": "CAIMC (Certified AI Medical Coder) is an advanced programme blending strong coding fundamentals with AI and automation skills — positioning you for the next generation of coding and coding-QA roles.",
    "modules": [
      "Advanced coding fundamentals",
      "AI and computer-assisted coding tools",
      "Auditing and validating AI-generated codes",
      "Automation in the revenue cycle",
      "Accuracy, compliance and governance"
    ],
    "who": "Coders who want to specialise in AI-driven coding and quality assurance.",
    "careers": [
      "AI Medical Coder",
      "Coding QA / Audit analyst",
      "RCM automation specialist"
    ],
    "brochure": null
  },
  {
    "id": "cpc-ed",
    "code": "CPC + ED",
    "title": "CPC + ED",
    "body": "AAPC",
    "category": "Combo Courses",
    "duration": "2 months",
    "price": "₹23,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "AAPC's flagship credential and the most widely recognised qualification in outpatient and physician-side coding.",
    "overview": "A combined programme bringing together Certified Professional Coder and Emergency Department coding training. AAPC's flagship credential and the most widely recognised qualification in outpatient and physician-side coding. It tests one skill: reading a clinical note and assigning the correct CPT®, ICD-10-CM and HCPCS Level II codes under the guidelines that govern them. In India's revenue-cycle industry it is the credential most often written into entry-level job postings.",
    "modules": [
      "Medical terminology and anatomy across all body systems",
      "ICD-10-CM structure, index and tabular navigation, official guidelines",
      "CPT® coding for E/M, surgery, anaesthesia, radiology and pathology",
      "HCPCS Level II for supplies, drugs and durable medical equipment",
      "Modifiers, code sequencing and payer reporting rules",
      "HIPAA, fraud and abuse, and coding compliance",
      "Case studies on redacted real-world records",
      "Full-length timed mock exams and code-book tabbing drills",
      "ED E/M level selection and critical care time",
      "Trauma, injury and poisoning in ICD-10-CM"
    ],
    "who": "Life-science graduates — B.Sc, B.Pharm, BPT, Nursing, Biotechnology — and career changers from any degree. No prior coding experience is needed; the course starts from medical terminology and anatomy.",
    "careers": [
      "Medical Coder in an RCM company or healthcare BPO",
      "Hospital or physician-group coding department",
      "Coding Quality Associate after a year on the floor",
      "Specialty or audit track once you hold two years of experience",
      "ED coder on US hospital and physician-group accounts"
    ],
    "brochure": null
  },
  {
    "id": "cpc-em",
    "code": "CPC + EM",
    "title": "CPC + E/M",
    "body": "AAPC",
    "category": "Combo Courses",
    "duration": "2 months",
    "price": "₹23,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "AAPC's flagship credential and the most widely recognised qualification in outpatient and physician-side coding.",
    "overview": "A combined programme bringing together Certified Professional Coder and Evaluation and Management coding training. AAPC's flagship credential and the most widely recognised qualification in outpatient and physician-side coding. It tests one skill: reading a clinical note and assigning the correct CPT®, ICD-10-CM and HCPCS Level II codes under the guidelines that govern them. In India's revenue-cycle industry it is the credential most often written into entry-level job postings.",
    "modules": [
      "Medical terminology and anatomy across all body systems",
      "ICD-10-CM structure, index and tabular navigation, official guidelines",
      "CPT® coding for E/M, surgery, anaesthesia, radiology and pathology",
      "HCPCS Level II for supplies, drugs and durable medical equipment",
      "Modifiers, code sequencing and payer reporting rules",
      "HIPAA, fraud and abuse, and coding compliance",
      "Case studies on redacted real-world records",
      "Full-length timed mock exams and code-book tabbing drills",
      "The current E/M guideline framework",
      "Medical decision making versus time-based selection"
    ],
    "who": "Life-science graduates — B.Sc, B.Pharm, BPT, Nursing, Biotechnology — and career changers from any degree. No prior coding experience is needed; the course starts from medical terminology and anatomy.",
    "careers": [
      "Medical Coder in an RCM company or healthcare BPO",
      "Hospital or physician-group coding department",
      "Coding Quality Associate after a year on the floor",
      "Specialty or audit track once you hold two years of experience",
      "E/M coder across primary care and specialty accounts"
    ],
    "brochure": null
  },
  {
    "id": "cpc-ed-em",
    "code": "CPC + ED&EM",
    "title": "CPC + ED & E/M",
    "body": "AAPC",
    "category": "Combo Courses",
    "duration": "3 months",
    "price": "₹30,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "AAPC's flagship credential and the most widely recognised qualification in outpatient and physician-side coding.",
    "overview": "A combined programme bringing together Certified Professional Coder and Emergency Department coding training and Evaluation and Management coding training. AAPC's flagship credential and the most widely recognised qualification in outpatient and physician-side coding. It tests one skill: reading a clinical note and assigning the correct CPT®, ICD-10-CM and HCPCS Level II codes under the guidelines that govern them. In India's revenue-cycle industry it is the credential most often written into entry-level job postings.",
    "modules": [
      "Medical terminology and anatomy across all body systems",
      "ICD-10-CM structure, index and tabular navigation, official guidelines",
      "CPT® coding for E/M, surgery, anaesthesia, radiology and pathology",
      "HCPCS Level II for supplies, drugs and durable medical equipment",
      "Modifiers, code sequencing and payer reporting rules",
      "HIPAA, fraud and abuse, and coding compliance",
      "Case studies on redacted real-world records",
      "Full-length timed mock exams and code-book tabbing drills",
      "ED E/M level selection and critical care time",
      "Trauma, injury and poisoning in ICD-10-CM"
    ],
    "who": "Life-science graduates — B.Sc, B.Pharm, BPT, Nursing, Biotechnology — and career changers from any degree. No prior coding experience is needed; the course starts from medical terminology and anatomy.",
    "careers": [
      "Medical Coder in an RCM company or healthcare BPO",
      "Hospital or physician-group coding department",
      "Coding Quality Associate after a year on the floor",
      "Specialty or audit track once you hold two years of experience",
      "ED coder on US hospital and physician-group accounts"
    ],
    "brochure": null
  },
  {
    "id": "cpc-surgery",
    "code": "CPC + SURGERY",
    "title": "CPC + Surgery",
    "body": "AAPC",
    "category": "Combo Courses",
    "duration": "4 months",
    "price": "₹35,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "AAPC's flagship credential and the most widely recognised qualification in outpatient and physician-side coding.",
    "overview": "A combined programme bringing together Certified Professional Coder and Surgical coding training. AAPC's flagship credential and the most widely recognised qualification in outpatient and physician-side coding. It tests one skill: reading a clinical note and assigning the correct CPT®, ICD-10-CM and HCPCS Level II codes under the guidelines that govern them. In India's revenue-cycle industry it is the credential most often written into entry-level job postings.",
    "modules": [
      "Medical terminology and anatomy across all body systems",
      "ICD-10-CM structure, index and tabular navigation, official guidelines",
      "CPT® coding for E/M, surgery, anaesthesia, radiology and pathology",
      "HCPCS Level II for supplies, drugs and durable medical equipment",
      "Modifiers, code sequencing and payer reporting rules",
      "HIPAA, fraud and abuse, and coding compliance",
      "Case studies on redacted real-world records",
      "Full-length timed mock exams and code-book tabbing drills",
      "Reading and abstracting an operative report",
      "Surgical CPT® code families by specialty"
    ],
    "who": "Life-science graduates — B.Sc, B.Pharm, BPT, Nursing, Biotechnology — and career changers from any degree. No prior coding experience is needed; the course starts from medical terminology and anatomy.",
    "careers": [
      "Medical Coder in an RCM company or healthcare BPO",
      "Hospital or physician-group coding department",
      "Coding Quality Associate after a year on the floor",
      "Specialty or audit track once you hold two years of experience",
      "Surgical coder on US provider accounts"
    ],
    "brochure": null
  },
  {
    "id": "coc-surgery",
    "code": "COC + SURGERY",
    "title": "COC + Surgery",
    "body": "AAPC",
    "category": "Combo Courses",
    "duration": "4 months",
    "price": "₹35,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "The facility-side counterpart to CPC.",
    "overview": "A combined programme bringing together Certified Outpatient Coder and Surgical coding training. The facility-side counterpart to CPC. COC covers coding for hospital outpatient departments and ambulatory surgery centres, where reimbursement runs through the Outpatient Prospective Payment System rather than the physician fee schedule. Coders who hold it are paid to understand APCs, status indicators and facility versus professional billing.",
    "modules": [
      "Hospital outpatient department and ASC coding workflows",
      "OPPS, APC groupings and status indicators",
      "Facility versus professional fee billing, and when both apply",
      "CPT® and HCPCS Level II in the facility setting",
      "Modifiers specific to outpatient facility claims",
      "Medicare regulations, NCCI edits and medical necessity",
      "Chargemaster basics and revenue codes",
      "Case studies and timed mock exams",
      "Reading and abstracting an operative report",
      "Surgical CPT® code families by specialty"
    ],
    "who": "Certified or experienced coders moving into hospital outpatient work, and freshers who want facility coding rather than physician-office coding from the start.",
    "careers": [
      "Outpatient facility coder in a hospital or ASC",
      "RCM companies handling US hospital outpatient accounts",
      "Chargemaster and revenue integrity teams",
      "Route into CIC for the inpatient side",
      "Surgical coder on US provider accounts"
    ],
    "brochure": null
  },
  {
    "id": "ccs-surgery",
    "code": "CCS + SURGERY",
    "title": "CCS + Surgery",
    "body": "AHIMA",
    "category": "Combo Courses",
    "duration": "4 months",
    "price": "₹45,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "AHIMA's hospital-focused mastery credential, covering both inpatient and outpatient coding.",
    "overview": "A combined programme bringing together Certified Coding Specialist and Surgical coding training. AHIMA's hospital-focused mastery credential, covering both inpatient and outpatient coding. CCS holders code from full medical records rather than superbills, which is why the credential carries weight with hospital employers and with US clients who audit their outsourced coding.",
    "modules": [
      "ICD-10-CM diagnosis coding to hospital standard",
      "ICD-10-PCS procedure coding and root operations",
      "CPT® and HCPCS Level II for outpatient hospital services",
      "MS-DRG and APC reimbursement methodologies",
      "Health record content and data quality",
      "Regulatory guidelines, compliance and fraud prevention",
      "Coding from complete records rather than abstracts",
      "Timed mock exams in the AHIMA format",
      "Reading and abstracting an operative report",
      "Surgical CPT® code families by specialty"
    ],
    "who": "Experienced coders targeting hospital work, and candidates who want the AHIMA route alongside or instead of AAPC.",
    "careers": [
      "Hospital inpatient and outpatient coder",
      "RCM companies handling US hospital accounts",
      "Coding audit and quality roles",
      "Route into HIM through RHIT or RHIA",
      "Surgical coder on US provider accounts"
    ],
    "brochure": null
  },
  {
    "id": "cpc-sds",
    "code": "CPC + SDS",
    "title": "CPC + SDS",
    "body": "AAPC",
    "category": "Combo Courses",
    "duration": "3 months",
    "price": "₹30,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "AAPC's flagship credential and the most widely recognised qualification in outpatient and physician-side coding.",
    "overview": "A combined programme bringing together Certified Professional Coder and sds. AAPC's flagship credential and the most widely recognised qualification in outpatient and physician-side coding. It tests one skill: reading a clinical note and assigning the correct CPT®, ICD-10-CM and HCPCS Level II codes under the guidelines that govern them. In India's revenue-cycle industry it is the credential most often written into entry-level job postings.",
    "modules": [
      "Medical terminology and anatomy across all body systems",
      "ICD-10-CM structure, index and tabular navigation, official guidelines",
      "CPT® coding for E/M, surgery, anaesthesia, radiology and pathology",
      "HCPCS Level II for supplies, drugs and durable medical equipment",
      "Modifiers, code sequencing and payer reporting rules",
      "HIPAA, fraud and abuse, and coding compliance",
      "Case studies on redacted real-world records",
      "Full-length timed mock exams and code-book tabbing drills",
      "Same-day / ambulatory surgery workflow",
      "Operative report abstraction"
    ],
    "who": "Life-science graduates — B.Sc, B.Pharm, BPT, Nursing, Biotechnology — and career changers from any degree. No prior coding experience is needed; the course starts from medical terminology and anatomy.",
    "careers": [
      "Medical Coder in an RCM company or healthcare BPO",
      "Hospital or physician-group coding department",
      "Coding Quality Associate after a year on the floor",
      "Specialty or audit track once you hold two years of experience",
      "SDS Coder"
    ],
    "brochure": null
  },
  {
    "id": "ipdrg-cic",
    "code": "IP-DRG + CIC",
    "title": "IP-DRG + CIC",
    "body": "ThoughtFlows",
    "category": "Combo Courses",
    "duration": "4 months",
    "price": "₹30,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Hospital-side coding, taught as a job skill rather than as exam preparation.",
    "overview": "A combined programme bringing together Inpatient DRG coding programme and Certified Inpatient Coder. Hospital-side coding, taught as a job skill rather than as exam preparation. IP-DRG covers inpatient records, ICD-10-PCS and DRG assignment — the work Indian RCM companies hire for in volume on the inpatient side, and the route into CIC and CCS.",
    "modules": [
      "Inpatient record structure and abstraction",
      "ICD-10-CM in the inpatient setting",
      "ICD-10-PCS structure and root operations",
      "MS-DRG assignment and CC/MCC capture",
      "Principal diagnosis selection and sequencing",
      "Inpatient documentation review",
      "Production-style inpatient case practice",
      "ICD-10-PCS structure and the seven-character framework",
      "Root operations and how to select the correct one",
      "Inpatient diagnosis coding and principal diagnosis selection"
    ],
    "who": "Coders moving from outpatient to inpatient work, and freshers with a clinical background targeting hospital-side roles directly.",
    "careers": [
      "IP-DRG coder — among the best-paid coding roles in India",
      "Hospital inpatient coding teams",
      "Foundation for CIC and CCS at a reduced fee",
      "IP DRG coder — among the best-paid coding roles in India",
      "Hospital inpatient coding departments"
    ],
    "brochure": null
  },
  {
    "id": "ipdrg-ccs",
    "code": "IP-DRG + CCS",
    "title": "IP-DRG + CCS",
    "body": "ThoughtFlows",
    "category": "Combo Courses",
    "duration": "4 months",
    "price": "₹30,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "Hospital-side coding, taught as a job skill rather than as exam preparation.",
    "overview": "A combined programme bringing together Inpatient DRG coding programme and Certified Coding Specialist. Hospital-side coding, taught as a job skill rather than as exam preparation. IP-DRG covers inpatient records, ICD-10-PCS and DRG assignment — the work Indian RCM companies hire for in volume on the inpatient side, and the route into CIC and CCS.",
    "modules": [
      "Inpatient record structure and abstraction",
      "ICD-10-CM in the inpatient setting",
      "ICD-10-PCS structure and root operations",
      "MS-DRG assignment and CC/MCC capture",
      "Principal diagnosis selection and sequencing",
      "Inpatient documentation review",
      "Production-style inpatient case practice",
      "ICD-10-CM diagnosis coding to hospital standard",
      "ICD-10-PCS procedure coding and root operations",
      "CPT® and HCPCS Level II for outpatient hospital services"
    ],
    "who": "Coders moving from outpatient to inpatient work, and freshers with a clinical background targeting hospital-side roles directly.",
    "careers": [
      "IP-DRG coder — among the best-paid coding roles in India",
      "Hospital inpatient coding teams",
      "Foundation for CIC and CCS at a reduced fee",
      "Hospital inpatient and outpatient coder",
      "RCM companies handling US hospital accounts"
    ],
    "brochure": null
  },
  {
    "id": "cpc-cpb",
    "code": "CPC + CPB",
    "title": "CPC + CPB",
    "body": "AAPC",
    "category": "Combo Courses",
    "duration": "4 months",
    "price": "₹30,000",
    "priceNote": null,
    "level": "All levels",
    "mode": "Classroom & Online",
    "popular": false,
    "tagline": "The two entry credentials taken together.",
    "overview": "The two entry credentials taken together. You learn to assign the codes and then to carry the claim through submission, payer adjudication, denial and payment. Graduates are hired for roles that neither credential alone qualifies them for, and they understand why a clean claim matters rather than only how to code one.",
    "modules": [
      "Everything in the CPC syllabus — CPT®, ICD-10-CM, HCPCS Level II",
      "Medical terminology, anatomy and coding guidelines",
      "The full claims lifecycle from charge entry to payment",
      "Insurance types, payer rules and reimbursement models",
      "Claim forms, clearinghouses and electronic submission",
      "Denial management, appeals and accounts receivable",
      "Collections, patient billing and compliance",
      "Combined case practice and two sets of mock exams"
    ],
    "who": "Freshers who want the widest possible entry into the revenue cycle, and anyone unsure whether they prefer coding or billing.",
    "careers": [
      "Medical Coder or Medical Biller, with the option open both ways",
      "Charge entry, payment posting and AR roles",
      "RCM analyst track with the broadest early exposure",
      "Fastest route to a supervisory role on a small team"
    ],
    "brochure": null
  }
];

export const getCourse = (id) => courses.find((c) => c.id === id);
