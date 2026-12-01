/* SANNA SOCIAL · kit 7.0 · the engine. No dependencies.
   Draws the logos, pictures, icons and numbers into every .post, lays out the board (options side by side, a format
   switch, click to pick) and downloads the picked post as PNG, in this browser. Nothing is uploaded anywhere. */
(() => {
const A = window.SANNA_ASSETS || {};
const ICON = {"bank":"M248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208ZM16.3,98.18a8,8,0,0,1,3.51-9l104-64a8,8,0,0,1,8.38,0l104,64A8,8,0,0,1,232,104H208v64h16a8,8,0,0,1,0,16H32a8,8,0,0,1,0-16H48V104H24A8,8,0,0,1,16.3,98.18ZM144,160a8,8,0,0,0,16,0V112a8,8,0,0,0-16,0Zm-48,0a8,8,0,0,0,16,0V112a8,8,0,0,0-16,0Z","receipt":"M216,40H40A16,16,0,0,0,24,56V208a8,8,0,0,0,11.58,7.15L64,200.94l28.42,14.21a8,8,0,0,0,7.16,0L128,200.94l28.42,14.21a8,8,0,0,0,7.16,0L192,200.94l28.42,14.21A8,8,0,0,0,232,208V56A16,16,0,0,0,216,40ZM176,144H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Zm0-32H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Z","users":"M164.47,195.63a8,8,0,0,1-6.7,12.37H10.23a8,8,0,0,1-6.7-12.37,95.83,95.83,0,0,1,47.22-37.71,60,60,0,1,1,66.5,0A95.83,95.83,0,0,1,164.47,195.63Zm87.91-.15a95.87,95.87,0,0,0-47.13-37.56A60,60,0,0,0,144.7,54.59a4,4,0,0,0-1.33,6A75.83,75.83,0,0,1,147,150.53a4,4,0,0,0,1.07,5.53,112.32,112.32,0,0,1,29.85,30.83,23.92,23.92,0,0,1,3.65,16.47,4,4,0,0,0,3.95,4.64h60.3a8,8,0,0,0,7.73-5.93A8.22,8.22,0,0,0,252.38,195.48Z","users-three":"M64.12,147.8a4,4,0,0,1-4,4.2H16a8,8,0,0,1-7.8-6.17,8.35,8.35,0,0,1,1.62-6.93A67.79,67.79,0,0,1,37,117.51a40,40,0,1,1,66.46-35.8,3.94,3.94,0,0,1-2.27,4.18A64.08,64.08,0,0,0,64,144C64,145.28,64,146.54,64.12,147.8Zm182-8.91A67.76,67.76,0,0,0,219,117.51a40,40,0,1,0-66.46-35.8,3.94,3.94,0,0,0,2.27,4.18A64.08,64.08,0,0,1,192,144c0,1.28,0,2.54-.12,3.8a4,4,0,0,0,4,4.2H240a8,8,0,0,0,7.8-6.17A8.33,8.33,0,0,0,246.17,138.89Zm-89,43.18a48,48,0,1,0-58.37,0A72.13,72.13,0,0,0,65.07,212,8,8,0,0,0,72,224H184a8,8,0,0,0,6.93-12A72.15,72.15,0,0,0,157.19,182.07Z","book-open-text":"M232,48H168a32,32,0,0,0-32,32v87.73a8.17,8.17,0,0,1-7.47,8.25,8,8,0,0,1-8.53-8V80A32,32,0,0,0,88,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,23.94,7.9,7.9,0,0,0,5.12,7.55A8,8,0,0,0,136,232a24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM208,168H168.27a8.17,8.17,0,0,1-8.25-7.47,8,8,0,0,1,8-8.53h39.73a8.17,8.17,0,0,1,8.25,7.47A8,8,0,0,1,208,168Zm0-32H168.27a8.17,8.17,0,0,1-8.25-7.47,8,8,0,0,1,8-8.53h39.73a8.17,8.17,0,0,1,8.25,7.47A8,8,0,0,1,208,136Zm0-32H168.27A8.17,8.17,0,0,1,160,96.53,8,8,0,0,1,168,88h39.73A8.17,8.17,0,0,1,216,95.47,8,8,0,0,1,208,104Z","files":"M213.66,66.34l-40-40A8,8,0,0,0,168,24H88A16,16,0,0,0,72,40V56H56A16,16,0,0,0,40,72V216a16,16,0,0,0,16,16H168a16,16,0,0,0,16-16V200h16a16,16,0,0,0,16-16V72A8,8,0,0,0,213.66,66.34ZM136,192H88a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Zm0-32H88a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Zm64,24H184V104a8,8,0,0,0-2.34-5.66l-40-40A8,8,0,0,0,136,56H88V40h76.69L200,75.31Z","coins":"M184,89.57V84c0-25.08-37.83-44-88-44S8,58.92,8,84v40c0,20.89,26.25,37.49,64,42.46V172c0,25.08,37.83,44,88,44s88-18.92,88-44V132C248,111.3,222.58,94.68,184,89.57ZM56,146.87C36.41,141.4,24,132.39,24,124V109.93c8.16,5.78,19.09,10.44,32,13.57Zm80-23.37c12.91-3.13,23.84-7.79,32-13.57V124c0,8.39-12.41,17.4-32,22.87Zm-16,71.37C100.41,189.4,88,180.39,88,172v-4.17c2.63.1,5.29.17,8,.17,3.88,0,7.67-.13,11.39-.35A121.92,121.92,0,0,0,120,171.41Zm0-44.62A163,163,0,0,1,96,152a163,163,0,0,1-24-1.75V126.46A183.74,183.74,0,0,0,96,128a183.74,183.74,0,0,0,24-1.54Zm64,48a165.45,165.45,0,0,1-48,0V174.4a179.48,179.48,0,0,0,24,1.6,183.74,183.74,0,0,0,24-1.54ZM232,172c0,8.39-12.41,17.4-32,22.87V171.5c12.91-3.13,23.84-7.79,32-13.57Z","user-circle":"M172,120a44,44,0,1,1-44-44A44.05,44.05,0,0,1,172,120Zm60,8A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88.09,88.09,0,0,0-91.47-87.93C77.43,41.89,39.87,81.12,40,128.25a87.65,87.65,0,0,0,22.24,58.16A79.71,79.71,0,0,1,84,165.1a4,4,0,0,1,4.83.32,59.83,59.83,0,0,0,78.28,0,4,4,0,0,1,4.83-.32,79.71,79.71,0,0,1,21.79,21.31A87.62,87.62,0,0,0,216,128Z","chart-line-up":"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM200,192H56a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v76.69l34.34-34.35a8,8,0,0,1,11.32,0L128,132.69,172.69,88H144a8,8,0,0,1,0-16h48a8,8,0,0,1,8,8v48a8,8,0,0,1-16,0V99.31l-50.34,50.35a8,8,0,0,1-11.32,0L104,131.31l-40,40V176H200a8,8,0,0,1,0,16Z","handshake":"M254.3,107.91,228.78,56.85a16,16,0,0,0-21.47-7.15L182.44,62.13,130.05,48.27a8.14,8.14,0,0,0-4.1,0L73.56,62.13,48.69,49.7a16,16,0,0,0-21.47,7.15L1.7,107.9a16,16,0,0,0,7.15,21.47l27,13.51,55.49,39.63a8.06,8.06,0,0,0,2.71,1.25l64,16a8,8,0,0,0,7.6-2.1l40-40,15.08-15.08,26.42-13.21a16,16,0,0,0,7.15-21.46Zm-54.89,33.37L165,113.72a8,8,0,0,0-10.68.61C136.51,132.27,116.66,130,104,122L147.24,80h31.81l27.21,54.41Zm-41.87,41.86L99.42,168.61l-49.2-35.14,28-56L128,64.28l9.8,2.59-45,43.68-.08.09a16,16,0,0,0,2.72,24.81c20.56,13.13,45.37,11,64.91-5L188,152.66Zm-25.72,34.8a8,8,0,0,1-7.75,6.06,8.13,8.13,0,0,1-1.95-.24L80.41,213.33a7.89,7.89,0,0,1-2.71-1.25L51.35,193.26a8,8,0,0,1,9.3-13l25.11,17.94L126,208.24A8,8,0,0,1,131.82,217.94Z","calendar":"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM112,184a8,8,0,0,1-16,0V132.94l-4.42,2.22a8,8,0,0,1-7.16-14.32l16-8A8,8,0,0,1,112,120Zm56-8a8,8,0,0,1,0,16H136a8,8,0,0,1-6.4-12.8l28.78-38.37A8,8,0,1,0,145.07,132a8,8,0,1,1-13.85-8A24,24,0,0,1,176,136a23.76,23.76,0,0,1-4.84,14.45L152,176ZM48,80V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80Z","calendar-check":"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM169.66,133.66l-48,48a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L116,164.69l42.34-42.35a8,8,0,0,1,11.32,11.32ZM48,80V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80Z","check-circle":"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z","briefcase":"M152,112a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h32A8,8,0,0,1,152,112Zm80-40V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V72A16,16,0,0,1,40,56H80V48a24,24,0,0,1,24-24h48a24,24,0,0,1,24,24v8h40A16,16,0,0,1,232,72ZM96,56h64V48a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8Zm120,57.61V72H40v41.61A184,184,0,0,0,128,136,184,184,0,0,0,216,113.61Z","buildings":"M239.73,208H224V96a16,16,0,0,0-16-16H164a4,4,0,0,0-4,4V208H144V32.41a16.43,16.43,0,0,0-6.16-13,16,16,0,0,0-18.72-.69L39.12,72A16,16,0,0,0,32,85.34V208H16.27A8.18,8.18,0,0,0,8,215.47,8,8,0,0,0,16,224H240a8,8,0,0,0,8-8.53A8.18,8.18,0,0,0,239.73,208ZM76,184a8,8,0,0,1-8.53,8A8.18,8.18,0,0,1,60,183.72V168.27A8.19,8.19,0,0,1,67.47,160,8,8,0,0,1,76,168Zm0-56a8,8,0,0,1-8.53,8A8.19,8.19,0,0,1,60,127.72V112.27A8.19,8.19,0,0,1,67.47,104,8,8,0,0,1,76,112Zm40,56a8,8,0,0,1-8.53,8,8.18,8.18,0,0,1-7.47-8.26V168.27a8.19,8.19,0,0,1,7.47-8.26,8,8,0,0,1,8.53,8Zm0-56a8,8,0,0,1-8.53,8,8.19,8.19,0,0,1-7.47-8.26V112.27a8.19,8.19,0,0,1,7.47-8.26,8,8,0,0,1,8.53,8Z","rocket":"M152,224a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h32A8,8,0,0,1,152,224Zm71.62-68.17-12.36,55.63a16,16,0,0,1-25.51,9.11L158.51,200h-61L70.25,220.57a16,16,0,0,1-25.51-9.11L32.38,155.83a16.09,16.09,0,0,1,3.32-13.71l28.56-34.26a123.07,123.07,0,0,1,8.57-36.67c12.9-32.34,36-52.63,45.37-59.85a16,16,0,0,1,19.6,0c9.34,7.22,32.47,27.51,45.37,59.85a123.07,123.07,0,0,1,8.57,36.67l28.56,34.26A16.09,16.09,0,0,1,223.62,155.83Zm-139.23,34Q68.28,160.5,64.83,132.16L48,152.36,60.36,208l.18-.13ZM140,100a12,12,0,1,0-12,12A12,12,0,0,0,140,100Zm68,52.36-16.83-20.2q-3.42,28.28-19.56,57.69l23.85,18,.18.13Z","sparkle":"M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z","chat-circle":"M232,128A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Z","chats-circle":"M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86Zm-16.25,1.47L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z","lightning":"M213.85,125.46l-112,120a8,8,0,0,1-13.69-7l14.66-73.33L45.19,143.49a8,8,0,0,1-3-13l112-120a8,8,0,0,1,13.69,7L153.18,90.9l57.63,21.61a8,8,0,0,1,3,12.95Z","clock":"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z","calculator":"M200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24ZM88,200a12,12,0,1,1,12-12A12,12,0,0,1,88,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,88,160Zm40,40a12,12,0,1,1,12-12A12,12,0,0,1,128,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,128,160Zm40,40a12,12,0,1,1,12-12A12,12,0,0,1,168,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,168,160Zm16-56a8,8,0,0,1-8,8H80a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8h96a8,8,0,0,1,8,8Z","wallet":"M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z","credit-card":"M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48ZM136,176H120a8,8,0,0,1,0-16h16a8,8,0,0,1,0,16Zm64,0H168a8,8,0,0,1,0-16h32a8,8,0,0,1,0,16ZM32,88V64H224V88Z","money":"M168,128a40,40,0,1,1-40-40A40,40,0,0,1,168,128Zm80-64V192a8,8,0,0,1-8,8H16a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8H240A8,8,0,0,1,248,64Zm-16,46.35A56.78,56.78,0,0,1,193.65,72H62.35A56.78,56.78,0,0,1,24,110.35v35.3A56.78,56.78,0,0,1,62.35,184h131.3A56.78,56.78,0,0,1,232,145.65Z","envelope":"M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM98.71,128,40,181.81V74.19Zm11.84,10.85,12,11.05a8,8,0,0,0,10.82,0l12-11.05,58,53.15H52.57ZM157.29,128,216,74.18V181.82Z","map-pin":"M128,16a88.1,88.1,0,0,0-88,88c0,75.3,80,132.17,83.41,134.55a8,8,0,0,0,9.18,0C136,236.17,216,179.3,216,104A88.1,88.1,0,0,0,128,16Zm0,56a32,32,0,1,1-32,32A32,32,0,0,1,128,72Z","heart":"M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z","star":"M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z","trophy":"M232,64H208V48a8,8,0,0,0-8-8H56a8,8,0,0,0-8,8V64H24A16,16,0,0,0,8,80V96a40,40,0,0,0,40,40h3.65A80.13,80.13,0,0,0,120,191.61V216H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16H136V191.58c31.94-3.23,58.44-25.64,68.08-55.58H208a40,40,0,0,0,40-40V80A16,16,0,0,0,232,64ZM48,120A24,24,0,0,1,24,96V80H48v32q0,4,.39,8ZM232,96a24,24,0,0,1-24,24h-.5a81.81,81.81,0,0,0,.5-8.9V80h24Z","plant":"M205.41,159.07a60.9,60.9,0,0,1-31.83,8.86,71.71,71.71,0,0,1-27.36-5.66A55.55,55.55,0,0,0,136,194.51V224a8,8,0,0,1-8.53,8,8.18,8.18,0,0,1-7.47-8.25V211.31L81.38,172.69A52.5,52.5,0,0,1,63.44,176a45.82,45.82,0,0,1-23.92-6.67C17.73,156.09,6,125.62,8.27,87.79a8,8,0,0,1,7.52-7.52c37.83-2.23,68.3,9.46,81.5,31.25A46,46,0,0,1,103.74,140a4,4,0,0,1-6.89,2.43l-19.2-20.1a8,8,0,0,0-11.31,11.31l53.88,55.25c.06-.78.13-1.56.21-2.33a68.56,68.56,0,0,1,18.64-39.46l50.59-53.46a8,8,0,0,0-11.31-11.32l-49,51.82a4,4,0,0,1-6.78-1.74c-4.74-17.48-2.65-34.88,6.4-49.82,17.86-29.48,59.42-45.26,111.18-42.22a8,8,0,0,1,7.52,7.52C250.67,99.65,234.89,141.21,205.41,159.07Z","coffee":"M208,80H32a8,8,0,0,0-8,8v48a96.3,96.3,0,0,0,32.54,72H32a8,8,0,0,0,0,16H208a8,8,0,0,0,0-16H183.46a96.59,96.59,0,0,0,27-40.09A40,40,0,0,0,248,128v-8A40,40,0,0,0,208,80Zm24,48a24,24,0,0,1-17.2,23,95.78,95.78,0,0,0,1.2-15V97.38A24,24,0,0,1,232,120ZM112,56V24a8,8,0,0,1,16,0V56a8,8,0,0,1-16,0Zm32,0V24a8,8,0,0,1,16,0V56a8,8,0,0,1-16,0ZM80,56V24a8,8,0,0,1,16,0V56a8,8,0,0,1-16,0Z","laptop":"M232,168h-8V72a24,24,0,0,0-24-24H56A24,24,0,0,0,32,72v96H24a8,8,0,0,0-8,8v16a24,24,0,0,0,24,24H216a24,24,0,0,0,24-24V176A8,8,0,0,0,232,168ZM112,72h32a8,8,0,0,1,0,16H112a8,8,0,0,1,0-16ZM224,192a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8v-8H224Z","magnifying-glass":"M168,112a56,56,0,1,1-56-56A56,56,0,0,1,168,112Zm61.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88,88,0,1,1,11.32-11.31l50.06,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z","gift":"M216,72H180.92c.39-.33.79-.65,1.17-1A29.53,29.53,0,0,0,192,49.57,32.62,32.62,0,0,0,158.44,16,29.53,29.53,0,0,0,137,25.91a54.94,54.94,0,0,0-9,14.48,54.94,54.94,0,0,0-9-14.48A29.53,29.53,0,0,0,97.56,16,32.62,32.62,0,0,0,64,49.57,29.53,29.53,0,0,0,73.91,71c.38.33.78.65,1.17,1H40A16,16,0,0,0,24,88v32a16,16,0,0,0,16,16v64a16,16,0,0,0,16,16h60a4,4,0,0,0,4-4V120H40V88h80v32h16V88h80v32H136v92a4,4,0,0,0,4,4h60a16,16,0,0,0,16-16V136a16,16,0,0,0,16-16V88A16,16,0,0,0,216,72ZM84.51,59a13.69,13.69,0,0,1-4.5-10A16.62,16.62,0,0,1,96.59,32h.49a13.69,13.69,0,0,1,10,4.5c8.39,9.48,11.35,25.2,12.39,34.92C109.71,70.39,94,67.43,84.51,59Zm87,0c-9.49,8.4-25.24,11.36-35,12.4C137.7,60.89,141,45.5,149,36.51a13.69,13.69,0,0,1,10-4.5h.49A16.62,16.62,0,0,1,176,49.08,13.69,13.69,0,0,1,171.49,59Z","percent":"M176,172a12,12,0,1,1-12-12A12,12,0,0,1,176,172ZM92,96A12,12,0,1,0,80,84,12,12,0,0,0,92,96ZM224,48V208a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H208A16,16,0,0,1,224,48ZM64,84A28,28,0,1,0,92,56,28,28,0,0,0,64,84Zm128,88a28,28,0,1,0-28,28A28,28,0,0,0,192,172ZM189.66,66.34a8,8,0,0,0-11.32,0l-112,112a8,8,0,0,0,11.32,11.32l112-112A8,8,0,0,0,189.66,66.34Z","house":"M224,120v96a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V164a4,4,0,0,0-4-4H108a4,4,0,0,0-4,4v52a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V120a16,16,0,0,1,4.69-11.31l80-80a16,16,0,0,1,22.62,0l80,80A16,16,0,0,1,224,120Z","globe":"M128,24h0A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm78.36,64H170.71a135.28,135.28,0,0,0-22.3-45.6A88.29,88.29,0,0,1,206.37,88ZM216,128a87.61,87.61,0,0,1-3.33,24H174.16a157.44,157.44,0,0,0,0-48h38.51A87.61,87.61,0,0,1,216,128ZM128,43a115.27,115.27,0,0,1,26,45H102A115.11,115.11,0,0,1,128,43ZM102,168H154a115.11,115.11,0,0,1-26,45A115.27,115.27,0,0,1,102,168Zm-3.9-16a140.84,140.84,0,0,1,0-48h59.88a140.84,140.84,0,0,1,0,48Zm50.35,61.6a135.28,135.28,0,0,0,22.3-45.6h35.66A88.29,88.29,0,0,1,148.41,213.6Z","bell":"M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216Z","confetti":"M111.49,52.63a15.8,15.8,0,0,0-26,5.77L33,202.78A15.83,15.83,0,0,0,47.76,224a16,16,0,0,0,5.46-1l144.37-52.5a15.8,15.8,0,0,0,5.78-26ZM65.14,161.13l19.2-52.79,63.32,63.32-52.8,19.2ZM160,72a37.8,37.8,0,0,1,3.84-15.58C169.14,45.83,179.14,40,192,40c6.7,0,11-2.29,13.65-7.21A22,22,0,0,0,208,23.94,8,8,0,0,1,224,24c0,12.86-8.52,32-32,32-6.7,0-11,2.29-13.65,7.21A22,22,0,0,0,176,72.06,8,8,0,0,1,160,72ZM136,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm101.66,82.34a8,8,0,1,1-11.32,11.31l-16-16a8,8,0,0,1,11.32-11.32Zm4.87-42.75-24,8a8,8,0,0,1-5.06-15.18l24-8a8,8,0,0,1,5.06,15.18Z","hand-waving":"M219.31,98.46A88,88,0,1,1,67.08,186.77h0L26.15,115.88a16,16,0,0,1,27.69-16L72.4,132a8,8,0,0,0,13.86-8L47,56A16,16,0,0,1,74.69,40L114,108a8,8,0,1,0,13.85-8l-30-52a16,16,0,0,1,27.71-16L166,102.12A48.25,48.25,0,0,0,152,136a47.59,47.59,0,0,0,9.6,28.8,8,8,0,1,0,12.79-9.61A32,32,0,0,1,181,110.26a8,8,0,0,0,2.17-10.43L171.71,80a16,16,0,0,1,27.71-16l19.89,34.46Zm-29.37-57A43.74,43.74,0,0,1,216.74,62l.33.57a8,8,0,0,0,13.86-8L230.6,54a59.64,59.64,0,0,0-36.54-28,8,8,0,0,0-4.12,15.46ZM79.58,225.72A103.58,103.58,0,0,1,53.93,196a8,8,0,0,0-13.86,8,119.56,119.56,0,0,0,29.6,34.28,8,8,0,0,0,9.91-12.56Z","sun":"M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm8,24a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z","snowflake":"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm42.37,119.22,18.94-6.76a8,8,0,1,1,5.38,15.08l-15.48,5.52,4.52,16.87a8,8,0,0,1-5.66,9.8A8.23,8.23,0,0,1,176,184a8,8,0,0,1-7.73-5.93l-5.57-20.8L136,141.86v30.83l13.66,13.65a8,8,0,0,1-11.32,11.32L128,187.31l-10.34,10.35a8,8,0,0,1-11.32-11.32L120,172.69V141.86L93.3,157.27l-5.57,20.8A8,8,0,0,1,80,184a8.23,8.23,0,0,1-2.07-.27,8,8,0,0,1-5.66-9.8l4.52-16.87-15.48-5.52a8,8,0,0,1,5.38-15.08l18.94,6.76L112,128,85.63,112.78l-18.94,6.76A8.18,8.18,0,0,1,64,120a8,8,0,0,1-2.69-15.54l15.48-5.52L72.27,82.07a8,8,0,0,1,15.46-4.14l5.57,20.8L120,114.14V83.31L106.34,69.66a8,8,0,0,1,11.32-11.32L128,68.69l10.34-10.35a8,8,0,0,1,11.32,11.32L136,83.31v30.83l26.7-15.41,5.57-20.8a8,8,0,0,1,15.46,4.14l-4.52,16.87,15.48,5.52A8,8,0,0,1,192,120a8.18,8.18,0,0,1-2.69-.46l-18.94-6.76L144,128Z"};
const GLYPH = "M 11.667 0 C 12.178 0 12.596 0.411 12.558 0.917 C 12.457 2.22 12.146 3.499 11.634 4.705 C 11.403 5.249 11.132 5.776 10.825 6.282 C 10.472 6.86 10.296 7.15 10.402 7.336 C 10.508 7.523 10.833 7.523 11.483 7.523 L 19.074 7.523 C 19.49 7.523 19.841 7.794 19.958 8.168 C 19.985 8.254 20 8.345 20 8.44 L 20 11.472 C 20 11.978 19.584 12.383 19.076 12.444 C 15.566 12.866 12.8 15.607 12.374 19.085 C 12.313 19.588 11.904 20 11.393 20 L 8.333 20 C 7.822 20 7.404 19.589 7.441 19.083 C 7.587 17.12 8.2 15.218 9.23 13.534 C 9.584 12.956 9.76 12.667 9.654 12.48 C 9.548 12.294 9.223 12.294 8.573 12.294 L 0.926 12.294 C 0.415 12.294 0 11.883 0 11.376 L 0 8.417 C 0 7.91 0.416 7.505 0.924 7.445 C 1.616 7.363 2.294 7.189 2.94 6.928 C 3.869 6.553 4.716 6.001 5.432 5.303 C 6.143 4.609 6.709 3.782 7.097 2.87 C 7.362 2.245 7.539 1.587 7.624 0.915 C 7.687 0.412 8.096 0 8.607 0 L 11.667 0 Z", WORD = "M 0 7.988 L 3.103 7.988 C 3.154 8.326 3.303 8.623 3.549 8.879 C 3.804 9.125 4.148 9.314 4.578 9.448 C 5.008 9.581 5.515 9.647 6.099 9.647 C 6.908 9.647 7.548 9.54 8.019 9.325 C 8.49 9.11 8.726 8.797 8.726 8.388 C 8.726 8.08 8.587 7.839 8.311 7.666 C 8.044 7.491 7.538 7.363 6.79 7.282 L 4.609 7.067 C 3.042 6.923 1.905 6.57 1.198 6.007 C 0.502 5.433 0.154 4.655 0.154 3.672 C 0.154 2.883 0.379 2.217 0.83 1.674 C 1.29 1.121 1.936 0.707 2.765 0.43 C 3.605 0.143 4.588 0 5.715 0 C 6.811 0 7.784 0.158 8.633 0.476 C 9.483 0.783 10.16 1.224 10.661 1.797 C 11.163 2.36 11.44 3.021 11.491 3.779 L 8.403 3.779 C 8.362 3.492 8.224 3.246 7.988 3.042 C 7.763 2.827 7.451 2.662 7.051 2.55 C 6.662 2.427 6.196 2.366 5.653 2.366 C 4.906 2.366 4.311 2.468 3.871 2.673 C 3.441 2.877 3.226 3.169 3.226 3.549 C 3.226 3.835 3.354 4.066 3.61 4.24 C 3.866 4.404 4.332 4.527 5.008 4.609 L 7.343 4.839 C 8.429 4.951 9.294 5.136 9.939 5.392 C 10.595 5.638 11.066 5.981 11.353 6.421 C 11.64 6.851 11.783 7.394 11.783 8.05 C 11.783 8.838 11.542 9.535 11.061 10.139 C 10.59 10.733 9.924 11.194 9.064 11.521 C 8.203 11.849 7.195 12.013 6.037 12.013 C 4.86 12.013 3.82 11.849 2.919 11.521 C 2.028 11.184 1.326 10.712 0.814 10.108 C 0.31 9.514 0.023 8.767 0 7.988 Z M 14.852 9.494 L 14.852 7.051 L 22.809 7.051 L 22.809 9.494 Z M 20.874 0.246 L 26.158 11.767 L 22.917 11.767 L 18.446 1.536 L 19.337 1.536 L 14.868 11.767 L 11.626 11.767 L 16.895 0.246 L 20.874 0.246 Z M 37.805 9.663 L 36.853 9.847 L 36.853 0.246 L 39.802 0.246 L 39.802 11.767 L 35.977 11.767 L 29.141 2.166 L 30.078 1.997 L 30.078 11.767 L 27.129 11.767 L 27.129 0.246 L 31.077 0.246 Z M 52.504 9.663 L 51.551 9.847 L 51.551 0.246 L 54.501 0.246 L 54.501 11.767 L 50.676 11.767 L 43.84 2.166 L 44.777 1.997 L 44.777 11.767 L 41.827 11.767 L 41.827 0.246 L 45.775 0.246 Z M 58.691 9.494 L 58.691 7.051 L 66.649 7.051 L 66.649 9.494 Z M 64.713 0.246 L 69.998 11.767 L 66.756 11.767 L 62.286 1.536 L 63.177 1.536 L 58.707 11.767 L 55.465 11.767 L 60.735 0.246 Z";
const asset = (kind, name) => A[`${kind}/${name}`] || (console.warn(`Sanna: no ${kind} called «${name}»`), "");
const svg = (vb, d, cls) => `<svg class="${cls || ""}" viewBox="${vb}" aria-hidden="true"><path fill="currentColor" d="${d}"/></svg>`;
const sanna = () => `<span class="sanna" role="img" aria-label="Sanna">${svg("0 0 20 20", GLYPH, "glyph")}${svg("0 0 69.998 12.013", WORD, "word")}</span>`;
const SOFT = ["pillars-0-soft", "frame-1-soft", "pillars-2-soft", "inset-2-green-soft", "frame-0-soft", "pillars-1-soft", "frame-2-soft", "inset-0-peach-soft"];
let maskN = 0;

function picture(host, pos, zoom) {
  const src = host.dataset.photo ? asset("photo", host.dataset.photo) : host.dataset.art ? asset("art", host.dataset.art) : host.dataset.src ? asset("file", host.dataset.src) : "";
  if (!src) return;
  const img = document.createElement("img");
  img.className = "pic"; img.src = src; img.alt = host.dataset.alt || ""; img.decoding = "sync";
  img.style.objectPosition = pos || host.dataset.pos || "50% 50%";
  const z = +(zoom || host.dataset.zoom || 1);
  if (z !== 1) { img.style.transform = `scale(${z})`; img.style.transformOrigin = img.style.objectPosition; }
  host.prepend(img);
}

function artIcon(shape, art) {
  const d = ICON[shape], src = asset("art", art);
  if (!d) { console.warn(`Sanna: no icon called «${shape}». Icons: ${Object.keys(ICON).join(", ")}`); return ""; }
  const id = `sm${++maskN}`;
  return `<span class="art-icon" aria-hidden="true"><svg viewBox="0 0 256 256"><defs><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="256" height="256"><path d="${d}" fill="#fff"/></mask></defs>`
    + `<g mask="url(#${id})"><image href="${src}" x="-128" y="-288" width="512" height="544" preserveAspectRatio="xMidYMax slice"/><rect width="256" height="256" fill="#2F1602" fill-opacity=".3"/></g></svg></span>`;
}

const CHECK = `<svg class="ic done" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9.75" fill="currentColor" opacity=".2"/><circle cx="12" cy="12" r="9.75" stroke="currentColor" stroke-width="1.5"/><path d="M8.25 12.5l2.6 2.6 4.9-5.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function draw(post) {
  post.querySelectorAll(".logos").forEach(el => {
    if (el.dataset.drawn) return; el.dataset.drawn = 1;
    let h = sanna();
    // data-size="1.3": their logo a little bigger or smaller, so the two weigh the same by eye
    if (el.dataset.with) h += `<span class="x" aria-hidden="true">×</span><img src="${asset("logo", el.dataset.with)}" alt="${el.dataset.alt || el.dataset.with}"${el.dataset.size ? ` style="--k:${+el.dataset.size || 1}"` : ""}>`;
    el.innerHTML = h;
  });
  post.querySelectorAll(":scope > figure[data-photo], :scope > figure[data-art], :scope > figure[data-src], .frame").forEach(f => f.querySelector(".pic") || picture(f));
  post.querySelectorAll(".bar").forEach(b => b.querySelector(".app") || b.insertAdjacentHTML("afterbegin", `<span class="app">${svg("0 0 20 20", GLYPH)}</span>`));
  post.querySelectorAll("li[data-icon]").forEach(li => {
    if (li.querySelector(".ic")) return;
    const k = li.dataset.icon;
    li.insertAdjacentHTML("afterbegin", k === "done" ? CHECK : ICON[k] ? `<svg class="ic" viewBox="0 0 256 256" aria-hidden="true"><path fill="currentColor" d="${ICON[k]}"/></svg>` : "");
  });
  post.querySelectorAll(".who[data-photo]").forEach(w => w.querySelector("img") || w.insertAdjacentHTML("afterbegin", `<img src="${asset("photo", w.dataset.photo)}" alt="">`));
  const tiles = post.querySelector(".tiles");
  if (tiles) {
    tiles.dataset.n = tiles.querySelectorAll(".tile").length;
    const offset = (+post.dataset.seed || 0) % SOFT.length;
    tiles.querySelectorAll(".tile[data-icon]").forEach((t, i) => t.querySelector(".art-icon") || t.insertAdjacentHTML("afterbegin", artIcon(t.dataset.icon, t.dataset.art || SOFT[(i + offset) % SOFT.length])));
  }
  post.querySelectorAll(".number .fig").forEach(numberArt);
  arrange(post);
}

/* The number as type filled with the hills: an SVG cropped to the text's own box, so it fills the tray's width. */
function numberArt(el) {
  if (el.querySelector("svg")) return;
  const text = el.textContent.trim(), art = asset("art", el.dataset.art || "pillars-1-soft"), id = `nm${++maskN}`;
  const safe = text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  el.setAttribute("role", "img"); el.setAttribute("aria-label", text);
  el.innerHTML = `<svg viewBox="0 0 1000 200" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><text x="0" y="160" font-family="Geist" font-weight="500" font-size="200" letter-spacing="-9">${safe}</text></svg>`;
  const b = el.querySelector("text").getBBox(), top = 160 - 146, x = b.x, w = b.width, h = 146 + 4;   // the figures' height: Geist's cap height at 200
  el.innerHTML = `<svg viewBox="${x} ${top} ${w} ${h}" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><defs><mask id="${id}" maskUnits="userSpaceOnUse" x="${x}" y="${top}" width="${w}" height="${h}">`
    + `<text x="0" y="160" fill="#fff" font-family="Geist" font-weight="500" font-size="200" letter-spacing="-9">${safe}</text></mask></defs>`
    + `<g mask="url(#${id})"><image href="${art}" x="${x}" y="${top - h * 0.8}" width="${w}" height="${h * 2.4}" preserveAspectRatio="xMidYMax slice"/><rect x="${x}" y="${top}" width="${w}" height="${h}" fill="#2F1602" fill-opacity=".16"/></g></svg>`;
}


/* ── Layouts: data-layout on the <article> lets the words and the picture share one form ──────────
   «rag» (Trappa): the headline stands bottom left and the window comes down beside it, stepping once where the thought changes.
   «pebbles» (Småstein): no window; pebbles of the blurred hills sit in a big headline as if they were words. */
const num = (el, v) => {   // a length custom property (often a calc()) in px, measured
  const probe = document.createElement("i"); probe.style.cssText = `position:absolute;visibility:hidden;width:var(${v});height:0`;
  el.append(probe); const w = probe.offsetWidth; probe.remove(); return w;
};
function rect(post, el) {   // a box in the post's own pixels, whatever the board's scale
  const p = post.getBoundingClientRect(), r = el.getBoundingClientRect(), k = p.width / post.offsetWidth;
  return { x: (r.left - p.left) / k, y: (r.top - p.top) / k, r: (r.right - p.left) / k, b: (r.bottom - p.top) / k };
}
function textLines(post, el) {   // each line of a block of text: its right ink end, top and bottom
  const p = post.getBoundingClientRect(), k = p.width / post.offsetWidth, out = [];
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), range = document.createRange();
  for (let n; (n = walk.nextNode());) {
    range.selectNodeContents(n);
    for (const r of range.getClientRects()) {
      if (r.width < 2) continue;
      const box = { r: (r.right - p.left) / k, t: (r.top - p.top) / k, b: (r.bottom - p.top) / k };
      const line = out.find(l => Math.abs((l.t + l.b) / 2 - (box.t + box.b) / 2) < (box.b - box.t) / 2);
      if (line) { line.r = Math.max(line.r, box.r); line.t = Math.min(line.t, box.t); line.b = Math.max(line.b, box.b); } else out.push(box);
    }
  }
  return out;
}
function roundPath(pts, r) {   // a polygon with every corner rounded, as an SVG path
  pts = pts.filter((p, i) => { const q = pts[(i + 1) % pts.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]) > .5; });
  let d = ""; const n = pts.length, f = v => v.toFixed(1);
  for (let i = 0; i < n; i++) {
    const a = pts[(i - 1 + n) % n], p = pts[i], b = pts[(i + 1) % n];
    const da = Math.hypot(a[0] - p[0], a[1] - p[1]), db = Math.hypot(b[0] - p[0], b[1] - p[1]), rr = Math.min(r, da / 2, db / 2);
    const s = [p[0] + (a[0] - p[0]) * rr / da, p[1] + (a[1] - p[1]) * rr / da], e = [p[0] + (b[0] - p[0]) * rr / db, p[1] + (b[1] - p[1]) * rr / db];
    const c1 = [s[0] + (p[0] - s[0]) * .56, s[1] + (p[1] - s[1]) * .56], c2 = [e[0] + (p[0] - e[0]) * .56, e[1] + (p[1] - e[1]) * .56];
    d += `${i ? "L" : "M"}${f(s[0])} ${f(s[1])}C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(e[0])} ${f(e[1])}`;
  }
  return d + "Z";
}

/* Trappa: the picture takes the shape the words leave. The covered corner is a photo's floor, not its faces. */
function rag(post) {
  const fig = post.querySelector(":scope > figure"), h1 = post.querySelector("h1"), f = post.dataset.format;
  const W = post.offsetWidth, H = post.offsetHeight, m = num(post, "--m"), s = num(post, "--s") || 1, r = num(post, "--r");
  const logos = rect(post, post.querySelector(":scope > header > .logos"));
  const top = logos.b + 40 * s, left = m, Wf = W - 2 * m, Hf = H - m - top;
  Object.assign(fig.style, { left: `${left}px`, top: `${top}px`, width: `${Wf}px`, height: `${Hf}px` });
  h1.style.bottom = `${f === "story" ? 344 : m}px`;   // a story's reply bar covers the bottom 340
  const lines = textLines(post, h1); if (!lines.length) return;
  const gx = 52 * s, gy = 46 * s, em = h1.querySelector("em"), split = em ? rect(post, em).y + 2 : Infinity;
  const block = ls => ls.length ? { r: Math.min(Wf, Math.max(...ls.map(l => l.r)) - left + gx), t: Math.min(...ls.map(l => l.t)) - top, b: Math.max(...ls.map(l => l.b)) - top } : null;
  const one = block(lines.filter(l => l.t < split)), two = block(lines.filter(l => l.t >= split));
  if (one && two && Math.abs(one.r - two.r) < W / 6) one.r = two.r = Math.max(one.r, two.r);   // a jog smaller than a sixth is evened out
  const first = one || two, T = first.t - gy + (first.b - first.t) * .1, pts = [[0, 0], [Wf, 0], [Wf, Hf]];
  if (one && two) { pts.push([two.r, Hf]); if (one.r !== two.r) { const mid = (one.b + two.t) / 2; pts.push([two.r, mid], [one.r, mid]); } }
  else pts.push([first.r, Hf]);
  pts.push([first.r, T], [0, T]);
  const d = roundPath(pts, r);
  fig.style.clipPath = `path("${d}")`;
  fig.querySelector(".edge") || fig.insertAdjacentHTML("beforeend", `<svg class="edge" viewBox="0 0 ${Wf} ${Hf}" aria-hidden="true"><path d="${d}" fill="none" stroke="rgb(0 0 0 / .1)" stroke-width="${4 * s}"/></svg>`);
  if (fig.matches(".logo")) fig.style.paddingBottom = `${Hf - T}px`;   // the logo sits in the open part of the tray
}

/* Småstein: the headline as big as the format allows (largest size that fits, by halving); the pebbles are filled by the kit */
function pebbles(post) {
  const h1 = post.querySelector("h1"), head = post.querySelector(":scope > header"), f = post.dataset.format;
  h1.querySelectorAll("i").forEach(i => {
    i.setAttribute("aria-hidden", "true");
    const src = i.dataset.art ? asset("art", i.dataset.art) : ""; if (src) i.style.backgroundImage = `url("${src}")`;
    if (i.dataset.pos) i.style.backgroundPosition = i.dataset.pos;
  });
  const max = { portrait: 176, square: 140, wide: 160, story: 184 }[f] || 160, most = { portrait: 6, square: 5, wide: 4, story: 7 }[f] || 6;
  const ok = px => { h1.style.fontSize = px + "px"; return head.scrollHeight <= head.clientHeight + 1 && h1.scrollWidth <= h1.clientWidth + 1 && h1.offsetHeight / (px * 1.02) < most + .5; };
  let lo = 56, hi = max;
  if (ok(lo)) for (let k = 0; k < 16; k++) { const mid = (lo + hi) / 2; ok(mid) ? lo = mid : hi = mid; }
  h1.style.fontSize = Math.floor(lo) + "px";
}

function arrange(post) {
  const L = post.dataset.layout; if (!L || post.dataset.laid) return; post.dataset.laid = 1;
  ({ rag, pebbles })[L]?.(post);
}

/* What a script can see is wrong with a laid-out post: the render script prints it under each picture. */
function check(post) {
  const out = [], R = el => el.getBoundingClientRect(), k = R(post).width / post.offsetWidth;
  const h1 = post.querySelector("h1"), fig = post.querySelector(":scope > figure"), card = post.querySelector(".card");
  if (h1 && post.dataset.layout !== "pebbles") { const lines = Math.round(R(h1).height / k / parseFloat(getComputedStyle(h1).lineHeight)); const max = h1.classList.contains("quote") ? 5 : 4; if (lines > max) out.push(`the headline runs to ${lines} lines: ${max} at most, so cut words`); }
  if (fig && !post.dataset.layout && post.dataset.format !== "wide" && R(fig).height / R(post).height < 0.42) out.push("the window is under 42 % of the post: too many words above it");
  if (card && fig) { const c = R(card), f = R(fig); if (c.top < f.top + 12 * k || c.bottom > f.bottom - 12 * k) out.push("the card does not fit in its window: fewer rows, or shorter lines"); }
  post.querySelectorAll(".tile, .card li, .card .logos, .person figcaption").forEach(el => { if (el.scrollHeight > el.clientHeight + 8 || el.scrollWidth > el.clientWidth + 4) out.push(`text is cut off in «${el.textContent.trim().slice(0, 30)}»`); });
  post.querySelectorAll("img").forEach(im => { if (!im.naturalWidth) out.push(`a picture did not load (${(im.alt || im.getAttribute("src") || "").slice(0, 40)})`); });
  if (post.dataset.layout) {   // the words never leave the post, and in a story they stay 340 clear of the bottom
    const P = R(post); post.querySelectorAll("h1, header > p, .logos").forEach(el => { const r = R(el), t = el.textContent.trim().slice(0, 30);
      if (r.left < P.left - 1 || r.right > P.right + 1 || r.top < P.top - 1 || r.bottom > P.bottom + 1) out.push(`«${t}» runs off the post`);
      if (post.dataset.format === "story" && (P.bottom - r.bottom) / k < 330) out.push(`«${t}» is under the story's reply bar`); });
    if (h1 && parseFloat(getComputedStyle(h1).fontSize) < 56) out.push("the headline came out small: fewer words");
  }
  return out;
}

