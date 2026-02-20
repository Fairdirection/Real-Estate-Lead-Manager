async function initProjectDetails() {
    const params = new URLSearchParams(window.location.search);
    const projectId = params.get('id');

    if (!projectId) {
        document.getElementById('errorState').classList.remove('hidden');
        return;
    }

    try {
        const response = await fetch('../assets/js/projects.json');
        const projects = await response.json();
        const project = projects.find(p => p.id === projectId);

        if (!project) {
            document.getElementById('errorState').classList.remove('hidden');
            return;
        }

        // Fill Content
        document.title = `${project.name} | City Edge`;
        document.getElementById('projectName').innerText = project.name;
        document.getElementById('projectLocation').innerText = project.location;
        document.getElementById('projectDescription').innerHTML = `<p>${project.description}</p>`;
        document.getElementById('projectHeroImage').src = project.hero_image;
        document.getElementById('ctaTitle').innerText = `هل أنت مهتم بامتلاك وحدة في ${project.name}؟`;
        document.getElementById('modalSub').innerText = `سنتواصل معك بخصوص ${project.name}`;

        // Fill Stats
        const statsContainer = document.getElementById('projectStats');
        statsContainer.innerHTML = project.stats.map(stat => `
            <div class="p-8 bg-gray-50 rounded-2xl">
                <h3 class="text-gold text-4xl font-bold mb-2">${stat.value}</h3>
                <p class="text-navy font-semibold">${stat.label}</p>
            </div>
        `).join('');

        // Fill Gallery
        const galleryContainer = document.getElementById('projectGallery');
        if (project.gallery && project.gallery.length > 0) {
            galleryContainer.innerHTML = project.gallery.map(img => `
                <div class="overflow-hidden rounded-xl h-64">
                    <img src="${img}" class="w-full h-full object-cover hover:scale-110 transition-transform duration-500">
                </div>
            `).join('');
        }

        document.getElementById('projectContent').classList.remove('hidden');

    } catch (error) {
        console.error('Error loading project:', error);
        document.getElementById('errorState').classList.remove('hidden');
    }
}

document.addEventListener('DOMContentLoaded', initProjectDetails);
