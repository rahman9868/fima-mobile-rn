# FIMA - Mobile Attendance App

A React Native mobile application built with Expo using clean architecture principles for tracking attendance.

## Features

- **User Authentication**: Login with username and password
- **Token Management**: Secure storage of access and refresh tokens
- **Clean Architecture**: Separation of concerns with Domain, Data, and Presentation layers
- **Type Safety**: Built with TypeScript
- **Modern UI**: Built with React Native Paper

## Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: React Navigation (Native Stack)
- **Networking**: Axios
- **Storage**: AsyncStorage
- **UI Library**: React Native Paper

## Project Structure

```
fima-mobile/
├── src/
│   ├── domain/              # Business logic layer
│   │   ├── entities/        # Core business objects
│   │   ├── repositories/    # Repository interfaces
│   │   └── usecases/        # Business logic implementations
│   ├── data/                # Data access layer
│   │   ├── datasources/     # API and storage services
│   │   ├── models/          # Data transfer objects
│   │   └── repositories/    # Repository implementations
│   ├── presentation/        # UI layer
│   │   ├── screens/         # Full-screen components
│   │   ├── viewmodels/      # State management
│   │   └── components/      # Reusable UI elements
│   ├── navigation/          # Navigation configuration
│   └── utils/               # Constants and utilities
├── App.tsx                  # Main app entry point
└── package.json
```

## Architecture Layers

### Domain Layer
Contains business rules and use cases, independent of any framework.

- **Entities**: Core business objects (User)
- **Repositories Interfaces**: Abstract contracts for data operations
- **Use Cases**: Business logic implementations

### Data Layer
Handles data operations, API calls, and local storage.

- **Repositories**: Implement repository interfaces
- **Data Sources**: 
  - Remote: API services
  - Local: Storage services
- **Models**: Data transfer objects

### Presentation Layer
Handles UI rendering and user interactions.

- **Screens**: Full-screen components
- **ViewModels**: State management and business logic coordination
- **Components**: Reusable UI elements

## API Integration

### Login API
- **Base URL**: `https://wf.dev.neo-fusion.com/fira-api/`
- **Endpoint**: `oauth/token`
- **Method**: POST
- **Headers**:
  ```
  Authorization: Basic ZmlyYS1hcGktY2xpZW50OnBsZWFzZS1jaGFuZ2UtdGhpcw==
  Content-Type: application/x-www-form-urlencoded
  ```
- **Body Parameters**:
  - `username`: string
  - `password`: string
  - `grant_type`: "password"

### Response Format
```json
{
  "access_token": "string",
  "refresh_token": "string"
}
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Expo CLI

### Installation

1. Navigate to the project directory:
```bash
cd fima-mobile
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on your preferred platform:
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## Usage

1. Launch the app
2. Enter your username and password
3. Tap the "Login" button
4. Upon successful authentication, you'll be redirected to the home screen
5. Tokens are automatically saved to local storage

## Error Handling

The app handles various error scenarios:
- Network errors
- Invalid credentials
- API errors
- Storage errors

Error messages are displayed to the user with auto-dismiss after 5 seconds.

## Development

### Running TypeScript Check
```bash
npx tsc --noEmit
```

### Building for Production
```bash
# iOS
eas build --platform ios

# Android
eas build --platform android
```

## License

This project is proprietary and confidential.
