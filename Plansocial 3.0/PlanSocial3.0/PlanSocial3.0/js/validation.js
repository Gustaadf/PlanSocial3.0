const Validation = {
  attachIfNeeded: function(){
    const form = document.getElementById("cadastroForm");
    if(!form) return;
    this.applyMasks();
    form.addEventListener("submit", (e)=>{
      e.preventDefault();
      const errors = this.validateForm();
      const alertBox = document.getElementById("formAlert");
      if(errors.length){
        alertBox.style.display = "block";
        alertBox.className = "alert erro";
        alertBox.textContent = errors[0];
        Components.showToast(errors[0]);
        return;
      }
      alertBox.style.display = "block";
      alertBox.className = "alert sucesso";
      alertBox.textContent = "Cadastro realizado com sucesso!";
      Components.showToast("Cadastro enviado com sucesso!");
      form.reset();
    });
  },
  applyMasks: function(){
    const cpf = document.getElementById("cpf");
    const tel = document.getElementById("telefone");
    const cep = document.getElementById("cep");
    if(cpf) cpf.addEventListener("input", ()=>{ let v=cpf.value.replace(/\D/g,""); if(v.length<=11){ v=v.replace(/(\d{3})(\d)/,"$1.$2"); v=v.replace(/(\d{3})(\d)/,"$1.$2"); v=v.replace(/(\d{3})(\d{1,2})$/,"$1-$2"); } cpf.value=v; });
    if(tel) tel.addEventListener("input", ()=>{ let v=tel.value.replace(/\D/g,""); v=v.replace(/^(\d{2})(\d)/g,"($1) $2"); v=v.replace(/(\d{5})(\d{4})$/,"$1-$2"); tel.value=v; });
    if(cep) cep.addEventListener("input", ()=>{ let v=cep.value.replace(/\D/g,""); v=v.replace(/^(\d{5})(\d)/,"$1-$2"); cep.value=v; });
  },
  validateForm: function(){
    const errors = [];
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const cpf = document.getElementById("cpf").value.replace(/\D/g,"");
    const telefone = document.getElementById("telefone").value.replace(/\D/g,"");
    const data = document.getElementById("data_nasc").value;
    const endereco = document.getElementById("endereco").value.trim();
    const cep = document.getElementById("cep").value.replace(/\D/g,"");
    const cidade = document.getElementById("cidade").value.trim();
    const estado = document.getElementById("estado").value.trim();
    if(nome.length<5) errors.push("Nome muito curto");
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("E-mail inválido");
    if(!/^\d{11}$/.test(cpf)) errors.push("CPF inválido");
    if(!/^\d{10,11}$/.test(telefone)) errors.push("Telefone inválido");
    if(!data) errors.push("Data de nascimento é obrigatória");
    if(endereco.length<5) errors.push("Endereço inválido");
    if(!/^\d{8}$/.test(cep)) errors.push("CEP inválido");
    if(cidade.length<2) errors.push("Cidade inválida");
    if(!/^[A-Za-z]{2}$/.test(estado)) errors.push("Estado inválido");
    return errors;
  }
};
