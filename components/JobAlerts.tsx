import React, { useState, useEffect } from 'react';
import { JobAlert } from '../types';
import { JOB_LOCATIONS, JOB_TYPES } from '../constants';
import SearchableSelect from './SearchableSelect';
import { Mail, Bell, Trash2, CheckCircle } from 'lucide-react';

interface JobAlertsProps {
  translations: {
    title: string;
    description: string;
    emailLabel: string;
    emailPlaceholder: string;
    keywordsLabel: string;
    keywordsPlaceholder: string;
    location: string;
    jobType: string;
    subscribeButton: string;
    alertSetConfirmation: string;
    currentAlerts: string;
    noAlerts: string;
    deleteAlert: string;
  };
}

const JobAlerts: React.FC<JobAlertsProps> = ({ translations: t }) => {
  const [alerts, setAlerts] = useState<JobAlert[]>([]);
  const [email, setEmail] = useState('');
  const [keywords, setKeywords] = useState('');
  const [location, setLocation] = useState(JOB_LOCATIONS[0]);
  const [jobType, setJobType] = useState(JOB_TYPES[0]);
  const [showConfirmation, setShowConfirmation] = useState(false);

  useEffect(() => {
    try {
      const savedAlerts = localStorage.getItem('lmis-job-alerts');
      if (savedAlerts) {
        setAlerts(JSON.parse(savedAlerts));
      }
    } catch (error) {
      console.error("Failed to load job alerts from localStorage", error);
    }
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      alert('Please enter a valid email address.');
      return;
    }
    const newAlert: JobAlert = {
      id: Date.now().toString(),
      email,
      keywords,
      location,
      jobType,
    };
    const updatedAlerts = [...alerts, newAlert];
    setAlerts(updatedAlerts);
    localStorage.setItem('lmis-job-alerts', JSON.stringify(updatedAlerts));

    // Reset form and show confirmation
    setEmail('');
    setKeywords('');
    setLocation(JOB_LOCATIONS[0]);
    setJobType(JOB_TYPES[0]);
    setShowConfirmation(true);
    setTimeout(() => setShowConfirmation(false), 3000);
  };

  const handleDelete = (alertId: string) => {
    const updatedAlerts = alerts.filter(alert => alert.id !== alertId);
    setAlerts(updatedAlerts);
    localStorage.setItem('lmis-job-alerts', JSON.stringify(updatedAlerts));
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 mt-8">
      <h2 className="text-2xl font-bold text-primary dark:text-blue-400 mb-2 text-center">{t.title}</h2>
      <p className="text-gray-500 dark:text-gray-400 text-center mb-6">{t.description}</p>
      
      <form onSubmit={handleSubscribe} className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
        <div className="md:col-span-2">
            <label htmlFor="alert-email" className="font-semibold text-gray-700 dark:text-gray-300 mb-1 block">{t.emailLabel}</label>
            <input
            id="alert-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.emailPlaceholder}
            required
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-secondary focus:border-transparent transition dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
            />
        </div>
        <div className="md:col-span-2">
            <label htmlFor="alert-keywords" className="font-semibold text-gray-700 dark:text-gray-300 mb-1 block">{t.keywordsLabel}</label>
            <input
            id="alert-keywords"
            type="text"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            placeholder={t.keywordsPlaceholder}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-secondary focus:border-transparent transition dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
            />
        </div>
        <SearchableSelect id="alert-location" label={t.location} options={JOB_LOCATIONS} value={location} onChange={setLocation} />
        <SearchableSelect id="alert-job-type" label={t.jobType} options={JOB_TYPES} value={jobType} onChange={setJobType} />
        <div className="md:col-span-2">
            <button
                type="submit"
                className="w-full inline-flex items-center justify-center px-6 py-2 bg-secondary text-white font-bold rounded-md hover:bg-primary transition-all duration-300 transform hover:scale-105"
            >
                <Mail className="w-5 h-5 mr-2" />
                {t.subscribeButton}
            </button>
        </div>
      </form>

      {showConfirmation && (
        <div className="mt-4 p-3 flex items-center bg-green-100 text-green-800 rounded-md animate-fade-in dark:bg-green-900/50 dark:text-green-300">
          <CheckCircle className="w-5 h-5 mr-2" />
          <span className="font-semibold">{t.alertSetConfirmation}</span>
        </div>
      )}

      <div className="mt-8">
        <h3 className="flex items-center text-xl font-bold mb-4 text-primary dark:text-blue-400">
            <Bell className="w-6 h-6 mr-2"/>
            {t.currentAlerts}
        </h3>
        <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
            {alerts.length > 0 ? (
                alerts.map(alert => (
                    <div key={alert.id} className="flex justify-between items-center bg-gray-50 dark:bg-gray-700/50 p-3 rounded-md animate-fade-in-up">
                        <div className="text-sm">
                            <p className="font-semibold text-gray-800 dark:text-gray-200">
                                {alert.keywords || 'Any Job'}
                            </p>
                            <p className="text-gray-500 dark:text-gray-400">
                                {alert.location} &bull; {alert.jobType}
                            </p>
                        </div>
                        <button onClick={() => handleDelete(alert.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-100 dark:hover:bg-red-500/20 rounded-full transition-colors" aria-label={t.deleteAlert}>
                            <Trash2 className="w-5 h-5"/>
                        </button>
                    </div>
                ))
            ) : (
                <p className="text-gray-500 dark:text-gray-400 text-center py-4">{t.noAlerts}</p>
            )}
        </div>
      </div>
    </div>
  );
};

export default JobAlerts;