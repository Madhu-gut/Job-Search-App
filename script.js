const jobsData = [
    { id: 1, title: "Senior Frontend Developer", company: "Tech Corp", location: "Bangalore", salary: "₹15L", type: "full-time" },
    { id: 2, title: "Backend Engineer", company: "Data Systems", location: "Mumbai", salary: "₹18L", type: "full-time" },
    { id: 3, title: "UI Designer", company: "Creative Labs", location: "Pune", salary: "₹10L", type: "full-time" },
    { id: 4, title: "Marketing Manager", company: "Brand Co", location: "Delhi", salary: "₹12L", type: "full-time" },
    { id: 5, title: "Data Analyst", company: "Analytics Inc", location: "Hyderabad", salary: "₹8L", type: "full-time" },
    { id: 6, title: "Content Writer", company: "Media House", location: "Remote", salary: "₹5L", type: "part-time" },
    { id: 7, title: "DevOps Engineer", company: "Cloud Tech", location: "Chennai", salary: "₹16L", type: "full-time" },
    { id: 8, title: "Mobile Developer", company: "App Works", location: "Bangalore", salary: "₹14L", type: "full-time" },
    { id: 9, title: "Python Developer", company: "Tech Solutions", location: "Bangalore", salary: "₹20L", type: "full-time" },
    { id: 10, title: "Full Stack Developer", company: "Web Innovators", location: "Mumbai", salary: "₹22L", type: "full-time" },
    { id: 11, title: "AI Engineer", company: "Future AI", location: "Pune", salary: "₹25L", type: "full-time" },
    { id: 12, title: "Software Tester", company: "Quality Labs", location: "Hyderabad", salary: "₹7L", type: "full-time" },
    { id: 13, title: "Project Manager", company: "Enterprise Solutions", location: "Delhi", salary: "₹18L", type: "full-time" },
    { id: 14, title: "Graphic Designer", company: "Design Studio", location: "Remote", salary: "₹6L", type: "part-time" },
    { id: 15, title: "Data Scientist", company: "ML Corp", location: "Bangalore", salary: "₹24L", type: "full-time" },
    { id: 16, title: "Network Engineer", company: "Net Works", location: "Chennai", salary: "₹11L", type: "full-time" },
    { id: 17, title: "HR Coordinator", company: "People First", location: "Mumbai", salary: "₹8L", type: "full-time" },
    { id: 18, title: "SEO Specialist", company: "Digital Marketing", location: "Pune", salary: "₹5L", type: "part-time" },
    { id: 19, title: "Java Developer", company: "Enterprise Tech", location: "Bangalore", salary: "₹17L", type: "full-time" },
    { id: 20, title: "Cloud Architect", company: "Sky High", location: "Remote", salary: "₹30L", type: "full-time" }
];

const searchBtn = document.getElementById('searchBtn');
const searchKeyword = document.getElementById('searchKeyword');
const searchLocation = document.getElementById('searchLocation');
const jobsList = document.getElementById('jobsList');

let filteredJobs = [...jobsData];

function renderJobs(jobs) {
    if (jobs.length === 0) {
        jobsList.innerHTML = '<p class="empty">No jobs found</p>';
        return;
    }
    
    jobsList.innerHTML = jobs.map(job => `
        <div class="job-card">
            <h3 class="job-title">${job.title}</h3>
            <p class="job-company">${job.company}</p>
            <div class="job-info">
                <span>📍 ${job.location}</span>
                <span>💰 ${job.salary}</span>
                <span class="job-type">${job.type}</span>
            </div>
            <button class="apply-btn" onclick="applyJob(${job.id})">Apply Now</button>
        </div>
    `).join('');
}

function searchJobs() {
    const keyword = searchKeyword.value.toLowerCase();
    const location = searchLocation.value.toLowerCase();

    filteredJobs = jobsData.filter(job => {
        const matchesKeyword = job.title.toLowerCase().includes(keyword) || 
                              job.company.toLowerCase().includes(keyword);
        const matchesLocation = job.location.toLowerCase().includes(location);
        return matchesKeyword && matchesLocation;
    });

    renderJobs(filteredJobs);
}

function applyJob(id) {
    const job = jobsData.find(j => j.id === id);
    alert(`Applied to ${job.title} at ${job.company}!`);
}

searchBtn.addEventListener('click', searchJobs);
searchKeyword.addEventListener('keypress', (e) => { if (e.key === 'Enter') searchJobs(); });
searchLocation.addEventListener('keypress', (e) => { if (e.key === 'Enter') searchJobs(); });

renderJobs(jobsData);
