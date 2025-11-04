// automated_assessment_test.js (fully sanitized demo)
const demoAnswers = Array(100)
  .fill(0)
  .map(() => Math.ceil(Math.random() * 5));

describe("Automated user assessment (sanitized example)", () => {
  beforeEach(() => {
    cy.visit(`${Cypress.env("BASE_URL")}/login`);
  });

  it("logs in and completes the latest pending assessment", () => {
    cy.viewport(1920, 1080);
    cy.get("#email").type(Cypress.env("USER_EMAIL"));
    cy.get("[type='password']").type(Cypress.env("USER_PASSWORD"));
    cy.contains("button", "Login").click();

    // Navigate to Assessments
    cy.contains("Your Assessments").click();

    // Find the latest pending assessment
    cy.get(".assessment-card").each(($card) => {
      const status = $card.find(".status").text().trim();
      if (status === "Pending") {
        cy.wrap($card).contains("Take Assessment").click();
        return false; // break loop
      }
    });

    // Start assessment
    cy.contains("button", "Start Assessment").click();

    // Fill demographic info
    const selectOption = (id, value) => {
      cy.get(`${id} .select-toggle`).click();
      cy.contains(".option-item", value).click();
    };

    selectOption("#gender", "Male");
    selectOption("#age", "26–35");
    selectOption("#country", "Exampleland");
    selectOption("#education", "Bachelor’s");
    selectOption("#position", "Engineer");
    selectOption("#industry", "Technology");
    selectOption("#region", "Asia");

    cy.contains("button", "Continue").click();

    // Answer all questions
    demoAnswers.forEach((ans, index) => {
      cy.get(`input[name="answerOption"][value="${ans}"]`).first().check({ force: true });

      const isLast = index === demoAnswers.length - 1;
      cy.contains("button", isLast ? "Finish Test" : "Next").click();
    });

    // Validate completion
    cy.contains("h1", "Assessment Completed").should("be.visible");
  });
});
