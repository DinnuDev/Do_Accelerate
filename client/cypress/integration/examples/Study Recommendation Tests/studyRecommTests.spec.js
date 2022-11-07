describe("Studies test", function () {
    before(function () {
      cy.fixture("studyRecommendation").then(function (data) {
        this.data = data;
      });
    });
  
    it("visit app", function () {
      cy.visit("http://localhost:3000/study-recommendation");
  
      cy.get(
        ":nth-child(2) > :nth-child(1) > :nth-child(1) > .row > :nth-child(1)"
      ).should("be.visible");
  
      cy.get(
        ":nth-child(n) > .big > .title > .ui > :nth-child(1) > :nth-child(2) > :nth-child(1) > .sc-fznJRM"
      ).contains(this.data[0].cid);
  
      cy.get(
        ":nth-child(n) > .big > .title > .ui > :nth-child(1) > :nth-child(3) > :nth-child(1) > .sc-fzqARJ"
      ).contains(this.data[0].phase);
  
      cy.get(
        ":nth-child(11) > .big > .title > .ui > :nth-child(1) > :nth-child(3) > :nth-child(1) > .sc-fzqARJ"
      ).contains(this.data[4].phase);
  
      cy.get(
        ":nth-child(3) > .big > .title > .ui > :nth-child(1) > :nth-child(3) > :nth-child(1) > .sc-fzqARJ"
      ).contains(this.data[0].impactList);
  
      cy.get(
        ":nth-child(10) > .big > .title > .ui > :nth-child(1) > :nth-child(4) > :nth-child(2) > :nth-child(1) > .sc-fznWqX"
      ).contains(this.data[1].indication);
  
      cy.get(
        ":nth-child(n) > .big > .content > .ui > .three > .seven > :nth-child(2) > :nth-child(1) > .sc-fznWqX"
      ).contains(this.data[0].title);
  
      cy.get(
        ":nth-child(3) > .big > .title > .ui > :nth-child(1) > :nth-child(5) > :nth-child(2) > :nth-child(1) > .sc-fznWqX"
      ).contains(this.data[0].studyType);
  
      cy.get(
        ":nth-child(4) > .big > .title > .ui > :nth-child(1) > :nth-child(5) > :nth-child(2) > :nth-child(1) > .sc-fznWqX"
      ).contains(this.data[1].studyType);
  
      cy.get(
        ":nth-child(5) > .big > .title > .ui > :nth-child(1) > :nth-child(5) > :nth-child(2) > :nth-child(1) > .sc-fznWqX"
      ).contains(this.data[2].studyType);
  
      cy.get(
        ":nth-child(n) > .big > .title > .ui > :nth-child(1) > :nth-child(5) > :nth-child(2) > :nth-child(1) > .sc-fznWqX"
      ).contains(this.data[0].studyType);
  
      //ToDo for FPFV test case
      // cy.get(":nth-child(3) > .big > .content > .ui > .three > :nth-child(1) > :nth-child(2) > :nth-child(1) > .sc-fznWqX"
      // ).contains(this.data[4].fpfv);
  
      cy.get(
        ":nth-child(3) > .big > .content > .ui > .three > :nth-child(3) > :nth-child(1) > :nth-child(2) > :nth-child(1) > .sc-fznWqX"
      ).contains(this.data[4].lplv);

      cy.get(":nth-child(3) > .big > .title > .ui > :nth-child(1) > .chevron").click();

      cy.get(":nth-child(3) > .big > .title > .ui > :nth-child(1) > .chevron").click();
 
      cy.get(":nth-child(3) > .big > .title > .ui > :nth-child(1) > .one > .add").click();
 
      cy.get(":nth-child(5) > .big > .title > .ui > :nth-child(1) > .one > .add").click();
 
      cy.get(":nth-child(6) > .big > .title > .ui > :nth-child(1) > .one > .add").click();
 
      cy.get(":nth-child(5) > .small > .title > .ui > .row > .dropdown").click();
 
      cy.get(":nth-child(6) > .small > .title > .ui > .row > .dropdown").click();
    });
  });
  