describe('Horse Racing App', () => {
  it('should generate horses and program successfully', () => {
    cy.visit('http://localhost:5174')
    cy.contains('Generate Horses').click()
    cy.contains('Generate Program').click()
    cy.contains('Program').should('exist')
  })

  it('starts the race and records results', () => {
    cy.visit('http://localhost:5174')
    cy.contains('Generate Horses').click()
    cy.contains('Generate Program').click()
    
    cy.contains('Start', { timeout: 10000 }).should('not.be.disabled').click()
    cy.wait(3000)
    cy.contains('Results').should('exist')
  })
})
