/// <reference types="cypress" />

// Esconde logs de requisições XHR/Fetch no painel do Cypress
const app = window.top;
if (!app.document.head.querySelector('[data-hide-command-log-request]')) {
  const style = app.document.createElement('style');
  style.innerHTML = '.command-name-request, .command-name-xhr { display: none }';
  style.setAttribute('data-hide-command-log-request', '');
  app.document.head.appendChild(style);
}

//========================================================================================


describe('cabeção da pagina ', () => {
  it('ID: CT- 01 - Botão Fale com um especialista', () => {
    cy.visit('https://blog.idwall.co/')
    cy.contains('span', 'Fale com um especialista!').click({ force: true });
  })
  it('ID: CT- 02 -campo de busca do blog Idwall  ', () =>{
    cy.visit('https://blog.idwall.co/')
    cy.get('.search_submit').first().click({force: true});
    cy.get('input.search_field').first().type('Webinar{enter}', {force: true});
  })

  it('ID: CT- 03 - verificar se todos os link do menu de navegação estão funcionando ', () =>{
    cy.visit('https://blog.idwall.co/')
    cy.get('#menu-1-6286638e').contains('Tecnologia e Inovação').click({ force: true })
    cy.get('#menu-item-161146').contains('Compliance e Fraudes').click({force: true})
    cy.get('#menu-item-161147').contains('Onboarding e Identidade').click({force: true})
    cy.get('#menu-item-161144').contains('Notícias').click({force: true})
  })


  Cypress.on('uncaught:exception', (err, runnable) => {
  // Retornar false impede que o Cypress falhe o teste
  return false
})
})