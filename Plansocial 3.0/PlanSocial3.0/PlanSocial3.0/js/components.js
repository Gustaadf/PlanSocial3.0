const Components = {
  renderMenu: function(){
    const menu = document.getElementById("main-menu");
    menu.innerHTML = Templates.menu();
    this.hamburger = document.getElementById("hamburger");
    this.menuLinks = menu.querySelector(".menu-links");
    this.hamburger.addEventListener("click", ()=>{ this.menuLinks.style.display = this.menuLinks.style.display==="flex" ? "none" : "flex"; });
    const subs = menu.querySelectorAll(".dropdown");
    subs.forEach(s=>{ s.addEventListener("mouseenter", ()=>{ const ul=s.querySelector(".submenu"); if(ul) ul.style.display="block"; }); s.addEventListener("mouseleave", ()=>{ const ul=s.querySelector(".submenu"); if(ul) ul.style.display="none"; }); });
  },
  initAfterRender: function(){
    this.renderMenu();
  },
  showToast: function(msg){
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.style.display = "block";
    setTimeout(()=>{ toast.style.display = "none"; }, 3000);
  }
};
