import React, { useState, useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { FileDown, Loader, Settings, Eye } from 'lucide-react';
import DashboardCard from './DashboardCard';
import { JobTrendChart, SectorSkillsChart, SalaryTrendChart } from './Charts';
import { JobTrendData, SectorSkillData, RoleSkill } from '../types';

interface ReportPreparationProps {
  translations: {
    title: string;
    reportTitleLabel: string;
    reportTitlePlaceholder: string;
    reportSectionsLabel: string;
    sectionKeyMetrics: string;
    sectionJobTrends: string;
    sectionSectorSkills: string;
    sectionRoleAnalytics: string;
    generateReportButton: string;
    downloadPdfButton: string;
    generatingReport: string;
    reportPreviewTitle: string;
  };
  keyMetricsData: {
    [key: string]: { title: string; value: string; icon: React.ReactNode };
  };
  jobTrendsData: JobTrendData[];
  sectorSkillsData: SectorSkillData[];
  roleAnalyticsData: {
    selectedRole: string;
    skills: RoleSkill[];
    salary: any[];
    roleAnalyticsTitle: string;
    salaryTrendsTitle: string;
    requiredSkillsTitle: string;
  };
  theme: 'light' | 'dark';
  proficiencyBadge: (level: RoleSkill['proficiency']) => string;
  getProficiencyTooltip: (level: RoleSkill['proficiency']) => string;
}

const ReportPreparation: React.FC<ReportPreparationProps> = ({
  translations: t,
  keyMetricsData,
  jobTrendsData,
  sectorSkillsData,
  roleAnalyticsData,
  theme,
  proficiencyBadge,
  getProficiencyTooltip,
}) => {
  const [reportTitle, setReportTitle] = useState('');
  const [selectedSections, setSelectedSections] = useState<string[]>(['keyMetrics']);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPreviewReady, setIsPreviewReady] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const handleSectionToggle = (section: string) => {
    setSelectedSections(prev =>
      prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section]
    );
  };

  const handleGeneratePreview = () => {
    setIsPreviewReady(true);
  };
  
  const handleDownloadPdf = async () => {
    if (!previewRef.current || !isPreviewReady) return;

    setIsGenerating(true);
    const canvas = await html2canvas(previewRef.current, {
      scale: 2, // Higher scale for better quality
      useCORS: true,
      backgroundColor: '#ffffff',
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    
    let heightLeft = pdfHeight;
    let position = 0;
    const pageHeight = pdf.internal.pageSize.getHeight();

    pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
    heightLeft -= pageHeight;

    while (heightLeft > 0) {
        position = heightLeft - pdfHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
        heightLeft -= pageHeight;
    }
    
    pdf.save(`${reportTitle || 'Labour_Market_Report'}.pdf`);
    setIsGenerating(false);
  };

  const sections = [
    { id: 'keyMetrics', label: t.sectionKeyMetrics },
    { id: 'jobTrends', label: t.sectionJobTrends },
    { id: 'sectorSkills', label: t.sectionSectorSkills },
    { id: 'roleAnalytics', label: t.sectionRoleAnalytics },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
      <h2 className="text-2xl font-bold text-primary dark:text-blue-400 mb-6 text-center">{t.title}</h2>
      
      {/* Configuration Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
        <div>
          <label htmlFor="report-title" className="font-semibold text-gray-700 dark:text-gray-300 mb-1 block">{t.reportTitleLabel}</label>
          <input
            id="report-title"
            type="text"
            value={reportTitle}
            onChange={(e) => setReportTitle(e.target.value)}
            placeholder={t.reportTitlePlaceholder}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-secondary focus:border-transparent transition dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
          />
        </div>
        <div>
          <label className="font-semibold text-gray-700 dark:text-gray-300 mb-2 block">{t.reportSectionsLabel}</label>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2">
            {sections.map(section => (
              <label key={section.id} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedSections.includes(section.id)}
                  onChange={() => handleSectionToggle(section.id)}
                  className="h-4 w-4 rounded border-gray-300 text-secondary focus:ring-secondary"
                />
                <span className="text-gray-700 dark:text-gray-300">{section.label}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="md:col-span-2 flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleGeneratePreview}
            className="w-full inline-flex items-center justify-center px-6 py-2 bg-gray-600 text-white font-bold rounded-md hover:bg-gray-700 transition-all duration-300"
          >
            <Eye className="w-5 h-5 mr-2" />
            {t.generateReportButton}
          </button>
          <button
            onClick={handleDownloadPdf}
            disabled={isGenerating || !isPreviewReady}
            className="w-full inline-flex items-center justify-center px-6 py-2 bg-secondary text-white font-bold rounded-md hover:bg-primary transition-all duration-300 transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:scale-100"
          >
            {isGenerating ? (
              <><Loader className="animate-spin w-5 h-5 mr-2" />{t.generatingReport}</>
            ) : (
              <><FileDown className="w-5 h-5 mr-2" />{t.downloadPdfButton}</>
            )}
          </button>
        </div>
      </div>

      {/* Preview Section */}
      {isPreviewReady && (
        <div className="mt-8 animate-fade-in">
          <h3 className="text-xl font-bold mb-4 text-primary dark:text-blue-400 text-center">{t.reportPreviewTitle}</h3>
          <div id="report-preview-container" className="p-4 bg-gray-200 dark:bg-gray-900 rounded-lg overflow-x-auto">
            <div
              ref={previewRef}
              className="p-8 bg-white w-[800px] text-black"
              // A4 size aspect ratio for better preview
            >
              <h1 className="text-3xl font-bold text-center mb-2 text-primary">{reportTitle || 'Labour Market Report'}</h1>
              <p className="text-center text-gray-500 mb-8 border-b pb-4">Generated on: {new Date().toLocaleDateString()}</p>

              {selectedSections.includes('keyMetrics') && (
                <div className="mb-8">
                  <h2 className="text-2xl font-bold mb-4 text-primary border-l-4 border-secondary pl-2">{t.sectionKeyMetrics}</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {Object.values(keyMetricsData).map(metric => (
                        <div key={metric.title} className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-4 border border-gray-100">
                             <div className="p-2 bg-secondary/10 rounded-full">{metric.icon}</div>
                            <div>
                                <h3 className="text-gray-500 text-sm font-medium">{metric.title}</h3>
                                <p className="text-xl font-bold text-dark">{metric.value}</p>
                            </div>
                        </div>
                    ))}
                  </div>
                </div>
              )}
              
              {selectedSections.includes('jobTrends') && (
                <div className="mb-8 break-inside-avoid">
                  <h2 className="text-2xl font-bold mb-4 text-primary border-l-4 border-secondary pl-2">{t.sectionJobTrends}</h2>
                  <div className="p-4 bg-white rounded-lg shadow-md border border-gray-100">
                     <JobTrendChart theme={'light'} />
                  </div>
                </div>
              )}

              {selectedSections.includes('sectorSkills') && (
                <div className="mb-8 break-inside-avoid">
                  <h2 className="text-2xl font-bold mb-4 text-primary border-l-4 border-secondary pl-2">{t.sectionSectorSkills}</h2>
                   <div className="p-4 bg-white rounded-lg shadow-md border border-gray-100">
{/* FIX: Pass the 'sectorSkillsData' prop to the SectorSkillsChart component. */}
                     <SectorSkillsChart theme={'light'} data={sectorSkillsData} />
                  </div>
                </div>
              )}

              {selectedSections.includes('roleAnalytics') && (
                 <div className="mb-8 break-inside-avoid">
                  <h2 className="text-2xl font-bold mb-4 text-primary border-l-4 border-secondary pl-2">{roleAnalyticsData.roleAnalyticsTitle}: {roleAnalyticsData.selectedRole}</h2>
                  <div className="p-4 bg-white rounded-lg shadow-md border border-gray-100 grid grid-cols-1 gap-8">
                     <div>
                        <h3 className="text-xl font-semibold mb-2 text-dark">{roleAnalyticsData.salaryTrendsTitle}</h3>
                        <SalaryTrendChart data={roleAnalyticsData.salary} theme={'light'} />
                     </div>
                     <div>
                        <h3 className="text-xl font-semibold mb-2 text-dark">{roleAnalyticsData.requiredSkillsTitle}</h3>
                        <ul className="space-y-2">
                           {roleAnalyticsData.skills.map(skill => (
                               <li key={skill.skill} className="flex justify-between items-center bg-gray-50 p-2 rounded-md">
                                   <span className="font-medium text-gray-700">{skill.skill}</span>
                                   <span 
                                       className={`text-xs font-semibold px-2 py-0.5 rounded-full ${proficiencyBadge(skill.proficiency).replace(/dark:[^ ]+/g, '')}`}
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
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportPreparation;
