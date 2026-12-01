# Distribution Intelligence
### Salesforce Investment Distribution & Relationship Management Platform

**Version:** 1.0  
**Project type:** Independent, open-source portfolio project  
**Repository:** `distribution-intelligence`  
**Platform:** Salesforce Lightning Experience  
**Development methodology:** AI-assisted software engineering  
**MVP target:** December 6, 2026

---

## 1. Executive Summary

Distribution Intelligence is a Salesforce-native application designed to improve the productivity of investment management distribution teams by consolidating relationship management, investment analytics, strategy discovery and guided sales workflows into a unified Lightning Experience.

The application will demonstrate how Salesforce can serve as a system of action for relationship managers while incorporating analytical data typically maintained in external enterprise data platforms.

The project emphasizes modern UI/UX development, reusable Lightning Web Components, declarative and programmatic interoperability, maintainable architecture and enterprise engineering practices.

All client information and financial figures will be synthetic. The application is industry-inspired and independent of any specific investment management organization.

## 2. Project Objectives

### Business objectives

- Reduce friction in relationship management workflows.
- Consolidate fragmented client information into a unified workspace.
- Improve visibility into assets under management, investment allocations and sales opportunities.
- Streamline client engagement documentation.
- Enable relationship managers to transition directly from analytical insights to actionable workflows.
- Improve consistency and quality of captured sales data.

### Technical objectives

- Demonstrate advanced Lightning Web Component development.
- Establish a reusable and composable component architecture.
- Demonstrate interoperability between Apex, LWC, Lightning Data Service and Salesforce Flow.
- Establish a scalable, extensible data model.
- Demonstrate secure enterprise data access patterns.
- Implement automated testing and source-controlled development.
- Demonstrate responsible AI-assisted software engineering.

## 3. Target Users

| Persona | Responsibilities |
|---|---|
| Relationship Manager | Client engagement, relationship growth and opportunity identification |
| Distribution Specialist | Investment strategy expertise and sales support |
| Distribution Manager | Territory performance and relationship oversight |
| Salesforce Administrator | Application configuration and access management |

The primary MVP persona is the Relationship Manager.

## 4. Functional Requirements

### FR-001 — Custom Lightning Application

Create a dedicated Salesforce Lightning application named Distribution Intelligence.

Navigation shall include:

- Home
- Relationships
- Contacts
- Investment Strategies
- Opportunities
- Tasks
- Reports

The application shall provide consistent navigation and styling using Salesforce Lightning Design System conventions.

### FR-002 — Distribution Dashboard

Provide a centralized homepage displaying relevant territory and relationship metrics.

The dashboard shall include:

- Total assets under management.
- Net flows year-to-date.
- Potential investment allocations.
- Open opportunities.
- Relationships requiring attention.
- Historical AUM trends.
- Upcoming meetings and overdue follow-ups.

Dashboard metrics shall be calculated from underlying records rather than hardcoded into presentation components.

### FR-003 — Relationship 360 Workspace

Provide a consolidated relationship management experience within the Account record page.

The workspace shall display:

- Client profile information.
- Current assets under management.
- Historical AUM trends.
- Net investment flows.
- Existing investment allocations.
- Open opportunities.
- Recent engagement activity.
- Upcoming meetings.
- Actionable relationship insights.

Users shall be able to switch between relevant views without unnecessarily navigating away from the record.

### FR-004 — Investment Strategy Explorer

Provide an interactive catalog of investment strategies.

Users shall be able to:

- Search strategies by name.
- Filter by investment team.
- Filter by asset class.
- View strategy descriptions.
- View available investment vehicles.
- Select one or more strategies.
- Review their selections.
- Initiate a relevant engagement workflow.

Filtering and selection shall use reactive component state.

### FR-005 — Client Engagement Wizard

Implement a guided Salesforce Screen Flow for recording client interactions.

The workflow shall include:

1. Confirm client and contact information.
2. Capture meeting details and notes.
3. Select relevant investment strategies.
4. Capture potential allocation amounts.
5. Specify follow-up actions.
6. Review entered information.
7. Submit and receive confirmation.

