describe('ID:CT 06 - verificar se todas as imagem esta sendo carregada ', () => {
  it('passes', () => {
    cy.visit('https://blog.idwall.co/')
    cy.get('img').should('be.visible')
    cy.get('img').each(($img, index) => {

  // Pega o link da imagem para exibir no erro se falhar
  const src = $img.attr('src') || 'imagem sem link'

  cy.wrap($img).should('be.visible')
  
  // A mensagem  aparece se o teste falhar
  expect($img[0].naturalWidth, `Erro na imagem [${index}]: ${src}`).to.be.above(0)
})

})
  // remover alguns erro e deixa terminal mais limpo
  Cypress.on('uncaught:exception', (err, runnable) => {
  // Retornar false impede que o Cypress falhe o teste
  return false
})
})