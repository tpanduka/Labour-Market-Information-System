import React, { useState, useCallback, useRef } from 'react';
import { generateSkillInsights } from '../services/geminiService';
import { SECTORS, COUNTRIES, GENDERS, EDUCATION_LEVELS } from '../constants';
import { Language, JobOpportunity } from '../types';
import { Sparkles, Loader, AlertTriangle, ExternalLink, RotateCcw, FileDown } from 'lucide-react';
import SearchableSelect from './SearchableSelect';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface GeminiInsightsProps {
    language: Language;
    translations: {
        selectSector: string;
        generate: string;
        generating: string;
        placeholder: string;
        jobOpportunitiesTitle: string;
        country: string;
        age: string;
        gender: string;
        education: string;
        clearFilters: string;
        downloadReport: string;
    };
}

const GeminiInsights: React.FC<GeminiInsightsProps> = ({ language, translations }) => {
  const [selectedSector, setSelectedSector] = useState<string>(SECTORS[0]);
  const [country, setCountry] = useState<string>(COUNTRIES[0]);
  const [age, setAge] = useState<string>('');
  const [gender, setGender] = useState<string>(GENDERS[0]);
  const [education, setEducation] = useState<string>(EDUCATION_LEVELS[0]);

  const [insights, setInsights] = useState<string>('');
  const [jobs, setJobs] = useState<JobOpportunity[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  const currentTranslation = translations;

  const handleGenerateInsights = useCallback(async () => {
    if (!selectedSector) return;
    setLoading(true);
    setError(null);
    setInsights('');
    setJobs([]);
    try {
      const filters = { country, age, gender, education };
      const { insights: resultInsights, jobs: resultJobs } = await generateSkillInsights(selectedSector, language, filters);
      setInsights(resultInsights);
      setJobs(resultJobs);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  }, [selectedSector, language, country, age, gender, education]);
  
  const handleDownloadPdf = async () => {
      if (!reportRef.current || (!insights && jobs.length === 0)) return;

      setIsGeneratingPdf(true);
      try {
          const canvas = await html2canvas(reportRef.current, { scale: 2, useCORS: true, backgroundColor: '#ffffff' });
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

          pdf.save(`AI_Insights_${selectedSector.replace(/ /g, '_')}.pdf`);
      } catch (error) {
          console.error("Failed to generate PDF", error);
      } finally {
          setIsGeneratingPdf(false);
      }
  };

  const handleClearFilters = () => {
    setSelectedSector(SECTORS[0]);
    setCountry(COUNTRIES[0]);
    setAge('');
    setGender(GENDERS[0]);
    setEducation(EDUCATION_LEVELS[0]);
  };

  const formatInsights = (text: string) => {
    return text.split('\n').map((line, index) => {
        if (line.startsWith('###')) {
            return <h3 key={index} className="text-xl font-bold text-primary dark:text-blue-400 mt-4 mb-2">{line.replace('###', '').trim()}</h3>;
        }
        if (line.startsWith('*')) {
            return <li key={index} className="ml-6 list-disc">{line.replace('*', '').trim()}</li>;
        }
        return <p key={index} className="mb-2">{line}</p>;
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 p-4 bg-gray-100 dark:bg-gray-700/50 rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-end">
            <div className="lg:col-span-3">
                <SearchableSelect
                    id="sector-select"
                    label={currentTranslation.selectSector}
                    options={SECTORS}
                    value={selectedSector}
                    onChange={setSelectedSector}
                />
            </div>
            
            <SearchableSelect
                id="country-select"
                label={currentTranslation.country}
                options={COUNTRIES}
                value={country}
                onChange={setCountry}
            />
            
            <div className="flex flex-col">
                <label htmlFor="age-input" className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">{currentTranslation.age}</label>
                <input id="age-input" type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="e.g., 28" className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-secondary focus:border-transparent transition dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"/>
            </div>

            <SearchableSelect
                id="gender-select"
                label={currentTranslation.gender}
                options={GENDERS}
                value={gender}
                onChange={setGender}
            />
            
            <div className="lg:col-span-3">
                <SearchableSelect
                    id="education-select"
                    label={currentTranslation.education}
                    options={EDUCATION_LEVELS}
                    value={education}
                    onChange={setEducation}
                />
            </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
            <button
            onClick={handleGenerateInsights}
            disabled={loading}
            className="w-full inline-flex items-center justify-center px-6 py-2 bg-secondary text-white font-bold rounded-md hover:bg-primary transition-all duration-300 transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:scale-100"
            >
            {loading ? (
                <>
                <Loader className="animate-spin w-5 h-5 mr-2" />
                {currentTranslation.generating}
                </>
            ) : (
                <>
                <Sparkles className="w-5 h-5 mr-2" />
                {currentTranslation.generate}
                </>
            )}
            </button>
            <button
                onClick={handleClearFilters}
                type="button"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-2 bg-gray-200 text-gray-800 dark:bg-gray-600 dark:text-gray-100 font-bold rounded-md hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors duration-300 whitespace-nowrap"
                aria-label={currentTranslation.clearFilters}
            >
                <RotateCcw className="w-5 h-5 mr-2" />
                {currentTranslation.clearFilters}
            </button>
        </div>
      </div>
      
      <div className="mt-4 p-6 border border-dashed border-gray-200 dark:border-gray-700 rounded-lg min-h-[200px] bg-gray-50 dark:bg-gray-800/50">
        {loading && (
          <div className="flex flex-col items-center justify-center h-full text-gray-500 dark:text-gray-400">
            <Loader className="animate-spin w-12 h-12 mb-4" />
            <p className="text-lg font-semibold">{currentTranslation.generating}</p>
          </div>
        )}
        {error && (
            <div className="flex flex-col items-center justify-center h-full text-red-600">
                <AlertTriangle className="w-12 h-12 mb-4" />
                <p className="text-lg font-semibold">Error</p>
                <p>{error}</p>
            </div>
        )}
        {!loading && !error && !insights && (
            <div className="flex items-center justify-center h-full text-gray-400 dark:text-gray-500">
                <p>{currentTranslation.placeholder}</p>
            </div>
        )}
        {(insights || jobs.length > 0) && (
          <div className="animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4 gap-4">
                <h2 className="text-2xl font-bold text-primary dark:text-blue-400">Analysis Results</h2>
                <button
                    onClick={handleDownloadPdf}
                    disabled={isGeneratingPdf}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 bg-green-600 text-white font-bold rounded-md hover:bg-green-700 transition-all duration-300 transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    {isGeneratingPdf ? (
                        <><Loader className="animate-spin w-5 h-5 mr-2" /> {currentTranslation.generating}</>
                    ) : (
                        <><FileDown className="w-5 h-5 mr-2" /> {currentTranslation.downloadReport}</>
                    )}
                </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {insights && (
                <div className="prose max-w-none text-gray-800 dark:text-gray-300">
                  {formatInsights(insights)}
                </div>
              )}
              {jobs.length > 0 && (
                  <div>
                      <h3 className="text-xl font-bold text-primary dark:text-blue-400 mt-4 mb-4 lg:mt-0">{currentTranslation.jobOpportunitiesTitle}</h3>
                      <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                          {jobs.map((job, index) => (
                              <div key={index} className="p-4 bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-lg dark:hover:shadow-blue-500/10 transition-shadow duration-300">
                                  <a href={job.url} target="_blank" rel="noopener noreferrer" className="block group">
                                      <div className="flex justify-between items-start">
                                          <h4 className="font-bold text-secondary group-hover:underline">{job.title}</h4>
                                          <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-secondary transition-colors" />
                                      </div>
                                      <p className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">{job.company}</p>
                                      <p className="text-sm text-gray-500 dark:text-gray-400">{job.description}</p>
                                  </a>
                              </div>
                          ))}
                      </div>
                  </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Hidden printable report */}
      {(insights || jobs.length > 0) && (
        <div className="absolute -left-[9999px] top-0" aria-hidden="true">
            <div ref={reportRef} className="p-8 bg-white w-[800px] text-black">
                <h1 className="text-3xl font-bold text-center mb-2" style={{color: '#003366'}}>AI Labour Market Insights</h1>
                <p className="text-center text-gray-500 mb-4">For Sector: <strong>{selectedSector}</strong></p>
                <div className="text-center text-sm text-gray-600 mb-8 border-b pb-4">
                    <strong>Filters Applied:</strong> Country: {country}, Age: {age || 'N/A'}, Gender: {gender}, Education: {education}
                </div>

                {insights && (
                    <div className="mb-8 prose max-w-none">
                        <style>{`
                          .prose h3 { color: #003366; margin-top: 1.25em; margin-bottom: 0.5em; font-size: 1.25em;}
                          .prose li { margin-top: 0.25em; margin-bottom: 0.25em; }
                        `}</style>
                        {formatInsights(insights)}
                    </div>
                )}
                
                {jobs.length > 0 && (
                    <div style={{pageBreakBefore: 'always'}}>
                        <h2 className="text-2xl font-bold mb-4" style={{color: '#003366'}}>{currentTranslation.jobOpportunitiesTitle}</h2>
                        <div className="space-y-4">
                            {jobs.map((job, index) => (
                                <div key={index} className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                                    <h4 className="font-bold" style={{color: '#007BFF'}}>{job.title}</h4>
                                    <p className="text-sm font-semibold text-gray-700 mb-1">{job.company}</p>
                                    <p className="text-sm text-gray-600">{job.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                <p className="text-center text-xs text-gray-400 mt-8 pt-4 border-t">Report generated on {new Date().toLocaleDateString()}</p>
            </div>
        </div>
      )}
    </div>
  );
};

export default GeminiInsights;
