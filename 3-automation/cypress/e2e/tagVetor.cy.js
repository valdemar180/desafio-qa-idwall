describe('template spec', () => {
  it('ID:CT - 04 - Guardar títulos em posições separadas do vetor', () => {
    
    cy.visit('https://blog.idwall.co/')

    // 1. Pega todas as tags '<a>' dentro de '<h2>'
    cy.get('h2 a').then(($elementos) => {
      
      // 2. Converte a lista do site em um vetor de verdade e pega o texto de cada um
      const listaDeTitulos = Array.from($elementos, (el) => el.innerText.trim())
      
      // 3. Exibe o total encontrado
      cy.log('Total de títulos encontrados: ' + listaDeTitulos.length)
      
      // 4. Agora cada um está em sua posição correta!
      listaDeTitulos.forEach((titulo, index) => {
        cy.log(`Título [${index}]: ${titulo}`)
      })

      // Exemplo: se quiser ler o primeiro título isolado:
      cy.log('O primeiro título de verdade é: ' + listaDeTitulos[0])
      // Exemplo: se quiser ler o segundo título isolado:
      cy.log('O segundo título de verdade é: ' + listaDeTitulos[1])
    })
      
  })
   Cypress.on('uncaught:exception', (err, runnable) => {
  // Retornar false impede que o Cypress falhe o teste
  return false
})
})
