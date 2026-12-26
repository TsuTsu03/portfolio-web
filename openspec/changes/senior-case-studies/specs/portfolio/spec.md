# Portfolio

## ADDED Requirements

### Requirement: Runnable system labs
The home page SHALL let a visitor run the central rule of each flagship system in the browser.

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
