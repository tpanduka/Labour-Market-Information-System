import { SectorSkillData, JobTrendData, JobRole, RoleAnalyticsData, RoleSkill, JobListing } from './types';

export const LANGUAGES = ['English', 'Sinhala', 'Tamil'];

export const SECTORS = [
    "IT & Software Development",
    "Healthcare & Medical",
    "Finance & Accounting",
    "Engineering & Construction",
    "Skilled Trades",
    "Sales & Marketing",
    "Creative Arts & Design",
    "Tourism & Hospitality",
    "Education & Training",
    "Human Resources",
    "Legal",
    "Science & Research",
    "Public Service & Government",
    "Media & Communication",
    "Transportation & Logistics",
    "Agriculture & Agribusiness",
];

export const COUNTRIES = ['Sri Lanka', 'India', 'Singapore', 'Australia', 'United Kingdom', 'USA'];
export const GENDERS = ['Any', 'Male', 'Female'];
export const EDUCATION_LEVELS = ["Any", "High School Diploma", "Bachelor's Degree", "Master's Degree", "PhD"];


// FIX: The array must be explicitly typed as JobRole[] before calling .sort()
// to prevent TypeScript from inferring it as string[], which causes a type mismatch.
const unsortedJobRoles: JobRole[] = [
  'Accountant', 'Actuary', 'Actor', 'Administrative Assistant', 'Advertising Manager', 'Aerospace Engineer',
  'Agronomist', 'AI/ML Engineer', 'Air Traffic Controller', 'Aircraft Mechanic', 'Animator', 'Anesthesiologist',
  'Application Developer', 'Archaeologist', 'Architect', 'Art Director', 'Astronomer', 'Auditor', 'Author',
  'Automotive Mechanic', 'Backend Developer', 'Baker', 'Barista', 'Bartender', 'Biologist', 'Biomedical Engineer',
  'Blockchain Developer', 'Bookkeeper', 'Botanist', 'Brand Manager', 'Broadcast Anchor', 'Business Analyst',
  'Carpenter', 'Catering Manager', 'Chef', 'Chemical Engineer', 'Chemist', 'Chief Executive Officer (CEO)',
  'Chief Financial Officer (CFO)', 'Chief Human Resources Officer (CHRO)', 'Chief Technology Officer (CTO)',
  'Chiropractor', 'Civil Engineer', 'Clinical Psychologist', 'Cloud Architect', 'Coach', 'Communications Director',
  'Compliance Officer', 'Concierge', 'Construction Manager', 'Construction Worker', 'Content Creator',
  'Controller', 'Copywriter', 'Corporate Counsel', 'Corporate Trainer', 'Court Reporter', 'Credit Analyst',
  'Curator', 'Customer Service Representative', 'Cybersecurity Analyst', 'Data Analyst', 'Data Scientist',
  'Database Administrator', 'Dental Hygienist', 'Dentist', 'Dermatologist', 'DevOps Engineer', 'Diesel Mechanic',
  'Dietitian', 'Digital Marketing Specialist', 'Digital Strategist', 'Diplomat', 'Distribution Manager',
  'Drafter', 'E-commerce Manager', 'Economist', 'Editor', 'Education Administrator', 'Electrical Engineer',
  'Electrician', 'Elementary School Teacher', 'Emergency Medical Technician (EMT)', 'Employee Relations Specialist',
  'Environmental Engineer', 'Environmental Scientist', 'Event Marketer', 'Event Planner', 'Executive Assistant',
  'Fashion Designer', 'Financial Advisor', 'Financial Analyst', 'Financial Manager', 'Firefighter',
  'Flight Attendant', 'Food Scientist', 'Forensic Accountant', 'Forester', 'Frontend Developer',
  'Full-Stack Developer', 'Game Developer', 'Geologist', 'Glazier', 'Graphic Designer', 'HR Analyst',
  'HR Coordinator', 'HR Generalist', 'HVAC Technician', 'Heavy Equipment Operator', 'High School Teacher',
  'Historian', 'Home Health Aide', 'Horticulturist', 'Hotel Manager', 'Housekeeping Manager',
  'Human Resources Manager', 'IT Support Specialist', 'Illustrator', 'Industrial Designer', 'Industrial Engineer',
  'Industrial Machinery Mechanic', 'Instructional Designer', 'Insurance Underwriter', 'Intelligence Analyst',
  'Interior Designer', 'Investment Banker', 'Janitor', 'Journalist', 'Judge', 'Laboratory Technician',
  'Landscaper', 'Lawyer', 'Legal Secretary', 'Legislator', 'Librarian', 'Loan Officer',
  'Logistics Coordinator', 'Machinist', 'Management Consultant', 'Market Research Analyst', 'Marketing Manager',
  'Mason', 'Massage Therapist', 'Mathematician', 'Mechanical Engineer', 'Media Buyer', 'Medical Assistant',
  'Medical Laboratory Technologist', 'Mediator', 'Meteorologist', 'Millwright', 'Mobile App Developer',
  'Musician', 'Network Engineer', 'Neurologist', 'Nuclear Engineer', 'Nurse Practitioner', 'Nutritionist',
  'Occupational Therapist', 'Oncologist', 'Operations Manager', 'Optometrist', 'Orthodontist', 'Painter',
  'Paralegal', 'Paramedic', 'Park Ranger', 'Pastry Chef', 'Patent Agent', 'Payroll Manager',
  'Personal Trainer', 'Petroleum Engineer', 'Pharmacist', 'Pharmacy Technician', 'Phlebotomist',
  'Photojournalist', 'Photographer', 'Physical Therapist', 'Physician', 'Physician Assistant', 'Physicist',
  'Pilot', 'Plumber', 'Police Officer', 'Policy Analyst', 'Preschool Teacher', 'Principal', 'Product Manager',
  'Professor', 'Project Manager', 'Property Manager', 'Psychiatrist', 'Public Relations Manager',
  'Public Relations Specialist', 'Purchasing Manager', 'QA Engineer', 'Radiographer', 'Rancher',
  'Real Estate Agent', 'Receptionist', 'Recruiter', 'Registered Nurse', 'Reporter', 'Research Scientist',
  'Restaurant Manager', 'Retail Salesperson', 'Risk Manager', 'Roofer', 'SEO Specialist', 'Safety Manager',
  'Sales Manager', 'Sales Representative', 'School Counselor', 'Scrum Master', 'Security Guard',
  'Social Media Manager', 'Social Worker', 'Software Engineer', 'Soil Scientist', 'Sommelier',
  'Sound Engineer', 'Special Education Teacher', 'Speech-Language Pathologist', 'Statistician',
  'Stockbroker', 'Structural Engineer', 'Supply Chain Manager', 'Surgeon', 'Surveyor',
  'Systems Administrator', 'Talent Acquisition Specialist', 'Tax Consultant', 'Teacher', 'Teacher Assistant',
  'Technical Writer', 'Telemarketer', 'Tour Guide', 'Travel Agent', 'Treasury Analyst', 'Truck Driver',
  'UX/UI Designer', 'Urban Planner', 'Veterinarian', 'Videographer', 'Viticulturist', 'Warehouse Manager',
  'Web Developer', 'Welder', 'Writer', 'Zoologist'
];
export const JOB_ROLES: JobRole[] = unsortedJobRoles.sort();

