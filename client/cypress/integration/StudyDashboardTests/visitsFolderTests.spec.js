describe("visits folder tests", function () {
  before(function () {
    cy.fixture("visitsFolder").then(function (data) {
      this.data = data;
    });
  });
  it("visit app", function () {
    cy.visit("http://localhost:3000/dashboard");

    cy.get("[data-cy=visits-angle-down]").click();
    
    cy.get("[data-cy=visits-angle-down]").click();

    cy.get("[data-cy=visits-plusicon]").click();

    cy.get(":nth-child(2) > .ui > input").type(this.data.visits[0].epoch);

    cy.get(":nth-child(3) > .ui > input").type(this.data.visits[0].visitName);

    cy.get(":nth-child(4) > .ui > input").type(this.data.visits[0].visitNumber);

    cy.get(":nth-child(5) > .ui > input").type(this.data.visits[0].week);

    cy.get(":nth-child(6) > .ui > input").type(this.data.visits[0].day);

    cy.get(":nth-child(7) > .ui > input").type(this.data.visits[0].folderOID);

    cy.get(":nth-child(8) > .ui > input").type(this.data.visits[0].folderName);

    cy.get(".four > .ui > input").type(this.data.visits[0].folderLevelDynamic);

    cy.get(":nth-child(10) > .ui").click({ force: true });

    cy.get(":nth-child(10) > .ui").click({force: true});

    cy.get(
      '[data-rbd-draggable-id="3"] > :nth-child(11) > [data-cy=pencil]'
    );

    cy.get(":nth-child(2) > .ui > input").type(
      this.data.visits[1].epoch
    );

    cy.get(":nth-child(3) > .ui > input").type(
      this.data.visits[1].visitName
    );

    cy.get(":nth-child(4) > .ui > input").type(
      this.data.visits[1].visitNumber
    );

    cy.get(":nth-child(5) > .ui > input").type(
      this.data.visits[1].week
    );

    cy.get(":nth-child(6) > .ui > input").type(
      this.data.visits[1].day
    );

    cy.get(":nth-child(7) > .ui > input").type(
    "111"
    );

    cy.get(":nth-child(8) > .ui > input").type(
      "Screening 1234"
    );

    cy.get(".four > .ui > input").type(
      this.data.visits[1].folderLevelDynamic
    );

    cy.get(
      ':nth-child(10) > .ui'
    ).click({ force: true });

    cy.get("[data-rbd-draggable-id='djsfjfhui72389613#fw'] > :nth-child(10) > div > .trash").click();

    cy.get(".primary").click();
  });
});
