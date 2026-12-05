A warm, interactive birthday web surprise built with vanilla HTML, CSS, and JavaScript. It features an envelope welcome screen, background music playback, an interactive cake-and-fan wish section, a memory photo gallery with stories, a personal letter, a message/WhatsApp reply box, and a closing video finale.

Features:

1. Welcome Envelope Gate (#welcomeGate): An opening screen that unlocks the surprise and starts the background music upon clicking the open button.

2. Interactive Cake & Gentle Fan: A tiered birthday cake with berries and a candle flame that reacts when you turn on the desk fan, revealing a birthday wish and confetti.

3. Memory Gallery: Three photo cards (01 · silly little us, 02 · a lovely day, 03 · close to you) that open a modal story when clicked or activated via keyboard.

4. Personal Letter: A heartfelt letter page with smooth page transitions and progress indicator.
Reply & WhatsApp Integration: Lets the reader write a message, save/clear it in localStorage, or send it directly via WhatsApp (wa.me).

5. Finale & Closing Video: A closing page with a video clip (assets/video-penutup.mp4) that automatically pauses background music while playing and resumes it when finished.

Project Structure:

├── index.html            
├── css/
│   └── style.css         
├── js/
│   └── app.js            
└── assets/
    ├── lagu.mp3         
    ├── video-penutup.mp4 
    ├── memory-1.jpeg     
    ├── memory-1.webp     
    ├── memory-2.jpeg     
    └── memory-3.jpeg     
