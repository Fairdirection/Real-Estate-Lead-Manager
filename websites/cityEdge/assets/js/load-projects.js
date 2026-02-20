async function loadProjects() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    try {
        const response = await fetch('assets/js/projects.json');
        const projects = await response.json();

        grid.innerHTML = projects.map(project => `
            <div class="group relative overflow-hidden rounded-2xl shadow-lg bg-white">
                <img src="${project.hero_image}"
                    alt="${project.name}"
                    class="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110">
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div class="absolute bottom-0 p-8 text-right w-full">
                    <h3 class="text-2xl font-bold text-white mb-2">${project.name}</h3>
                    <p class="text-gray-300 text-sm mb-4 line-clamp-2">${project.description}</p>
                    <a href="pages/project-details.html?id=${project.id}"
                        class="inline-block border border-white text-white px-6 py-2 rounded-full text-xs hover:bg-white hover:text-navy transition-all">عرض
                        التفاصيل</a>
                </div>
            </div>
        `).join('');

        // Update modal project selector if it exists
        const projectSelect = document.querySelector('select');
        if (projectSelect) {
            projectSelect.innerHTML = projects.map(p => `<option>${p.name}</option>`).join('');
        }

    } catch (error) {
        console.error('Error loading projects:', error);
        grid.innerHTML = '<p class="col-span-full text-center text-gray-500">حدث خطأ أثناء تحميل المشاريع.</p>';
    }
}

document.addEventListener('DOMContentLoaded', loadProjects);
