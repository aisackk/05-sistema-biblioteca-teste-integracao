const bibliotecaService = require("./biblioteca.service");

// Verificar se o nome do livro está vazio e retornando erro (criarLivro)
test("Verificar se o nome do livro está vazio e retornando erro (criarLivro)", () => {
    const result = bibliotecaService.criarLivro("", "Autor", 2024, "Ficção");
    expect(result).toBe("Erro: Nome é obrigatório!");
});

// Verificar se o autor do livro está vazio e retornando erro (criarLivro)
test("Verificar se o autor do livro está vazio e retornando erro (criarLivro)", () => {
    const result = bibliotecaService.criarLivro("Livro", "", 2024, "Ficção");
    expect(result).toBe("Erro: Autor é obrigatório!");
});

// Verificar se o ano publicação do livro está vazio (criarLivro)
test("Verificar se o ano publicação do livro está vazio (criarLivro)", () => {
    const result = bibliotecaService.criarLivro("Livro", "Autor", "", "Ficção");
    expect(result).toBe("Erro: Ano de publicação é obrigatório!");
});

// Verificar se o livro está sendo criado com sucesso (criarLivro)
test("Verificar se o livro está sendo criado com sucesso (criarLivro)", () => {
    const result = bibliotecaService.criarLivro("Livro Teste", "Autor Teste", 2024, "Aventura");
    expect(result.nome).toBe("Livro Teste");
    expect(result.autor).toBe("Autor Teste");
    expect(result.ano_publicacao).toBe(2024);
    expect(result.categoria).toBe("Aventura");
});

// Verificar se a busca por nome está retornando com sucesso (buscarLivroPorNome)
test("Verificar se a busca por nome está retornando com sucesso (buscarLivroPorNome)", () => {
    bibliotecaService.criarLivro("Livro Busca", "Autor Busca", 2023, "Drama");
    const result = bibliotecaService.buscarLivroPorNome("Livro Busca");
    expect(result.nome).toBe("Livro Busca");
});

// Verificar se o título do livro está vazio e retornando erro (buscarLivroPorNome)
test("Verificar se o título do livro está vazio e retornando erro (buscarLivroPorNome)", () => {
    const result = bibliotecaService.buscarLivroPorNome("");
    expect(result).toBe("Erro: Título é obrigatório para busca");
});

// Verificar se a busca por categoria está retornando com sucesso (buscarLivroPorCategoria)
test("Verificar se a busca por categoria está retornando com sucesso (buscarLivroPorCategoria)", () => {
    bibliotecaService.criarLivro("Livro Categoria", "Autor Cat", 2022, "Suspense");
    const result = bibliotecaService.buscarLivroPorCategoria("Suspense");
    expect(result.categoria).toBe("Suspense");
});

// Verificar se a categoria do livro está vazio e retornando erro (buscarLivroPorCategoria)
test("Verificar se a categoria do livro está vazio e retornando erro (buscarLivroPorCategoria)", () => {
    const result = bibliotecaService.buscarLivroPorCategoria("");
    expect(result).toBe("Erro: Categoria é obrigatória para busca");
});

// Verificar se está retornando os livros criados com sucesso (listarTodosLivros)
test("Verificar se está retornando os livros criados com sucesso (listarLivros)", () => {
    bibliotecaService.criarLivro("Livro Listar", "Autor Listar", 2021, "Romance");
    const livros = bibliotecaService.listarLivros();
    expect(Array.isArray(livros)).toBe(true);
    expect(livros.length).toBeGreaterThan(0);
});
    bibliotecaService.criarLivro("Livro Busca", "Autor Busca", 2023, "Drama");
    const resultado = bibliotecaService.buscarLivroPorNome("Livro Busca");
    expect(resultado.nome).toBe("Livro Busca");
  ;

  test("Verificar se o título do livro está vazio e retornando erro (buscarLivroPorNome)", () => {
    const resultado = bibliotecaService.buscarLivroPorNome("");
    expect(resultado).toBe("Erro: Título é obrigatório para busca");
  });

  test("Verificar se a busca por categoria está retornando com sucesso (buscarLivroPorCategoria)", () => {
    bibliotecaService.criarLivro("Livro Categoria", "Autor Cat", 2022, "Suspense");
    const resultado = bibliotecaService.buscarLivroPorCategoria("Suspense");
    expect(resultado.categoria).toBe("Suspense");
  });

  test("Verificar se a categoria do livro está vazio e retornando erro (buscarLivroPorCategoria)", () => {
    const resultado = bibliotecaService.buscarLivroPorCategoria("");
    expect(resultado).toBe("Erro: Categoria é obrigatória para busca");
  });

  test("Verificar se está retornando os livros criados com sucesso (listarLivros)", () => {
    bibliotecaService.criarLivro("Livro Listar", "Autor Listar", 2021, "Romance");
    const livros = bibliotecaService.listarLivros();
    expect(Array.isArray(livros)).toBe(true);
    expect(livros.length).toBeGreaterThan(0);
  });
;