export const ROLES_BY_SECTOR: Record<string, JobRole[]> = {
    "IT & Software Development": [
        'AI/ML Engineer', 'Application Developer', 'Backend Developer', 'Blockchain Developer', 'Business Analyst', 
        'Chief Technology Officer (CTO)', 'Cloud Architect', 'Cybersecurity Analyst', 'Data Analyst', 'Data Scientist', 
        'Database Administrator', 'DevOps Engineer', 'Frontend Developer', 'Full-Stack Developer', 'Game Developer', 
        'IT Support Specialist', 'Mobile App Developer', 'Network Engineer', 'Product Manager', 'Project Manager', 
        'QA Engineer', 'Scrum Master', 'Software Engineer', 'Systems Administrator', 'Technical Writer', 'UX/UI Designer', 
        'Web Developer'
    ],
    "Healthcare & Medical": [
        'Anesthesiologist', 'Chiropractor', 'Clinical Psychologist', 'Dental Hygienist', 'Dentist', 'Dermatologist', 'Dietitian', 
        'Emergency Medical Technician (EMT)', 'Home Health Aide', 'Laboratory Technician', 'Massage Therapist', 'Medical Assistant', 
        'Medical Laboratory Technologist', 'Neurologist', 'Nurse Practitioner', 'Nutritionist', 'Occupational Therapist', 'Oncologist', 
        'Optometrist', 'Orthodontist', 'Paramedic', 'Personal Trainer', 'Pharmacist', 'Pharmacy Technician', 'Phlebotomist', 
        'Physical Therapist', 'Physician', 'Physician Assistant', 'Psychiatrist', 'Radiographer', 'Registered Nurse', 'Social Worker',
        'Speech-Language Pathologist', 'Surgeon', 'Veterinarian'
    ],
    "Finance & Accounting": [
        'Accountant', 'Actuary', 'Auditor', 'Bookkeeper', 'Chief Executive Officer (CEO)', 'Chief Financial Officer (CFO)', 
        'Compliance Officer', 'Controller', 'Credit Analyst', 'Economist', 'Financial Advisor', 'Financial Analyst', 'Financial Manager', 
        'Forensic Accountant', 'Insurance Underwriter', 'Investment Banker', 'Loan Officer', 'Management Consultant', 'Payroll Manager', 
        'Risk Manager', 'Stockbroker', 'Tax Consultant', 'Treasury Analyst'
    ],
    "Engineering & Construction": [
        'Aerospace Engineer', 'Architect', 'Biomedical Engineer', 'Carpenter', 'Chemical Engineer', 'Civil Engineer', 'Construction Manager', 
        'Construction Worker', 'Drafter', 'Electrical Engineer', 'Environmental Engineer', 'Glazier', 'Heavy Equipment Operator', 
        'Industrial Engineer', 'Janitor', 'Mason', 'Mechanical Engineer', 'Nuclear Engineer', 'Painter', 'Petroleum Engineer', 
        'Roofer', 'Safety Manager', 'Structural Engineer', 'Surveyor', 'Urban Planner'
    ],
    "Skilled Trades": [
        'Aircraft Mechanic', 'Automotive Mechanic', 'Diesel Mechanic', 'Electrician', 'HVAC Technician', 'Industrial Machinery Mechanic', 
        'Landscaper', 'Machinist', 'Millwright', 'Plumber', 'Welder'
    ],
    "Sales & Marketing": [
        'Advertising Manager', 'Brand Manager', 'Customer Service Representative', 'Digital Marketing Specialist', 'E-commerce Manager', 'Event Marketer', 
        'Market Research Analyst', 'Marketing Manager', 'Media Buyer', 'Property Manager', 'Public Relations Manager', 'Public Relations Specialist', 
        'Real Estate Agent', 'Retail Salesperson', 'SEO Specialist', 'Sales Manager', 'Sales Representative', 'Social Media Manager', 'Telemarketer'
    ],
    "Creative Arts & Design": [
        'Actor', 'Animator', 'Art Director', 'Author', 'Content Creator', 'Copywriter', 'Curator', 'Editor', 'Fashion Designer', 
        'Graphic Designer', 'Illustrator', 'Industrial Designer', 'Interior Designer', 'Musician', 'Photographer', 
        'Photojournalist', 'Sound Engineer', 'Videographer', 'Writer'
    ],
    "Tourism & Hospitality": [
        'Baker', 'Barista', 'Bartender', 'Catering Manager', 'Chef', 'Concierge', 'Event Planner', 'Flight Attendant', 
        'Hotel Manager', 'Housekeeping Manager', 'Pastry Chef', 'Restaurant Manager', 'Sommelier', 'Tour Guide', 'Travel Agent'
    ],
    "Education & Training": [
        'Coach', 'Corporate Trainer', 'Education Administrator', 'Elementary School Teacher', 'High School Teacher', 
        'Instructional Designer', 'Librarian', 'Preschool Teacher', 'Principal', 'Professor', 'School Counselor', 
        'Special Education Teacher', 'Teacher', 'Teacher Assistant'
    ],
    "Human Resources": [
        'Administrative Assistant', 'Chief Human Resources Officer (CHRO)', 'Employee Relations Specialist', 'Executive Assistant', 
        'HR Analyst', 'HR Coordinator', 'HR Generalist', 'Human Resources Manager', 'Receptionist', 'Recruiter', 
        'Talent Acquisition Specialist'
    ],
    "Legal": [
        'Corporate Counsel', 'Court Reporter', 'Judge', 'Lawyer', 'Legal Secretary', 'Legislator', 'Mediator', 'Paralegal', 
        'Patent Agent'
    ],
    "Science & Research": [
        'Archaeologist', 'Astronomer', 'Biologist', 'Chemist', 'Environmental Scientist', 'Food Scientist', 'Geologist', 
        'Historian', 'Mathematician', 'Meteorologist', 'Physicist', 'Research Scientist', 'Statistician', 'Zoologist'
    ],
    "Public Service & Government": [
        'Air Traffic Controller', 'Diplomat', 'Firefighter', 'Intelligence Analyst', 'Park Ranger', 'Police Officer', 
        'Policy Analyst', 'Security Guard'
    ],
    "Media & Communication": [
        'Broadcast Anchor', 'Communications Director', 'Digital Strategist', 'Journalist', 'Reporter'
    ],
    "Transportation & Logistics": [
        'Distribution Manager', 'Logistics Coordinator', 'Operations Manager', 'Pilot', 'Purchasing Manager', 
        'Supply Chain Manager', 'Truck Driver', 'Warehouse Manager'
    ],
    "Agriculture & Agribusiness": [
        'Agronomist', 'Botanist', 'Forester', 'Horticulturist', 'Rancher', 'Soil Scientist', 'Viticulturist'
    ],
};