Depending on user selections, the workflow shall create or update the appropriate Salesforce activity, opportunity and follow-up records.

The flow shall incorporate a custom Lightning Web Component for strategy selection.

### FR-006 — Contextual Navigation

Users shall be able to navigate between relevant Salesforce records using supported Salesforce navigation APIs.

The application shall avoid unnecessary full-page refreshes and preserve user context where practical.

### FR-007 — Data Freshness Indicators

Analytical information shall display an applicable reporting or refresh date.

The application shall distinguish between operational Salesforce data and externally sourced analytical data.

For the MVP, external analytical data will be simulated using synthetic Salesforce records.

### FR-008 — Workspace Themes

Users shall be able to switch between light and dark themes within custom application workspaces.

### FR-009 — Theme Preference Persistence

User theme preferences shall persist across supported application sessions and navigation.

## 5. Nonfunctional Requirements

| ID | Requirement |
|---|---|
| NFR-001 | Components shall follow Salesforce Lightning Design System conventions. |
| NFR-002 | Components shall support responsive layouts. |
| NFR-003 | Interactive elements shall support keyboard navigation and accessible labeling. |
| NFR-004 | Asynchronous operations shall provide appropriate loading states. |
| NFR-005 | Components shall provide meaningful empty and error states. |
| NFR-006 | Data access shall respect applicable sharing, CRUD and field-level security. |
| NFR-007 | Apex operations shall be designed with governor limits in mind. |
| NFR-008 | Presentation, business logic and data access responsibilities shall be appropriately separated. |
| NFR-009 | Source code and deployable metadata shall be version controlled. |
| NFR-010 | Secrets, credentials and proprietary information shall never be committed to the repository. |
| NFR-011 | Components shall avoid unnecessary server requests and redundant data retrieval. |
| NFR-012 | Significant business logic shall include automated tests. |
| NFR-013 | Custom components shall consume centralized semantic design tokens instead of duplicating presentation values. |

## 6. Solution Architecture

### Presentation layer

- Salesforce Lightning application.
- Lightning record pages.
- Lightning Web Components.
- Salesforce Lightning Design System.
- Screen Flows.
- Standard Salesforce components where appropriate.

### Application layer

- LWC controllers and state management.
- Apex controllers and services.
- Salesforce Flow orchestration.
- Standard Salesforce navigation and record APIs.

### Data access layer

- Lightning Data Service.
- Salesforce UI API.
- Wired Apex.
- Imperative Apex.
- SOQL aggregate queries.

### Data layer

- Standard Salesforce CRM objects.
- Custom investment management objects.
- Synthetic analytical datasets.

### Future integration layer

- External analytical platforms such as Snowflake.
- Governed API integrations.
- Named Credentials and External Credentials.
- Scheduled synchronization or on-demand retrieval.

A live external integration is not required for MVP completion.

## 7. Lightning Web Component Architecture

### Distribution Workspace

- `distributionWorkspace`
  - `metricTile`
  - `aumTrendChart`
  - `priorityRelationshipList`
    - `relationshipCard`
  - `upcomingEngagements`

### Relationship Workspace

- `relationshipWorkspace`
  - `metricTile`
  - `aumTrendChart`
  - `allocationBreakdown`
  - `relationshipTimeline`
    - `timelineItem`
  - `relationshipInsights`

### Investment Strategy Explorer

- `strategyExplorer`
  - `strategyFilters`
  - `strategyCard`
  - `selectionSummary`

### Flow Integration

- `flowStrategySelector`
  - `strategyFilters`
  - `strategyCard`
  - `selectionSummary`

The strategy explorer and flow strategy selector should reuse common presentation components wherever practical.

### Component communication standards

- Parent-to-child communication through public `@api` properties.
- Child-to-parent communication through custom events.
- Shared state managed by the closest appropriate parent component.
- Lightning Message Service used only when communication across independent component trees is justified.
- Flow integration through supported Flow runtime events.
- Public component interfaces documented where appropriate.

## 8. Conceptual Data Model

