import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { Language, JobOpportunity } from '../types';

if (!process.env.API_KEY) {
    console.warn("API_KEY environment variable not set. Using a mock response.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || 'mock-api-key' });

const mockResponse = {
  insights: `
### Key Skill Demands
*   **Technical Skills:** Cloud Computing (AWS/Azure), Data Science (Python, R), Cybersecurity Analysis, AI/Machine Learning Engineering, Full-Stack Development (React, Node.js).
*   **Soft Skills:** Complex Problem-Solving, Critical Thinking, Creativity, People Management, Emotional Intelligence.

### Emerging Trends (Next 2-3 Years)
*   **Green-Collar Jobs:** Increased demand for skills in renewable energy, sustainable agriculture, and environmental management.
*   **AI Integration:** Roles requiring AI literacy and the ability to work alongside automated systems will become common across all sectors.

### Potential Challenges
*   **Digital Divide:** A significant portion of the workforce may lack the digital literacy to keep up with technological advancements.
`,
  jobs: [
    { title: 'Senior Cloud Engineer', company: 'Virtusa', description: 'Design and manage cloud infrastructure on AWS for enterprise clients.', url: '#' },
    { title: 'Full-Stack Developer (React/Node)', company: 'WSO2', description: 'Build and maintain scalable web applications and APIs.', url: '#' },
    { title: 'Cybersecurity Analyst', company: 'Dialog Axiata', description: 'Monitor security systems and respond to potential threats.', url: '#' },
    { title: 'Data Scientist', company: 'Axiata Digital Labs', description: 'Develop machine learning models to extract insights from large datasets.', url: '#' },
    { title: 'IT Project Manager', company: 'London Stock Exchange Group', description: 'Lead cross-functional teams to deliver complex technology projects on time and within budget.', url: '#' },
    { title: 'UX/UI Designer', company: 'PickMe', description: 'Create intuitive and visually appealing user interfaces for our mobile and web applications.', url: '#' },
    { title: 'DevOps Engineer', company: 'Sysco LABS', description: 'Automate and streamline our operations and processes, building and maintaining tools for deployment, monitoring and operations.', url: '#' },
    { title: 'QA Automation Engineer', company: '99x', description: 'Design and implement automated testing frameworks for our software products.', url: '#' },
  ]
};

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    insights: {
      type: Type.STRING,
      description: "Markdown formatted string with skill demand analysis."
    },
    jobs: {
      type: Type.ARRAY,
      description: "List of job opportunities.",
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          company: { type: Type.STRING },
          description: { type: Type.STRING },
          url: { type: Type.STRING }
        },
        required: ["title", "company", "description", "url"]
      }
    }
  },
  required: ["insights", "jobs"]
};

interface InsightFilters {
    country: string;
    age: string;
    gender: string;
    education: string;
}

export const generateSkillInsights = async (sector: string, language: Language, filters: InsightFilters): Promise<{ insights: string, jobs: JobOpportunity[] }> => {
    if (!process.env.API_KEY) {
        return Promise.resolve(mockResponse);
    }
    
    const { country, age, gender, education } = filters;

    let prompt = `
    As an expert labor market analyst, provide a concise summary of the current skill demands and a list of sample job opportunities for the "${sector}" sector.
    The job opportunities should be tailored for a candidate profile in ${country}.`;

    if (age) {
        prompt += ` The candidate is ${age} years old.`;
    }
    if (gender && gender !== 'Any') {
        prompt += ` The candidate's gender is ${gender}.`;
    }
    if (education && education !== 'Any') {
        prompt += ` The candidate has a ${education}.`;
    }

    prompt += `
    The response must be in ${language}.
    
    The output must be a valid JSON object with the following structure:
    {
      "insights": "A markdown string containing the skill analysis.",
      "jobs": [
        {
          "title": "Job Title",
          "company": "Company Name",
          "description": "A short, one-sentence description of the job.",
          "url": "https://example.com/job/1"
        }
      ]
    }
    
    For the "insights" markdown string, include these sections:
    1. **Key Skill Demands**: Top 5 technical and top 3 soft skills.
    2. **Emerging Trends (Next 2-3 Years)**: 2-3 key trends.
    3. **Potential Challenges**: 1-2 significant challenges.
    
    For the "jobs" array, generate 8 realistic but fictional job opportunities relevant to the sector and the candidate profile.
    `;

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            },
        });
        const jsonResponse = JSON.parse(response.text);
        return jsonResponse;
    } catch (error) {
        console.error("Error generating insights from Gemini API:", error);
        throw new Error("Failed to fetch insights from AI. Please try again later.");
    }
};