export const MOCK_SECTOR_SKILLS_DATA: SectorSkillData[] = [
  { name: 'React', demand: 95 },
  { name: 'Node.js', demand: 85 },
  { name: 'Python', demand: 80 },
  { name: 'SQL', demand: 90 },
  { name: 'Cloud (AWS/Azure)', demand: 75 },
  { name: 'Project Mgmt', demand: 70 },
  { name: 'Data Analysis', demand: 68 },
  { name: 'Cybersecurity', demand: 65 },
];

export const MOCK_SKILLS_BY_SECTOR: Record<string, SectorSkillData[]> = {
    "IT & Software Development": [
        { name: 'React', demand: 95 }, { name: 'Node.js', demand: 85 }, { name: 'Python', demand: 80 },
        { name: 'SQL', demand: 90 }, { name: 'Cloud (AWS/Azure)', demand: 75 }, { name: 'DevOps', demand: 72 },
        { name: 'Cybersecurity', demand: 65 }, { name: 'TypeScript', demand: 88 },
    ],
    "Healthcare & Medical": [
        { name: 'Patient Care', demand: 98 }, { name: 'EHR Systems', demand: 85 }, { name: 'Medical Billing', demand: 78 },
        { name: 'Pharmacology', demand: 82 }, { name: 'Data Analysis', demand: 60 }, { name: 'BLS/ACLS', demand: 90 },
        { name: 'Telemetry', demand: 75 }, { name: 'Surgical Assist', demand: 70 },
    ],
    "Finance & Accounting": [
        { name: 'Financial Analysis', demand: 92 }, { name: 'Risk Management', demand: 88 }, { name: 'Auditing', demand: 85 },
        { name: 'QuickBooks', demand: 80 }, { name: 'Excel Modeling', demand: 95 }, { name: 'Tax Preparation', demand: 78 },
        { name: 'Compliance (SOX)', demand: 75 }, { name: 'SQL', demand: 70 },
    ],
    "Engineering & Construction": [
        { name: 'AutoCAD', demand: 95 }, { name: 'Project Mgmt', demand: 90 }, { name: 'Civil Engineering', demand: 88 },
        { name: 'Structural Analysis', demand: 82 }, { name: 'Cost Estimation', demand: 80 }, { name: 'Safety (OSHA)', demand: 85 },
        { name: 'Blueprint Reading', demand: 92 }, { name: 'Surveying', demand: 75 },
    ],
    "Skilled Trades": [
        { name: 'Diagnostics', demand: 90 }, { name: 'Welding', demand: 85 }, { name: 'Plumbing', demand: 82 },
        { name: 'Electrical Wiring', demand: 88 }, { name: 'HVAC Systems', demand: 80 }, { name: 'Tool Maintenance', demand: 78 },
        { name: 'Safety Protocols', demand: 92 }, { name: 'Blueprint Reading', demand: 85 },
    ],
    "Sales & Marketing": [
        { name: 'SEO/SEM', demand: 90 }, { name: 'CRM (Salesforce)', demand: 88 }, { name: 'Content Marketing', demand: 85 },
        { name: 'Social Media Mgmt', demand: 82 }, { name: 'Data Analytics', demand: 80 }, { name: 'Lead Generation', demand: 92 },
        { name: 'Brand Strategy', demand: 85 }, { name: 'Negotiation', demand: 95 },
    ],
    "Creative Arts & Design": [
        { name: 'Adobe Suite', demand: 98 }, { name: 'UI/UX Design', demand: 90 }, { name: 'Graphic Design', demand: 92 },
        { name: 'Videography', demand: 85 }, { name: 'Content Creation', demand: 88 }, { name: 'Typography', demand: 80 },
        { name: '3D Modeling', demand: 75 }, { name: 'Copywriting', demand: 82 },
    ],
    "Tourism & Hospitality": [
        { name: 'Customer Service', demand: 99 }, { name: 'Booking Systems', demand: 85 }, { name: 'Event Planning', demand: 88 },
        { name: 'Food & Beverage', demand: 90 }, { name: 'Budgeting', demand: 78 }, { name: 'Staff Training', demand: 82 },
        { name: 'Revenue Mgmt', demand: 80 }, { name: 'Marketing', demand: 75 },
    ],
    "Education & Training": [
        { name: 'Curriculum Dev', demand: 95 }, { name: 'Classroom Mgmt', demand: 92 }, { name: 'LMS Platforms', demand: 85 },
        { name: 'Special Education', demand: 88 }, { name: 'Pedagogy', demand: 90 }, { name: 'Student Assessment', demand: 85 },
        { name: 'Online Instruction', demand: 80 }, { name: 'Communication', demand: 98 },
    ],
    "Human Resources": [
        { name: 'Recruitment', demand: 95 }, { name: 'HRIS Systems', demand: 90 }, { name: 'Employee Relations', demand: 92 },
        { name: 'Compensation', demand: 85 }, { name: 'Labor Law', demand: 88 }, { name: 'Onboarding', demand: 82 },
        { name: 'Performance Mgmt', demand: 86 }, { name: 'Training', demand: 80 },
    ],
    "Legal": [
        { name: 'Legal Research', demand: 98 }, { name: 'Litigation', demand: 90 }, { name: 'Contract Law', demand: 95 },
        { name: 'Corporate Law', demand: 88 }, { name: 'Documentation', demand: 92 }, { name: 'Negotiation', demand: 85 },
        { name: 'Case Management', demand: 82 }, { name: 'Legal Writing', demand: 96 },
    ],
    "Science & Research": [
        { name: 'Data Analysis', demand: 95 }, { name: 'Lab Techniques', demand: 90 }, { name: 'Statistical Modeling', demand: 88 },
        { name: 'Python/R', demand: 85 }, { name: 'Grant Writing', demand: 80 }, { name: 'Research Methods', demand: 92 },
        { name: 'Bioinformatics', demand: 78 }, { name: 'Scientific Writing', demand: 86 },
    ],
    "Public Service & Government": [
        { name: 'Policy Analysis', demand: 90 }, { name: 'Public Speaking', demand: 88 }, { name: 'Grant Management', demand: 82 },
        { name: 'Community Outreach', demand: 85 }, { name: 'Budgeting', demand: 80 }, { name: 'Report Writing', demand: 92 },
        { name: 'Emergency Mgmt', demand: 78 }, { name: 'Public Law', demand: 85 },
    ],
    "Media & Communication": [
        { name: 'Journalism', demand: 92 }, { name: 'Public Relations', demand: 90 }, { name: 'Content Strategy', demand: 88 },
        { name: 'Digital Media', demand: 85 }, { name: 'Copywriting', demand: 86 }, { name: 'Video Production', demand: 80 },
        { name: 'Social Media', demand: 84 }, { name: 'Editing', demand: 95 },
    ],
    "Transportation & Logistics": [
        { name: 'Supply Chain Mgmt', demand: 95 }, { name: 'Inventory Control', demand: 90 }, { name: 'Logistics Software', demand: 88 },
        { name: 'Warehouse Ops', demand: 85 }, { name: 'Fleet Management', demand: 82 }, { name: 'Forecasting', demand: 80 },
        { name: 'Procurement', demand: 86 }, { name: 'Route Planning', demand: 84 },
    ],
    "Agriculture & Agribusiness": [
        { name: 'Crop Science', demand: 90 }, { name: 'Agribusiness Mgmt', demand: 88 }, { name: 'Soil Science', demand: 85 },
        { name: 'Sustainable Ag', demand: 82 }, { name: 'Pest Management', demand: 80 }, { name: 'Data Analysis', demand: 75 },
        { name: 'GIS/GPS Tech', demand: 78 }, { name: 'Supply Chain', demand: 84 },
    ],
};


