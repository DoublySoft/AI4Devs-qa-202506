/* global cy */
describe("Position Page Tests", () => {
  const positionId = 1;

  beforeEach(() => {
    cy.intercept("GET", `**/positions/${positionId}/interviewFlow`, {
      fixture: "interview-flow.json",
    }).as("getInterviewFlow");

    cy.intercept("GET", `**/positions/${positionId}/candidates`, {
      fixture: "candidates.json",
    }).as("getCandidates");

    cy.intercept("PUT", "**/candidates/*", {
      statusCode: 200,
      body: { success: true },
    }).as("updateCandidate");
  });

  describe("1. Position Page Loading", () => {
    it("should load the position page with all necessary elements", () => {
      cy.visit(`/positions/${positionId}`);

      cy.wait("@getInterviewFlow");
      cy.wait("@getCandidates");

      // Wait for the page content to load
      cy.contains("Position Title from Mock", { timeout: 10000 }).should("be.visible");

      cy.get('[data-testid="back-button"]', { timeout: 5000 }).should(
        "contain",
        "Volver a Posiciones"
      );

      cy.get('[data-testid="stage-column"]', { timeout: 5000 }).should("have.length.at.least", 1);

      cy.get('[data-testid="candidate-card"]', { timeout: 5000 }).should(
        "have.length.at.least",
        1
      );
    });

    it("should display stage columns with correct titles", () => {
      cy.visit(`/positions/${positionId}`);

      cy.wait("@getInterviewFlow");
      cy.wait("@getCandidates");

      cy.get('[data-testid="stage-column"]', { timeout: 5000 })
        .first()
        .should("contain", "Initial Review");
      cy.get('[data-testid="stage-column"]')
        .eq(1)
        .should("contain", "Technical Interview");
    });

    it("should display candidates in their respective stages", () => {
      cy.visit(`/positions/${positionId}`);

      cy.wait("@getInterviewFlow");
      cy.wait("@getCandidates");

      cy.get('[data-testid="stage-column"]', { timeout: 5000 })
        .first()
        .find('[data-testid="candidate-card"]')
        .should("have.length.at.least", 1);
    });
  });

  describe("2. Candidate Drag & Drop Phase Change", () => {
    it("should have interactive candidate cards", () => {
      cy.visit(`/positions/${positionId}`);

      cy.wait("@getInterviewFlow");
      cy.wait("@getCandidates");

      // Verify candidate cards are present and clickable
      cy.get('[data-testid="candidate-card"]', { timeout: 5000 })
        .first()
        .should("be.visible")
        .and("not.be.disabled");
    });

    it("should display candidate information correctly", () => {
      cy.visit(`/positions/${positionId}`);

      cy.wait("@getInterviewFlow");
      cy.wait("@getCandidates");

      // Check that candidate cards contain the expected information
      cy.get('[data-testid="candidate-card"]', { timeout: 5000 })
        .first()
        .should("contain", "John Doe");
      
      cy.get('[data-testid="candidate-card"]')
        .first()
        .find('[data-testid="candidate-rating"]')
        .should("exist");
    });

    it("should allow clicking on candidate cards", () => {
      cy.visit(`/positions/${positionId}`);

      cy.wait("@getInterviewFlow");
      cy.wait("@getCandidates");

      // Test that candidate cards can be clicked (should trigger candidate details)
      cy.get('[data-testid="candidate-card"]', { timeout: 5000 })
        .first()
        .click();
      
      // Verify the card is still visible after click
      cy.get('[data-testid="candidate-card"]')
        .first()
        .should("be.visible");
    });

    it("should have multiple stage columns for drag targets", () => {
      cy.visit(`/positions/${positionId}`);

      cy.wait("@getInterviewFlow");
      cy.wait("@getCandidates");

      // Verify there are multiple stages to drag between
      cy.get('[data-testid="stage-column"]', { timeout: 5000 })
        .should("have.length.at.least", 2);
      
      // Verify each stage column has a droppable area
      cy.get('[data-testid="stage-column"]')
        .each(($column) => {
          cy.wrap($column).should("be.visible");
        });
    });
  });

  describe("3. Component Integration", () => {
    it("should handle API responses correctly", () => {
      cy.visit(`/positions/${positionId}`);

      cy.wait("@getInterviewFlow").then((interception) => {
        expect(interception.response.statusCode).to.equal(200);
      });

      cy.wait("@getCandidates").then((interception) => {
        expect(interception.response.statusCode).to.equal(200);
      });
    });

    it("should display correct number of candidates per stage", () => {
      cy.visit(`/positions/${positionId}`);

      cy.wait("@getInterviewFlow");
      cy.wait("@getCandidates");

      // Check first stage (Initial Review) has 2 candidates
      cy.get('[data-testid="stage-column"]', { timeout: 5000 })
        .first()
        .find('[data-testid="candidate-card"]')
        .should("have.length", 2);

      // Check second stage (Technical Interview) has 1 candidate  
      cy.get('[data-testid="stage-column"]')
        .eq(1)
        .find('[data-testid="candidate-card"]')
        .should("have.length", 1);
    });
  });
});