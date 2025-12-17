import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, Moon, Sun, ExternalLink, X } from 'lucide-react';

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [profileImage, setProfileImage] = useState(null);
  const [certificateImages, setCertificateImages] = useState({});

  useEffect(() => {
    const loadImage = async () => {
      try {
        const imageData = await window.fs.readFile('image.jpg');
        const blob = new Blob([imageData], { type: 'image/jpeg' });
        const imageUrl = URL.createObjectURL(blob);
        setProfileImage(imageUrl);
      } catch (error) {
        console.error('Error loading profile image:', error);
        // Fallback: use a base64 encoded version of the profile photo
        setProfileImage('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iIzM1NzFiZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjEyMCIgZmlsbD0id2hpdGUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC13ZWlnaHQ9ImJvbGQiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5NSTwvdGV4dD48L3N2Zz4=');
      }
    };
    loadImage();

    const loadCertificates = async () => {
      const certFiles = ['image (1).jpg', 'image (2).jpg', 'image (3).jpg', 'image (4).jpg'];
      const loadedCerts = {};
      
      for (let i = 0; i < certFiles.length; i++) {
        try {
          const certData = await window.fs.readFile(certFiles[i]);
          const blob = new Blob([certData], { type: 'image/jpeg' });
          const certUrl = URL.createObjectURL(blob);
          loadedCerts[i + 1] = certUrl;
        } catch (error) {
          console.error(`Error loading certificate ${i + 1}:`, error);
        }
      }
      setCertificateImages(loadedCerts);
    };
    loadCertificates();
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const projects = [
    {
      id: 1,
      title: "Coffee Sales Analysis",
      tools: ["Excel"],
      shortDesc: "Analyzed coffee shop sales data to identify trends and insights",
      description: "Comprehensive analysis of coffee shop sales data focusing on transactional patterns and business performance.",
      insights: [
        "Cleaned and structured transactional data for accurate analysis",
        "Identified top-performing products and revenue drivers",
        "Analyzed peak sales periods and customer buying patterns",
        "Created Excel-based charts and visualizations for business insights"
      ],
      github: "https://github.com/israhil10/Coffee-Shop-Sales"
    },
    {
      id: 2,
      title: "Adventure Works Sales Analysis",
      tools: ["Excel"],
      shortDesc: "Sales and profitability analysis with KPI tracking",
      description: "Detailed sales performance analysis for Adventure Works with focus on profitability and regional insights.",
      insights: [
        "Performed comprehensive sales and profitability analysis",
        "Developed KPI summaries for business performance tracking",
        "Analyzed product-wise and country-wise sales patterns",
        "Created actionable insights for business decision-making"
      ],
      github: "https://github.com/israhil10/adventure-works-analysis"
    },
    {
      id: 3,
      title: "Financial Analytics & Banking BI Dashboard",
      tools: ["SQL", "Power BI", "Excel"],
      shortDesc: "Multi-page BI dashboard for loan portfolio analysis",
      description: "Comprehensive banking analytics solution combining SQL data extraction with Power BI visualization for loan KPI monitoring.",
      insights: [
        "Designed SQL queries for extracting loan KPIs and metrics",
        "Analyzed good loans vs bad loans for risk assessment",
        "Built multi-page interactive Power BI dashboard",
        "Enabled data-driven decision making for loan portfolio management"
      ],
      github: "https://github.com/israhil10/Financial-Analytics-Banking-BI-Dashboard"
    },
    {
      id: 4,
      title: "Smoking Health Risk Analysis Dashboard",
      tools: ["SQL", "Power BI", "Excel"],
      shortDesc: "Health risk analysis with demographic insights",
      description: "Interactive dashboard analyzing smoking-related health risks across different demographic segments.",
      insights: [
        "Conducted smoking-related health risk analysis",
        "Segmented insights by age groups and gender",
        "Created interactive Power BI dashboard for data exploration",
        "Visualized health risk patterns for better understanding"
      ],
      github: "https://github.com/israhil10/Smoking-Health-Risk-Analysis"
    }
  ];

  const certificates = [
    {
      id: 1,
      title: "SQL and Relational Databases 101",
      issuer: "Cognitive Class (IBM)",
      date: "December 2025",
      description: "Successfully completed SQL and relational database fundamentals",
      type: "Course"
    },
    {
      id: 2,
      title: "Generative AI Mastermind",
      issuer: "Outskill",
      date: "2024",
      description: "Completed comprehensive training in Generative AI technologies",
      type: "Course"
    },
    {
      id: 3,
      title: "Excel Skills Job Simulation",
      issuer: "JPMorgan Chase & Co. via Forage",
      date: "July 2024",
      description: "Completed practical Excel skills training including conditional formatting, VBA macros, data visualization, and data-driven storytelling",
      type: "Training"
    },
    {
      id: 4,
      title: "Business Analytics Training Certificate",
      issuer: "InternsElite",
      date: "Sept - Nov 2025",
      description: "Successfully completed industrial training in Business Analytics",
      type: "Internship"
    }
  ];

  const skills = {
    tools: ["SQL", "Power BI", "Microsoft Excel", "Python", "Tableau"],
    analytics: ["Data Cleaning", "Exploratory Data Analysis", "KPI Analysis", "Data Visualization", "Business Reporting"]
  };

  const scrollToProjects = () => {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
  };

  const ProjectModal = ({ project, onClose }) => {
    if (!project) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg max-w-3xl w-full my-8 shadow-2xl">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-start">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{project.title}</h3>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool, idx) => (
                  <span key={idx} className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
              <X size={24} />
            </button>
          </div>
          
          <div className="p-6 space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Overview</h4>
              <p className="text-gray-600 dark:text-gray-300">{project.description}</p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Key Insights & Outcomes</h4>
              <ul className="space-y-2">
                {project.insights.map((insight, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-blue-600 dark:text-blue-400 mr-2">•</span>
                    <span className="text-gray-600 dark:text-gray-300">{insight}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="pt-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 dark:bg-gray-700 text-white rounded-lg hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors"
              >
                <Github size={20} />
                View Code on GitHub
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const CertificateModal = ({ certificate, onClose }) => {
    if (!certificate) return null;

    const certImage = certificateImages[certificate.id];

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg max-w-4xl w-full my-8 shadow-2xl">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-start">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{certificate.title}</h3>
              <p className="text-blue-600 dark:text-blue-400 font-semibold">{certificate.issuer}</p>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{certificate.date}</p>
            </div>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
              <X size={24} />
            </button>
          </div>
          
          <div className="p-6 space-y-6">
            <div>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{certificate.description}</p>
            </div>
            
            {certImage ? (
              <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
                <img 
                  src={certImage} 
                  alt={certificate.title}
                  className="w-full h-auto rounded shadow-lg"
                />
              </div>
            ) : (
              <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-8 text-center">
                <p className="text-gray-500 dark:text-gray-400">Loading certificate...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        
        {/* Header */}
        <header className="fixed top-0 w-full bg-white dark:bg-gray-800 shadow-sm z-40 transition-colors duration-300">
          <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-blue-600 dark:text-blue-400">MI</h1>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-40 h-40 rounded-full overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  {profileImage ? (
                    <img 
                      src={profileImage} 
                      alt="Shaikh Mohd Israhil"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-4xl font-bold">
                      MI
                    </div>
                  )}
                </div>
              </div>
              
              <div className="text-center md:text-left">
                <h1 className="text-4xl md:text-5xl font-bold mb-2">Shaikh Mohd Israhil</h1>
                <p className="text-xl text-blue-600 dark:text-blue-400 mb-4">Data Analyst | Business Analytics Student</p>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                  Final-year engineering student showcasing real data analytics projects.
                </p>
                <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm text-gray-600 dark:text-gray-400 mb-6">
                  <span className="flex items-center gap-1"><MapPin size={16} /> Thane, Maharashtra, India</span>
                  <span className="flex items-center gap-1"><Mail size={16} /> mohdisrahils@gmail.com</span>
                  <span className="flex items-center gap-1"><Phone size={16} /> +91 7304214494</span>
                </div>
                <button
                  onClick={scrollToProjects}
                  className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  View Projects
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section className="py-16 px-4 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">About Me</h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl">
              I am a final-year Information Technology engineering student with Honors in Data Science. I have a strong interest in Data Analytics and Business Intelligence, and I learn best by building real projects that solve actual problems. My focus is on developing practical skills through hands-on experience with data analysis tools and techniques.
            </p>
          </div>
        </section>

        {/* Education */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Education</h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold mb-2">Bachelor of Engineering (B.E.) – Information Technology</h3>
              <p className="text-blue-600 dark:text-blue-400 font-semibold mb-2">Honors: Data Science</p>
              <div className="text-gray-600 dark:text-gray-300 space-y-1">
                <p>Theem College of Engineering</p>
                <p>Mumbai University</p>
                <p>Graduation Year: 2026 | CGPA: 7.23</p>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Honors Focus Areas:</p>
                <div className="flex flex-wrap gap-2">
                  {["Data Analysis", "SQL & Relational Databases", "Python for Data Science", "Data Visualization"].map((area, idx) => (
                    <span key={idx} className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm">
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="py-16 px-4 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Skills</h2>
            
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Tools & Technologies</h3>
              <div className="flex flex-wrap gap-3">
                {skills.tools.map((skill, idx) => (
                  <span key={idx} className="px-4 py-2 bg-white dark:bg-gray-700 rounded-lg shadow-sm border border-gray-200 dark:border-gray-600 font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Analytics Skills</h3>
              <div className="flex flex-wrap gap-3">
                {skills.analytics.map((skill, idx) => (
                  <span key={idx} className="px-4 py-2 bg-white dark:bg-gray-700 rounded-lg shadow-sm border border-gray-200 dark:border-gray-600 font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Internship Experience</h2>
            <div 
              onClick={() => setSelectedCertificate(certificates[3])}
              className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700 cursor-pointer hover:shadow-xl hover:border-blue-500 dark:hover:border-blue-400 transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold mb-1">Business Analytics Intern</h3>
                  <p className="text-blue-600 dark:text-blue-400 font-semibold mb-2">InternsElite</p>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">Sept 2025 – Nov 2025</p>
                </div>
                <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-full text-sm font-medium">
                  View Certificate
                </span>
              </div>
              
              <div className="mb-4">
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Tools Used:</p>
                <div className="flex flex-wrap gap-2">
                  {["Excel", "Power BI", "Tableau", "SQL", "Python"].map((tool, idx) => (
                    <span key={idx} className="px-3 py-1 bg-blue-50 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-sm">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Responsibilities:</p>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li className="flex items-start">
                    <span className="text-blue-600 dark:text-blue-400 mr-2">•</span>
                    Business data analysis and reporting
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 dark:text-blue-400 mr-2">•</span>
                    Dashboard creation and visualization
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 dark:text-blue-400 mr-2">•</span>
                    SQL & Python-based data analysis
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 dark:text-blue-400 mr-2">•</span>
                    Supporting data-driven decisions
                  </li>
                </ul>
              </div>
              <p className="mt-4 text-blue-600 dark:text-blue-400 text-sm font-medium">Click to view certificate →</p>
            </div>
          </div>
        </section>

        {/* Certificates Section */}
        <section className="py-16 px-4 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Certificates</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  onClick={() => setSelectedCertificate(cert)}
                  className="bg-white dark:bg-gray-700 rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-200 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400"
                >
                  <div className="mb-3">
                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-xs font-medium">
                      {cert.type}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">{cert.title}</h3>
                  <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm mb-1">{cert.issuer}</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-3">{cert.date}</p>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{cert.description}</p>
                  <p className="text-blue-600 dark:text-blue-400 text-sm font-medium">Click to view certificate →</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-16 px-4 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Projects</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {projects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="bg-white dark:bg-gray-700 rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-200 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400"
                >
                  <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{project.shortDesc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool, idx) => (
                      <span key={idx} className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
                        {tool}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 text-blue-600 dark:text-blue-400 text-sm font-medium">Click to view details →</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 bg-gray-900 dark:bg-gray-950 text-white">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© 2024 Shaikh Mohd Israhil</p>
            <div className="flex gap-4">
              <a href="https://github.com/israhil10" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                <Github size={24} />
              </a>
              <a href="https://www.linkedin.com/in/mohd-israhil-shaikh-3b8b04281/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                <Linkedin size={24} />
              </a>
            </div>
          </div>
        </footer>

        {/* Project Modal */}
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}

        {/* Certificate Modal */}
        {selectedCertificate && (
          <CertificateModal certificate={selectedCertificate} onClose={() => setSelectedCertificate(null)} />
        )}
      </div>
    </div>
  );
};

export default Portfolio;