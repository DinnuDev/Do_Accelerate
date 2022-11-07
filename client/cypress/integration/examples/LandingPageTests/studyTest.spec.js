describe("Studies test", function () {

  before(function () {
    cy.fixture("study").then(function (data) {
      this.data = data;
    });
  });

  it("visit app", function () {
    cy.visit("http://localhost:3000/");
    cy.pause();
    cy.contains("Studies").should("be.visible");
    cy.get(
      ":nth-child(1) > .fluid > .content > .meta > div > .sc-fzoXzr"
    ).contains(this.data[0].StudyStatus);
    // cy.get(":nth-child(1) > .fluid > .content > .meta > div > .sc-fzoXzr").contains(this.data[0].Id)
    cy.get(
      ":nth-child(n) > .fluid > .content > .description > .sc-fzqNqU > div > .sc-fzqNJr"
    ).contains(this.data[0].Description);
    cy.get(".sc-fzoXWK > div > .sc-fzoyAV").contains(this.data[1].TasksPending);
    cy.get(".sc-fzpmMD > div > .sc-fzoyAV").contains(
      this.data[1].TasksCompleted
    );
    cy.get(".sc-fznWOq > div > .sc-fzoyAV").contains(this.data[2].Date);

    cy.get(":nth-child(2) > .fluid > .content > .small > .comment").should(
      "be.visible"
    );
    cy.get(":nth-child(2) > .fluid > .content > .small > .comment").should(
      "be.visible"
    );
    cy.get(".sc-fzoyAV > .blue").should("be.visible");
    //cy.get(":nth-child(1) > .fluid > .content > .sc-fzolEj > .ui").contains(this.data[1].Progress)
    cy.get(".button").should("have.text", "New Study");
    cy.get(".button").click();
    cy.get(".close").click();

    //study dashboard page
    cy.visit("http://localhost:3000/dashboard");

    cy.get('[alt="Warning"]').click();
    cy.get(".visible > .sc-fzozJi > .delete").click();
    cy.get('[alt="Information"]').click();
    cy.get(".visible > .sc-fzozJi > .delete").click();
  });
});
