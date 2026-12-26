export const districts = 'Bagalkote,Ballari,Belagavi,Bengaluru Rural,Bengaluru Urban,Bidar,Chamarajanagar,Chikkaballapura,Chikkamagaluru,Chitradurga,Dakshina Kannada,Davanagere,Dharwad,Gadag,Hassan,Haveri,Kalaburagi,Kodagu,Kolar,Koppal,Mandya,Mysuru,Raichur,Ramanagara,Shivamogga,Tumakuru,Udupi,Uttara Kannada,Vijayanagara,Vijayapura,Yadgir'.split(',')

export const questions = [
  { title: 'What kind of business are you starting?', help: 'Choose the activity that best describes your unit.', options: ['Food processing', 'Garment manufacturing', 'Engineering workshop'], icons: ['factory', 'layers', 'tools'] },
  { title: 'How much are you investing?', help: 'Estimate your upfront investment in the unit.', options: ['Under ₹25 lakh', '₹25 lakh–₹1 crore', 'Over ₹1 crore'] },
  { title: 'What annual turnover do you expect?', help: 'Use your best estimate of annual sales.', options: ['Up to ₹12 lakh', 'Over ₹12 lakh and under ₹40 lakh', '₹40 lakh–₹2 crore', 'Over ₹2 crore'] },
  { title: 'How many workers will you employ?', help: 'Include people working on your production floor.', options: ['1–9 workers', '10–19 workers', '20 or more workers'] },
  { title: 'Will you use electricity for production?', help: 'Think about machinery and equipment, not ordinary lighting.', options: ['No powered machinery', 'Up to 10 kW', 'Over 10 kW'] },
  { title: 'Where will your business operate?', help: 'Select your Karnataka district.', options: districts },
  { title: 'What type of premises will you use?', help: 'Choose the option that best describes your premises.', options: ['Industrial area', 'Commercial premises', 'Rented premises', 'Own premises'] },
  { title: 'Will your unit release wastewater, smoke or noise?', help: 'Include wastewater from production, emissions or significant machinery noise.', options: ['Yes', 'No', 'Not sure yet'] },
]

export const phases = ['Before setup', 'Before operations', 'After starting']
export const statuses = ['Not started', 'In progress', 'Submitted', 'Approved'] as const
export type Status = (typeof statuses)[number]
export type Workspace = { answers: string[]; tracking: Record<string, { status: Status; due: string; checked: number[] }> }
type Rule = { id: string; phase: number; title: string; agency: string; timing: string; url: string; docs: string[]; applies: (a: string[]) => boolean; why: (a: string[]) => string }

