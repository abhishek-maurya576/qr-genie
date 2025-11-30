# Implementation Plan

- [x] 1. Set up project structure and configuration










  - [x] 1.1 Initialize Vite React project with package.json dependencies


    - Create package.json with react, react-dom, qrcode, html5-qrcode dependencies
    - Add vite, tailwindcss, postcss, autoprefixer dev dependencies
    - _Requirements: 7.1, 7.3, 7.4_


  - [x] 1.2 Configure TailwindCSS and PostCSS

    - Create tailwind.config.cjs with content paths and custom colors
    - Create postcss.config.cjs with tailwindcss and autoprefixer plugins
    - _Requirements: 7.2_


  - [x] 1.3 Create index.html and entry point

    - Create index.html with root div and module script
    - Create src/main.jsx with React 18 createRoot
    - _Requirements: 7.1_


  - [x] 1.4 Create base CSS with glassmorphism styles

    - Create src/index.css with Tailwind directives
    - Add glassmorphism card-glass and button-primary classes
    - Add gradient background styling
    - _Requirements: 6.4_

- [x] 2. Implement App component with tab navigation






  - [x] 2.1 Create App component with tab state management

    - Implement useState for tab switching between 'generate' and 'scan'
    - Create header with logo and navigation buttons
    - Render Generator or Scanner based on active tab
    - _Requirements: 6.1, 6.2, 6.3_

  - [x] 2.2 Write unit tests for App component

    - Test default tab is 'generate'
    - Test tab switching updates state correctly
    - _Requirements: 6.1, 6.2, 6.3_

- [x] 3. Implement Generator component





  - [x] 3.1 Create Generator component with input and state


    - Implement text state with default value "https://example.com"
    - Implement dataUrl state for generated QR code
    - Create textarea for text input
    - _Requirements: 1.1_
  - [x] 3.2 Implement QR code generation function

    - Use qrcode.toDataURL with margin:1 and width:400 options
    - Update dataUrl state on successful generation
    - Handle errors with alert
    - _Requirements: 1.1, 1.3, 7.3_
  - [x] 3.3 Write property test for QR generation


    - **Property 1: Valid input produces valid QR data URL**
    - **Validates: Requirements 1.1, 1.3**
  - [x] 3.4 Write property test for empty input rejection

    - **Property 2: Empty input rejection**
    - **Validates: Requirements 1.2**

  - [x] 3.5 Implement download functionality

    - Create download function that creates anchor element
    - Set href to dataUrl and download attribute to "qr-genie.png"
    - Guard against empty dataUrl

    - _Requirements: 2.1, 2.2, 2.3_

  - [x] 3.6 Implement copy and reset functions
    - Create copyText function using navigator.clipboard.writeText
    - Create reset function to restore default state
    - Show alerts for success/failure
    - _Requirements: 3.1, 3.2, 3.3, 1.4_
  - [x] 3.7 Write property test for reset function

    - **Property 3: Reset restores default state**
    - **Validates: Requirements 1.4**

  - [x] 3.8 Write property test for copy function

    - **Property 4: Copy sends correct text to clipboard**

    - **Validates: Requirements 3.1**
  - [x] 3.9 Create Generator UI layout
    - Build two-column grid layout
    - Add Generate, Copy, Reset buttons
    - Add QR preview area with conditional rendering
    - Add Download PNG and Direct Download buttons
    - _Requirements: 6.5_

- [x] 4. Checkpoint - Ensure all tests pass






  - Ensure all tests pass, ask the user if questions arise.

- [x] 5. Implement Scanner component




  - [x] 5.1 Create Scanner component with state management

    - Implement scanning, result, and cameraId state
    - Create ref for html5-qrcode instance
    - _Requirements: 4.1_

  - [x] 5.2 Implement camera listing and scanner initialization

    - Create listCameras function using Html5Qrcode.getCameras()
    - Create startScanner function to initialize and start scanning
    - Configure fps:10 and qrbox:250

    - _Requirements: 4.1, 7.4_

  - [x] 5.3 Implement scan success callback

    - Store decoded text in result state
    - Stop scanner after successful scan
    - _Requirements: 4.2_
  - [x] 5.4 Write property test for scanner result storage



    - **Property 5: Scanner result storage**

    - **Validates: Requirements 4.2**

  - [x] 5.5 Implement stop and cleanup functions
    - Create stopScanner function to stop camera and clear resources
    - Add cleanup on component unmount using useEffect
    - Handle errors gracefully
    - _Requirements: 4.3, 4.5_
  - [x] 5.6 Implement result interaction functions
    - Create copyResult function for clipboard
    - Implement URL detection for Open Link button (starts with "http")
    - _Requirements: 5.1, 5.2, 5.3_
  - [x] 5.7 Write property test for URL detection
    - **Property 6: URL detection for Open Link button**
    - **Validates: Requirements 5.2, 5.3**
  - [x] 5.8 Write property test for copy result function
    - **Property 7: Copy result sends correct text to clipboard**
    - **Validates: Requirements 5.1**
  - [x] 5.9 Create Scanner UI layout

    - Build two-column grid layout
    - Add scanner container div with id "html5qr-app"
    - Add Start Camera, Stop, Clear buttons
    - Add result display area with Copy and Open Link buttons
    - _Requirements: 6.5_

- [x] 6. Final Checkpoint - Ensure all tests pass





  - Ensure all tests pass, ask the user if questions arise.
