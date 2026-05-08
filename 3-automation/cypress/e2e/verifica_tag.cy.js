describe('template spec', () => {
  it('ID:CT - 04 e ID:CT 05 - Validar que as tags redirecionam para páginas válidas', () => {
    cy.visit('https://blog.idwall.co/')

    // 1. Pega todas as tags <h2> ------------------------------------------------
    cy.get('h2 a').then(($elementos) => {

      // converter a lista e colocar no Array ------------------------------------------
      const listaDeTitulos = Array.from($elementos, (el) => el.innerText.trim())

      // colocar títulos em posição correta (Log de conferência) ------------------------
      listaDeTitulos.forEach((titulo, index) => {
        cy.log(`Título [${index}]: ${titulo}`)
      }) // <--- Fechamento do forEach corrigido

      // laço de repetição para verificar todas as tags ---------------------------------------
      for (let i = 0; i < listaDeTitulos.length; i++) {
        cy.visit('https://blog.idwall.co/')
        
        // Clica no título (usando o seletor h2 a para maior precisão)
        cy.contains('h2 a', listaDeTitulos[i]).click()
        
        // Log no console e validação do H1
        console.log('Validando: ' + listaDeTitulos[i]) 
        cy.get('h1').should('have.text', listaDeTitulos[i])
      }
    }) // <--- Fechamento do .then
  }) // <--- Fechamento do it

  // Ignorar erros internos do site para não quebrar o teste
  Cypress.on('uncaught:exception', (err, runnable) => {
    return false
  })
})
