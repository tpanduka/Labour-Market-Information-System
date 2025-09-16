import React, { useState, useMemo, useEffect } from 'react';
import { MOCK_JOB_LISTINGS, JOB_LOCATIONS, JOB_TYPES, POSTING_DATE_RANGES } from '../constants';
import { JobListing } from '../types';
import SearchableSelect from './SearchableSelect';
import { Search, MapPin, Briefcase, Clock, ExternalLink } from 'lucide-react';

interface JobSearchProps {
    language: string;
}

const timeAgo = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    let interval = seconds / 86400; // days
    if (interval > 1) {
        if (Math.floor(interval) === 1) return '1 day ago';
        return `${Math.floor(interval)} days ago`;
    }
    interval = seconds / 3600; // hours
    if (interval > 1) {
         if (Math.floor(interval) === 1) return '1 hour ago';
        return `${Math.floor(interval)} hours ago`;
    }
    interval = seconds / 60; // minutes
    if (interval > 1) {
        if (Math.floor(interval) === 1) return '1 minute ago';
        return `${Math.floor(interval)} minutes ago`;
    }
    return 'Just now';
};


const JobSearch: React.FC<JobSearchProps> = ({ language }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [location, setLocation] = useState(JOB_LOCATIONS[0]);
    const [jobType, setJobType] = useState(JOB_TYPES[0]);
    const [datePosted, setDatePosted] = useState(POSTING_DATE_RANGES[0]);
    const [filteredJobs, setFilteredJobs] = useState<JobListing[]>(MOCK_JOB_LISTINGS);

    const translations = {
        English: {
            title: "Find Your Next Opportunity",
            searchPlaceholder: "Job title, keyword, or company",
            location: "Location",
            jobType: "Job Type",
            datePosted: "Date Posted",
            jobsFound: "jobs found",
            noJobsFound: "No jobs found matching your criteria.",
            applyNow: "Apply Now"
        },
        Sinhala: {
            title: "ඔබගේ මීළඟ අවස්ථාව සොයාගන්න",
            searchPlaceholder: "රැකියා මාතෘකාව, මූල පදය, හෝ සමාගම",
            location: "ස්ථානය",
            jobType: "රැකියා වර්ගය",
            datePosted: "පළ කළ දිනය",
            jobsFound: "රැකියා හමු විය",
            noJobsFound: "ඔබගේ නිර්ණායකවලට ගැලපෙන රැකියා හමු නොවීය.",
            applyNow: "දැන්ම ඉල්ලුම් කරන්න"
        },
        Tamil: {
            title: "உங்கள் அடுத்த வாய்ப்பைக் கண்டறியவும்",
            searchPlaceholder: "வேலை தலைப்பு, முக்கிய சொல், அல்லது நிறுவனம்",
            location: "இடம்",
            jobType: "வேலை வகை",
            datePosted: "இடுகையிடப்பட்ட தேதி",
            jobsFound: "வேலைகள் கண்டறியப்பட்டன",
            noJobsFound: "உங்கள் நிபந்தனைகளுக்குப் பொருந்தும் வேலைகள் எதுவும் இல்லை.",
            applyNow: "இப்போது விண்ணப்பிக்கவும்"
        }
    };

    const t = translations[language as keyof typeof translations] || translations.English;

    useEffect(() => {
        const lowercasedTerm = searchTerm.toLowerCase();
        
        const results = MOCK_JOB_LISTINGS.filter(job => {
            const matchesTerm = lowercasedTerm === '' ||
                job.title.toLowerCase().includes(lowercasedTerm) ||
                job.company.toLowerCase().includes(lowercasedTerm) ||
                job.description.toLowerCase().includes(lowercasedTerm);
            
            const matchesLocation = location === 'All' || job.location === location;
            const matchesJobType = jobType === 'All' || job.type === jobType;

            const now = new Date();
            let matchesDate = true;
            if (datePosted !== 'All') {
                const cutOffDate = new Date();
                if (datePosted === 'Past 24 hours') {
                    cutOffDate.setDate(now.getDate() - 1);
                } else if (datePosted === 'Past week') {
                    cutOffDate.setDate(now.getDate() - 7);
                } else if (datePosted === 'Past month') {
                    cutOffDate.setDate(now.getDate() - 30);
                }
                matchesDate = new Date(job.postedDate) >= cutOffDate;
            }
            
            return matchesTerm && matchesLocation && matchesJobType && matchesDate;
        });

        setFilteredJobs(results);
    }, [searchTerm, location, jobType, datePosted]);

    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
            <h2 className="text-2xl font-bold text-primary dark:text-blue-400 mb-4 text-center">{t.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <div className="md:col-span-2 lg:col-span-4">
                    <label htmlFor="job-search" className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">{t.searchPlaceholder}</label>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"/>
                        <input
                            id="job-search"
                            type="text"
                            placeholder={t.searchPlaceholder}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full p-2 pl-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-secondary focus:border-transparent transition dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
                        />
                    </div>
                </div>
                <SearchableSelect id="location-filter" label={t.location} options={JOB_LOCATIONS} value={location} onChange={setLocation} />
                <SearchableSelect id="job-type-filter" label={t.jobType} options={JOB_TYPES} value={jobType} onChange={setJobType} />
                <SearchableSelect id="date-posted-filter" label={t.datePosted} options={POSTING_DATE_RANGES} value={datePosted} onChange={setDatePosted} />
            </div>

            <div className="mt-6">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 font-semibold">{filteredJobs.length} {t.jobsFound}</p>
                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                    {filteredJobs.length > 0 ? (
                        filteredJobs.map(job => (
                            <div key={job.id} className="p-4 bg-white dark:bg-gray-800/50 border dark:border-gray-700 border-gray-200 rounded-lg hover:shadow-lg transition-shadow duration-300 animate-fade-in-up">
                                <div className="flex flex-col sm:flex-row justify-between sm:items-start">
                                    <div>
                                        <h3 className="font-bold text-secondary text-lg">{job.title}</h3>
                                        <p className="text-md font-semibold text-gray-700 dark:text-gray-300">{job.company}</p>
                                    </div>
                                    <div className="mt-2 sm:mt-0 text-right shrink-0">
                                        <a href={job.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-4 py-2 bg-secondary text-white font-bold text-sm rounded-md hover:bg-primary transition-all duration-300">
                                            {t.applyNow}
                                            <ExternalLink className="w-4 h-4 ml-2"/>
                                        </a>
                                    </div>
                                </div>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500 dark:text-gray-400 mt-2">
                                    <span className="flex items-center"><MapPin className="w-4 h-4 mr-1"/>{job.location}</span>
                                    <span className="flex items-center"><Briefcase className="w-4 h-4 mr-1"/>{job.type}</span>
                                    <span className="flex items-center"><Clock className="w-4 h-4 mr-1"/>{timeAgo(job.postedDate)}</span>
                                </div>
                                <p className="text-sm text-gray-600 dark:text-gray-300 mt-3">{job.description}</p>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-10 text-gray-500 dark:text-gray-400">
                            <p>{t.noJobsFound}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default JobSearch;