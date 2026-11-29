const INFO = {
  name:  "Nguyễn Thị Kiều My",                   
  email: "nmy56358@gmail.com",                   
  phone: "0792407786",                    
  link:  "github.com/ttqqmymy",                    
  dashboardImage: "Sales_Dashboard_mockup",           
};
document.querySelectorAll("[data-f]").forEach(e => { const v = INFO[e.dataset.f]; if (v) e.textContent = v; });
if (INFO.name) document.title = INFO.name + " · " + document.title.split("·").pop().trim();
const d = document.getElementById("dash");
if (d && (INFO.dashboardImage || INFO.dashboardLink)) {
  d.removeAttribute("class"); d.style.marginTop = "10px"; d.innerHTML = "";
  if (INFO.dashboardImage) { const i = document.createElement("img"); i.src = INFO.dashboardImage; i.alt = "Dashboard"; i.className = "dsh"; d.appendChild(i); }
  if (INFO.dashboardLink) { const a = document.createElement("a"); a.href = INFO.dashboardLink; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Mở dashboard tương tác"; a.style.cssText = "display:inline-block;margin-top:10px;font-weight:700;color:#1F3A5F"; d.appendChild(a); }
}
