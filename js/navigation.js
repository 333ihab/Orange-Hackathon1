(function () {
  const validRoutes = ["dashboard", "profile", "orientation", "majors", "reviews", "roadmap"];

  function getRoute() {
    const route = window.location.hash.replace("#/", "").replace("#", "");
    return validRoutes.includes(route) ? route : "dashboard";
  }

  function navigate(route, updateHash = true) {
    if (!validRoutes.includes(route)) route = "dashboard";
    if (updateHash) window.location.hash = "/" + route;
    document.querySelectorAll(".nav-item").forEach((item) => {
      item.classList.toggle("active", item.dataset.route === route);
    });
    closeMobileSidebar();
    if (typeof window.renderPage === "function") window.renderPage(route);
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar")?.classList.remove("open");
    document.getElementById("sidebarOverlay")?.classList.remove("open");
    document.getElementById("menuButton")?.setAttribute("aria-expanded", "false");
  }

  window.Navigation = { getRoute, navigate, closeMobileSidebar };

  document.addEventListener("click", (event) => {
    const routeTarget = event.target.closest("[data-route]");
    if (routeTarget) {
      event.preventDefault();
      navigate(routeTarget.dataset.route);
    }
  });

  const menuButton = document.getElementById("menuButton");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");

  menuButton?.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("open");
    overlay.classList.toggle("open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  overlay?.addEventListener("click", closeMobileSidebar);

  window.addEventListener("hashchange", () => navigate(getRoute(), false));
})();
