import React, { useState } from 'react';
const jobData = [
  {
    id: 1,
    role: "Marketing Manager",
    summary: "The Marketing Manager - Admissions & Outreach Office is responsible for leading and managing the outreach efforts...",
    requirements: {
      designation: "Marketing Manager",
      industry: "Education / Training",
      salary: "12 LPA - 24 LPA",
      location: "Bengaluru",
      experience: "6 - 12 years"
    },
    responsibilities: [
      "Strategic Planning: Develop and implement marketing strategies.",
      "Market Research: Analyze market trends and competitor strategies.",
      "Digital Marketing: Oversee online campaigns, including SEO and SEM."
    ]
  },
  {
    id: 2,
    role: "Snowflake Developer",
    summary: "Must have 5+ years of experience and currently working as a Snowflake Developer.",
    responsibilities: [
      "Faculty has to teach the entire course with Real-Time Projects.",
      "Daily tasks should be given to students after class.",
      "Stay updated with the latest developments of Snowflake."
    ]
  },
  {
    id: 3,
    role: "Tableau Developer",
    summary: "Must have 5+ years of experience and currently working in a company as a Tableau Developer.",
    requirements: {
      mustHave: [
        "Proficient in data visualization techniques and Tableau software.",
        "Strong knowledge of SQL, data modeling, and ETL processes.",
        "Experience in developing, maintaining, and managing advanced reporting, analytics, dashboards, and other BI solutions using Tableau.",
        "Ability to analyze data and provide insights to drive business decisions.",
        "Experience in handling large datasets and optimizing performance of Tableau workbooks.",
        "Knowledge of best practices in data visualization and design.",
        "Ability to collaborate with stakeholders to understand business requirements and translate them into technical specifications.",
        "Strong analytical and problem-solving skills.",
        "Excellent communication and presentation skills."
      ]
    },
    responsibilities: [
      "Faculty has to teach the entire course with Real-Time Projects or Works.",
      "Daily tasks should be given to students after class.",
      "After finishing every chapter, interview questions should be given to students.",
      "Based on faculty choice we can provide Weekday or Weekend batches.",
      "Stay updated with the latest developments and features of Tableau."
    ]
  },
  {
  id: 4,
  role: "Cybersecurity Engineer",
  summary: "Must have 5+ years of experience and currently working in Cybersecurity.",
  requirements: {
    mustHave: [
      "Must have 7 yrs of experience and currently working in a company in Cybersecurity.",
      "Knowledge on OWASP application security fundamentals, Cloud fundamentals, Cybersecurity fundamentals, or Cloud security fundamentals.",
      "Monitor information security alerts from firewalls, IDS, OS, Anti-Virus, servers, and other security tools through the use of a SIEM.",
      "Experience hunting threats using SIEM and other detection platforms.",
      "Proficiency with Windows and *nix OS platforms.",
      "Experience in Incident Investigation and reporting relevant facts.",
      "Data-driven threat hunting using SIEM and other threat hunting tools.",
      "Recognize successful intrusions and compromises through review and analysis of relevant event detail information.",
      "Review incidents escalated by Level 1 analysts.",
      "Level 1 analysis of intrusions to network, application, and infrastructure related devices.",
      "Detect and document anomalies identified on the network.",
      "Participate as a member of the incident response team.",
      "Maintain or assist in the maintenance of the confidentiality, integrity, and availability of all data in physical and/or electronic format.",
      "Support cybersecurity initiatives through both predictive and reactive analysis."
    ]
  },
  responsibilities: [
    "Faculty has to teach the entire course with Real-Time Projects or Works.",
    "Daily tasks should be given to students after class.",
    "After finishing every chapter, interview questions should be given to students.",
    "Based on faculty choice, we can provide Weekday or Weekend batches.",
    "Stay updated with the latest developments and features."
  ],
},

{
  id: 5,
  role: "Azure Cloud Architect",
  summary: "Must have 5+ years of experience and currently working in Azure Cloud.",
  requirements: {
    mustHave: [
      "Desired Candidate Profile:",
      "Must have 7 yrs of experience and currently working in a company as an Azure Cloud Architect.",
      "A technical degree or relevant work experience is necessary.",
      "Experience in conducting training for technology products and services.",
      "Deep understanding of large platform solutions, including Windows and Linux IaaS, SaaS, PaaS, Security, Storage, networking, OSS tools, and emerging computing trends.",
      "A broad understanding of cloud computing, cloud infrastructure, application development/devops, data analytics, and artificial intelligence.",
      "Hands-on experience with Microsoft Azure is highly preferred.",
      "Excellent communication skills."
    ]
  },
  responsibilities: [
    "Identifying training needs: Assessment of employee skills and knowledge gaps to determine the type of training required.",
    "Designing training programs: Creating customized training programs that meet the specific needs of the organization and its employees.",
    "Delivering training sessions: Leading classroom-based or online training sessions, using a variety of teaching methods to engage participants and enhance learning.",
    "Evaluating training effectiveness: Monitoring and evaluating the impact of training programs on employee performance and business outcomes.",
    "Keeping up to date with industry developments: Staying informed of new trends and developments in the training field to ensure the organization's training programs remain relevant and effective.",
    "Maintain an up-to-date skills base through personal development and accreditation activities.",
    "Continuously upgrade technical skills based on the demand in the industry for technology solutions.",
    "Support Sales and other internal departments with specialist advice and support on an ad-hoc basis."
  ]
},


{
  id: 6,
  role: "Salesforce Developer",
  summary: "Must have 5+ years of experience and currently working as a Salesforce Developer.",
  requirements: {
    mustHave: [
      "Desired Candidate Profile:",
      "Minimum of 8+ years of experience as a Salesforce Developer.",
      "Proficient understanding of Salesforce administration, including Salesforce Lightning Framework, Salesforce Service Cloud, and Salesforce Marketing Cloud.",
      "Knowledge of Apex, Visualforce, and other Salesforce development technologies.",
      "Proficient in building integrated solutions involving web services using both REST and SOAP.",
      "Understanding of the Salesforce data model, including standard and custom objects, relationships, and fields.",
      "Ability to communicate technical concepts effectively.",
      "Salesforce certifications such as Platform Developer I or II, App Builder.",
      "Experience with web technologies such as HTML, CSS, JavaScript, and jQuery.",
      "Ability to work with Salesforce Community Cloud or other collaboration tools.",
      "Knowledge of DevOps and continuous integration/deployment (CI/CD) processes.",
      "SFDC or Node.js experience is preferred.",
      "Strong object-oriented design, coding, debugging, and algorithm skills.",
      "Solid development skills in Node.js or similar languages.",
      "Strong understanding of designing and developing REST APIs.",
      "Experience with cloud technologies and microservices-based design and architecture.",
      "Experience with distributed (multi-tiered) systems, algorithms, and relational databases.",
      "Experience with AI, NLP, and messaging products is a big plus.",
      "Ability to deal with ambiguous or undefined problems and think abstractly.",
      "Ability to work independently and efficiently in a highly motivated team environment.",
      "Focus on building scalable services that support a large number of users.",
      "An agile mindset with a strong 'ship it' and results-driven attitude."
    ]
  },
  responsibilities: [
    "Roles and Responsibilities:",
    "Develop and customize Salesforce applications using Apex, Visualforce, Lightning Components, and related technologies.",
    "Collaborate with business stakeholders to gather requirements and translate them into technical solutions.",
    "Design and implement data models, workflows, and process automation using Salesforce declarative tools.",
    "Create and maintain Salesforce customizations including custom objects, fields, formulas, validation rules, and workflows.",
    "Perform system and data integrations with external systems using Salesforce APIs, web services, and middleware tools.",
    "Write efficient, scalable, and reusable code following best practices and coding standards.",
    "Troubleshoot and resolve issues related to Salesforce configuration, customization, and integrations.",
    "Perform unit testing, code reviews, and ensure overall system quality.",
    "Stay up to date with the latest Salesforce features, releases, and best practices.",
    "Provide technical support and guidance to end-users and assist in user training."
  ]
},

{
  id: 7,
  role: "Marketing and Field Agent",
  summary: "0–1 years of experience in marketing or field operations.",
  requirements: {
    mustHave: [
      "Desired Candidate Profile:",
      "0–1 years of experience in marketing or field operations.",
      "Proven experience in HR or a related field agent role is an added advantage.",
      "Strong communication and interpersonal skills.",
      "Knowledge of HR practices and industry standards.",
      "Ability to travel extensively and manage multiple tasks.",
      "Proficiency in local languages and English is mandatory."
    ]
  },
  responsibilities: [
    "Roles and Responsibilities:",
    "Engage in active field recruitment and consultations.",
    "Coordinate with educational institutions for campus drives.",
    "Facilitate and conduct job interviews and placement drives.",
    "Develop and maintain relationships with potential hiring companies.",
    "Prepare and present reports on recruitment activities."
  ]
},

{
  id: 8,
  role: "Digital Marketing",
  summary: "0–1 years of experience in marketing or field operations.",
  requirements: {
    mustHave: [
      "Desired Candidate Profile:",
      "0–1 years of experience in marketing or field operations.",
      "Proven experience in HR or a related field agent role is an added advantage.",
      "Strong communication and interpersonal skills.",
      "Knowledge of HR practices and industry standards.",
      "Ability to travel extensively and manage multiple tasks.",
      "Proficiency in local languages and English is mandatory."
    ]
  },
  responsibilities: [
    "Roles and Responsibilities:",
    "Engage in active field recruitment and consultations.",
    "Coordinate with educational institutions for campus drives.",
    "Facilitate and conduct job interviews and placement drives.",
    "Develop and maintain relationships with potential hiring companies.",
    "Prepare and present reports on recruitment activities."
  ]
},
{
  id: 10,
  role: "SAP FICO",
  summary: "Must have strong experience in SAP FICO and currently working in a company.",
  requirements: {
    mustHave: [
      "Requirements:",
      "Minimum of 8+ years of experience in SAP FICO.",
      "Must be a current employee actively working in a company.",
      "Hands-on experience with real-time SAP FICO projects.",
      "Ability to design and implement effective training strategies."
    ]
  },
  responsibilities: [
    "Roles and Responsibilities:",
    "Faculty has to teach the entire course with Real-Time Projects or Works.",
    "Daily tasks should be given to students after class.",
    "After finishing every chapter, interview questions should be given to students.",
    "Based on faculty choice, we can provide Weekday or Weekend batches.",
    "Stay updated with the latest developments and features."
  ]
},
{
  id: 11,
  role: "DevOps Engineer",
  summary: "Must have strong experience in DevOps and currently working in a company.",
  requirements: {
    mustHave: [
      "Requirements:",
      "Minimum of 8+ years of experience in DevOps.",
      "Must be a current employee actively working in a company.",
      "Hands-on experience with real-time DevOps projects.",
      "Ability to design and implement effective training strategies."
    ]
  },
  responsibilities: [
    "Roles and Responsibilities:",
    "Faculty has to teach the entire course with Real-Time Projects or Works.",
    "Daily tasks should be given to students after class.",
    "After finishing every chapter, interview questions should be given to students.",
    "Based on faculty choice, we can provide Weekday or Weekend batches.",
    "Stay updated with the latest developments and features."
  ]
},

{
  id: 12,
  role: "Data Analyst",
  summary: "Must have strong experience as a Data Analyst and currently working in a company.",
  requirements: {
    mustHave: [
      "Requirements:",
      "Minimum of 8+ years of experience as a Data Analyst.",
      "Must be a current employee actively working in a company.",
      "Hands-on experience with real-time data analysis projects.",
      "Ability to design and implement effective training strategies."
    ]
  },
  responsibilities: [
    "Roles and Responsibilities:",
    "Faculty has to teach the entire course with Real-Time Projects or Works.",
    "Daily tasks should be given to students after class.",
    "After finishing every chapter, interview questions should be given to students.",
    "Based on faculty choice, we can provide Weekday or Weekend batches.",
    "Stay updated with the latest developments and features."
  ]
},

{
  id: 13,
  role: "AutoCAD Designer",
  summary: "Must have strong experience as an AutoCAD Designer and currently working in a company.",
  requirements: {
    mustHave: [
      "Requirements:",
      "Minimum of 8+ years of experience as an AutoCAD Designer.",
      "Must be a current employee actively working in a company.",
      "Hands-on experience with real-time AutoCAD projects.",
      "Ability to design and implement effective training strategies.",
      "Strong understanding of AutoCAD software and its applications.",
      "Ability to create engaging and effective training materials.",
      "Experience in training or teaching, preferably in a technical or software-related field.",
      "Strong problem-solving and analytical skills.",
      "Strong attention to detail and organizational skills."
    ]
  },
  responsibilities: [
    "Roles and Responsibilities:",
    "Faculty has to teach the entire course with Real-Time Projects or Works.",
    "Daily tasks should be given to students after class.",
    "After finishing every chapter, interview questions should be given to students.",
    "Based on faculty choice, we can provide Weekday or Weekend batches.",
    "Stay updated with the latest developments and features."
  ]
},

{
  id: 14,
  role: "Graphic Designer",
  summary: "Must have strong experience as a Graphic Designer and currently working in a company.",
  requirements: {
    mustHave: [
      "Requirements:",
      "Minimum of 8+ years of experience as a Visual or Graphic Designer.",
      "Design and produce high-quality graphics and media that meet project requirements.",
      "Manage the visual, interactive, and usability design of the media being developed.",
      "Provide creative solutions that support project graphic requirements.",
      "Good-to-have skills: Experience with Adobe Creative Suite, Sketch, InVision, Photoshop, Figma, Adobe InDesign, Adobe Illustrator, Adobe XD, UXPin, Quartz.",
      "Strong understanding of design principles including typography, color theory, and layout.",
      "Experience with user-centered design methodologies and usability testing.",
      "Stay updated with the latest design trends and technologies to ensure innovative and competitive designs.",
      "Strong educational background in Media and Graphics Design is preferred."
    ]
  },
  responsibilities: [
    "Roles and Responsibilities:",
    "Faculty has to teach the entire course with Real-Time Projects or Works.",
    "Daily tasks should be given to students after class.",
    "After finishing every chapter, interview questions should be given to students.",
    "Based on faculty choice, we can provide Weekday or Weekend batches.",
    "Stay updated with the latest developments and features."
  ]
},
{
  id: 15,
  role: "Multimedia 3D Animator",
  summary: "Must have strong experience as a 3D Animator or Motion Graphics Designer and currently working in a company.",
  requirements: {
    mustHave: [
      "Requirements:",
      "Minimum of 8+ years of experience as a 3D Animator or Motion Graphics Designer.",
      "Ability to read scripts and storylines to understand animation requirements.",
      "Create visual frames using 2D/3D or other animation techniques.",
      "Create artwork and sketches for animation projects.",
      "Utilize animation software tools effectively.",
      "Relevant experience in both gameplay and cinematic animation.",
      "Good instincts for realistic and stylized motion.",
      "Familiarity with Maya, Unreal Engine 5 art pipeline, Adobe After Effects, Premiere Pro, 3D Studio Max, and Photoshop is a plus.",
      "Understanding of modeling, skinning, and rigging.",
      "Experience working with motion capture is a plus.",
      "Experience working on hard-surface or vehicle animation is a plus.",
      "Animating for games and real-time 3D environments.",
      "Knowledge of rigging is a plus.",
      "Familiarity with Unity, Unreal Engine, graphic and art design, and source control tools such as Git or Perforce."
    ]
  },
  responsibilities: [
    "Roles and Responsibilities:",
    "Strong grasp of 3D animation techniques, fundamentals, and software.",
    "Demonstrate discipline and strong artistic skills.",
    "Ability to work collaboratively as well as independently.",
    "Strong communication and problem-solving skills.",
    "Ability to meet tight deadlines."
  ]
},

{
  id: 16,
  role: "UI/UX Design Principal",
  summary: "Must have strong experience as a UI/UX Designer and currently working in a company.",
  requirements: {
    mustHave: [
      "Requirements:",
      "Minimum of 8+ years of experience as a UI/UX Designer.",
      "Strong understanding of user-centered design principles and best practices in UX research and design.",
      "Experience conducting user research, usability testing, and incorporating feedback into design iterations.",
      "Knowledge of responsive design principles and experience designing for multiple screen sizes and devices.",
      "Excellent communication skills with the ability to present and justify design decisions to stakeholders."
    ]
  },
  responsibilities: [
    "Roles and Responsibilities:",
    "Conduct thorough user research to understand the needs, preferences, and behaviors of the target audience.",
    "Create detailed user personas based on research findings to represent various user segments effectively.",
    "Collaborate with cross-functional teams to gather design requirements and translate them into intuitive, user-friendly interfaces for web and mobile applications.",
    "Develop wireframes, mockups, and prototypes to visualize and communicate design concepts effectively.",
    "Conduct usability testing to identify areas for improvement and refine design solutions iteratively.",
    "Utilize HTML, CSS, JavaScript, Bootstrap, and Tailwind CSS to implement frontend design elements and ensure seamless integration of UI/UX designs.",
    "Create user flows to map out user journeys and interactions within the application.",
    "Develop wireframes to outline the structure and layout of web and mobile interfaces, ensuring clarity and consistency.",
    "Design posters, banners, and presentations for campaigns and events while aligning with branding guidelines.",
    "Create visually engaging graphics that effectively communicate key messages to the target audience.",
    "Incorporate UI animations and interactions to enhance user engagement and create a dynamic user experience.",
    "Work closely with developers to ensure seamless integration of design elements and maintain design consistency across platforms."
  ]
}


















  // Add more job objects here...
];


