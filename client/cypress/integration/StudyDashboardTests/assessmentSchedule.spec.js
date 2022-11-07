describe("Assessment Schedule", function () {
  it("visit app", function () {
    cy.visit("http://localhost:3000/dashboard");

    cy.get("[data-cy=assessment-angle]").click();

    cy.get("[data-cy=assessment-angle]").click();

    cy.get("[data-cy=assessment-pencil]").click();

    cy.get("[data-cy=assessment-arrowright]").click();

    cy.get("[data-cy=assessment-arrowright]").click();

    cy.get("[data-cy=assessment-arrowleft]").click();

    cy.get("[data-cy=assessment-arrowleft]").click();

    cy.get("[data-cy=assessment-fullscreen]").click();

    cy.get("[data-cy=assessment-fullscreen]").click();
  });
});
