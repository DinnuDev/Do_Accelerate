describe("Study Dashboard Test", function () {
  before(function () {
    cy.fixture("studyDetails").then(function (data) {
      this.data = data;
    });
  });
  it("visit app", function () {
    cy.visit("http://localhost:3000/dashboard");

    cy.pause();

    cy.contains("Study Dashboard").should("be.visible");

    cy.contains("Study Details").should("be.visible");

    cy.get(":nth-child(3) > :nth-child(1) > .StudyValue").contains(
      this.data.studyCode
    );
    cy.get(":nth-child(2) > .right > .StudyValueRight").contains(
      this.data.studyIndication
    );

    cy.get(":nth-child(3) > .right > .StudyValueRight").contains(
      this.data.studyPhase
    );

    cy.get(":nth-child(3) > .right > .StudyValueRight");

    cy.get(".sc-fznYue");

    cy.get(".sc-fzonjX > .angle").click();

    cy.get(".compact > .ui").click();

    cy.get("[alt='Information']").click();

    cy.get(".visible > .sc-pANHa > .delete").click();

    cy.get("[alt='Warning']").click();

    cy.get(".visible > .sc-pANHa > .delete").click();

    cy.get(".right > .pencil").click();

    cy.get(".three > .ui").click();

    cy.get(
      ":nth-child(5) > :nth-child(1) > :nth-child(1) > .field > .ui > input"
    ).click();
  });
});
