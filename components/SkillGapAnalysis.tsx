
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { MOCK_ROLE_ANALYTICS_DATA, SECTORS } from '../constants';
import { JobRole, RoleSkill, Language } from '../types';
import { ClipboardCheck, Lightbulb, GitCompareArrows, FileDown, Loader } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// FIX: Define the missing SkillComparisonResult type.
interface SkillComparisonResult {
  matchingSkills: RoleSkill[];
  missingSkills: RoleSkill[];
}

interface SkillGapAnalysisProps {
  language: Language;
  translations: {
    skillGapAnalysisTitle: string;
    selectSector: string;
    selectRole: string;
    enterSkills: string;
    skillsPlaceholder: string;
    compareButton: string;
    matchingSkills: string;
    skillsToDevelop: string;
    analysisPlaceholder: string;
    downloadReport: string;
  };
  selectedSector: string;
  onSectorChange: (sector: string) => void;
  availableRoles: JobRole[];
  selectedRole: JobRole;
  onRoleChange: (role: JobRole) => void;
}

const SkillGapAnalysis: React.FC<SkillGapAnalysisProps> = ({ 
  translations,
  selectedSector,
  onSectorChange,
  availableRoles,
  selectedRole,
  onRoleChange
}) => {
  const [userSkillsInput, setUserSkillsInput] = useState<string>(() => localStorage.getItem('lmis-user-skills') || '');
  const [comparisonResult, setComparisonResult] = useState<SkillComparisonResult | null>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    localStorage.setItem('lmis-user-skills', userSkillsInput);
  }, [userSkillsInput]);

  const handleCompare = useCallback(() => {
    const userSkills = userSkillsInput
      .toLowerCase()
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    if (userSkills.length === 0) {
      setComparisonResult(null);
      return;
    }

    const requiredSkills = MOCK_ROLE_ANALYTICS_DATA[selectedRole].skills;
    const matchingSkills: RoleSkill[] = [];
    const missingSkills: RoleSkill[] = [];

    requiredSkills.forEach(requiredSkill => {
      const isMatch = userSkills.some(userSkill => 
        requiredSkill.skill.toLowerCase().includes(userSkill)
      );
      if (isMatch) {
        matchingSkills.push(requiredSkill);
      } else {
        missingSkills.push(requiredSkill);
      }
    });

    setComparisonResult({ matchingSkills, missingSkills });
  }, [userSkillsInput, selectedRole]);

  const handleDownloadPdf = async () => {
    if (!reportRef.current || !comparisonResult) return;

    setIsGeneratingPdf(true);
    try {
        const canvas = await html2canvas(reportRef.current, { scale: 2, backgroundColor: '#ffffff' });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`Skill_Gap_Analysis_${selectedRole.replace(/ /g, '_')}.pdf`);
    } catch (error) {
        console.error("Failed to generate PDF", error);
    } finally {
        setIsGeneratingPdf(false);
    }
  };
  
  const proficiencyBadge = (level: RoleSkill['proficiency']) => {
    switch (level) {
      case 'Advanced': return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
      case 'Intermediate': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300';
      case 'Beginner': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 mb-8">
      <h2 className="text-2xl font-bold text-primary dark:text-blue-400 mb-6 text-center">{translations.skillGapAnalysisTitle}</h2>
      
      {/* Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6 items-end">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label htmlFor="sector-select-gap" className="font-semibold text-gray-700 dark:text-gray-300 mb-1">{translations.selectSector}</label>
            <select
              id="sector-select-gap"
              value={selectedSector}
              onChange={(e) => onSectorChange(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-secondary focus:border-transparent transition dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              {SECTORS.map((sector) => <option key={sector} value={sector}>{sector}</option>)}
            </select>
          </div>
          <div className="flex flex-col">
            <label htmlFor="role-select-gap" className="font-semibold text-gray-700 dark:text-gray-300 mb-1">{translations.selectRole}</label>
            <select
              id="role-select-gap"
              value={selectedRole}
              onChange={(e) => onRoleChange(e.target.value as JobRole)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-secondary focus:border-transparent transition dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              {availableRoles.map((role) => <option key={role} value={role}>{role}</option>)}
            </select>
          </div>
        </div>
        <div className="flex flex-col">
          <label htmlFor="user-skills-input" className="font-semibold text-gray-700 dark:text-gray-300 mb-1">{translations.enterSkills}</label>
          <div className="flex gap-2">
            <input
              id="user-skills-input"
              type="text"
              value={userSkillsInput}
              onChange={(e) => setUserSkillsInput(e.target.value)}
              placeholder={translations.skillsPlaceholder}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-secondary focus:border-transparent transition dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
            />
            <button
              onClick={handleCompare}
              className="inline-flex items-center justify-center px-6 py-2 bg-secondary text-white font-bold rounded-md hover:bg-primary transition-all duration-300 transform hover:scale-105 whitespace-nowrap"
            >
              <GitCompareArrows className="w-5 h-5 mr-2" />
              {translations.compareButton}
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mt-4 p-4 border border-dashed border-gray-200 dark:border-gray-700 rounded-lg min-h-[150px] bg-gray-50 dark:bg-gray-800/50">
        {!comparisonResult ? (
          <div className="flex items-center justify-center h-full text-gray-400 dark:text-gray-500">
            <p>{translations.analysisPlaceholder}</p>
          </div>
        ) : (
          <div className="animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4 gap-4">
                <h3 className="text-xl font-bold text-primary dark:text-blue-400">Comparison Result</h3>
                <button
                    onClick={handleDownloadPdf}
                    disabled={isGeneratingPdf}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 bg-green-600 text-white font-bold rounded-md hover:bg-green-700 transition-all duration-300 transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    {isGeneratingPdf ? (
                        <><Loader className="animate-spin w-5 h-5 mr-2" /> Generating...</>
                    ) : (
                        <><FileDown className="w-5 h-5 mr-2" /> {translations.downloadReport}</>
                    )}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="flex items-center text-xl font-bold mb-4 text-green-600">
                  <ClipboardCheck className="w-6 h-6 mr-2"/>
                  {translations.matchingSkills} ({comparisonResult.matchingSkills.length})
                </h3>
                <ul className="space-y-2">
                  {comparisonResult.matchingSkills.map(skill => (
                    <li key={skill.skill} className="flex justify-between items-center bg-green-50 dark:bg-green-500/10 p-3 rounded-md">
                      <span className="font-medium text-gray-800 dark:text-gray-200">{skill.skill}</span>
                      <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${proficiencyBadge(skill.proficiency)}`}>
                          {skill.proficiency}
                      </span>
                    </li>
                  ))}
                  {comparisonResult.matchingSkills.length === 0 && <li className="text-gray-500 dark:text-gray-400">No matching skills found.</li>}
                </ul>
              </div>
              <div>
                <h3 className="flex items-center text-xl font-bold mb-4 text-orange-600">
                  <Lightbulb className="w-6 h-6 mr-2"/>
                  {translations.skillsToDevelop} ({comparisonResult.missingSkills.length})
                </h3>
                <ul className="space-y-2">
                  {comparisonResult.missingSkills.map(skill => (
                    <li key={skill.skill} className="flex justify-between items-center bg-orange-50 dark:bg-orange-500/10 p-3 rounded-md">
                      <span className="font-medium text-gray-800 dark:text-gray-200">{skill.skill}</span>
                      <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${proficiencyBadge(skill.proficiency)}`}>
                          {skill.proficiency}
                      </span>
                    </li>
                  ))}
                  {comparisonResult.missingSkills.length === 0 && <li className="text-gray-500 dark:text-gray-400">You have all the required skills!</li>}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Hidden printable report */}
      {comparisonResult && (
        <div className="absolute -left-[9999px] top-0" aria-hidden="true">
            <div ref={reportRef} className="p-8 bg-white w-[800px] text-black">
                <h1 className="text-3xl font-bold text-center mb-2" style={{color: '#003366'}}>Skill Gap Analysis Report</h1>
                <p className="text-center text-gray-500 mb-8 border-b pb-4">For Role: <strong>{selectedRole}</strong> in <strong>{selectedSector}</strong></p>
                
                <div className="mb-6">
                    <h2 className="text-xl font-bold mb-2" style={{color: '#003366'}}>Your Skills</h2>
                    <p className="p-2 bg-gray-100 rounded-md text-sm">{userSkillsInput || 'No skills entered'}</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-green-600">
                            {translations.matchingSkills} ({comparisonResult.matchingSkills.length})
                        </h3>
                        {comparisonResult.matchingSkills.length > 0 ? (
                            <ul className="space-y-2">
                                {comparisonResult.matchingSkills.map(skill => (
                                    <li key={skill.skill} className="flex justify-between items-center bg-green-50 p-2 rounded-md border border-green-200">
                                        <span className="font-medium text-gray-800">{skill.skill}</span>
                                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${proficiencyBadge(skill.proficiency).replace(/dark:[^ ]+/g, '')}`}>
                                            {skill.proficiency}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        ) : <p className="text-gray-500">No matching skills found.</p>}
                    </div>
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-orange-600">
                            {translations.skillsToDevelop} ({comparisonResult.missingSkills.length})
                        </h3>
                         {comparisonResult.missingSkills.length > 0 ? (
                            <ul className="space-y-2">
                                {comparisonResult.missingSkills.map(skill => (
                                    <li key={skill.skill} className="flex justify-between items-center bg-orange-50 p-2 rounded-md border border-orange-200">
                                        <span className="font-medium text-gray-800">{skill.skill}</span>
                                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${proficiencyBadge(skill.proficiency).replace(/dark:[^ ]+/g, '')}`}>
                                            {skill.proficiency}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        ) : <p className="text-gray-500">You have all the required skills!</p>}
                    </div>
                </div>
                <p className="text-center text-xs text-gray-400 mt-8 pt-4 border-t">Report generated on {new Date().toLocaleDateString()}</p>
            </div>
        </div>
      )}
    </div>
  );
};

export default SkillGapAnalysis;
