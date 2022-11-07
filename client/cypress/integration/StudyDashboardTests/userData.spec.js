describe("user data tests", function () {
  before(function () {
    cy.fixture("userData").then(function (data) {
      this.data = data;
    });
  });
  it("visit app", function () {
    cy.visit("http://localhost:3000/dashboard");

    cy.get("[data-cy=users-angle-down]").click();

    cy.get("[data-cy=users-angle-down]").click();

    cy.contains("Team Members").should("be.visible");

    cy.get("[data-cy=username]").contains(this.data[0].Name);

    cy.get("[data-cy=userdesignation]").contains(this.data[0].Designation);

    cy.get("[data-cy=userrole]").contains(this.data[0].Role);

    cy.get("[data-cy=usertrashicon]").should("be.visible");

    cy.get("[data-cy=userplusicon]").should("be.visible");

    cy.get("[data-cy=userfoldericon]").should("be.visible");
  });
});