| Object | Type | Purpose |
|---|---|---|
| Account | Standard | Institutional and advisory client relationships |
| Contact | Standard | Client contacts and decision-makers |
| Opportunity | Standard | Potential investment allocations |
| Task | Standard | Follow-up actions and activities |
| Event | Standard | Client meetings and engagements |
| Investment Team | Custom | Investment management teams |
| Investment Strategy | Custom | Available investment strategies |
| Strategy Vehicle | Custom | Vehicles through which strategies are offered |
| Client Allocation | Custom | Client exposure to an investment strategy or vehicle |
| AUM Snapshot | Custom | Historical asset values and investment flows |

### Core relationships

- Account to Contact: one-to-many.
- Account to Opportunity: one-to-many.
- Investment Team to Investment Strategy: one-to-many.
- Investment Strategy to Strategy Vehicle: one-to-many.
- Account to Client Allocation: one-to-many.
- Strategy Vehicle to Client Allocation: one-to-many.
- Client Allocation to AUM Snapshot: one-to-many.

The final physical schema shall be documented separately.

### Financial data principles

- Assets under management and net investment flows represent distinct metrics.
- Changes in AUM shall not automatically be interpreted as net inflows or outflows.
- Historical financial information shall include applicable reporting dates.
- Potential allocations shall be distinguished from existing invested assets.
- Synthetic financial information shall be clearly identified.

## 9. Engineering Standards

### Apex

- Use descriptive class and method names.
- Declare sharing behavior explicitly.
- Enforce appropriate object and field permissions.
- Separate controllers from substantive business logic where justified.
- Avoid SOQL and DML within loops.
- Use bind variables for user-provided query parameters.
- Use cacheable methods only for eligible read operations.
- Provide meaningful exception handling.
- Test positive, negative and relevant boundary conditions.

### Lightning Web Components

- Prefer standard Lightning base components where suitable.
- Use SLDS styling and design conventions.
- Favor composition over unnecessarily large components.
- Avoid direct manipulation of component-owned state from unrelated components.
- Use immutable state updates where appropriate.
- Avoid embedding business logic directly into presentation markup.
- Implement loading, empty and error states.
- Clean up subscriptions and other external resources when necessary.
- Document reusable component inputs and outputs.

### Salesforce Flow

- Use descriptive element and variable names.
- Separate screen presentation from record operations.
- Include meaningful validation and fault handling.
- Avoid duplicating business logic unnecessarily.
- Define clear inputs and outputs for custom screen components.

### Source control

- Use Git for all source code and deployable metadata.
- Maintain meaningful commit messages.
- Keep changes focused and reviewable.
- Document significant architectural decisions.
- Exclude credentials, authentication files and local environment artifacts.

## 10. AI-Assisted Development Policy

AI development tools may be used to accelerate:

- Metadata generation.
- Code implementation.
- Component styling.
- Test generation.
- Documentation.
- Debugging.
- Refactoring.
- Code review.

The project owner remains responsible for:

- Architectural decisions.
- Business requirements.
- Reviewing generated code.
- Validating functionality.
- Security considerations.
- Testing.
- Understanding and explaining implemented solutions.

Generated code shall not be accepted solely because it compiles or deploys successfully.

AI assistance shall be acknowledged transparently in project documentation.

Any external interview assessment shall remain separate from this independent portfolio project and follow its own applicable rules.

## 11. Testing Strategy

| Testing layer | Scope |
|---|---|
| Apex unit testing | Services, controllers, queries and business logic |
| LWC Jest testing | Rendering, events, filtering, selection and state transitions |
| Flow validation | Successful submission, validation errors and failure paths |
| Integration testing | Data retrieval and record creation across application layers |
| Manual UI testing | Responsiveness, accessibility and complete user journeys |

### Initial quality targets

- At least 85% Apex coverage for project-owned classes as a project quality target.
- Meaningful behavioral tests for the primary interactive LWCs.
- Successful deployment into a clean compatible Salesforce development environment.
- No known critical security or functional defects.
- Repeatable synthetic data initialization.

## 12. Repository Structure