export const MOCK_JOB_TRENDS_DATA: JobTrendData[] = [
  { month: 'Jan', postings: 1200 },
  { month: 'Feb', postings: 1350 },
  { month: 'Mar', postings: 1500 },
  { month: 'Apr', postings: 1400 },
  { month: 'May', postings: 1600 },
  { month: 'Jun', postings: 1800 },
  { month: 'Jul', postings: 1750 },
  { month: 'Aug', postings: 1900 },
  { month: 'Sep', postings: 2100 },
  { month: 'Oct', postings: 2300 },
  { month: 'Nov', postings: 2200 },
  { month: 'Dec', postings: 2500 },
];

const generateSalaryData = (base: number) => {
    const data = [];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    for (const month of months) {
        const fluctuation = Math.random() * 0.1 - 0.05; // -5% to +5%
        const average = Math.round(base * (1 + fluctuation));
        data.push({
            month,
            low: Math.round(average * 0.8),
            average,
            high: Math.round(average * 1.25),
        });
        base *= 1.01; // slight increase over time
    }
    return data;
}

// --- Procedural Generation for Role Analytics ---

const managementSkills = ['Leadership', 'Project Management', 'Budgeting', 'Strategic Planning', 'Team Coordination', 'Risk Management'];
const analysisSkills = ['Data Analysis', 'Statistical Modeling', 'Advanced Excel', 'SQL', 'Critical Thinking', 'Data Visualization'];
const techSkills = ['Programming (Python/Java)', 'Cloud Computing (AWS/Azure)', 'System Architecture', 'Agile Methodologies', 'Cybersecurity', 'CI/CD & DevOps'];
const medicalSkills = ['Patient Care & Assessment', 'Medical Diagnosis', 'Pharmacology', 'Anatomy & Physiology', 'Medical Ethics', 'EHR Systems'];
const creativeSkills = ['Graphic Design', 'Adobe Creative Suite', 'Content Creation', 'UI/UX Principles', 'Videography', 'Brand Identity'];
const tradeSkills = ['Blueprint Reading', 'Safety Compliance (OSHA)', 'Tool Maintenance', 'Welding/Plumbing/Wiring', 'Diagnostics & Repair', 'Cost Estimation'];
const communicationSkills = ['Public Speaking', 'Written Communication', 'Negotiation', 'Stakeholder Management', 'Active Listening'];
const customerServiceSkills = ['Client Relations', 'Problem Solving', 'CRM Software', 'Conflict Resolution', 'Sales Techniques'];

