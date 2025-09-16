import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import JobSearch from './components/JobSearch';
import DashboardCard from './components/DashboardCard';
import { JobTrendChart, SectorSkillsChart, SalaryTrendChart } from './components/Charts';
import GeminiInsights from './components/GeminiInsights';
import SkillGapAnalysis from './components/SkillGapAnalysis';
import JobAlerts from './components/JobAlerts';
import ReportPreparation from './components/ReportPreparation';
import Tabs from './components/Tabs';
import { Language, JobRole, RoleSkill } from './types';
import { Eye, Briefcase, TrendingUp, Users, DollarSign, CheckCircle, Info } from 'lucide-react';
import { JOB_ROLES, MOCK_ROLE_ANALYTICS_DATA, SECTORS, ROLES_BY_SECTOR, MOCK_JOB_TRENDS_DATA, MOCK_SECTOR_SKILLS_DATA, MOCK_SKILLS_BY_SECTOR } from './constants';
import SearchableSelect from './components/SearchableSelect';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>(() => (localStorage.getItem('lmis-language') as Language) || 'English');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = localStorage.getItem('lmis-theme') as 'light' | 'dark';
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  
  const [selectedSector, setSelectedSector] = useState<string>(() => {
    const saved = localStorage.getItem('lmis-selected-sector');
    return saved && SECTORS.includes(saved) ? saved : SECTORS[0];
  });
  
  const [skillsChartSector, setSkillsChartSector] = useState<string>(SECTORS[0]);
  
  const availableRoles = useMemo(() => {
    return ROLES_BY_SECTOR[selectedSector]?.sort() || [];
  }, [selectedSector]);

  const [selectedRole, setSelectedRole] = useState<JobRole>(() => {
    const saved = localStorage.getItem('lmis-selected-role') as JobRole;
    const initialSector = localStorage.getItem('lmis-selected-sector') || SECTORS[0];
    const initialAvailableRoles = ROLES_BY_SECTOR[initialSector]?.sort() || [];
    if (saved && initialAvailableRoles.includes(saved)) {
      return saved;
    }
    return initialAvailableRoles[0] || JOB_ROLES[0];
  });
  
  const [activeTab, setActiveTab] = useState('dashboard');

  // --- State Persistence & Side Effects ---
  useEffect(() => { localStorage.setItem('lmis-language', language); }, [language]);
  useEffect(() => { localStorage.setItem('lmis-selected-sector', selectedSector); }, [selectedSector]);
  useEffect(() => { localStorage.setItem('lmis-selected-role', selectedRole); }, [selectedRole]);
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === 'light' ? 'dark' : 'light');
    root.classList.add(theme);
    localStorage.setItem('lmis-theme', theme);
  }, [theme]);

  // --- State Synchronization Effect ---
  useEffect(() => {
    if (availableRoles.length > 0 && !availableRoles.includes(selectedRole)) {
      setSelectedRole(availableRoles[0]);
    }
  }, [selectedSector, availableRoles]);

  const translations = useMemo(() => {
    const t = {
      English: {
        title: "Labour Market Information System",
        // Tabs
        dashboardTab: "Dashboard",
        jobSearchTab: "Job Search",
        roleExplorerTab: "Role Explorer",
        aiInsightsTab: "AI Insights",
        alertsReportsTab: "Alerts & Reports",
        aboutTab: "About",
        // Metrics
        totalJobs: "Total Jobs Posted",
        topSector: "Top Growing Sector",
        demandSkills: "High-Demand Skills",
        activeEmployers: "Active Employers",
        // Charts
        sectorSkillsTitle: "In-Demand Skills by Sector",
        filterBySector: "Filter by Sector:",
        jobTrendsTitle: "Job Posting Trends (Last 12 Months)",
        // Role Analytics
        roleAnalyticsTitle: "Role-Specific Analytics",
        selectSector: "Select a Sector:",
        selectRole: "Select a Role:",
        salaryTrends: "Salary Trends",
        requiredSkills: "Required Skills",
        proficiencyBeginner: "Basic understanding, requires supervision.",
        proficiencyIntermediate: "Can work independently, solid practical skills.",
        proficiencyAdvanced: "Expert level, can lead and mentor others.",
        // Skill Gap
        skillGapAnalysisTitle: "Skill Gap Analysis",
        enterSkills: "Enter Your Skills:",
        skillsPlaceholder: "e.g., React, Python, Agile",
        compareButton: "Compare",
        matchingSkills: "Matching Skills",
        skillsToDevelop: "Skills to Develop",
        analysisPlaceholder: "Enter your skills and select a role to see your analysis.",
        // Job Alerts
        jobAlertsTitle: "Create Job Alerts",
        jobAlertsDescription: "Get notified about new job opportunities matching your criteria.",
        emailLabel: "Email Address",
        emailPlaceholder: "your.email@example.com",
        keywordsLabel: "Keywords (Optional)",
        keywordsPlaceholder: "e.g., 'React Developer', 'Manager'",
        subscribeButton: "Subscribe",
        alertSetConfirmation: "Success! Your job alert has been set.",
        currentAlerts: "Current Alerts",
        noAlerts: "You have no active job alerts.",
        deleteAlert: "Delete",
        location: "Location",
        jobType: "Job Type",
        // Reporting
        reportPreparationTitle: "Report Preparation",
        reportTitleLabel: "Report Title",
        reportTitlePlaceholder: "e.g., Quarterly Labour Market Analysis",
        reportSectionsLabel: "Select Sections to Include:",
        sectionKeyMetrics: "Key Metrics",
        sectionJobTrends: "Job Posting Trends",
        sectionSectorSkills: "In-Demand Skills by Sector",
        sectionRoleAnalytics: "Role-Specific Analytics",
        generateReportButton: "Generate Preview",
        downloadPdfButton: "Download as PDF",
        generatingReport: "Generating report...",
        reportPreviewTitle: "Report Preview",
        // About Page
        aboutTitle: "About The Application",
        copyright: "© 2024 E-Tech Solutions. All rights reserved.",
        developedBy: "Design and Developed By: Eng.D.G.R.T.Panduka",
        // New
        downloadReport: "Download Report",
        geminiGenerate: "Generate Insights",
        geminiGenerating: "Generating...",
        geminiPlaceholder: "AI-generated insights and job opportunities will appear here.",
        geminiJobOpportunitiesTitle: "Live Job Opportunities",
        geminiCountry: "Country",
        geminiAge: "Age",
        geminiGender: "Gender",
        geminiEducation: "Education Qualification",
        geminiClearFilters: "Clear Filters",
      },
      Sinhala: {
        title: "ශ්‍රම වෙළඳපල තොරතුරු පද්ධතිය",
        // Tabs
        dashboardTab: "ප්‍රධාන පුවරුව",
        jobSearchTab: "රැකියා සෙවීම",
        roleExplorerTab: "භූමිකා ගවේෂකය",
        aiInsightsTab: "AI විශ්ලේෂණ",
        alertsReportsTab: "ඇඟවීම් සහ වාර්තා",
        aboutTab: "පිළිබඳව",
        // Metrics
        totalJobs: "පළ කළ මුළු රැකියා",
        topSector: "ඉහළම වර්ධනය වන අංශය",
        demandSkills: "ඉහළ ඉල්ලුමක් ඇති කුසලතා",
        activeEmployers: "සක්‍රීය සේවා යෝජකයින්",
        // Charts
        sectorSkillsTitle: "අංශය අනුව ඉල්ලුමේ ඇති කුසලතා",
        filterBySector: "අංශය අනුව පෙරහන් කරන්න:",
        jobTrendsTitle: "රැකියා පළකිරීමේ ප්‍රවණතා (පසුගිය මාස 12)",
        // Role Analytics
        roleAnalyticsTitle: "භූමිකාව-විශේෂිත විශ්ලේෂණ",
        selectSector: "අංශයක් තෝරන්න:",
        selectRole: "භූමිකාවක් තෝරන්න:",
        salaryTrends: "වැටුප් ප්‍රවණතා",
        requiredSkills: "අවශ්‍ය කුසලතා",
        proficiencyBeginner: "මූලික අවබෝධය, අධීක්ෂණය අවශ්‍ය වේ.",
        proficiencyIntermediate: "ස්වාධීනව වැඩ කළ හැකිය, ප්‍රායෝගික කුසලතා ඇත.",
        proficiencyAdvanced: "විශේෂඥ මට්ටම, අන් අයට නායකත්වය සහ උපදෙස් දිය හැකිය.",
        // Skill Gap
        skillGapAnalysisTitle: "කුසලතා පරතරය විශ්ලේෂණය",
        enterSkills: "ඔබගේ කුසලතා ඇතුළත් කරන්න:",
        skillsPlaceholder: "උදා: React, Python, Agile",
        compareButton: "සසඳන්න",
        matchingSkills: "ගැලපෙන කුසලතා",
        skillsToDevelop: "දියුණු කළ යුතු කුසලතා",
        analysisPlaceholder: "ඔබේ විශ්ලේෂණය බැලීමට ඔබේ කුසලතා ඇතුළත් කර භූමිකාවක් තෝරන්න.",
        // Job Alerts
        jobAlertsTitle: "රැකියා ඇඟවීම් සාදන්න",
        jobAlertsDescription: "ඔබගේ නිර්ණායකවලට ගැලපෙන නව රැකියා අවස්ථා පිළිබඳව දැනුම් දෙන්න.",
        emailLabel: "විද්‍යුත් තැපැල් ලිපිනය",
        emailPlaceholder: "your.email@example.com",
        keywordsLabel: "මූල පද (වෛකල්පිත)",
        keywordsPlaceholder: "උදා: 'React Developer', 'Manager'",
        subscribeButton: "දායක වන්න",
        alertSetConfirmation: "සාර්ථකයි! ඔබගේ රැකියා ඇඟවීම සකසා ඇත.",
        currentAlerts: "වත්මන් ඇඟවීම්",
        noAlerts: "ඔබට සක්‍රීය රැකියා ඇඟවීම් නොමැත.",
        deleteAlert: "මකන්න",
        location: "ස්ථානය",
        jobType: "රැකියා වර්ගය",
        // Reporting
        reportPreparationTitle: "වාර්තා සකස් කිරීම",
        reportTitleLabel: "වාර්තාවේ මාතෘකාව",
        reportTitlePlaceholder: "උදා., කාර්තුමය ශ්‍රම වෙළඳපල විශ්ලේෂණය",
        reportSectionsLabel: "ඇතුළත් කිරීමට කොටස් තෝරන්න:",
        sectionKeyMetrics: "ප්‍රධාන ප්‍රමිතික",
        sectionJobTrends: "රැකියා පළකිරීමේ ප්‍රවණතා",
        sectionSectorSkills: "අංශය අනුව ඉල්ලුමේ ඇති කුසලතා",
        sectionRoleAnalytics: "භූමිකාව-විශේෂිත විශ්ලේෂණ",
        generateReportButton: "පෙරදසුන සාදන්න",
        downloadPdfButton: "PDF ලෙස බාගන්න",
        generatingReport: "වාර්තාව ජනනය වෙමින් පවතී...",
        reportPreviewTitle: "වාර්තා පෙරදසුන",
        // About Page
        aboutTitle: "යෙදුම පිළිබඳව",
        copyright: "© 2024 E-Tech Solutions. සියලුම හිමිකම් ඇවිරිණි.",
        developedBy: "නිර්මාණය සහ සංවර්ධනය: ඉංජි.ඩී.ජී.ආර්.ටී.පাণ্ডुक",
        // New
        downloadReport: "වාර්තාව බාගන්න",
        geminiGenerate: "විශ්ලේෂණය ලබාගන්න",
        geminiGenerating: "උත්පාදනය වෙමින්...",
        geminiPlaceholder: "AI-විසින් ජනනය කරන ලද විශ්ලේෂණය සහ රැකියා අවස්ථා මෙහි දිස්වනු ඇත.",
        geminiJobOpportunitiesTitle: "සජීවී රැකියා අවස්ථා",
        geminiCountry: "රට",
        geminiAge: "වයස",
        geminiGender: "ස්ත්‍රී පුරුෂ භාවය",
        geminiEducation: "අධ්‍යාපන සුදුසුකම්",
        geminiClearFilters: "පෙරහන් ඉවත් කරන්න",
      },
      Tamil: {
        title: "தொழில் சந்தை தகவல் அமைப்பு",
        // Tabs
        dashboardTab: "முதன்மைப் பலகை",
        jobSearchTab: "வேலை தேடல்",
        roleExplorerTab: "பங்கு ஆய்வாளர்",
        aiInsightsTab: "AI நுண்ணறிவு",
        alertsReportsTab: "விழிப்பூட்டல்கள் & அறிக்கைகள்",
        aboutTab: "பற்றி",
        // Metrics
        totalJobs: "மொத்த வேலைகள் đăng",
        topSector: "சிறந்த வளரும் துறை",
        demandSkills: "அதிக தேவை உள்ள திறன்கள்",
        activeEmployers: "செயலில் உள்ள முதலாளிகள்",
        // Charts
        sectorSkillsTitle: "துறை வாரியாக தேவைப்படும் திறன்கள்",
        filterBySector: "துறை வாரியாக வடிகட்டவும்:",
        jobTrendsTitle: "வேலை இடுகை போக்குகள் (கடந்த 12 மாதங்கள்)",
        // Role Analytics
        roleAnalyticsTitle: "பங்கு-குறிப்பிட்ட பகுப்பாய்வு",
        selectSector: "ஒரு துறையைத் தேர்ந்தெடுக்கவும்:",
        selectRole: "ஒரு பங்கைத் தேர்ந்தெடுக்கவும்:",
        salaryTrends: "சம்பளப் போக்குகள்",
        requiredSkills: "தேவையான திறன்கள்",
        proficiencyBeginner: "அடிப்படை புரிதல், மேற்பார்வை தேவை.",
        proficiencyIntermediate: "சுயமாக வேலை செய்ய முடியும், உறுதியான நடைமுறை திறன்கள்.",
        proficiencyAdvanced: "நிபுணர் நிலை, மற்றவர்களை வழிநடத்தவும் வழிகாட்டவும் முடியும்.",
        // Skill Gap
        skillGapAnalysisTitle: "திறன் இடைவெளி பகுப்பாய்வு",
        enterSkills: "உங்கள் திறன்களை உள்ளிடவும்:",
        skillsPlaceholder: "எ.கா., React, Python, Agile",
        compareButton: "ஒப்பிடு",
        matchingSkills: "பொருந்தும் திறன்கள்",
        skillsToDevelop: "மேம்படுத்த வேண்டிய திறன்கள்",
        analysisPlaceholder: "உங்கள் பகுப்பாய்வைக் காண உங்கள் திறன்களை உள்ளிட்டு ஒரு பங்கைத் தேர்ந்தெடுக்கவும்.",
        // Job Alerts
        jobAlertsTitle: "வேலை விழிப்பூட்டல்களை உருவாக்கவும்",
        jobAlertsDescription: "உங்கள் நிபந்தனைகளுக்குப் பொருந்தும் புதிய வேலை வாய்ப்புகள் குறித்து அறிவிப்பைப் பெறுங்கள்.",
        emailLabel: "மின்னஞ்சல் முகவரி",
        emailPlaceholder: "your.email@example.com",
        keywordsLabel: "முக்கிய வார்த்தைகள் (விருப்பத்தேர்வு)",
        keywordsPlaceholder: "எ.கா., 'React Developer', 'Manager'",
        subscribeButton: " குழுசேர்",
        alertSetConfirmation: "வெற்றி! உங்கள் வேலை எச்சரிக்கை அமைக்கப்பட்டுள்ளது.",
        currentAlerts: "தற்போதைய விழிப்பூட்டல்கள்",
        noAlerts: "உங்களிடம் செயலில் வேலை விழிப்பூட்டல்கள் எதுவும் இல்லை.",
        deleteAlert: "அழி",
        location: "இடம்",
        jobType: "வேலை வகை",
        // Reporting
        reportPreparationTitle: "அறிக்கை தயாரிப்பு",
        reportTitleLabel: "அறிக்கை தலைப்பு",
        reportTitlePlaceholder: "எ.கா., காலாண்டு தொழிலாளர் சந்தை பகுப்பாய்வு",
        reportSectionsLabel: "சேர்க்க வேண்டிய பகுதிகளைத் தேர்ந்தெடுக்கவும்:",
        sectionKeyMetrics: "முக்கிய அளவீடுகள்",
        sectionJobTrends: "வேலை இடுகை போக்குகள்",
        sectionSectorSkills: "துறை வாரியாக தேவைப்படும் திறன்கள்",
        sectionRoleAnalytics: "பங்கு-குறிப்பிட்ட பகுப்பாய்வு",
        generateReportButton: "முன்னோட்டத்தை உருவாக்கு",
        downloadPdfButton: "PDF ஆக பதிவிறக்கவும்",
        generatingReport: "அறிக்கை உருவாக்கப்படுகிறது...",
        reportPreviewTitle: "அறிக்கை முன்னோட்டம்",
        // About Page
        aboutTitle: "விண்ணப்பத்தைப் பற்றி",
        copyright: "© 2024 E-Tech Solutions. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
        developedBy: "வடிவமைப்பு மற்றும் உருவாக்கம்: Eng.D.G.R.T.Panduka",
        // New
        downloadReport: "அறிக்கையைப் பதிவிறக்குக",
        geminiGenerate: "நுண்ணறிவுகளை உருவாக்கு",
        geminiGenerating: "உருவாக்குகிறது...",
        geminiPlaceholder: "AI-உருவாக்கிய நுண்ணறிவு மற்றும் வேலை வாய்ப்புகள் இங்கே தோன்றும்.",
        geminiJobOpportunitiesTitle: "நேரடி வேலை வாய்ப்புகள்",
        geminiCountry: "நாடு",
        geminiAge: "வயது",
        geminiGender: "பாலினம்",
        geminiEducation: "கல்வி தகுதி",
        geminiClearFilters: "வடிப்பான்களை அழி",
      },
    };
    return t[language];
  }, [language]);
  
  const TABS = [
      { id: 'dashboard', label: translations.dashboardTab },
      { id: 'jobSearch', label: translations.jobSearchTab },
      { id: 'roleExplorer', label: translations.roleExplorerTab },
      { id: 'aiInsights', label: translations.aiInsightsTab },
      { id: 'alertsReports', label: translations.alertsReportsTab },
      { id: 'about', label: translations.aboutTab }
  ];

  const currentRoleData = MOCK_ROLE_ANALYTICS_DATA[selectedRole];

  const proficiencyBadge = (level: RoleSkill['proficiency']) => {
    switch (level) {
      case 'Advanced': return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
      case 'Intermediate': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300';
      case 'Beginner': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getProficiencyTooltip = (level: RoleSkill['proficiency']): string => {
    switch (level) {
        case 'Advanced': return translations.proficiencyAdvanced;
        case 'Intermediate': return translations.proficiencyIntermediate;
        case 'Beginner': return translations.proficiencyBeginner;
        default: return '';
    }
  };

  const skillGapTranslations = {
    skillGapAnalysisTitle: translations.skillGapAnalysisTitle,
    selectSector: translations.selectSector,
    selectRole: translations.selectRole,
    enterSkills: translations.enterSkills,
    skillsPlaceholder: translations.skillsPlaceholder,
    compareButton: translations.compareButton,
    matchingSkills: translations.matchingSkills,
    skillsToDevelop: translations.skillsToDevelop,
    analysisPlaceholder: translations.analysisPlaceholder,
    downloadReport: translations.downloadReport,
  };

  const jobAlertsTranslations = {
    title: translations.jobAlertsTitle,
    description: translations.jobAlertsDescription,
    emailLabel: translations.emailLabel,
    emailPlaceholder: translations.emailPlaceholder,
    keywordsLabel: translations.keywordsLabel,
    keywordsPlaceholder: translations.keywordsPlaceholder,
    location: translations.location,
    jobType: translations.jobType,
    subscribeButton: translations.subscribeButton,
    alertSetConfirmation: translations.alertSetConfirmation,
    currentAlerts: translations.currentAlerts,
    noAlerts: translations.noAlerts,
    deleteAlert: translations.deleteAlert,
  };
  
  const reportPreparationTranslations = {
      title: translations.reportPreparationTitle,
      reportTitleLabel: translations.reportTitleLabel,
      reportTitlePlaceholder: translations.reportTitlePlaceholder,
      reportSectionsLabel: translations.reportSectionsLabel,
      sectionKeyMetrics: translations.sectionKeyMetrics,
      sectionJobTrends: translations.sectionJobTrends,
      sectionSectorSkills: translations.sectionSectorSkills,
      sectionRoleAnalytics: translations.sectionRoleAnalytics,
      generateReportButton: translations.generateReportButton,
      downloadPdfButton: translations.downloadPdfButton,
      generatingReport: translations.generatingReport,
      reportPreviewTitle: translations.reportPreviewTitle,
  };
  
  const geminiInsightsTranslations = {
    selectSector: translations.selectSector,
    generate: translations.geminiGenerate,
    generating: translations.geminiGenerating,
    placeholder: translations.geminiPlaceholder,
    jobOpportunitiesTitle: translations.geminiJobOpportunitiesTitle,
    country: translations.geminiCountry,
    age: translations.geminiAge,
    gender: translations.geminiGender,
    education: translations.geminiEducation,
    clearFilters: translations.geminiClearFilters,
    downloadReport: translations.downloadReport,
  };

  const keyMetricsData = {
    totalJobs: { title: translations.totalJobs, value: "125,430", icon: <Briefcase className="w-8 h-8 text-secondary" /> },
    topSector: { title: translations.topSector, value: "IT & Software", icon: <TrendingUp className="w-8 h-8 text-green-500" /> },
    demandSkills: { title: translations.demandSkills, value: "15,200+", icon: <Eye className="w-8 h-8 text-accent" /> },
    activeEmployers: { title: translations.activeEmployers, value: "5,890", icon: <Users className="w-8 h-8 text-red-500" /> },
  };

  const renderTabContent = () => {
      switch (activeTab) {
        case 'dashboard':
          return (
            <div className="space-y-8 animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <DashboardCard title={keyMetricsData.totalJobs.title} value={keyMetricsData.totalJobs.value} icon={keyMetricsData.totalJobs.icon} />
                <DashboardCard title={keyMetricsData.topSector.title} value={keyMetricsData.topSector.value} icon={keyMetricsData.topSector.icon} />
                <DashboardCard title={keyMetricsData.demandSkills.title} value={keyMetricsData.demandSkills.value} icon={keyMetricsData.demandSkills.icon} />
                <DashboardCard title={keyMetricsData.activeEmployers.title} value={keyMetricsData.activeEmployers.value} icon={keyMetricsData.activeEmployers.icon} />
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
                        <h2 className="text-xl font-bold text-primary dark:text-blue-400 flex-shrink-0">{translations.sectorSkillsTitle}</h2>
                        <div className="w-full sm:w-auto sm:max-w-xs">
                            <SearchableSelect
                                id="skills-chart-sector-select"
                                label={translations.filterBySector}
                                options={SECTORS}
                                value={skillsChartSector}
                                onChange={setSkillsChartSector}
                            />
                        </div>
                    </div>
                    <div className="flex-grow">
                        <SectorSkillsChart theme={theme} data={MOCK_SKILLS_BY_SECTOR[skillsChartSector] || []} />
                    </div>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
                  <h2 className="text-xl font-bold mb-4 text-primary dark:text-blue-400">{translations.jobTrendsTitle}</h2>
                  <JobTrendChart theme={theme} />
                </div>
              </div>
            </div>
          );
        
        case 'jobSearch':
            return (
                <div className="animate-fade-in">
                    <JobSearch language={language} />
                </div>
            );
        
        case 'roleExplorer':
            return (
                <div className="space-y-8 animate-fade-in">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                            <h2 className="text-2xl font-bold text-primary dark:text-blue-400 mb-4 sm:mb-0">{translations.roleAnalyticsTitle}</h2>
                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full sm:w-auto">
                                <div className="flex items-center gap-2 w-full sm:w-auto">
                                    <label htmlFor="sector-select-analytics" className="font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap">{translations.selectSector}</label>
                                    <select
                                        id="sector-select-analytics"
                                        value={selectedSector}
                                        onChange={(e) => setSelectedSector(e.target.value)}
                                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-secondary focus:border-transparent transition dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    >
                                        {SECTORS.map((sector) => <option key={sector} value={sector}>{sector}</option>)}
                                    </select>
                                </div>
                                <div className="flex items-center gap-2 w-full sm:w-auto">
                                    <label htmlFor="role-select" className="font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap">{translations.selectRole}</label>
                                    <select
                                        id="role-select"
                                        value={selectedRole}
                                        onChange={(e) => setSelectedRole(e.target.value as JobRole)}
                                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-secondary focus:border-transparent transition dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                    >
                                        {availableRoles.map((role) => <option key={role} value={role}>{role}</option>)}
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div key={selectedRole} className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
                            <div>
                                <h3 className="flex items-center text-xl font-bold mb-4 text-primary dark:text-blue-400"><DollarSign className="w-5 h-5 mr-2"/>{translations.salaryTrends}</h3>
                                <SalaryTrendChart data={currentRoleData.salary} theme={theme} />
                            </div>
                            <div>
                                <h3 className="flex items-center text-xl font-bold mb-4 text-primary dark:text-blue-400"><CheckCircle className="w-5 h-5 mr-2"/>{translations.requiredSkills}</h3>
                                <ul className="space-y-3">
                                    {currentRoleData.skills.map(skill => (
                                        <li key={skill.skill} className="flex justify-between items-center bg-gray-50 dark:bg-gray-700/50 p-3 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                            <span className="font-medium text-gray-700 dark:text-gray-300">{skill.skill}</span>
                                            <span 
                                                className={`text-xs font-semibold px-2.5 py-0.5 rounded-full cursor-pointer ${proficiencyBadge(skill.proficiency)}`}
                                                title={getProficiencyTooltip(skill.proficiency)}
                                            >
                                                {skill.proficiency}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                     <SkillGapAnalysis 
                        translations={skillGapTranslations} 
                        language={language}
                        selectedSector={selectedSector}
                        onSectorChange={setSelectedSector}
                        availableRoles={availableRoles}
                        selectedRole={selectedRole}
                        onRoleChange={setSelectedRole}
                    />
                </div>
            );

        case 'aiInsights':
          return (
             <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 animate-fade-in">
                <GeminiInsights language={language} translations={geminiInsightsTranslations} />
             </div>
          );
          
        case 'alertsReports':
            return (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
                    <JobAlerts translations={jobAlertsTranslations} />
                    <ReportPreparation 
                        translations={reportPreparationTranslations}
                        keyMetricsData={keyMetricsData}
                        jobTrendsData={MOCK_JOB_TRENDS_DATA}
                        sectorSkillsData={MOCK_SECTOR_SKILLS_DATA}
                        roleAnalyticsData={{
                            ...currentRoleData,
                            selectedRole,
                            roleAnalyticsTitle: translations.roleAnalyticsTitle,
                            salaryTrendsTitle: translations.salaryTrends,
                            requiredSkillsTitle: translations.requiredSkills,
                        }}
                        theme={theme}
                        proficiencyBadge={proficiencyBadge}
                        getProficiencyTooltip={getProficiencyTooltip}
                    />
                </div>
            );
        
        case 'about':
            return (
                <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 animate-fade-in">
                    <div className="text-center">
                        <Info className="w-12 h-12 text-secondary mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-primary dark:text-blue-400 mb-4">{translations.aboutTitle}</h2>
                        <p className="text-gray-600 dark:text-gray-300 mt-8">{translations.developedBy}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-12">{translations.copyright}</p>
                    </div>
                </div>
            );

        default:
          return null;
      }
  }


  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 text-dark dark:text-slate-200 font-sans">
      <Header 
        title={translations.title}
        currentLanguage={language} 
        onLanguageChange={setLanguage}
        theme={theme}
        onThemeToggle={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      />
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        
        <Tabs tabs={TABS} activeTab={activeTab} onTabClick={setActiveTab} />
        
        <div className="mt-6">
            {renderTabContent()}
        </div>

      </main>
    </div>
  );
};

export default App;