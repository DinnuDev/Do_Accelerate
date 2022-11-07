describe("Study Dashboard Test", function () {
    before(function () {
    //   cy.fixture("studyDetails").then(function (data) {
    //     this.data = data;
    //   });
    });
    it("visit app", function () {
      cy.visit("http://localhost:3002/dashboard");
      cy.pause();
      cy.get(":nth-child(2) > :nth-child(1) > .sc-pJurq > .sc-pbIaG > :nth-child(1) > .sc-pRFjI > .ui > .pencil").click();
      cy.pause();
      cy.get(":nth-child(2) > :nth-child(1) > .sc-pJurq > .sc-pbIaG > :nth-child(1) > .overlay > :nth-child(2) > .container > .equal > :nth-child(4) > :nth-child(1) > :nth-child(1) > :nth-child(1) > .sc-fznBMq > .accordion > .title > .padded > :nth-child(3) >").click();
      cy.pause();
      cy.get(":nth-child(2) > :nth-child(1) > .sc-pJurq > .sc-pbIaG > :nth-child(1) > .overlay > :nth-child(2) > .container > .equal > :nth-child(4) > :nth-child(1) > :nth-child(1) > :nth-child(2) > .sc-fznBMq > .accordion > .title > .padded > :nth-child(3) > .angle").click();      
    });
});