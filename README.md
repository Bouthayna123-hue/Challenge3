# Task 3: Technical Intervention Management System
The Team: Mr.Robot

## Features

- **Role-Based Access**:
  - **Admin**: Create new interventions, view all tasks, assign technicians.
  - **Technician**: View assigned tasks, update status (To Do -> In Progress -> Done).
- **Kanban-style Lifecycle**: Tasks move through defined states.
- **Persistence**: Data is saved in the browser's `localStorage` (no backend required).
- **Responsive UI**: Built with Tailwind CSS for mobile and desktop.

## Tech Stack

- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Routing**: React Router DOM

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Pull the repository.
2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

1. Start the development server:
   ```bash
   npm run dev in the Terminal.
   ```
2. Open your browser at `http://localhost:5173`.

## Login Credentials (Mock Data)

Select a user from the login screen:

- **Admin User** (Role: Admin)
- **Alice** (Role: Technician)
- **Bob** (Role: Technician)

## Troubleshooting

- **Data not saving?** Ensure your browser allows `localStorage`.
- **Reset Data?** Clear your browser's application storage for this site to reset to default mock data.
