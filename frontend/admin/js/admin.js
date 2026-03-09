/* ============================================================
   admin/js/admin.js  —  Shared utilities for all admin pages
   ============================================================ */

const API_URL = "http://localhost:5000/api";

/* ─── SIDEBAR ─── */
export function initSidebar() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  const hamburger = document.getElementById("hamburgerBtn");

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      sidebar.classList.toggle("open");
      overlay.classList.toggle("show");
    });
  }
  if (overlay) {
    overlay.addEventListener("click", () => {
      sidebar.classList.remove("open");
      overlay.classList.remove("show");
    });
  }

  // Highlight active nav item based on current page
  const currentPage = window.location.pathname.split("/").pop();
  document.querySelectorAll(".nav-item[data-page]").forEach((item) => {
    if (item.dataset.page === currentPage) item.classList.add("active");
  });
}

/* ─── MODAL ─── */
export function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add("show");
}

export function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove("show");
}

export function initModals() {
  document.querySelectorAll(".modal").forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("show");
    });
  });
  document.querySelectorAll("[data-modal-open]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.modalOpen));
  });
  document.querySelectorAll("[data-modal-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.modalClose));
  });
}

/* ─── TOAST ─── */
export function showToast(message, type = "success") {
  let container = document.getElementById("toastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${type === "success" ? "✓" : "✕"}</span> ${message}`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(20px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

/* ─── API HELPERS ─── */
export async function apiFetch(endpoint, options = {}) {
  const res = await fetch(`${API_URL}${endpoint}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export async function apiGet(endpoint) {
  return apiFetch(endpoint);
}

export async function apiPost(endpoint, body) {
  return apiFetch(endpoint, { method: "POST", body: JSON.stringify(body) });
}

export async function apiPut(endpoint, body) {
  return apiFetch(endpoint, { method: "PUT", body: JSON.stringify(body) });
}

export async function apiDelete(endpoint) {
  return apiFetch(endpoint, { method: "DELETE" });
}

/* ─── INIT ─── */
export function initAdminPage() {
  // Proteksi — redirect ke login kalau belum login
  if (sessionStorage.getItem("adminLoggedIn") !== "true") {
    window.location.href = "login.html";
    return;
  }

  initSidebar();
  initModals();
}
