# 🚨 Emergency Dispatch Simulation System

> A turn-based emergency response simulation built in **C**, where fire, medical, and police units are dispatched across a configurable map to respond to incidents.

<p align="center">
  <img src="program-runtime-video.gif" alt="Emergency Dispatch Simulation Runtime" width="700">
</p>

## 📖 Overview

The **Emergency Dispatch Simulation System** is a console-based simulation designed to model how emergency response units are assigned and moved toward incidents on a two-dimensional map.

The simulation supports multiple emergency departments, dynamically created incidents, different priority levels, automatic unit dispatching, real-time map visualization, and detailed event logging.

This project was developed as a computer programming project and focuses on applying important C programming concepts such as:

* Modular programming
* Structures and enums
* Arrays and pointers
* File handling
* Dynamic simulation logic
* Input validation
* Multi-file project organization

---

## ✨ Features

### 🚑 Multiple Emergency Services

The simulation supports three types of emergency response units:

* 🔥 **Fire**
* 🏥 **Medical**
* 🚓 **Police**

### 🗺️ Configurable Simulation Map

The map dimensions and department locations are loaded from a configuration file, allowing different simulation environments without modifying the source code.

### 🚨 Incident Management

Users can create incidents with:

* 📍 X and Y coordinates
* 🏷️ Incident type
* ⚡ Priority level: Low, Medium, or High

### 🚒 Smart Unit Dispatching

The system automatically searches for and dispatches the **nearest available unit** required for an incident.

### ⏱️ Turn-Based Simulation

During every turn, the system:

1. Dispatches available emergency units
2. Moves units one step toward their destination
3. Updates incident states
4. Renders the current simulation map

### 📊 Live Status Reports

The user can inspect:

* Active incidents
* Current simulation turn
* Department locations
* Unit positions
* Unit states

### 📝 Event Logging

Important simulation events are recorded, including:

* Simulation start and end
* Incident creation
* Unit dispatching
* Unit arrival
* Incident status changes
* Unit state changes
* Incident completion

---

## 🧠 How the Simulation Works

```text
New Incident
     │
     ▼
Find Required Emergency Units
     │
     ▼
Dispatch Nearest Available Units
     │
     ▼
Units Move Toward Incident
     │
     ▼
All Required Units Arrive
     │
     ▼
Emergency Operation Begins
     │
     ▼
Incident Resolved
     │
     ▼
Units Return to Their Departments
```

---

## 📁 Project Structure

```text
emergency-dispatch-simulation-system/
│
├── main.c                 # Application entry point
├── common.h               # Common definitions and shared constants
│
├── config.c / config.h    # Configuration loading
├── simulation.c / .h      # Main simulation loop and user interaction
├── incident.c / .h        # Incident creation and management
├── unit.c / .h            # Emergency units and movement logic
├── map.c / .h             # Map generation and rendering
├── log.c / .h             # Simulation event logging
├── utils.c / .h           # Utility functions
│
├── sample_config.txt      # Example simulation configuration
├── program-runtime-video.gif # Runtime demonstration
└── README.md              # Project documentation
```

---

## ⚙️ Configuration

The simulation reads its environment from `sample_config.txt`.

Example:

```text
MAP_SIZE 25 20

DEPARTMENT FIRE 4 7 11 2
DEPARTMENT MEDICAL 2 22 6 7
DEPARTMENT POLICE 2 9 15 3
```

The configuration defines the map size and emergency departments with their corresponding unit information.

---

## 🖥️ Simulation Menu

The application provides an interactive menu:

```text
=== SIMULATION MENU ===

1. Enter a new incident
2. Continue simulation
3. Show status report
4. Exit program
```

Users can create new incidents, continue the simulation, monitor the current state of the system, or exit the program.

---

## 🚨 Incident Types & Priorities

### Incident Types

| Type       | Description                        |
| ---------- | ---------------------------------- |
| 🔥 FIRE    | Fire and rescue emergencies        |
| 🏥 MEDICAL | Medical emergencies                |
| 🚓 POLICE  | Police and public safety incidents |

### Priority Levels

| Priority  | Description                                      |
| --------- | ------------------------------------------------ |
| 🟢 LOW    | Requires fewer resources and less response time  |
| 🟡 MEDIUM | Requires additional resources                    |
| 🔴 HIGH   | Requires the highest level of emergency response |

Higher-priority incidents may require multiple emergency services and more time to resolve.

---

## 🚀 Getting Started

### Prerequisites

You need a C compiler installed, such as:

* GCC
* Clang

### Clone the Repository

```bash
git clone https://github.com/Mominyar/emergency-dispatch-simulation-system.git
cd emergency-dispatch-simulation-system
```

### Compile

Using GCC:

```bash
gcc -o emergency_dispatch \
    main.c config.c incident.c log.c map.c \
    simulation.c unit.c utils.c
```

### Run

On Linux/macOS:

```bash
./emergency_dispatch
```

On Windows:

```bash
emergency_dispatch.exe
```

---

## 🗺️ Map Visualization

The simulation displays a grid-based map showing the current positions of departments, emergency units, and active incidents.

The map is updated after every simulation turn, making it easy to follow how units move toward incidents and return to their bases.

---

## 🔄 Unit Lifecycle

Emergency units can move through several states:

```text
WAITING
   │
   ▼
DISPATCHED
   │
   ▼
OPERATING
   │
   ▼
RETURNING
   │
   ▼
WAITING
```

This lifecycle ensures that units are only dispatched when available and become available again after completing their response.

---

## 🛠️ Technologies Used

* **Language:** C
* **Paradigm:** Procedural Programming
* **Interface:** Console / Terminal
* **Configuration:** Text File
* **Logging:** File-based event logging
---

---

<div align="center">

# 🚨 Emergency Dispatch Simulation System

<br>

Built with  **C**

<br>

### 👨‍💻 Mujeeb Mominyar

Computer Engineering · Amirkabir University of Technology

<br>

<a href="https://github.com/mominyar">

<img src="https://img.shields.io/badge/GitHub-mominyar-181717?style=for-the-badge&logo=github">

</a>

<br><br>

<a href="https://github.com/mominyar">
View my GitHub profile →
</a>

</div>
