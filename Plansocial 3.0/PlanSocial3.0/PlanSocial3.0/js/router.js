const Router = {
  navigate: function(){
    const route = location.hash.replace("#","") || "home";
    const render = Templates[route] ? Templates[route]() : "<h2>Página não encontrada</h2>";
    document.getElementById("app").innerHTML = render;
    Components.initAfterRender();
    Validation.attachIfNeeded();
  },
  init: function(){
    window.addEventListener("hashchange", ()=> this.navigate());
    this.navigate();
  }
};
