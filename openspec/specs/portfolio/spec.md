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

### Requirement: Playful pixel interactions
The home page SHALL offer pixel interactions that never block reading, navigation or contact.

#### Scenario: Picking a project
- **WHEN** a visitor on a wide screen points at a project or moves through the list with the arrow keys
- **THEN** the large preview shows that project in its original colors.

#### Scenario: Playing Snake
- **WHEN** a visitor starts Snake
- **THEN** the game reads keys only while it has focus, pauses when focus leaves, and Escape returns focus to the button that opened it.

#### Scenario: Pausing motion
- **WHEN** a visitor pauses the animations or prefers reduced motion
- **THEN** looping animations stop and all content stays available.
