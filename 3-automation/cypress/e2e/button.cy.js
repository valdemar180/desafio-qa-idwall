describe('ID: CT  09 -  verificar se botão Explore outros conteúdos', () => {
  it('passes', () => {
    cy.visit('https://blog.idwall.co/')
    cy.contains('Explore outros conteúdos').click({force: true})
  })

  it('ID: CT - 09 - verificar se o botão  Scroll to top ', () => {
    cy.visit('https://blog.idwall.co/')
    //Rola a pagina para baixo
    cy.scrollTo('bottom', {duration: 2000} )
    cy.wait(2000)
    cy.get('a.trx_addons_scroll_to_top').click({ force: true })
  })







  //--------------------------------------------------------------------------------------------
  // remover alguns erro e deixa terminal mais limpo
  Cypress.on('uncaught:exception', (err, runnable) => {
  // Retornar false impede que o Cypress falhe o teste
  return false
})

})