```text
distribution-intelligence/
├── force-app/
│   └── main/default/
│       ├── applications/
│       ├── classes/
│       ├── flexipages/
│       ├── flows/
│       ├── layouts/
│       ├── lwc/
│       ├── objects/
│       ├── permissionsets/
│       └── tabs/
├── data/
│   └── seed/
├── scripts/
│   ├── apex/
│   └── deployment/
├── docs/
│   ├── architecture.md
│   ├── data-model.md
│   ├── requirements.md
│   ├── demo-guide.md
│   ├── screenshots/
│   └── decisions/
├── .github/
│   └── workflows/
├── AGENTS.md
├── README.md
├── LICENSE
├── .gitignore
├── package.json
├── jest.config.js
└── sfdx-project.json
```

## 13. Delivery Roadmap

### Phase 1 — Foundation

- Initialize Salesforce DX project.
- Create GitHub repository.
- Configure Salesforce development environment.
- Establish engineering standards in `AGENTS.md`.
- Implement initial data model.
- Generate synthetic data.
- Create Lightning application and permission sets.

### Phase 2 — User Experience

- Build reusable metric tile components.
- Implement distribution dashboard.
- Implement Relationship 360 workspace.
- Implement historical AUM visualization.
- Implement allocation visualization.
- Implement relationship activity timeline.

### Phase 3 — Interactive Workflows

- Implement Investment Strategy Explorer.
- Implement reactive searching and filtering.
- Implement component selection events.
- Implement Client Engagement Screen Flow.
- Integrate custom LWC into Screen Flow.
- Validate resulting Salesforce records.

### Phase 4 — Quality and Documentation

- Implement Apex unit tests.
- Implement LWC Jest tests.
- Validate security and permission behavior.
- Configure automated quality checks.
- Polish responsive layouts.
- Capture screenshots.
- Complete architecture documentation.
- Record a backup demonstration.

### Phase 5 — Future Enhancements

- Snowflake integration.
- Agentforce relationship briefing.
- Configurable territory analytics.
- Lightning Message Service use cases.
- Advanced reporting and dashboards.
- Configurable strategy eligibility rules.
- Deployment automation.
- Additional accessibility testing.

## 14. MVP Acceptance Criteria

The MVP is complete when:

- A user can open the Distribution Intelligence application.
- The homepage displays metrics derived from synthetic records.
- A user can navigate to a client relationship.
- The relationship workspace displays historical AUM and existing allocations.
- A user can search and filter investment strategies.
- A user can select a strategy through a custom LWC.
- A user can complete a guided engagement workflow.
- The workflow creates appropriate Salesforce records.
- Components demonstrate meaningful reuse and communication.
- The application handles common loading, empty and error scenarios.
- The primary demonstration can be completed in approximately five minutes.
- The project owner can explain the major technical and architectural decisions.

## 15. Demonstration Scenario

A relationship manager is preparing for a meeting with Northstar Wealth Management, a fictional financial advisory organization.

The relationship manager:

1. Opens the distribution dashboard.
2. Reviews territory performance.
3. Identifies Northstar as a priority relationship.
4. Opens the Relationship 360 workspace.
5. Reviews historical AUM and existing investment allocations.
6. Explores relevant investment strategies.
7. Records a potential $15 million investment allocation.
8. Completes a guided client engagement workflow.
9. Confirms that the opportunity and follow-up activity were created.

The demonstration illustrates a complete progression from information discovery to operational action.

## 16. Project Deliverables

- Deployable Salesforce DX source code.
- Custom Lightning application.
- Reusable Lightning Web Component library.
- Client Engagement Screen Flow.
- Custom Salesforce data model.
- Synthetic data initialization scripts.
- Permission sets.
- Automated tests.
- GitHub repository.
- Architecture documentation.
- Deployment instructions.
- Demonstration screenshots and video.

## 17. Definition of Success

Distribution Intelligence shall demonstrate the ability to independently design, develop, test and communicate a Salesforce-native enterprise solution that combines business understanding, modern frontend development, platform automation and maintainable software architecture.

The project shall prioritize meaningful functionality, technical credibility and user experience over unnecessary implementation complexity.
