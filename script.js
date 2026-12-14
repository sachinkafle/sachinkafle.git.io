const experience = [
  {date:"JUNE 2026 — PRESENT",role:"Full-time Lecturer",org:"The British College",text:"Teaching graduate and undergraduate modules in Ethics and Governance in AI and Data Science, Applications of AI in Data Science, Professional Practices in Data Science, and Data Visualisation. Designing teaching materials and practical activities, preparing assessments, and marking student work in line with Keele University academic standards and quality assurance requirements."},
  {date:"FEB 2025 — DEC 2025",role:"AI Engineer",org:"Jobins JP",text:"Developed a customer-facing chatbot for client and therapist interactions and integrated a video-generation model to create dynamic provider bios. Led the AI team and automated massage booking workflows using CrewAI agents. Increased throughput from 15 to 60 queries per hour and reduced API workload by 30 requests per second through the agentic booking flow. Also worked on Kafka-based LLM extraction for 100,000 jobs per day and Celery/Kafka consumers for scraped-data enrichment."},
  {date:"SEP 2023 — FEB 2024",role:"Machine Learning Engineer",org:"The Partnership Law Firm (Golden Goat)",text:"Implemented OCR on thousands of scanned legal documents, extracting matter numbers, client names and property addresses using NER. Built RAG-based LLMs to resolve legal enquiries. Technologies included fine-tuned Microsoft LayoutLM, PySpark, MongoDB, Azure Data Factory and Databricks."},
  {date:"DEC 2021 — MAR 2023",role:"Computer Vision Researcher",org:"Varosa Technology",text:"Trained custom Keras-OCR for multilingual and handwritten documents, converting scans into searchable text. Used NLP and vision-language models to detect key entities and auto-fill forms with summaries. Technologies included AWS Textract, OpenCV, Transformers, CNNs and LSTMs."},
  {date:"DEC 2019 — FEB 2022",role:"Lecturer and Supervisor",org:"Tribhuvan University and Herald College",text:"Taught Programming with Python, Machine Learning, AI and Big Data. Served as a visiting lecturer and supervised more than 10 bachelor’s theses in computer vision (pose estimation, object detection and deepfake detection) and NLP."},
  {date:"SEP 2019 — DEC 2020",role:"Big Data Engineer / ML Engineer",org:"Perceive Now",text:"Implemented AWS OpenSearch to locate 3 TB of ORCID, USPTO and Crossref data. Improved database search speed fourfold using Python, AWS Lambda and MongoDB caching. Built similarity checks and user-history-based summarisation and collaborative recommendations."},
  {date:"2019 — PRESENT",role:"Instructor",org:"Udemy",text:"Premium instructor teaching technology topics across AI, machine learning, software development, ethical hacking and programming languages including Python, Java and C."}
];
const publications = [
 {type:"BOOK",category:"Book",year:"",title:"Learning Python by Building Games",venue:"Packt Publishing · ISBN 9781789802986",note:"Reviewer: Prof. Dr. Subarna Shakya and Jose Angel Munoz."},
 {type:"CONFERENCE",category:"Conference",year:"2025",title:"Fatigue Detection Based On Facial Behaviour For Online Class Using Subsampled Multi-Task Cascaded CNN",venue:"IEEE International Conference on Information, Science, and Communication Technologies (IEEE ICISCT 2025)"},
 {type:"PREPRINT",category:"Preprint",year:"2025",title:"Can LLM detect deepfakes? A multi-modal analysis using state-of-the-art language models",venue:"Preprint · July 2025",link:"https://doi.org/10.13140/RG.2.2.14153.25447",linkLabel:"View DOI"},
 {type:"JOURNAL",category:"Journal",year:"2025",title:"Comparative Analysis of Parametric, Semi-Parametric and Non-Parametric Methods on Real-Estate Data of the Kathmandu Valley",venue:"IJRAMT, vol. 6, no. 1, pp. 40–43 · January 2025"},
 {type:"PREPRINT",category:"Preprint",year:"2025",title:"Metropolis Hasting and Choleski Approach: A case of Simulating Bivariate Normal Distribution",venue:"TechRxiv · April 18, 2025"},
 {type:"JOURNAL",category:"Journal",year:"2019",title:"Vehicle Monitoring System using Internet of Things in Nepal",venue:"IJRET, vol. 6, issue 9 · September 2019 · S.N. 120"}
];
const timeline = document.querySelector("#timeline");
timeline.innerHTML = experience.map((item,i)=>`<article class="timeline-item reveal"><div class="timeline-date">${item.date}</div><div class="timeline-body"><h3>${item.role}</h3><div class="timeline-org">${item.org}</div><p>${item.text}</p></div></article>`).join("");

const categories = ["All","Book","Conference","Journal","Preprint"];
const filters = document.querySelector("#publicationFilters");
const grid = document.querySelector("#publicationGrid");
function renderFilters(active="All"){
  filters.innerHTML = categories.map(c=>`<button class="filter-button ${c===active?"active":""}" data-filter="${c}">${c}</button>`).join("");
  filters.querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>renderPublications(btn.dataset.filter)));
}
function renderPublications(category="All"){
  const shown = publications.filter(p=>category==="All"||p.category===category);
  grid.innerHTML = shown.map(p=>`<article class="publication-card reveal"><span class="publication-type">${p.type}${p.year?" · "+p.year:""}</span><h3>${p.title}</h3><p>${p.venue}${p.note?"<br>"+p.note:""}</p><div class="publication-foot"><span>${p.category}</span>${p.link?`<a href="${p.link}" target="_blank" rel="noopener noreferrer">${p.linkLabel} ↗</a>`:"<span>Publication record</span>"}</div></article>`).join("");
  document.querySelector("#resultCount").textContent=`${shown.length} item${shown.length===1?"":"s"}`;
  renderFilters(category); observeReveals();
}
renderPublications();
document.querySelector("#year").textContent=new Date().getFullYear();

const themeToggle=document.querySelector("#themeToggle");
const themeIcon=document.querySelector("#themeIcon");
const savedTheme=localStorage.getItem("sk-theme");
if(savedTheme==="dark"){document.documentElement.dataset.theme="dark";themeIcon.textContent="☾";}
themeToggle.addEventListener("click",()=>{
 const dark=document.documentElement.dataset.theme!=="dark";
 document.documentElement.dataset.theme=dark?"dark":"";
 themeIcon.textContent=dark?"☾":"☼";
 localStorage.setItem("sk-theme",dark?"dark":"light");
});
const menuToggle=document.querySelector("#menuToggle"), nav=document.querySelector("#nav");
menuToggle.addEventListener("click",()=>{
 const open=nav.classList.toggle("open");
 menuToggle.setAttribute("aria-expanded",String(open));
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));

let revealObserver;
function observeReveals(){
 if(!("IntersectionObserver" in window)){document.querySelectorAll(".reveal").forEach(el=>el.classList.add("visible"));return;}
 if(revealObserver) revealObserver.disconnect();
 revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add("visible");revealObserver.unobserve(entry.target);}
 }),{threshold:.08});
 document.querySelectorAll(".reveal:not(.visible)").forEach(el=>revealObserver.observe(el));
}
document.querySelectorAll(".section-heading,.about-card,.project-card,.teaching-panel,.contact-links a").forEach(el=>el.classList.add("reveal"));
observeReveals();
