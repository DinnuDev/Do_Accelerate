describe("user data tests",function(){
    before(function(){
        cy.fixture("userData").then(function(data){
            this.data = data;
        });
    });
    it("visit app",function(){
        cy.visit("http://localhost:3000/dashboard");
        
        // cy.get(":nth-child(5) > .row > .fifteen > .angle").click();
        cy.contains("Team Members").should("be.visible");
        cy.get("tbody > :nth-child(n) > :nth-child(2)").contains(this.data[0].Name);
        cy.get("tbody > :nth-child(n) > :nth-child(3)").contains(this.data[0].Designation);
        cy.get("tbody > :nth-child(n) > :nth-child(4)").contains(this.data[0].Role);
        // cy.get(":nth-child(1) > .center > .ui").contains(this.data[0].Img);
        cy.get(":nth-child(n) > .right > .trash").should("be.visible");
        cy.get(":nth-child(5) > .row > .one > .plus").should("be.visible");


    });
});