describe("Study Details Test", function () {
  before(function () {
    cy.fixture("studyDetails").then(function (data) {
      this.data = data;
    });
  });
  it("visit app", function () {
    cy.visit("http://localhost:3000/dashboard");

    cy.contains("Study Dashboard").should("be.visible");

    cy.contains("Study Details").should("be.visible");

    cy.get(":nth-child(3) > :nth-child(1) > .StudyValue").contains(
      this.data.project_code
    );
    cy.get(":nth-child(2) > .right > .StudyValueRight").contains(
      this.data.study_indication
    );

    cy.get(":nth-child(3) > .right > .StudyValueRight").contains(
      this.data.study_phase
    );

    cy.get(":nth-child(3) > .right > .StudyValueRight");

    cy.get(".sc-oTbqq > .angle").click();

    cy.get(".sc-oTbqq > .angle").click();

    cy.get(".compact > .ui").click();

    cy.get("[alt='Information']").click();

    cy.get(".animating > .ui > .delete").click();

    cy.get("[alt='Warning']").click();

    cy.get(".visible > .ui > .delete").click();

    cy.get(".right > .pencil").click();

    cy.get(":nth-child(1) > .required > .ui > input").type("aaaa");

    cy.get(":nth-child(4) > .required > .ui > input").type("aaaa");

    cy.get(":nth-child(2) > :nth-child(1) > .field > .ui > input").type("aaaa");

    cy.get(":nth-child(2) > :nth-child(4) > .field > .ui > input").type("aaaa");

    cy.get("[style='padding-bottom: 0px;'] > .six > .field > .ui > input").type("aaaa");

    cy.get("[data-cy=radio1]").click();

    cy.get("[data-cy=radio2]").click();

    cy.get("[data-cy=date]").click();
  });
});
