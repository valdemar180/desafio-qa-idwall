# Registro de Defeitos - [2-execution]

Este documento detalha os problemas encontrados durante a execução dos testes manuais e automatizados no blog da Idwall.


| ID Bug | Título do Defeito | Gravidade | Prioridade | Status |
| :--- | :--- | :--- | :--- | :--- |
| **BUG-01** | Falha no carregamento de imagens (assets) nos cards | Média | Alta | Aberto |

---

### Detalhamento do BUG-01

*   **ID do Caso de Teste Relacionado:** CT-06
*   **Gravidade:** Média (Afeta a experiência do usuário e a integridade visual da marca).
*   **Prioridade:** Alta.
*   **Descrição:** Ao navegar pela página inicial, especificamente na seção "Bibliotecas e webinar", algumas imagens dos cards de posts não carregam, exibindo apenas um espaço em branco e o ícone de imagem quebrada.
*   **Passos para Reproduzir:**
    1. Acessar o blog: `https://idwall.co`.
    2. Realizar o scroll até a seção **"Bibliotecas e webinar"**.
    3. Observar o carregamento das imagens de capa dos posts.
*   **Resultado Esperado:** Todas as imagens devem carregar 100% após a finalização do carregamento da página.
*   **Resultado Atual:** Algumas imagens apresentam erro de carregamento. O console do desenvolvedor/Cypress indica erro **HTTP 404 (Not Found)** para os links dos assets.
*   **Evidência:** 
    *(Ver imagem `bug-01-evidencia.png` na pasta de evidências)*