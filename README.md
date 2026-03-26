# 🤖 Auto Attend Online Class Workflow

![Automation](https://img.shields.io/badge/Automation-n8n-1A237E) ![Node.js](https://img.shields.io/badge/Node.js-18+-00695C) ![Puppeteer](https://img.shields.io/badge/Puppeteer-22+-0288D1) ![Browser Automation](https://img.shields.io/badge/Browser-Automation-455A64) ![Email Trigger](https://img.shields.io/badge/Email-IMAP-3F51B5)

---

An automation workflow that monitors incoming emails for online class meeting links and automatically joins them through browser automation — ensuring you never miss a class again.

---

## 📌 Overview

Never Miss a Class Again with Intelligent Automation

Auto-Attend-Online-Class-Workflow is a comprehensive automation system that bridges the gap between email notifications and online classes. It uses a sophisticated workflow to detect meeting links, trigger alarms, and launch a browser to automatically join your scheduled sessions.

This project demonstrates an event-driven automation system integrating email ingestion, workflow orchestration, and browser-level interaction.

---


## ✨ Features

- 📧 **Email Trigger** — Monitors inbox via IMAP using n8n  
- 🔗 **Auto Link Extraction** — Detects and extracts online class meeting links from incoming emails  
- 🔔 **Alarm System** — Plays a loud alert when a new class link arrives  
- 🌐 **Auto Join** — Opens the meeting in Chrome (forced web mode) and auto-joins  
- 🎛️ **Pre-Join Config** — Handles mic/camera preferences and participant name automatically  

---

## 🏗️ Architecture

               Email (IMAP)
                    ↓               
            n8n Workflow Trigger      
                    ↓           
    JavaScript Processing (Link Extraction)
                    ↓
          System Command Execution 
                    ↓ 
        Puppeteer Browser Automation
                    ↓
     Online Class Platform (Web Interface)

---

## 🛠️ Tech Stack

- **n8n** — Workflow automation and email trigger  
- **Node.js** — Runtime environment  
- **Puppeteer** — Browser automation  
- **JavaScript** — Core logic and DOM interaction  
- **Chrome Extension** — UI-level interaction handling  

---

## 📂 Project Structure

```text
Auto-Attend-Online-Class-Workflow/
│
├── n8n-online-class-workflow.json       # Exported n8n workflow
├── teams-auto-join.js                   # Puppeteer automation script
├── teams-auto-join-extension/
│   ├── manifest.json                    # Chrome extension config
│   └── content.js                       # Auto-join logic injected into class platform
│
├── mixkit-retro-game-emergency-alarm-1000.wav
├── package.json
└── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/Auto-Attend-Online-Class-Workflow.git
cd Auto-Attend-Online-Class-Workflow
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Install and Run n8n
```bash
npm install -g n8n
n8n start
```
Open: [http://localhost:5678](http://localhost:5678)

### 4. Import Workflow
- Open **n8n editor**  
- Import `n8n-workflow.json`  
- Configure **IMAP credentials** (your email account)  

### 5. Configure Environment Variables
Allow external modules in n8n:

```bash
export NODE_FUNCTION_ALLOW_EXTERNAL=child_process
export NODE_FUNCTION_ALLOW_BUILTIN=child_process
```
Restart n8n after setting variables

### 6. Setup Chrome Extension
- Go to `chrome://extensions`  
- Enable **Developer Mode**  
- Click **Load unpacked**  
- Select the `/extension` folder  

### 7. Run the System
- Start **n8n workflow**  
- Ensure email monitoring is active  
- When a class email arrives:  
  - 🔗 Link is extracted  
  - 🔔 Alarm plays  
  - 🌐 Browser opens meeting  
  - 🎓 Auto-join executes  

---

## Usage Flow
1. Receive online class meeting email  
2. Workflow detects incoming message  
3. Extracts meeting link  
4. Triggers automation script  
5. Opens meeting in browser  
6. Configures settings  
7. Joins class automatically  

---

## 🚀 Push to GitHub
```bash
cd Auto-Attend-Online-Class-Workflow
git init
git add .
git commit -m "Initial commit - Auto Attend Online Class Workflow"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/Auto-Attend-Online-Class-Workflow.git
git push -u origin main
```

---

## 📬 Contact

- ✉️ **Email:** [i.sajeela.noor@gmail.com](mailto:i.sajeela.noor@gmail.com)  
- 💼 **LinkedIn:** [Sajeela Noor](https://www.linkedin.com/in/sajeela-noor-82b510256)

