describe('ID: CT – 07 - verificar se todos os links da Paginação esta redirecionando corretamente', () => {
  it('passes', () => {

    cy.visit('https://blog.idwall.co/')
   

    for(let i = 2; i < 8; i ++){
      
      cy.get('.next.page-numbers').click({force: true})
      cy.url().should('include', i)
    }


  })
   // remover alguns erro e deixa terminal mais limpo
  Cypress.on('uncaught:exception', (err, runnable) => {
  // Retornar false impede que o Cypress falhe o teste
  return false
})
})