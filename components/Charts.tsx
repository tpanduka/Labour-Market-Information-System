import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, Cell } from 'recharts';
import { MOCK_JOB_TRENDS_DATA } from '../constants';
import { SalaryTrendData, SectorSkillData } from '../types';

interface ChartProps {
  theme: 'light' | 'dark';
}

const COLORS = ['#003366', '#007BFF', '#28a745', '#FFC107', '#dc3545', '#17a2b8', '#6610f2', '#fd7e14'];

interface SectorSkillsChartProps extends ChartProps {
  data: SectorSkillData[];
}

export const SectorSkillsChart: React.FC<SectorSkillsChartProps> = ({ theme, data }) => {
  const tickColor = theme === 'dark' ? '#9CA3AF' : '#6B7280';
  const tooltipStyle = theme === 'dark' 
    ? { backgroundColor: '#1F2937', border: '1px solid #4B5563', color: '#F9FAFB' }
    : { backgroundColor: '#FFFFFF', border: '1px solid #D1D5DB', color: '#111827' };

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          layout="vertical"
        >
          <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#374151' : '#E5E7EB'}/>
          <XAxis type="number" tick={{ fill: tickColor }} />
          <YAxis dataKey="name" type="category" width={120} tick={{ fill: tickColor }}/>
          <Tooltip cursor={{fill: 'rgba(0, 123, 255, 0.1)'}} contentStyle={tooltipStyle}/>
          <Legend wrapperStyle={{ color: tickColor }} />
          <Bar dataKey="demand" name="Demand Score">
            {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const JobTrendChart: React.FC<ChartProps> = ({ theme }) => {
  const tickColor = theme === 'dark' ? '#9CA3AF' : '#6B7280';
  const tooltipStyle = theme === 'dark' 
    ? { backgroundColor: '#1F2937', border: '1px solid #4B5563', color: '#F9FAFB' }
    : { backgroundColor: '#FFFFFF', border: '1px solid #D1D5DB', color: '#111827' };

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <LineChart
          data={MOCK_JOB_TRENDS_DATA}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <defs>
            <linearGradient id="colorPostings" x1="0" y1="0" x2="1" y2="0">
              <stop offset="5%" stopColor="#003366" stopOpacity={0.9}/>
              <stop offset="95%" stopColor="#007BFF" stopOpacity={0.9}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#374151' : '#E5E7EB'}/>
          <XAxis dataKey="month" tick={{ fill: tickColor }}/>
          <YAxis tick={{ fill: tickColor }}/>
          <Tooltip contentStyle={tooltipStyle}/>
          <Legend wrapperStyle={{ color: tickColor }}/>
          <Line type="monotone" dataKey="postings" stroke="url(#colorPostings)" strokeWidth={3} name="Job Postings" activeDot={{ r: 8 }} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

interface SalaryTrendChartProps extends ChartProps {
    data: SalaryTrendData[];
}

export const SalaryTrendChart: React.FC<SalaryTrendChartProps> = ({ data, theme }) => {
    const tickColor = theme === 'dark' ? '#9CA3AF' : '#6B7280';
    const tooltipStyle = theme === 'dark' 
        ? { backgroundColor: '#1F2937', border: '1px solid #4B5563', color: '#F9FAFB' }
        : { backgroundColor: '#FFFFFF', border: '1px solid #D1D5DB', color: '#111827' };
        
    return (
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
                <LineChart
                    data={data}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                    <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#374151' : '#E5E7EB'}/>
                    <XAxis dataKey="month" tick={{ fill: tickColor }}/>
                    <YAxis 
                        tickFormatter={(value) => new Intl.NumberFormat('en-LK', { notation: 'compact', compactDisplay: 'short' }).format(value)}
                        tick={{ fill: tickColor }}
                    />
                    <Tooltip 
                        formatter={(value: number) => new Intl.NumberFormat('en-LK', { style: 'currency', currency: 'LKR' }).format(value)} 
                        contentStyle={tooltipStyle}
                    />
                    <Legend wrapperStyle={{ color: tickColor }}/>
                    <Line type="monotone" dataKey="low" stroke="#FFC107" name="Low" dot={false} />
                    <Line type="monotone" dataKey="average" stroke="#007BFF" strokeWidth={2} name="Average" dot={false} />
                    <Line type="monotone" dataKey="high" stroke="#28a745" name="High" dot={false} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};