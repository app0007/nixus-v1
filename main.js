document.getElementById('root').innerHTML = `
    <div style="background: #000; color: #0f0; height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: monospace; border: 5px solid #0f0; box-sizing: border-box; text-align: center;">
        <h1 style="font-size: 40px; text-shadow: 0 0 10px #0f0; margin-bottom: 10px;">NIXUS V1</h1>
        <p style="color: white; margin-bottom: 20px;">[ STATUS: ONLINE ]</p>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; width: 80%;">
            <button onclick="alert('Injecting...')" style="background: #111; color: #0f0; border: 1px solid #0f0; padding: 15px; cursor: pointer;">INJECT</button>
            <button onclick="alert('Loading Scripts...')" style="background: #111; color: #0f0; border: 1px solid #0f0; padding: 15px; cursor: pointer;">SCRIPTS</button>
            <button onclick="alert('Opening Settings...')" style="background: #111; color: #0f0; border: 1px solid #0f0; padding: 15px; cursor: pointer;">SETTINGS</button>
            <button onclick="window.location.reload()" style="background: #111; color: #f00; border: 1px solid #f00; padding: 15px; cursor: pointer;">REBOOT</button>
        </div>
        
        <p style="margin-top: 30px; font-size: 10px; color: #555;">DEVELOPED BY NIXUS TEAM</p>
    </div>
`;