const JobAccordion = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="container mt-5">
      <div className="accordion" id="jobAccordion">
        {jobData.map((job, index) => (
          <div className="card mb-2" key={job.id}>
            <div 
              className="card-header bg-white" 
              style={{ cursor: 'pointer' }} 
              onClick={() => toggleAccordion(index)}
            >
              <h5 className="mb-0 d-flex justify-content-between align-items-center">
                <span className="text-primary font-weight-bold">{job.role}</span>
                <span>{activeIndex === index ? '-' : '+'}</span>
              </h5>
            </div>

            {activeIndex === index && (
              <div className="card-body">
                {/* Horizontal line before content as per your request */}
                <hr className="my-3" />
                
                <div className="contents">
                  <b className="pt-2 d-block">Position Summary:</b>
                  <p className="text-muted">{job.summary}</p>

                  {job.requirements && (
                    <div className="py-3">
                      <h6 className="font-weight-bold">Quick Details:</h6>
                      <table className="table table-sm table-bordered mt-2">
                        <tbody>
                          {Object.entries(job.requirements).map(([key, value]) => (
                            <tr key={key}>
                              <td className="text-capitalize font-weight-bold bg-light" style={{width: '30%'}}>{key}</td>
                              <td>: {value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  <b className="pt-2 d-block">Key Responsibilities:</b>
                  <ul className="pl-4 mt-2">
                    {job.responsibilities.map((item, i) => (
                      <li key={i} className="mb-1">{item}</li>
                    ))}
                  </ul>

                  <div className="mt-4 p-3 bg-light border rounded text-center">
                    <a 
                      href="https://api.whatsapp.com/send/?phone=8861723693" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn btn-success font-weight-bold"
                    >
                      <i className="fab fa-whatsapp mr-2"></i> Upload Resume
                    </a>
                    <p className="small mt-2 text-secondary">*Please send your Resume along with a brief Introduction.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobAccordion;