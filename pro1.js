/**
 * JELMER C. ABORCA | SMART DASHBOARD INTERACTION
 * INTEGRATED LOGIC FOR TITANIUM & OBSIDIAN UI
 */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements [cite: 10]
    const tempVal = document.getElementById('tempDisplay');
    const powerVal = document.getElementById('powerDisplay');
    const toggle = document.getElementById('powerToggle');
    const label = document.getElementById('statusLabel');
    const pulse = document.getElementById('statusPulse');
    const logContainer = document.getElementById('systemLogs');

    // 1. DATA SIMULATION ENGINE [cite: 35]
    // Simulates live IoT fluctuations every 2 seconds
    const startSimulation = () => {
        return setInterval(() => {
            if (toggle.checked) {
                // Random Climate Data
                const randomTemp = (Math.random() * (24.5 - 21.0) + 21.0).toFixed(1);
                // Random Grid Load
                const randomPower = (Math.random() * (1.85 - 0.75) + 0.75).toFixed(2);
                
                tempVal.innerText = `${randomTemp}°C`;
                powerVal.innerText = `${randomPower}kW`;

                // Animate Visualizer Bars [cite: 15]
                document.querySelectorAll('.bar').forEach(bar => {
                    const height = Math.floor(Math.random() * 85) + 15;
                    bar.style.height = `${height}%`;
                });
            }
        }, 2000);
    };

    let simulationInterval = startSimulation();

    // 2. SYSTEM LOG UPDATER [cite: 32]
    // Adds developer logs to the sidebar for a tech-heavy aesthetic
    const addLog = (message) => {
        const time = new Date().toLocaleTimeString([], { hour12: false });
        const newLog = document.createElement('div');
        newLog.innerHTML = `<span style="color: #00d2ff;">[${time}]</span> > ${message}`;
        logContainer.prepend(newLog);
        
        // Keep only the last 5 logs
        if (logContainer.children.length > 5) {
            logContainer.lastChild.remove();
        }
    };

    // 3. MASTER POWER LOGIC [cite: 38]
    // Handles the transition between "Operational" and "Standby"
    toggle.addEventListener('change', () => {
        if (toggle.checked) {
            // UI Update: Online State
            label.innerText = "Operational";
            label.className = "status-online";
            pulse.style.background = "#92fe9d";
            pulse.style.boxShadow = "0 0 15px rgba(146, 254, 157, 0.6)";
            
            // Restore Opacity
            tempVal.parentElement.style.opacity = "1";
            powerVal.parentElement.style.opacity = "1";
            
            addLog("Core Systems Online");
        } else {
            // UI Update: Standby State
            label.innerText = "System Standby";
            label.className = "status-offline";
            pulse.style.background = "#ff4b2b";
            pulse.style.boxShadow = "0 0 10px rgba(255, 75, 43, 0.4)";
            
            // Values Reset
            tempVal.innerText = "--°C";
            powerVal.innerText = "0.00kW";
            
            // Dim Visuals
            tempVal.parentElement.style.opacity = "0.3";
            powerVal.parentElement.style.opacity = "0.3";
            document.querySelectorAll('.bar').forEach(b => b.style.height = '10%');
            
            addLog("Manual Standby Triggered");
        }
    });

    // Initial Handshake Log
    addLog("System Handshake Complete");
});