const pickRandomSkills = (skillPool: string[], count: number = 6): RoleSkill[] => {
  const proficiencies: ('Beginner' | 'Intermediate' | 'Advanced')[] = ['Beginner', 'Intermediate', 'Advanced'];
  const shuffled = [...skillPool].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count).map(skill => ({
    skill,
    proficiency: proficiencies[Math.floor(Math.random() * proficiencies.length)]
  }));
};

export const MOCK_ROLE_ANALYTICS_DATA = {} as Record<JobRole, RoleAnalyticsData>;

JOB_ROLES.forEach(role => {
    let baseSkills: string[] = [];
    let baseSalary = 80000;
    const roleLower = role.toLowerCase();

    if (roleLower.includes('manager') || roleLower.includes('director') || roleLower.includes('officer') || roleLower.includes('principal')) {
        baseSkills.push(...managementSkills, ...communicationSkills);
        baseSalary = 150000;
    }
    if (roleLower.includes('analyst') || roleLower.includes('scientist') || roleLower.includes('economist')) {
        baseSkills.push(...analysisSkills);
        baseSalary = 120000;
    }
    if (roleLower.includes('engineer') || roleLower.includes('developer') || roleLower.includes('architect')) {
        baseSkills.push(...techSkills);
        baseSalary = 140000;
    }
    if (roleLower.includes('doctor') || roleLower.includes('nurse') || roleLower.includes('therapist') || roleLower.includes('physician') || roleLower.includes('surgeon')) {
        baseSkills.push(...medicalSkills);
        baseSalary = 110000;
    }
    if (roleLower.includes('design') || roleLower.includes('artist') || roleLower.includes('writer') || roleLower.includes('creator') || roleLower.includes('editor')) {
        baseSkills.push(...creativeSkills);
        baseSalary = 90000;
    }
    if (roleLower.includes('technician') || roleLower.includes('electrician') || roleLower.includes('mechanic') || roleLower.includes('plumber') || roleLower.includes('welder') || roleLower.includes('carpenter')) {
        baseSkills.push(...tradeSkills);
        baseSalary = 75000;
    }
    if (roleLower.includes('sales') || roleLower.includes('representative') || roleLower.includes('agent')) {
        baseSkills.push(...customerServiceSkills, ...communicationSkills);
        baseSalary = 85000;
    }
    if (roleLower.includes('legal') || roleLower.includes('lawyer') || roleLower.includes('judge')) {
        baseSkills.push(...communicationSkills, 'Legal Research', 'Litigation', 'Contract Law');
        baseSalary = 160000;
    }
     if (roleLower.includes('teacher') || roleLower.includes('professor') || roleLower.includes('educat')) {
        baseSkills.push(...communicationSkills, 'Curriculum Development', 'Classroom Management', 'Pedagogy');
        baseSalary = 70000;
    }

    if (baseSkills.length === 0) {
        baseSkills.push(...communicationSkills, ...customerServiceSkills, ...analysisSkills.slice(0, 3));
    }
    
    baseSkills.push(`${role.split(' ')[0]} Operations`, 'Industry Knowledge');

    const uniqueSkills = [...new Set(baseSkills)];

    MOCK_ROLE_ANALYTICS_DATA[role] = {
        skills: pickRandomSkills(uniqueSkills, 6),
        salary: generateSalaryData(baseSalary + (Math.random() - 0.5) * 20000),
    };
});

