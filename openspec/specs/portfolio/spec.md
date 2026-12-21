# Portfolio

## Requirements

### Requirement: Monochrome identity
The portfolio SHALL present an original pixel identity across all page templates.

#### Scenario: Visiting on a phone
- **WHEN** a visitor opens the site at 320 CSS pixels
- **THEN** navigation, work and contact fit without horizontal page scrolling.

#### Scenario: Browsing work
- **WHEN** a visitor selects a category
- **THEN** matching case studies remain reachable and the result count updates.
- **AND** without scripts all case studies remain visible.

#### Scenario: Choosing a theme
- **WHEN** a visitor changes theme and opens a case study
- **THEN** the choice persists when storage is available.
