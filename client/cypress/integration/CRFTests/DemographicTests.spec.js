describe("user data tests", function () {
    before(function () {
      cy.fixture("Demographic").then(function (data) {
        this.data = data;
      });
    });
    it("visit app", function () {
      cy.visit("http://localhost:3000/dashboard");
      cy.get(".inverted > .ui").click();
      cy.get("[data-cy=demographics] > .sc-qPlga").click();
      
  
     
    });
  });
  