// --- Constants for Job Search ---
export const JOB_LOCATIONS = ['All', 'Colombo', 'Kandy', 'Galle', 'Jaffna', 'Remote'];
export const JOB_TYPES = ['All', 'Full-time', 'Part-time', 'Contract', 'Internship'];
export const POSTING_DATE_RANGES = ['All', 'Past 24 hours', 'Past week', 'Past month'];


const getDate = (daysAgo: number): string => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString();
};

export const MOCK_JOB_LISTINGS: JobListing[] = [
    { id: '1', title: 'Senior Frontend Engineer', company: 'CodeGen', location: 'Colombo', type: 'Full-time', postedDate: getDate(1), description: 'Lead the development of our next-gen user interfaces using React and TypeScript.', url: '#' },
    { id: '2', title: 'Marketing Manager', company: 'Keells', location: 'Colombo', type: 'Full-time', postedDate: getDate(3), description: 'Develop and execute marketing strategies to drive brand growth and customer acquisition.', url: '#' },
    { id: '3', title: 'Data Analyst (Internship)', company: 'Dialog Axiata', location: 'Colombo', type: 'Internship', postedDate: getDate(25), description: 'Support the data science team with data cleaning, analysis, and visualization tasks.', url: '#' },
    { id: '4', title: 'Hotel Operations Manager', company: 'Cinnamon Grand', location: 'Galle', type: 'Full-time', postedDate: getDate(5), description: 'Oversee all aspects of hotel operations, ensuring excellent guest experiences.', url: '#' },
    { id: '5', title: 'Part-time Graphic Designer', company: 'Creative Hub', location: 'Remote', type: 'Part-time', postedDate: getDate(8), description: 'Create visually stunning graphics for social media, websites, and marketing materials.', url: '#' },
    { id: '6', title: 'QA Automation Engineer', company: '99x', location: 'Colombo', type: 'Full-time', postedDate: getDate(0), description: 'Design, develop, and maintain automated test scripts to ensure software quality.', url: '#' },
    { id: '7', title: 'Civil Engineer', company: 'Maga Engineering', location: 'Kandy', type: 'Contract', postedDate: getDate(12), description: 'Manage and supervise construction projects, ensuring they meet technical specifications.', url: '#' },
    { id: '8', title: 'Human Resources Manager', company: 'MAS Holdings', location: 'Colombo', type: 'Full-time', postedDate: getDate(2), description: 'Lead HR initiatives including recruitment, employee relations, and performance management.', url: '#' },
    { id: '9', title: 'UX/UI Designer', company: 'PickMe', location: 'Remote', type: 'Full-time', postedDate: getDate(15), description: 'Design intuitive and engaging user experiences for our mobile and web applications.', url: '#' },
    { id: '10', title: 'Accountant', company: 'Ernst & Young', location: 'Colombo', type: 'Full-time', postedDate: getDate(6), description: 'Handle financial reporting, tax compliance, and auditing for a portfolio of clients.', url: '#' },
    { id: '11', title: 'Registered Nurse', company: 'Asiri Health', location: 'Kandy', type: 'Full-time', postedDate: getDate(20), description: 'Provide high-quality patient care in a fast-paced hospital environment.', url: '#' },
    { id: '12', 'title': 'Content Writer', company: 'Roar Media', location: 'Remote', type: 'Contract', postedDate: getDate(4), description: 'Write compelling and SEO-friendly articles on a variety of topics for our digital publications.', url: '#' }
];