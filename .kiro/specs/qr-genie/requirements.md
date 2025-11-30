# Requirements Document

## Introduction

QR-Genie is a React-based micro tool that provides QR code generation and scanning capabilities with a modern glassmorphism UI. The application runs entirely client-side with no backend required, offering instant, private, and beautiful QR code operations. Built with Vite, React, TailwindCSS, and leverages `qrcode` for generation and `html5-qrcode` for camera-based scanning.

## Glossary

- **QR-Genie**: The React application providing QR code generation and scanning functionality
- **QR Code**: A two-dimensional barcode that stores data in a machine-readable format
- **Glassmorphism**: A UI design style featuring frosted-glass effects with blur, transparency, and subtle borders
- **Generator**: The component responsible for creating QR codes from text/URL input
- **Scanner**: The component responsible for reading QR codes using device camera
- **Data URL**: A base64-encoded representation of the QR code image

## Requirements

### Requirement 1

**User Story:** As a user, I want to generate QR codes from text or URLs, so that I can share information in a scannable format.

#### Acceptance Criteria

1. WHEN a user enters text or URL in the input field and clicks the Generate button, THEN the QR-Genie SHALL create a QR code image and display it in the preview area
2. WHEN a user attempts to generate a QR code with empty input, THEN the QR-Genie SHALL prevent generation and maintain the current state
3. WHEN a QR code is successfully generated, THEN the QR-Genie SHALL display the QR code as a 400x400 pixel image with margin of 1
4. WHEN a user clicks the Reset button, THEN the QR-Genie SHALL clear the input field to default value and remove the generated QR code preview

### Requirement 2

**User Story:** As a user, I want to download generated QR codes as PNG files, so that I can save and share them offline.

#### Acceptance Criteria

1. WHEN a user clicks the Download PNG button after generating a QR code, THEN the QR-Genie SHALL trigger a file download with filename "qr-genie.png"
2. WHEN no QR code has been generated, THEN the QR-Genie SHALL disable or prevent the download action
3. WHEN a user clicks the Direct Download link, THEN the QR-Genie SHALL provide an alternative download method using anchor element

### Requirement 3

**User Story:** As a user, I want to copy the input text to clipboard, so that I can easily paste it elsewhere.

#### Acceptance Criteria

1. WHEN a user clicks the Copy button in the Generator, THEN the QR-Genie SHALL copy the current input text to the system clipboard
2. WHEN the copy operation succeeds, THEN the QR-Genie SHALL display a confirmation alert to the user
3. WHEN the copy operation fails, THEN the QR-Genie SHALL display an error alert to the user

### Requirement 4

**User Story:** As a user, I want to scan QR codes using my device camera, so that I can read QR code content without a separate app.

#### Acceptance Criteria

1. WHEN a user clicks the Start Camera button, THEN the QR-Genie SHALL request camera access and initialize the html5-qrcode scanner
2. WHEN the scanner successfully reads a QR code, THEN the QR-Genie SHALL display the decoded text in the result area and stop scanning
3. WHEN a user clicks the Stop button while scanning, THEN the QR-Genie SHALL stop the camera and release resources
4. WHEN camera access is denied or fails, THEN the QR-Genie SHALL display an error alert to the user
5. WHEN a user clicks the Clear button, THEN the QR-Genie SHALL clear the scan result and stop any active scanning

### Requirement 5

**User Story:** As a user, I want to interact with scanned QR code results, so that I can use the decoded information.

#### Acceptance Criteria

1. WHEN a scan result is displayed, THEN the QR-Genie SHALL allow the user to copy the result to clipboard
2. WHEN the scan result is a valid URL starting with "http", THEN the QR-Genie SHALL display an "Open Link" button that opens the URL in a new tab
3. WHEN the scan result is not a valid URL, THEN the QR-Genie SHALL hide or disable the "Open Link" button

### Requirement 6

**User Story:** As a user, I want a modern glassmorphism UI with tab navigation, so that I can easily switch between generating and scanning modes.

#### Acceptance Criteria

1. WHEN the application loads, THEN the QR-Genie SHALL display the Generator tab as the default active view
2. WHEN a user clicks the Generate tab, THEN the QR-Genie SHALL display the Generator component
3. WHEN a user clicks the Scan tab, THEN the QR-Genie SHALL display the Scanner component
4. WHEN displaying any view, THEN the QR-Genie SHALL apply glassmorphism styling with blur effects, transparency, and subtle borders
5. WHEN viewed on different screen sizes, THEN the QR-Genie SHALL provide a responsive layout using grid system

### Requirement 7

**User Story:** As a developer, I want the application to use specific technologies, so that it remains lightweight and maintainable.

#### Acceptance Criteria

1. WHEN building the application, THEN the QR-Genie SHALL use Vite as the build tool with React 18
2. WHEN styling components, THEN the QR-Genie SHALL use TailwindCSS for all styling
3. WHEN generating QR codes, THEN the QR-Genie SHALL use the `qrcode` library
4. WHEN scanning QR codes, THEN the QR-Genie SHALL use the `html5-qrcode` library
5. WHEN running, THEN the QR-Genie SHALL operate entirely client-side with no backend dependencies
