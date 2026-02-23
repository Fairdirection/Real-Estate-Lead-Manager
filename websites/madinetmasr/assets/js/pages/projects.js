
document.addEventListener("DOMContentLoaded", async function () {
  const projectsGrid = document.getElementById("projectsGrid");
  if (!projectsGrid) return;

  const isPagesDir = window.location.pathname.includes('/pages/');
  const dataPath = isPagesDir ? '../assets/js/data/projects.json' : './assets/js/data/projects.json';
  const imgPathPrefix = isPagesDir ? '../' : './';
  const projectDetailsPathPrefix = isPagesDir ? '' : 'pages/';

  try {
    const response = await fetch(dataPath);
    const projectsData = await response.json();

    function renderProjects() {
      projectsGrid.innerHTML = projectsData
        .map(
          (project) => `
                <div class="project-card">
                    <div class="project-image-wrapper">
                        <div class="project-image" style="background-image: url('${imgPathPrefix}${project.mainImage}')"></div>
                        <div class="project-badge">${project.specs.units.split(' ')[0]}</div>
                    </div>
                    <div class="project-info">
                        <div class="project-category">${project.category === 'residential' ? 'سكني' : 'تجاري'}</div>
                        <h3>${project.name}</h3>
                        <p class="location"><i class="fas fa-map-marker-alt"></i> ${project.location}</p>
                        <p class="description">${project.description}</p>
                        <div class="project-footer">
                            <p class="price">${project.price}</p>
                            <a href="${projectDetailsPathPrefix}project-details.html?id=${project.id}" class="project-details-btn">عرض التفاصيل</a>
                        </div>
                    </div>
                </div>
            `,
        )
        .join("");
    }

    // Initial render
    renderProjects();
  } catch (error) {
    console.error("Error loading projects:", error);
  }
});
