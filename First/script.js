document.addEventListener('DOMContentLoaded', () => {

    const blogContainer = document.getElementById("blog-container");
    const sections = document.querySelectorAll(".section");
    let allPosts = [];
    let currentPage = 1;
    const postsPerPage = 5;
    const pageNumbersContainer = document.getElementById("page-numbers");

    async function fetchBlogs() {
        if (allPosts.length === 0) {
            try {
                const response = await fetch("https://dummyjson.com/posts");
                const data = await response.json();
                allPosts = data.posts;
                renderBlogs();
            } catch (error) {
                blogContainer.innerHTML = "<p>Failed to load blogs. Try again later.</p>";
                console.error(error);
            }
        } else {
            renderBlogs();
        }
    }

    function renderBlogs() {
        blogContainer.innerHTML = "";
        const start = (currentPage - 1) * postsPerPage;
        const end = start + postsPerPage;
        const blogs = allPosts.slice(start, end);
        blogs.forEach(blog => createBlogCard(blog));
        updatePagination(); // Call a new function to handle pagination
    }

    function createBlogCard(blog) {
        const card = document.createElement("div");
        card.className = "blog-card";
        const title = document.createElement("h3");
        title.textContent = blog.title;
        const content = document.createElement("p");
        content.textContent = blog.body;
        const btn = document.createElement("button");
        btn.textContent = "Read More";
        btn.addEventListener("click", () => {
            if (content.style.display === "block") {
                content.style.display = "none";
                btn.textContent = "Read More";
            } else {
                content.style.display = "block";
                btn.textContent = "Close";
            }
        });
        card.appendChild(title);
        card.appendChild(content);
        card.appendChild(btn);
        blogContainer.appendChild(card);
    }

    // New function to update pagination display
    function updatePagination() {
        const totalPages = Math.ceil(allPosts.length / postsPerPage);
        pageNumbersContainer.innerHTML = `Page ${currentPage} of ${totalPages}`;
        
        // Disable/enable buttons based on current page
        document.getElementById("prev-btn").disabled = currentPage === 1;
        document.getElementById("next-btn").disabled = currentPage === totalPages;
    }

    function showSection(sectionId) {
        sections.forEach(sec => sec.classList.remove("active"));
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add("active");
        }
    }

    document.getElementById("prev-btn")?.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            renderBlogs();
        }
    });

    document.getElementById("next-btn")?.addEventListener("click", () => {
        if (currentPage * postsPerPage < allPosts.length) {
            currentPage++;
            renderBlogs();
        }
    });

    document.getElementById("reload-btn")?.addEventListener("click", () => {
        allPosts = [];
        fetchBlogs();
    });

    const darkModeToggle = document.getElementById("darkModeToggle");
    if (localStorage.getItem("darkMode") === "enabled") {
        document.body.classList.add("dark-mode");
        if (darkModeToggle) darkModeToggle.checked = true;
    }
    darkModeToggle?.addEventListener("change", (e) => {
        document.body.classList.toggle("dark-mode", e.target.checked);
        localStorage.setItem("darkMode", e.target.checked ? "enabled" : "disabled");
    });
    
    document.getElementById("home-link")?.addEventListener("click", (event) => {
        event.preventDefault();
        showSection("home-section");
    });
    
    document.getElementById("blogs-link")?.addEventListener("click", (event) => {
        event.preventDefault();
        showSection("blogs-section");
        fetchBlogs();
    });
    
    document.getElementById("contact-link")?.addEventListener("click", (event) => {
        event.preventDefault();
        showSection("contact-section");
    });

    document.getElementById("explore-btn")?.addEventListener("click", (event) => {
        event.preventDefault();
        showSection("blogs-section");
        fetchBlogs();
    });

    showSection("home-section");
});