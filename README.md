# Snapmark - Screenshot App

A desktop screenshot capture and annotation application built with **Electron, React, TypeScript and Vite**.

Snapmark allows users to capture their entire screen or individual screens and application windows, crop and edit screenshots, add annotations, and save or copy the final images.

## Features

### Screen Capture

- **Screen and Window Selection:** Select from available screens and application windows.
- **Multiple Screen Support:** Choose the display or window you want to capture.
- **Entire Screen Capture:** Capture the complete selected screen.
- **Refresh Sources:** Refresh the list of available screens and windows.

### Screenshot Management

- **Screenshot Preview:** Preview captured screenshots before saving.
- **Crop Screenshot:** Select a specific region and crop the captured image.
- **Reset Crop:** Restore the original screenshot after cropping.
- **Save Screenshot:** Save screenshots to your local system.
- **Copy Screenshot:** Copy the original screenshot to the clipboard.

### Screenshot Annotation

- **Rectangle Tool:** Draw outline rectangles to highlight specific areas.
- **Arrow Tool:** Add arrows to point to important elements.
- **Text Tool:** Add text annotations to screenshots.
- **Undo:** Reverse the most recent annotation action.
- **Redo:** Restore a previously undone annotation action.
- **Clear Annotations:** Remove annotations from the editor.
- **Export Annotated Screenshot:** Export and save screenshots with annotations.
- **Copy Annotated Screenshot:** Copy the final annotated image to the clipboard.

## Application Screenshots

### Screen and Window Selection

![Screen and Window Selection](./src/assets/screenshots/screen-selection.png)

### Screenshot Preview

![Screenshot Preview](./src/assets/screenshots/screenshot-preview.png)

### Screenshot Crop

![Screenshot Crop](./src/assets/screenshots/screenshot-crop-tool.png)

### Screenshot Annotation Editor

![Screenshot Annotation Editor](./src/assets/screenshots/screenshot-editor.png)

### Annotated Screenshot Output

![Annotated Screenshot Output](./src/assets/screenshots/screenshot-output.png)

## Tech Stack

| Technology       | Purpose                               |
| ---------------- | ------------------------------------- |
| Electron         | Desktop application framework         |
| React            | User interface                        |
| TypeScript       | Static typing                         |
| Vite             | Development server and renderer build |
| Tailwind CSS     | UI styling                            |
| Oxlint           | Code linting                          |
| Electron Builder | Windows application packaging         |

## Architecture

The application follows Electron's multi-process architecture.

### Main Process

Responsible for application lifecycle, native desktop functionality, screen source access and native operations.

### Preload Script

Provides a controlled bridge between the Electron main process and renderer process.

### Renderer Process

The React application handles the user interface, screen selection, screenshot preview, cropping and annotation interactions.

### Inter-Process Communication (IPC)

IPC enables the renderer to request approved desktop functionality from the main process.

## Supported Platform

- Windows 10
- Windows 11

## Prerequisites

Before setting up the project locally, make sure you have:

- Node.js (compatible with the project's dependencies).
- npm.
- Git.
- Windows 10 or Windows 11 for running and testing the desktop application.

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/MayureshGavai/snapmark-screenshot-app.git
```

### 2. Navigate to the project directory

```bash
cd snapmark-screenshot-app
```

### 3. Install dependencies

```bash
npm install
```

## Development

Start the application in development mode:

```bash
npm run dev
```

This starts the Vite development server and launches the Electron application.

## Available Scripts

| Command                  | Description                                                           |
| ------------------------ | --------------------------------------------------------------------- |
| `npm run dev`            | Starts Vite and Electron development processes.                       |
| `npm run electron:dev`   | Compiles Electron TypeScript and starts Electron in development mode. |
| `npm run lint`           | Runs Oxlint to check code quality.                                    |
| `npm run build:electron` | Compiles Electron TypeScript files.                                   |
| `npm run build:renderer` | Builds the React renderer application.                                |
| `npm run build`          | Builds both Electron and renderer applications.                       |
| `npm run preview`        | Runs the Vite production preview server.                              |
| `npm run dist:win`       | Builds and packages the Windows application using Electron Builder.   |

## Production Build

### Build the application

```bash
npm run build
```

### Generate the Windows installer

```bash
npm run dist:win
```

The generated installer and packaging files are placed in the configured `release` directory.

## Download and Installation

Download the latest stable release from
[GitHub Releases](https://github.com/MayureshGavai/snapmark-screenshot-app/releases).

1. Download the Windows `.exe` installer.
2. Run the installer.
3. Follow the installation instructions.
4. Launch Snapmark from the Start Menu or desktop shortcut.

## Release Information

| Version | Description                                                                                                               |
| ------- | ------------------------------------------------------------------------------------------------------------------------- |
| v1.0.0  | Initial stable release featuring screen capture, cropping, screenshot management, annotation tools and clipboard support. |

Visit the GitHub Releases page for downloadable versions and release notes.
