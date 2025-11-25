export function realizarEnvioFormContato () {
      cy.get('a[href="/contact_us"]').click()
      cy.get('[data-qa="name"]').type('Teste Dani')
      cy.get('[data-qa="email"]').type('qa-tester-010203d1@test.com')
      cy.get('[data-qa="subject"]').type('teste com cypress')
      cy.get('[data-qa="message"]').type('mensagem de teste')
      cy.get('input[type="file"][name="upload_file"]').selectFile('cypress/fixtures/example.json')
      cy.get('[data-qa="submit-button"]').click()
      cy.contains('Success! Your details have been submitted successfully.').should('be.visible')
}

export function verificarAssinatura () {
      cy.url().should('contain', 'https://automationexercise.com/')
      cy.contains('.single-widget', 'Subscription')
      cy.get('#susbscribe_email').type('teste1@mail.com.br')
      cy.get('#subscribe').click()
      cy.get('.alert-success').should('be.visible')
      .and('contain', 'You have been successfully subscribed!')
}