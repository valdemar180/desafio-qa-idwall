# Relatório de Métricas de Execução - [2-execution]

Este documento resume os resultados obtidos após a execução dos casos de teste planejados para a página principal do blog da Idwall.

### 1. Resumo da Execução


| Categoria | Total |
| :--- | :--- |
| **Total de Casos de Teste** | 09 |
| **Passou (Sucesso)** | 08 |
| **Falhou (Defeitos)** | 01 |
| **Taxa de Passagem (Pass Rate)** | **88.8%** |

---

### 2. Tabela Detalhada de Resultados


| ID | Cenário | Status | Observação |
| :--- | :--- | :--- | :--- |
| **CT-01** | Botão Fale com um especialista | ✅ Passou | Redirecionamento funcional. |
| **CT-02** | Campo de busca (webinar) | ✅ Passou | Resultados exibidos corretamente. |
| **CT-03** | Menu de navegação (Categorias) | ✅ Passou | Links validados com sucesso. |
| **CT-04** | Validação de Tags (Erro 404) | ✅ Passou | Todas as tags levaram a páginas válidas. |
| **CT-05** | Tag vs Título do Conteúdo | ✅ Passou | Correspondência de conteúdo validada. |
| **CT-06** | Carregamento de Imagens | ❌ Falhou | **BUG-01**: Imagens quebradas nos cards. |
| **CT-07** | Paginação (Próxima Página) | ✅ Passou | URL e conteúdo atualizados. |
| **CT-08** | Botão Explore outros conteúdos | ✅ Passou | Novos posts carregados na home. |
| **CT-09** | Botão Scroll to top | ✅ Passou | Scroll automático funcional. |

---

### 3. Informações do Ambiente
*   **Data da execução:** 07/05/2026
*   **Navegador utilizado:** Google Chrome (Versão mais recente)
*   **Sistema Operacional:** Windows 11
