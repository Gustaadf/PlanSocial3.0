const Templates = {
  home: function(){
    return `
    <div class="hero-section">
      <h1>Bem-vindo ao PlanSocial</h1>
      <p>Organize, acompanhe e amplifique o impacto dos seus projetos sociais.</p>
    </div>
    <main class="container">
      <section class="col-12">
        <h2>Sobre o PlanSocial</h2>
        <p>O PlanSocial é uma plataforma dedicada a ajudar organizações e indivíduos a gerenciar seus projetos sociais de forma eficiente. Com ferramentas intuitivas, você pode planejar, monitorar e avaliar o impacto das suas iniciativas.</p>
      </section>
      <section class="col-12">
        <h2>Finalidade do projeto</h2>
        <p>PlanSocial é uma plataforma web que permite às ONGs cadastrar voluntários e gerenciar projetos de forma prática e organizada, fortalecendo a colaboração e aumentando o impacto das ações sociais.</p>
      </section>
    </main>
    `;
  },
  projetos: function(){
    return `
    <header class="projetos-header">
      <h1>Projetos Sociais</h1>
      <p>Conheça e acompanhe os projetos apoiados pelo PlanSocial.</p>
    </header>
    <main class="container">
      <div class="card col-6">
        <h2>Projeto Esperança</h2>
        <p>Iniciativa voltada ao apoio de famílias em situação de vulnerabilidade, promovendo capacitação e acesso a recursos básicos.</p>
        <span class="tag">Assistência Social</span>
      </div>
      <div class="card col-6">
        <h2>Projeto Letras Vivas</h2>
        <p>O <strong>Projeto Letras Vivas</strong> tem como objetivo promover o acesso à leitura e à escrita em comunidades com baixo índice de alfabetização e incentivo cultural. A iniciativa reúne voluntários para organizar rodas de leitura, oficinas de escrita criativa e doações de livros.</p>
        <p>Além de estimular o hábito da leitura, o projeto busca despertar o pensamento crítico e dar voz a novos autores locais, fortalecendo a cultura e a identidade da comunidade.</p>
        <span class="tag">Educação</span>
      </div>
    </main>
    `;
  },
  cadastro: function(){
    return `
    <h1>Cadastro de Voluntário</h1>
    <form id="cadastroForm">
      <fieldset>
        <legend>Informações Pessoais</legend>
        <label for="nome">Nome Completo:</label>
        <input type="text" id="nome" name="nome" required minlength="5" placeholder="Digite seu nome completo" />
        <label for="email">E-mail:</label>
        <input type="email" id="email" name="email" required placeholder="exemplo@email.com" />
        <label for="cpf">CPF:</label>
        <input type="text" id="cpf" name="cpf" required placeholder="000.000.000-00" maxlength="14" />
        <label for="telefone">Telefone:</label>
        <input type="text" id="telefone" name="telefone" required placeholder="(00) 00000-0000" maxlength="15" />
        <label for="data_nasc">Data de Nascimento:</label>
        <input type="date" id="data_nasc" name="data_nasc" required />
      </fieldset>
      <fieldset>
        <legend>Endereço</legend>
        <label for="endereco">Endereço:</label>
        <input type="text" id="endereco" name="endereco" required placeholder="Rua, número e complemento" />
        <label for="cep">CEP:</label>
        <input type="text" id="cep" name="cep" required placeholder="00000-000" maxlength="9" />
        <label for="cidade">Cidade:</label>
        <input type="text" id="cidade" name="cidade" required />
        <label for="estado">Estado:</label>
        <input type="text" id="estado" name="estado" required maxlength="2" placeholder="SP" />
      </fieldset>
      <button type="submit">Enviar Cadastro</button>
    </form>
    <div class="voltar-container">
      <a href="#home" class="voltar-btn">← Voltar para a página inicial</a>
    </div>
    <div class="alert sucesso" id="formAlert" style="display:none"></div>
    `;
  },
  menu: function(){
    return `
    <div class="logo">PlanSocial</div>
    <ul class="menu-links">
      <li><a href="#home">Início</a></li>
      <li><a href="#projetos">Projetos</a></li>
        </ul>
      </li>
      <li><a href="#cadastro">Cadastro</a></li>
    </ul>
    <div class="hamburger" id="hamburger">&#9776;</div>
    `;
  }
};