const kspcb = 'https://kspcb.karnataka.gov.in/'
const singleWindow = 'https://investkarnataka.co.in/'
const rules: Rule[] = [
  { id: 'udyam', phase: 0, title: 'Udyam registration', agency: 'Ministry of MSME', timing: 'Often same day', url: 'https://udyamregistration.gov.in/', docs: ['Aadhaar of the authorised applicant', 'PAN', 'GSTIN, if applicable'], applies: () => true, why: a => `For your planned ${a[0].toLowerCase()} unit (${a[1].toLowerCase()} investment), check whether you meet current MSME limits. Udyam is optional and can help you access MSME benefits.` },
  { id: 'cte', phase: 0, title: 'Consent to Establish (CTE)', agency: 'Karnataka State Pollution Control Board', timing: 'Allow several weeks', url: kspcb, docs: ['Site plan and proof of premises', 'Process flow and equipment list', 'Pollution-control and waste-management plan'], applies: a => a[7] !== 'No' || a[0] === 'Engineering workshop', why: () => 'Check your activity’s pollution category before setting up. Consent may apply if your process creates emissions, effluent or other regulated pollution.' },
  { id: 'factory', phase: 0, title: 'Factory plan and licence review', agency: 'Karnataka Department of Factories, Boilers, Industrial Safety & Health', timing: 'Allow several weeks', url: singleWindow, docs: ['Site and building plans', 'Machinery and power details', 'Worker count and occupier details'], applies: a => a[3] === '20 or more workers' || (a[3] === '10–19 workers' && a[4] !== 'No powered machinery'), why: a => `You selected ${a[3]} and ${a[4].toLowerCase()}. Confirm the current worker and power thresholds with the department before installing equipment.` },
  { id: 'power', phase: 0, title: 'Industrial power connection review', agency: 'District electricity supply company (ESCOM)', timing: 'Varies by connection', url: 'https://kerc.karnataka.gov.in/', docs: ['Proof of premises', 'Required electrical load', 'Electrical installation details'], applies: a => a[4] === 'Over 10 kW', why: a => `With a planned load over 10 kW in ${a[5]}, ask your local ESCOM whether you need a new industrial connection or a load upgrade.` },
  { id: 'fssai', phase: 1, title: 'FSSAI registration or licence', agency: 'Food Safety and Standards Authority of India', timing: 'Varies by licence category', url: 'https://foscos.fssai.gov.in/', docs: ['Applicant identity and address proof', 'Unit layout and equipment list, if required', 'Product list and water test report, if required'], applies: a => a[0] === 'Food processing', why: a => `You are processing food. Enter your expected turnover (${a[2]}) and your actual production capacity in FoSCoS to confirm the correct registration or licence category.` },
  { id: 'trade', phase: 1, title: 'Local trade licence review', agency: 'Municipal body or gram panchayat', timing: 'Allow 1–4 weeks', url: 'https://sevasindhu.karnataka.gov.in/', docs: ['Applicant ID and address proof', 'Property or lease documents', 'Owner consent if required'], applies: () => true, why: a => `Check with the local authority in ${a[5]} whether your activity at ${a[6].toLowerCase()} needs a trade licence or a permitted-use clearance.` },
  { id: 'cto', phase: 1, title: 'Consent to Operate (CTO)', agency: 'Karnataka State Pollution Control Board', timing: 'Allow several weeks', url: kspcb, docs: ['Consent to Establish, where applicable', 'Pollution-control compliance report', 'Testing reports requested by the board'], applies: a => a[7] !== 'No' || a[0] === 'Engineering workshop', why: () => 'If your activity requires pollution consent, check the requirements for Consent to Operate before you begin production.' },
  { id: 'gst', phase: 1, title: 'GST registration review', agency: 'Goods and Services Tax Network', timing: 'Varies by verification', url: 'https://www.gst.gov.in/', docs: ['PAN and Aadhaar', 'Proof of business premises', 'Business constitution documents'], applies: a => a[2].startsWith('₹40 lakh') || a[2] === 'Over ₹2 crore', why: () => 'Your expected turnover makes GST registration worth checking now. Thresholds and mandatory registration depend on what you sell and how you sell it.' },
  { id: 'compliance', phase: 2, title: 'Set a renewal and filing schedule', agency: 'Your issuing authorities', timing: 'Use dates on issued approvals', url: singleWindow, docs: ['Issued licences and registrations', 'Expiry and filing dates', 'Applicable compliance conditions'], applies: () => true, why: () => 'Add dates from your issued approvals to avoid missing renewals, returns or conditions specific to your business.' },
]

export function getRules(answers: string[]) {
  return answers.length === questions.length ? rules.filter(rule => rule.applies(answers)) : []
}

export function parseWorkspace(value: unknown): Workspace | null {
  if (!value || typeof value !== 'object') return null
  const { answers, tracking } = value as Partial<Workspace>
  if (!Array.isArray(answers) || answers.length !== questions.length || !questions.every((q, i) => q.options.includes(answers[i]))) return null
  if (!tracking || typeof tracking !== 'object' || Array.isArray(tracking)) return null
  const eligible = new Map(getRules(answers).map(rule => [rule.id, rule]))
  const clean: Workspace['tracking'] = {}
  for (const [id, entry] of Object.entries(tracking)) {
    const item = eligible.get(id)
    if (!item || !entry || !statuses.includes(entry.status) || typeof entry.due !== 'string' ||
        (entry.due && (!/^\d{4}-\d{2}-\d{2}$/.test(entry.due) || Number.isNaN(Date.parse(entry.due)) || new Date(entry.due).toISOString().slice(0, 10) !== entry.due)) ||
        !Array.isArray(entry.checked) || !entry.checked.every(i => Number.isInteger(i) && i >= 0 && i < item.docs.length)) return null
    clean[id] = { status: entry.status, due: entry.due, checked: [...new Set(entry.checked)] }
  }
  return { answers, tracking: clean }
}

export function dateKey(date: Date) {
  return [String(date.getFullYear()).padStart(4, '0'), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-')
}

export function demoWorkspace(): Workspace {
  const due = (days: number) => {
    const date = new Date()
    date.setDate(date.getDate() + days)
    return dateKey(date)
  }
  return {
    answers: ['Food processing', 'Under ₹25 lakh', 'Over ₹12 lakh and under ₹40 lakh', '1–9 workers', 'Up to 10 kW', 'Mysuru', 'Rented premises', 'Yes'],
    tracking: {
      udyam: { status: 'Approved', checked: [0, 1, 2], due: '' },
      cte: { status: 'In progress', checked: [0], due: due(3) },
      fssai: { status: 'Not started', checked: [], due: due(9) },
      trade: { status: 'Not started', checked: [], due: due(14) },
    },
  }
}