/* ── The board ──────────────────────────────────────────────────────────────── */
const P = new URLSearchParams(location.search);
const FORMATS = { portrait: "4:5", square: "1:1", wide: "16:9", story: "Story" };
const options = [...document.querySelectorAll(".option")];
const formatsHere = Object.keys(FORMATS).filter(f => document.querySelector(`.post[data-format="${f}"]`));
let format = P.get("format") || formatsHere[0] || "portrait", picked = 0;

function postsOf(opt, f = format) { return [...opt.querySelectorAll(`.post[data-format="${f}"]`)]; }

function layout() {
  document.body.dataset.format = format;
  const cols = Math.min(options.length, format === "wide" ? 2 : 4) || 1;
  const width = Math.min(1600, innerWidth - 96), col = Math.floor((width - (cols - 1) * 40) / cols) - 2;
  document.documentElement.style.setProperty("--cols", cols);
  options.forEach(o => {
    o.querySelectorAll(".post").forEach(p => (p.closest(".slot").hidden = p.dataset.format !== format));
    o.querySelectorAll(".slot:not([hidden])").forEach(s => {
      const p = s.querySelector(".post"), k = col / p.offsetWidth;
      s.style.width = `${col}px`; s.style.height = `${p.offsetHeight * k}px`; p.style.transform = `scale(${k})`;
    });
  });
  document.querySelectorAll(".formats button").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === format));
}

