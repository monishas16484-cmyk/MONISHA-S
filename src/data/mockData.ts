import { LegalDocument } from '../types';

export const sampleDocuments: LegalDocument[] = [
  {
    id: 'doc-1',
    title: 'Master Services Agreement TechNova v2.4',
    fileName: 'Master_Services_Agreement_TechNova_v2.4.pdf',
    type: 'PDF',
    dateAdded: 'Oct 26, 2024',
    status: 'analyzed',
    overallRiskScore: 78,
    overallRiskLevel: 'high',
    fileSize: '18.4 MB',
    pageCount: 32,
    matterId: '#MSA-2024-8892',
    vendorName: 'CloudTech Solutions Inc.',
    executiveSummary: 'The analyzed Master Service Agreement presents a generally standard framework for cloud infrastructure services, but contains significant critical deviations regarding data sovereignty and liability caps. The agreement disproportionately favors the vendor in the event of a security breach involving PII (Personally Identifiable Information). Immediate renegotiation of Sections 8.2 and 11 is strongly recommended before execution to mitigate substantial financial and compliance risks.',
    entities: {
      parties: ['TechNova Enterprise Corp (Client)', 'CloudTech Solutions Inc. (Vendor)'],
      effectiveDate: 'November 1, 2024',
      compensation: '$480,000 USD Annual Minimum + Usage Overages',
      governingLaw: 'State of Delaware, USA',
      term: '36 Months with Automatic 12-Month Renewals'
    },
    clauses: [
      {
        id: 'clause-8-4',
        section: 'Section 8.4',
        title: 'Indemnification & Liability',
        riskLevel: 'high',
        summary: 'Either party may terminate this agreement at any time upon providing a 15-day written notice. This period is unusually short and creates asymmetric liability exposure.',
        keyFindings: [
          'Unlimited incidental and consequential damages for data breach',
          'Liability cap does not exceed 10% of trailing 12-month fees',
          'Lacks reciprocal indemnity protection for client data assets'
        ],
        fullText: '8.4 Indemnification for Data Breach. The Service Provider shall indemnify, defend, and hold harmless the Client against any and all claims, damages, losses, or liabilities (including unlimited incidental and consequential damages) arising directly or indirectly out of any breach of security, unauthorized access, or loss of Client Data, regardless of negligence or fault on the part of the Service Provider, subject to a liability cap that shall not exceed 10% of the total fees paid in the preceding twelve (12) months.',
        page: 14
      },
      {
        id: 'clause-8-6',
        section: 'Section 8.6',
        title: 'Data Retention & Destruction',
        riskLevel: 'medium',
        summary: 'Allows 90-day window for data destruction post-termination. Standard market practice is 30 days.',
        keyFindings: [
          '90-day destruction window exceeds market norm (30 days)',
          'Permits retention of archival copy without explicit security obligations',
          'Missing certified certificate of erasure requirement'
        ],
        fullText: '8.6 Return of Materials. Upon termination of this Agreement, Service Provider agrees to return or destroy all Client Data within ninety (90) days, provided that Service Provider may retain one archival copy solely for compliance purposes without ongoing auditing obligations.',
        page: 14
      },
      {
        id: 'clause-4-1',
        section: 'Section 4.1',
        title: 'Auto-Renewal Notice Period',
        riskLevel: 'medium',
        summary: 'Requires 90 days notice for non-renewal instead of the industry standard 30-60 days.',
        keyFindings: [
          '90-day notice window before term expiry',
          'Automatic renewal triggers 12-month extension',
          'Requires certified registered mail delivery'
        ],
        fullText: '4.1 Term and Auto-Renewal. This Agreement shall commence on the Effective Date and continue for a period of three (3) years. It shall automatically renew for successive one-year periods unless either party provides written notice of non-renewal at least ninety (90) calendar days prior to the expiration of the current term.',
        page: 6
      },
      {
        id: 'clause-11-4',
        section: 'Section 11.4',
        title: 'Asymmetric Liability Cap',
        riskLevel: 'high',
        summary: 'Vendor liability is capped at 3 months of fees, while Client liability is uncapped.',
        keyFindings: [
          'Vendor liability capped at 3 months paid fees',
          'Client liability uncapped for all performance obligations',
          'Deviates from standard market practice of 12 months reciprocal caps'
        ],
        fullText: '11.4 Limitation of Liability. In no event shall Vendor aggregate liability under this Agreement exceed the total amount of fees paid by Client to Vendor in the three (3) months immediately preceding the event giving rise to liability, whereas Client liability shall remain uncapped for all indemnity obligations.',
        page: 22
      },
      {
        id: 'clause-sla',
        section: 'Exhibit B',
        title: 'SLA Commitments',
        riskLevel: 'low',
        summary: 'Uptime guarantee of 99.9% aligns with acceptable industry benchmarks.',
        keyFindings: [
          '99.9% monthly service availability target',
          'Tiered service credits for outages over 45 minutes',
          'Direct 24/7 dedicated enterprise response channel'
        ],
        fullText: 'Exhibit B: Service Level Agreement. Vendor guarantees a monthly Service Uptime of not less than 99.9%. In the event of a failure to meet this standard, Client will be entitled to Service Credits calculated as a percentage of monthly subscription fees.',
        page: 28
      }
    ],
    findings: [
      {
        id: 'f-1',
        section: 'Section 8.2(b)',
        title: 'Data Sovereignty Ambiguity',
        riskLevel: 'high',
        description: 'The agreement allows data processing in any "vendor operational region" without specifying EU/US boundaries, violating GDPR requirements for client data.',
        clauseExtract: '...Vendor may store, process, and transfer Customer Data across any region in which Vendor or its sub-processors maintain facilities without prior notification...',
        category: 'Compliance',
        score: 90
      },
      {
        id: 'f-2',
        section: 'Section 11.4',
        title: 'Asymmetric Liability Cap',
        riskLevel: 'high',
        description: 'Vendor liability is capped at 3 months of fees, while Client liability is uncapped. This deviates from standard market practice of 12 months reciprocal caps.',
        clauseExtract: '...In no event shall Vendor liability exceed fees paid in the prior three (3) months...',
        category: 'Financial',
        score: 85
      },
      {
        id: 'f-3',
        section: 'Section 5.3',
        title: 'Arbitrary Pricing Adjustment',
        riskLevel: 'medium',
        description: 'Pricing adjustment clause allows vendor to increase fees by "up to 10% or CPI, whichever is higher" without termination rights.',
        clauseExtract: '...Vendor reserves the right to increase annual subscription fees by up to 10% or CPI upon each renewal period without right of termination for convenience...',
        category: 'Financial',
        score: 65
      },
      {
        id: 'f-4',
        section: 'Section 13.2',
        title: 'Restrictive Audit Rights',
        riskLevel: 'medium',
        description: 'Audit rights are restricted to once per year and require 30 days advance written notice, hindering emergency security reviews.',
        category: 'Operational',
        score: 50
      }
    ],
    recommendations: [
      {
        id: 1,
        title: 'Renegotiate Section 11.4 (Liability)',
        description: 'Propose reciprocal liability caps set at 12 months of paid fees. Explicitly carve out breaches of confidentiality and data privacy obligations from this cap.',
        draftLanguage: '"Except for breaches of Section 8 (Confidentiality & Data Protection) or willful misconduct, each party\'s total aggregate liability arising out of or related to this Agreement shall be strictly limited to the total fees paid or payable by Client in the twelve (12) months preceding the incident."'
      },
      {
        id: 2,
        title: 'Amend Section 8.2(b) (Data Sovereignty)',
        description: 'Insert language strictly limiting data processing and storage to the European Economic Area (EEA) unless explicit written consent is provided for specific jurisdictions.',
        draftLanguage: '"Vendor warrants and covenants that all Client Personal Data shall be hosted, processed, and maintained solely within data centers located inside the European Economic Area (EEA) and the United States under standard contractual clauses."'
      },
      {
        id: 3,
        title: 'Modify Pricing Terms (Section 5.3)',
        description: 'Add a termination for convenience clause if proposed fee increases exceed CPI or 5%, providing leverage against arbitrary cost escalation.',
        draftLanguage: '"Any annual fee adjustment shall not exceed the lesser of 3% or the Consumer Price Index (CPI-U). Client may terminate this Agreement without penalty within thirty (30) days of receiving notice of any fee adjustment."'
      }
    ]
  },
  {
    id: 'doc-2',
    title: 'Employment Contract - Jane Doe',
    fileName: 'Employment_Contract.pdf',
    type: 'PDF',
    dateAdded: 'Nov 14, 2024',
    status: 'analyzed',
    overallRiskScore: 72,
    overallRiskLevel: 'high',
    fileSize: '16.2 MB',
    pageCount: 18,
    matterId: '#EMP-2024-104',
    vendorName: 'TechCorp Solutions Inc.',
    executiveSummary: 'This is a standard executive employment agreement governed by California law. While compensation and benefits align with market standards, the agreement contains unusually restrictive post-employment covenants. The non-compete clause duration exceeds typical bounds for this jurisdiction, and the intellectual property assignment clause may attempt to claim inventions created on the employee\'s personal time.',
    entities: {
      parties: ['TechCorp Solutions Inc. (Employer)', 'Jane Doe (Employee)'],
      effectiveDate: 'October 1, 2024',
      compensation: '$145,000 USD Annual Base + Equity Package',
      governingLaw: 'State of California, USA',
      term: 'At-Will Employment with Executive Severance'
    },
    clauses: [
      {
        id: 'clause-emp-1',
        section: 'Section 7',
        title: 'Non-Competition Covenant',
        riskLevel: 'high',
        summary: '24-month post-termination non-competition clause unenforceable under California law.',
        keyFindings: [
          '24-month duration is generally void under Cal. Bus. & Prof. Code § 16600',
          'Broad geographic scope covers entire United States',
          'Could expose employee to wrongful litigation risk'
        ],
        fullText: 'Section 7: Non-Competition. Employee agrees not to engage in, consult for, or manage any competing business within the United States for a period of twenty-four (24) months following termination of employment for any reason.',
        page: 7
      },
      {
        id: 'clause-emp-2',
        section: 'Section 9',
        title: 'Intellectual Property Assignment',
        riskLevel: 'medium',
        summary: 'Broad language may capture prior inventions and off-hours side projects.',
        keyFindings: [
          'Lacks standard California Labor Code § 2870 statutory notice carve-out',
          'Claims ownership over ideas conceived without employer equipment',
          'Requires immediate disclosure of all personal intellectual property'
        ],
        fullText: 'Section 9: IP Assignment. All inventions, concepts, improvements, and copyrightable works created by Employee during the term of employment shall belong solely and exclusively to Employer, whether or not conceived during working hours.',
        page: 9
      },
      {
        id: 'clause-emp-3',
        section: 'Section 4',
        title: 'Executive Severance Package',
        riskLevel: 'favorable',
        summary: 'Provides 6 months base salary plus full COBRA healthcare coverage upon termination without cause.',
        keyFindings: [
          '6 months guaranteed continuation of base salary',
          'Full employer-paid COBRA coverage continuation',
          'Accelerated vesting of 25% unvested stock options'
        ],
        fullText: 'Section 4: Severance. Upon termination without Cause, Employee shall receive 6 months base salary continuation, 6 months COBRA coverage, and accelerated vesting of 25% of unvested equity grants.',
        page: 4
      }
    ],
    findings: [
      {
        id: 'ef-1',
        section: 'Section 7: Non-Competition',
        title: 'Unenforceable Restrictive Covenant',
        riskLevel: 'high',
        description: 'The 24-month non-compete duration is generally unenforceable in California under Bus. & Prof. Code § 16600, barring specific exceptions not present here.',
        clauseExtract: '...Employee agrees not to engage in any competing business within the United States for a period of twenty-four (24) months following termination...',
        category: 'Compliance',
        score: 95
      },
      {
        id: 'ef-2',
        section: 'Section 9: IP Assignment',
        title: 'Overbroad IP Assignment',
        riskLevel: 'medium',
        description: 'Broad language may inadvertently capture prior inventions. Missing standard carve-out for inventions created entirely on employee\'s own time without company resources.',
        clauseExtract: '...whether or not conceived during working hours or using company resources...',
        category: 'Intellectual Property',
        score: 70
      },
      {
        id: 'ef-3',
        section: 'Section 4: Severance',
        title: 'Above-Market Severance Protection',
        riskLevel: 'favorable',
        description: 'Severance terms are clearly defined and provide 6 months base salary plus COBRA coverage for termination without cause, which is above average for this role level.',
        category: 'Financial',
        score: 20
      }
    ],
    recommendations: [
      {
        id: 1,
        title: 'Strike Section 7 Non-Compete',
        description: 'Remove the 24-month non-compete clause in its entirety and replace with a standard non-disclosure and trade secret protection clause.',
        draftLanguage: '"Section 7 (Non-Competition) is deleted in its entirety and replaced with standard California-compliant Trade Secret Non-Disclosure terms."'
      },
      {
        id: 2,
        title: 'Attach Schedule A Prior Inventions Carve-out',
        description: 'Explicitly insert the required California Labor Code § 2870 statutory notice protecting inventions developed on personal time.',
        draftLanguage: '"This assignment shall not apply to any invention for which no equipment, supplies, facility, or trade secret information of Employer was used and which was developed entirely on Employee\'s own time."'
      }
    ]
  },
  {
    id: 'doc-3',
    title: 'Acme Corp Merger Agreement vFinal',
    fileName: 'Acme_Corp_Merger_Agreement_vFinal.pdf',
    type: 'PDF',
    dateAdded: 'Nov 12, 2023',
    status: 'analyzed',
    overallRiskScore: 84,
    overallRiskLevel: 'high',
    fileSize: '24.1 MB',
    pageCount: 64,
    matterId: '#MA-2023-401',
    vendorName: 'Acme Holdings Group LLC',
    executiveSummary: 'Complex bilateral acquisition agreement containing material indemnification escrows, non-solicitation hurdles, and regulatory closing contingencies across 3 jurisdictional antitrust bodies.',
    entities: {
      parties: ['Apex Global Media Inc.', 'Acme Corp Holdings LLC'],
      effectiveDate: 'December 15, 2023',
      compensation: '$120,000,000 USD Transaction Value',
      governingLaw: 'State of New York, USA',
      term: 'Definitive Agreement through Closing'
    },
    clauses: [],
    findings: [],
    recommendations: []
  },
  {
    id: 'doc-4',
    title: 'Stark Industries NDA 2023',
    fileName: 'Stark_Industries_NDA_2023.pdf',
    type: 'PDF',
    dateAdded: 'Nov 10, 2023',
    status: 'analyzed',
    overallRiskScore: 54,
    overallRiskLevel: 'medium',
    fileSize: '4.8 MB',
    pageCount: 8,
    matterId: '#NDA-2023-902',
    vendorName: 'Stark Industries R&D',
    executiveSummary: 'Bilateral non-disclosure agreement with a 5-year confidentiality obligation survival and strict injunctive relief provisions.',
    entities: {
      parties: ['Stark Industries R&D', 'Partner Dynamics Corp'],
      effectiveDate: 'November 10, 2023',
      compensation: 'N/A (Mutual Consideration)',
      governingLaw: 'State of California, USA',
      term: '5 Years post-disclosure'
    },
    clauses: [],
    findings: [],
    recommendations: []
  },
  {
    id: 'doc-5',
    title: 'Employee Handbook 2024 Draft',
    fileName: 'Employee_Handbook_2024_Draft.docx',
    type: 'DOCX',
    dateAdded: 'Nov 08, 2023',
    status: 'analyzed',
    overallRiskScore: 28,
    overallRiskLevel: 'low',
    fileSize: '2.1 MB',
    pageCount: 42,
    matterId: '#HR-2024-001',
    vendorName: 'Internal HR Council',
    executiveSummary: 'Standard workplace handbook addressing remote work policies, equipment usage, DEI guidelines, and standard dispute resolution processes.',
    entities: {
      parties: ['Enterprise Corp Employees', 'Human Resources'],
      effectiveDate: 'January 1, 2024',
      compensation: 'N/A',
      governingLaw: 'Federal & Multi-State Compliance',
      term: 'Annual Policy Cycle'
    },
    clauses: [],
    findings: [],
    recommendations: []
  },
  {
    id: 'doc-6',
    title: 'Wayne Ent Supplier Contract',
    fileName: 'Wayne_Ent_Supplier_Contract.pdf',
    type: 'PDF',
    dateAdded: 'Just now',
    status: 'analyzing',
    overallRiskScore: 60,
    overallRiskLevel: 'medium',
    fileSize: '9.5 MB',
    pageCount: 14,
    matterId: '#SUP-2024-055',
    vendorName: 'Wayne Enterprises Supply Chain',
    executiveSummary: 'Contract currently undergoing initial OCR ingestion, key entity extraction, and risk clause correlation...',
    entities: {
      parties: ['Wayne Enterprises', 'Global Logistics Co'],
      effectiveDate: 'Pending Extraction',
      compensation: 'Pending Extraction',
      governingLaw: 'Pending Extraction',
      term: 'Pending Extraction'
    },
    clauses: [],
    findings: [],
    recommendations: []
  }
];

export const initialChatMessages = [
  {
    id: 'msg-1',
    sender: 'ai' as const,
    text: "I've successfully analyzed the document. It contains 24 pages and primarily covers service level obligations, intellectual property rights, and termination conditions. How can I assist you with this contract today?",
    timestamp: '10:42 AM'
  },
  {
    id: 'msg-2',
    sender: 'user' as const,
    text: 'What is the termination period specified in this agreement?',
    timestamp: '10:45 AM'
  },
  {
    id: 'msg-3',
    sender: 'ai' as const,
    text: 'According to Section 4.2, the termination notice period is 30 days.\n\nEither party may terminate the agreement for convenience by providing written notice to the other party at least thirty (30) days prior to the desired termination date. Additionally, immediate termination is permitted under Section 4.3 in the event of a material breach that remains uncured after a 15-day cure period.',
    timestamp: '10:46 AM',
    citations: [
      { label: 'Section 4.2', clauseId: 'clause-4-1', page: 6 },
      { label: 'Page 12', clauseId: 'clause-8-4', page: 12 }
    ]
  }
];
