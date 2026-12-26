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

### Requirement: Runnable system labs
Each flagship case study SHALL let a visitor run the central rule of its system in the browser.

#### Scenario: Running a lab
- **WHEN** a visitor starts a lab
- **THEN** the result comes from the same rule the backend uses, and the page says it is a simulation.

#### Scenario: Reduced motion
- **WHEN** a visitor prefers reduced motion
- **THEN** the lab shows its final result without animation.

#### Scenario: No scripts
- **WHEN** scripts do not run
- **THEN** the question, the answer and the case study link remain readable.

### Requirement: Claims match the code
A project page SHALL only state what its source or a recorded check shows.

#### Scenario: Reading a test figure
- **WHEN** a page shows a number of passing tests
- **THEN** it names the date of the run it came from.

#### Scenario: Reading a demo
- **WHEN** a live link uses sample data
- **THEN** the page says so.

### Requirement: English project titles
A project with a Filipino product name SHALL lead with an English title and show the in-app name.

#### Scenario: Following an old link
- **WHEN** a visitor opens a saved project address
- **THEN** the same project opens.

### Requirement: Recordings of the flagship apps
The home page SHALL show a short recording of each flagship app in its own colors.

#### Scenario: Watching a recording
- **WHEN** a recording comes on screen
- **THEN** it plays without sound, and a button pauses it.

#### Scenario: Reduced motion, data saving or paused animations
- **WHEN** one of these is on
- **THEN** a still picture shows until the visitor presses Play.

#### Scenario: No scripts
- **WHEN** scripts do not run
- **THEN** the still picture, its description and the demo link remain.