function pick(i) {
  picked = (i + options.length) % options.length;
  options.forEach((o, k) => o.classList.toggle("picked", k === picked));
  const n = document.querySelector(".dock .name"); if (n) n.textContent = options[picked].dataset.name || "";
  const d = document.querySelector(".dock .pdf"); if (d) d.hidden = postsOf(options[picked]).length < 2;
}

/* ── PNG: the post drawn through an SVG, with the page's fonts and styles ───── */
const XHTML = "http://www.w3.org/1999/xhtml", SAFARI = /^((?!chrome|chromium|android).)*safari/i.test(navigator.userAgent);
async function shot(post) {
  const css = [...document.querySelectorAll("style")].map(s => s.textContent).join("\n");
  const copy = post.cloneNode(true); copy.style.transform = "none";
  const W = post.offsetWidth, H = post.offsetHeight, wrap = document.createElementNS(XHTML, "div"), style = document.createElementNS(XHTML, "style");
  wrap.setAttribute("style", `width:${W}px;height:${H}px;overflow:hidden`);
  style.textContent = css; wrap.append(style, copy);
  const img = new Image();
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><foreignObject width="100%" height="100%">${new XMLSerializer().serializeToString(wrap)}</foreignObject></svg>`);
  await img.decode();
  const c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
  if (SAFARI) for (let k = 0; k < 3; k++) { x.drawImage(img, 0, 0); await new Promise(r => setTimeout(r, 150)); }
  x.fillStyle = "#FCFAF4"; x.fillRect(0, 0, W, H); x.drawImage(img, 0, 0);
  return new Promise(r => c.toBlob(r, "image/png"));
}
const slug = s => (s || "").toLowerCase().replace(/æ/g, "ae").replace(/ø/g, "o").replace(/å/g, "a").normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
function save(blob, name) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
async function download(all) {
  const opt = options[picked], stem = `${slug(document.title) || "sanna"}-${slug(opt.dataset.name)}`;
  for (const f of all ? formatsHere : [format]) {
    const posts = postsOf(opt, f);
    for (const [i, p] of posts.entries()) {
      save(await shot(p), `${stem}-${FORMATS[f].replace(":", "x").toLowerCase()}${posts.length > 1 ? "-" + (i + 1) : ""}.png`);
      await new Promise(r => setTimeout(r, 350));
    }
  }
}
/* A carousel as one PDF, a LinkedIn document: each frame as a JPEG page at twice its size. */
async function pdf() {
  const opt = options[picked], posts = postsOf(opt), te = new TextEncoder(), parts = [], offs = []; let len = 0;
  const put = x => { const b = typeof x === "string" ? te.encode(x) : x; parts.push(b); len += b.length; };
  const obj = (id, ...body) => { offs[id] = len; put(`${id} 0 obj\n`); body.forEach(put); put("\nendobj\n"); };
  put("%PDF-1.4\n"); obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
  obj(2, `<< /Type /Pages /Kids [${posts.map((p, i) => `${3 + 3 * i} 0 R`).join(" ")}] /Count ${posts.length} >>`);
  for (const [i, post] of posts.entries()) {
    const png = await createImageBitmap(await shot(post)), c = document.createElement("canvas");
    c.width = png.width * 2; c.height = png.height * 2; c.getContext("2d").drawImage(png, 0, 0, c.width, c.height);
    const jpg = new Uint8Array(await (await new Promise(r => c.toBlob(r, "image/jpeg", 0.92))).arrayBuffer());
    const pw = post.offsetWidth * 0.75, ph = post.offsetHeight * 0.75, draw = `q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`, id = 3 + 3 * i;
    obj(id, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 ${id + 2} 0 R >> >> /Contents ${id + 1} 0 R >>`);
    obj(id + 1, `<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`);
    obj(id + 2, `<< /Type /XObject /Subtype /Image /Width ${c.width} /Height ${c.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`, jpg, "\nendstream");
  }
  const xref = len;
  put(`xref\n0 ${offs.length}\n0000000000 65535 f \n${offs.slice(1).map(o => String(o).padStart(10, "0") + " 00000 n \n").join("")}`);
  put(`trailer\n<< /Size ${offs.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  save(new Blob(parts, { type: "application/pdf" }), `${slug(document.title) || "sanna"}-${slug(opt.dataset.name)}.pdf`);
}
window.SannaExport = { shot, download, draw, check, pdf };

/* ── Start ──────────────────────────────────────────────────────────────────── */
async function start() {
  await document.fonts.ready;
  document.querySelectorAll(".post").forEach(draw);
  await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
  if (P.has("post")) {   // one post alone at full size, for the render script
    document.body.classList.add("solo");
    const p = postsOf(options[+P.get("post") - 1] || options[0], P.get("format") || "portrait")[0];
    document.body.replaceChildren(p); p.style.transform = "none";
    if (P.has("fit")) { const k = Math.min(1, (innerHeight - 16) / p.offsetHeight, (innerWidth - 16) / p.offsetWidth); p.style.transformOrigin = "0 0"; p.style.transform = `scale(${k})`; } document.body.dataset.ready = 1; return;
  }
  const bar = document.querySelector(".formats");
  if (bar) bar.innerHTML = formatsHere.map(f => `<button type="button" data-f="${f}">${FORMATS[f]}</button>`).join("");
  bar?.addEventListener("click", e => { const b = e.target.closest("button"); if (b) { format = b.dataset.f; layout(); } });
  options.forEach((o, i) => o.addEventListener("click", () => pick(i)));
  addEventListener("keydown", e => {
    if (e.key === "ArrowRight") pick(picked + 1); if (e.key === "ArrowLeft") pick(picked - 1);
    if (e.key === "Enter") download(false);
  });
  document.querySelector(".dock .one")?.addEventListener("click", e => { e.stopPropagation(); download(false); });
  document.querySelector(".dock .all")?.addEventListener("click", e => { e.stopPropagation(); download(true); });
  document.querySelector(".dock .pdf")?.addEventListener("click", e => { e.stopPropagation(); pdf(); });
  addEventListener("resize", layout);
  layout(); pick(0); document.body.dataset.ready = 1;
}
start();
})();
