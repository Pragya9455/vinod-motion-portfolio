const projectData = {
    jainShikanji: {
        title: "Brand Explainer Ad - Jain Shikanji",
        category: "Explainer Video / Social Media Ad",
        description: "A vibrant, 60-second animated explainer video created to boost online engagement and product clarity for a major FMCG brand.",
        tools: "Adobe After Effects, Illustrator, Premiere Pro",
        result: "Achieved a 45% increase in click-through rate on digital platforms."
    },
    techProduct: {
        title: "Tech Product Launch",
        category: "Social Media Ad / 3D Animation",
        description: "A series of high-impact, 15-second vertical videos for an international tech product launch. Focused on dynamic 3D rendering and kinetic typography.",
        tools: "Blender, After Effects, Photoshop",
        result: "Contributed to a record-breaking launch day sales target."
    },
    logoReel: {
        title: "Logo Animation Reel 2024",
        category: "Brand Identity / Logo Animation",
        description: "A compilation of my best logo animations from the past year, showcasing various styles from minimal and corporate to complex 3D reveals.",
        tools: "After Effects, Blender, Illustrator",
        result: "Featured on a prominent design inspiration blog."
    }
};

const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalCategory = document.getElementById('modalCategory');
const modalDescription = document.getElementById('modalDescription');
const modalTools = document.getElementById('modalTools');
const modalResult = document.getElementById('modalResult');

function openModal(projectId) {
    if (projectData[projectId]) {
        const data = projectData[projectId];
        modalTitle.textContent = data.title;
        modalCategory.textContent = data.category;
        modalDescription.textContent = data.description;
        modalTools.textContent = data.tools;
        modalResult.textContent = data.result;
        modal.classList.remove('hidden');
    }
}

function closeModal() {
    modal.classList.add('hidden');
}

const ctx = document.getElementById('toolkitChart').getContext('2d');
const toolkitChart = new Chart(ctx, {
    type: 'polarArea',
    data: {
        labels: ['Adobe After Effects', 'Adobe Premiere Pro', 'Blender (3D)', 'Adobe Illustrator & Photoshop'],
        datasets: [{
            label: 'Proficiency',
            data: [95, 90, 80, 85],
            backgroundColor: [
                'rgba(0, 169, 255, 0.7)',  
                'rgba(255, 145, 77, 0.7)',
                'rgba(0, 169, 255, 0.5)',
                'rgba(255, 145, 77, 0.5)'
            ],
            borderColor: [
                '#00A9FF',
                '#FF914D',
                '#00A9FF',
                '#FF914D'
            ],
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            r: {
                grid: { color: 'rgba(255, 255, 255, 0.1)' },
                angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                pointLabels: {
                    color: '#FFFFFF',
                    font: {
                        size: 13,
                        family: 'Poppins'
                    }
                },
                ticks: {
                    display: false,
                    backdropColor: 'transparent'
                }
            }
        },
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    color: '#FFFFFF',
                    font: {
                        size: 14,
                        family: 'Poppins'
                    }
                }
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return context.label + ': ' + context.raw + '%';
                    }
                }
            }
        }
    }
});

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.dataset.section === entry.target.id) {
                    link.classList.add('active');
                }
            });
        }
    });
}, { rootMargin: '-30% 0px -70% 0px' }); 

sections.forEach(section => {
    observer.observe(section);
});