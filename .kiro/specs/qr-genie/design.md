# Design Document

## Overview

QR-Genie is a single-page React application that provides QR code generation and scanning capabilities. The application follows a component-based architecture with two main functional areas: Generator and Scanner. It uses a tab-based navigation system and features a modern glassmorphism UI design. The entire application runs client-side with no backend dependencies.

## Architecture

```mermaid
graph TB
    subgraph "QR-Genie Application"
        App[App Component]
        
        subgraph "UI Layer"
            Nav[Tab Navigation]
            Gen[Generator Component]
            Scan[Scanner Component]
        end
        
        subgraph "Libraries"
            QRLib[qrcode Library]
            Html5QR[html5-qrcode Library]
        end
        
        subgraph "Browser APIs"
            Clipboard[Clipboard API]
            Camera[MediaDevices API]
            Download[Download API]
        end
    end
    
    App --> Nav
    App --> Gen
    App --> Scan
    
    Gen --> QRLib
    Gen --> Clipboard
    Gen --> Download
    
    Scan --> Html5QR
    Scan --> Camera
    Scan --> Clipboard
```

### Data Flow

```mermaid
sequenceDiagram
    participant User
    participant App
    participant Generator
    participant Scanner
    participant QRCode as qrcode lib
    participant Html5QR as html5-qrcode lib
    
    Note over User,Html5QR: QR Generation Flow
    User->>Generator: Enter text/URL
    User->>Generator: Click Generate
    Generator->>QRCode: toDataURL(text)
    QRCode-->>Generator: Base64 Data URL
    Generator-->>User: Display QR Preview
    User->>Generator: Click Download
    Generator-->>User: Trigger PNG Download
    
    Note over User,Html5QR: QR Scanning Flow
    User->>Scanner: Click Start Camera
    Scanner->>Html5QR: getCameras()
    Html5QR-->>Scanner: Camera List
    Scanner->>Html5QR: start(cameraId)
    Html5QR-->>Scanner: Decoded Text
    Scanner-->>User: Display Result
```

## Components and Interfaces

### App Component
The root component managing tab state and rendering the appropriate child component.

```typescript
interface AppState {
  tab: 'generate' | 'scan';
}
```

### Generator Component
Handles QR code generation, preview, and download functionality.

```typescript
interface GeneratorState {
  text: string;           // Input text/URL
  dataUrl: string;        // Generated QR code as base64 data URL
}

interface GeneratorActions {
  generate(): Promise<void>;   // Generate QR from text
  download(): void;            // Download QR as PNG
  copyText(): Promise<void>;   // Copy input to clipboard
  reset(): void;               // Reset to default state
}
```

### Scanner Component
Handles camera-based QR code scanning using html5-qrcode.

```typescript
interface ScannerState {
  scanning: boolean;      // Whether scanner is active
  result: string;         // Decoded QR content
  cameraId: string | null; // Selected camera device ID
}

interface ScannerActions {
  listCameras(): Promise<void>;    // Get available cameras
  startScanner(): Promise<void>;   // Start camera scanning
  stopScanner(): void;             // Stop scanning
  copyResult(): Promise<void>;     // Copy result to clipboard
  clear(): void;                   // Clear result and stop
}
```

## Data Models

### QR Code Configuration
```typescript
interface QRCodeOptions {
  margin: number;    // Default: 1
  width: number;     // Default: 400
}
```

### Scanner Configuration
```typescript
interface ScannerConfig {
  fps: number;       // Default: 10
  qrbox: number;     // Default: 250
}
```

### Camera Device
```typescript
interface CameraDevice {
  id: string;
  label: string;
}
```



## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Valid input produces valid QR data URL

*For any* non-empty, non-whitespace string input, calling the generate function SHALL produce a non-empty data URL string that starts with "data:image/png;base64,".

**Validates: Requirements 1.1, 1.3**

### Property 2: Empty input rejection

*For any* empty string or string composed entirely of whitespace characters, the generate function SHALL not modify the dataUrl state (or should reject/throw).

**Validates: Requirements 1.2**

### Property 3: Reset restores default state

*For any* Generator state (with any text and dataUrl values), calling reset SHALL produce a state where text equals the default value ("https://example.com") and dataUrl is empty.

**Validates: Requirements 1.4**

### Property 4: Copy sends correct text to clipboard

*For any* string in the Generator's text state, calling copyText SHALL invoke the clipboard API with that exact string.

**Validates: Requirements 3.1**

### Property 5: Scanner result storage

*For any* decoded text received from the html5-qrcode callback, the Scanner component SHALL store that exact text in the result state.

**Validates: Requirements 4.2**

### Property 6: URL detection for Open Link button

*For any* scan result string, the "Open Link" button SHALL be enabled/visible if and only if the string starts with "http://" or "https://".

**Validates: Requirements 5.2, 5.3**

### Property 7: Copy result sends correct text to clipboard

*For any* string in the Scanner's result state, calling copyResult SHALL invoke the clipboard API with that exact string.

**Validates: Requirements 5.1**

## Error Handling

### Generator Errors

| Error Condition | Handling Strategy |
|-----------------|-------------------|
| QR generation fails | Display alert with "Failed to generate QR" message |
| Clipboard copy fails | Display alert with "Copy failed" message |
| Empty input on generate | Prevent action, no state change |

### Scanner Errors

| Error Condition | Handling Strategy |
|-----------------|-------------------|
| Camera access denied | Display alert with "Camera start failed" message |
| No cameras available | Log warning, attempt to proceed |
| Scanner stop fails | Log warning, continue cleanup |
| Clipboard copy fails | Display alert with "Copy failed" message |

### Resource Cleanup

- Scanner component SHALL stop and clear the html5-qrcode instance on unmount
- Scanner SHALL release camera resources when stopping or switching tabs

## Testing Strategy

### Testing Framework

- **Unit Testing**: Vitest (compatible with Vite)
- **Property-Based Testing**: fast-check library
- **Component Testing**: React Testing Library

### Unit Tests

Unit tests will cover:
- Tab navigation state changes
- Generator input handling and reset
- Download function anchor element creation
- URL detection logic for Open Link button
- Component rendering with different states

### Property-Based Tests

Property-based tests will verify the correctness properties defined above. Each property test will:
- Run a minimum of 100 iterations
- Use smart generators to produce valid test inputs
- Be tagged with the corresponding property number

**Property Test Annotations Format:**
```javascript
// **Feature: qr-genie, Property {number}: {property_text}**
```

### Test Coverage Goals

| Component | Unit Tests | Property Tests |
|-----------|------------|----------------|
| App | Tab switching | - |
| Generator | Reset, download guard | Properties 1, 2, 3, 4 |
| Scanner | Clear, URL detection | Properties 5, 6, 7 |

### Integration Points

- QR code library integration (qrcode.toDataURL)
- Scanner library integration (html5-qrcode)
- Browser Clipboard API
- Browser download mechanism
