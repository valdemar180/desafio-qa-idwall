describe('template spec', () => {
  it('ID:CT - 04 -  Validar que as tags redirecionam para páginas válidas', () => {
    cy.visit('https://blog.idwall.co/')
    cy.contains('O que verificar no cadastro de motoristas?').click()
    cy.url().should('include', '/o-que-verificar-no-cadastro-de-motoristas')
    cy.get('h1').should('be.visible') 
  })

  

  Cypress.on('uncaught:exception', (err, runnable) => {
  // Retornar false impede que o Cypress falhe o teste
  return false
})

})