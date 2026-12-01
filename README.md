# Snapmark — Screenshot Capture

Snapmark is a desktop screenshot capture and annotation application built with **Electron, React, TypeScript, and Vite**.

Snapmark provides a quick screenshot capture workflow inspired by modern snipping tools. Capture a selected screen region or the entire screen, edit screenshots using a powerful annotation editor, and export the final image by copying it to the clipboard or downloading it locally.

Version 2.0.0 introduces a redesigned capture experience, global keyboard shortcuts, a dedicated landing page, an upgraded screenshot editor, advanced annotation customization, and system tray integration.

## Features

### 1. Landing Page

- **Dedicated Landing Page:** Access the main Snapmark interface.
- **Capture Screen:** Start the screenshot capture workflow directly from the landing page.
- **Capture Instructions:** View instructions for starting and using screenshot capture.
- **Global Shortcut:** Start capturing screenshots using `Ctrl + Shift + S`.

### 2. Screen Capture

- **Region Selection:** Freely select a rectangular area of the screen using the cursor.
- **Resizable Selection:** Adjust the selected region before capturing.
- **Full Screen Capture:** Capture the entire screen.
- **Capture Toolbar:** Switch between Selection and Screen capture modes.
- **Capture Confirmation:** Confirm the selected region or screen to open the screenshot directly in the editor.

### 3. Screenshot Editor

Snapmark provides a dedicated screenshot editor with tools for selecting, cropping, highlighting, and annotating screenshots.

- **New Screenshot:** Start a new screenshot capture.
- **Select Tool:** Select and reposition annotations.
- **Crop Tool:** Select a screenshot region and apply or cancel the crop operation.
- **Pen Tool:** Draw freely on screenshots.
- **Highlighter Tool:** Highlight important areas.
- **Arrow Tool:** Point to specific elements.
- **Rectangle Tool:** Draw rectangular shapes around important content.
- **Circle Tool:** Highlight areas using circular shapes.
- **Text Tool:** Add text annotations.
- **Eraser Tool:** Remove annotations.
- **Undo and Redo:** Reverse or restore annotation actions.

### 4. Annotation Customization

Customize annotations to make screenshots clearer and more informative.

**General Annotation Features**

- Select colors from the available color palette.
- Move annotations using the Select tool.
- Resize supported annotations.

**Pen and Highlighter**

- Choose annotation colors from the available palette.

**Arrow**

- Customize annotation color.
- Reposition and resize the arrow using the Select tool.

**Rectangle and Circle**

- Choose outline or filled mode.
- Select colors for the shape.
- Adjust border size.
- Reposition and resize shapes.

**Text**

- Customize text color.
- Enable bold text.
- Adjust text size.
- Reposition text annotations.

### 5. Screenshot Export

- **Copy Screenshot:** Copy the final screenshot to the clipboard.
- **Download Screenshot:** Export the final screenshot locally in PNG format.

### 6. System Tray Integration

Snapmark remains accessible from the Windows system tray after its main window is closed.

The system tray context menu provides:

- **Open Snapmark:** Reopen the Snapmark landing page.
- **Capture Screenshot:** Start screenshot capture using `Ctrl + Shift + S`.
- **Quit Snapmark:** Completely exit the application.

### 7. Keyboard Shortcuts

| Shortcut           | Action                                                        |
| ------------------ | ------------------------------------------------------------- |
| `Ctrl + Shift + S` | Start screenshot capture                                      |
| `Ctrl + Z`         | Undo annotation                                               |
| `Ctrl + Shift + Z` | Redo annotation                                               |
| `Delete`           | Delete selected annotation                                    |
| `Backspace`        | Delete selected annotation                                    |
| `Esc`              | Deselect the current annotation and switch to the Select tool |

## Application Screenshots

### Landing Page

![Snapmark Landing Page](./src/assets/screenshots/landing-page.png)

### Capture Toolbar — Selection Mode

![Capture Selection](./src/assets/screenshots/capture-tool-rectangle.png)

### Capture Toolbar — Screen Mode

![Full Screen Capture](./src/assets/screenshots/capture-tool-screen.png)

### Screenshot Editor

![Screenshot Editor](./src/assets/screenshots/editor.png)

### Annotation Customization

![Annotation Customization](./src/assets/screenshots/annotation-customization.png)

### Annotated Screenshot Output

![Annotated Screenshot](./src/assets/screenshots/output.png)

### System Tray Integration

![Snapmark System Tray](./src/assets/screenshots/system-tray.png)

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

Responsible for application lifecycle, native desktop functionality, screen capture operations, global shortcuts, and system tray integration.

### Preload Script

Provides a controlled bridge between the Electron main process and renderer process.

### Renderer Process

The React application handles the landing page, capture interface, screenshot editor, annotation tools, and user interactions.

### Inter-Process Communication (IPC)

IPC enables the renderer to request approved desktop functionality from the main process.

## Supported Platforms

- Windows 10
- Windows 11

## Prerequisites

Before setting up the project locally, make sure you have:

- Node.js compatible with the project's dependencies.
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

Download the latest stable Windows release from the [Snapmark GitHub Releases](https://github.com/MayureshGavai/snapmark-screenshot-app/releases) page.

1. Download the Windows `.exe` installer.
2. Run the installer.
3. Follow the installation instructions.
4. Launch Snapmark from the Start Menu or desktop shortcut.

## Release Information

| Version | Description                                                                                                                                                                               |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| v1.0.0  | Initial stable release featuring screen capture, cropping, screenshot management, and annotation tools.                                                                                   |
| v2.0.0  | Redesigned screenshot capture workflow, global keyboard shortcuts, dedicated landing page, upgraded annotation editor, annotation customization, PNG export, and system tray integration. |

For downloadable versions and detailed release notes, visit the [GitHub Releases](https://github.com/MayureshGavai/snapmark-screenshot-app/releases) page.
