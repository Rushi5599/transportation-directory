document.addEventListener("DOMContentLoaded", () => {
  // Sidebar menu
  const menuHTML = `
    <div class="logo-container">
      <img src="truck logo.png" alt="Rolex Logo" />
      <h1>Rolex Transportation Pvt Ltd</h1>
    </div>

    <a href="#" class="post-btn"><i class="fas fa-plus"></i> ➕Post</a>

    <ul class="menu">
      <li><a href="home.html">🏠<i class="fas fa-home"></i> Home</a></li>
      <li><a href="my-loads.html">📦<i class="fas fa-box"></i> My Loads</a></li>
      <li><a href="my-lorries.html">🚚<i class="fas fa-truck"></i> My Lorries</a></li>
      <li><a href="marketplace.html">🛒<i class="fas fa-store"></i> Marketplace</a></li>
      <li><a href="transport-directory.html">📖<i class="fas fa-address-book"></i> Transport Directory</a></li>

      <li>
        <input type="checkbox" id="services-toggle" class="toggle-submenu">
        <label for="services-toggle">
          🛠️ Services
          <span class="arrow">▶</span>
        </label>
        <ul class="submenu">
          <li><a href="#">✅ Cargo Insurance</a></li>
          <li><a href="#">📡 GPS Tracking</a></li>
          <li><a href="#">🔧 Maintenance</a></li>
        </ul>
      </li>

      <li><a href="meet-vahak.html">🤝<i class="fas fa-users"></i> Meet Vahak</a></li>
      <li><a href="resources.html">📚 <i class="fas fa-book"></i> Resources</a></li>
      <li><a href="upgrade.html">⬆️<i class="fas fa-star"></i> Upgrade Membership</a></li>
    </ul>
  `;
  document.querySelector(".left").innerHTML = menuHTML;

  // Submenu that shows on right when Post is clicked
  const postSubmenu = document.createElement("div");
  postSubmenu.className = "post-submenu hidden";
  postSubmenu.innerHTML = `
    <ul>
      <li><a href="create-post.html">➕  Post a load </a></li>
      <li><a href="manage-posts.html">➕ Attach a lorry</a></li>
    </ul>
  `;
  document.querySelector(".right").appendChild(postSubmenu);

  // Toggle logic
  document.addEventListener("click", (e) => {
    const isPostBtn = e.target.closest(".post-btn");
    const isInsideSubmenu = e.target.closest(".post-submenu");

    if (isPostBtn) {
      e.preventDefault(); // prevent navigation
      postSubmenu.classList.toggle("hidden");
    } else if (!isInsideSubmenu) {
      postSubmenu.classList.add("hidden");
    }
  });
});
