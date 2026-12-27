// const fs = require("fs")
// const http = require("http")

// header
const header = document.querySelector(".header")
header.innerHTML = `
<h1>Browser Croquis</h1>
`

// navbar
const sidebar = document.querySelector(".sidebar")
sidebar.innerHTML = `
<ul id="menu-sidebar">
    <li>Make new folder</li>
    <li>Select folder</li>
    <li>Add images to selected folder</li>
    <li>Start croquis session</li>
    <li>stats</li>
</ul>
`

// footer
const footer = document.querySelector(".footer")
footer.innerHTML = `
<ul id="btns-session-interaction">
    <li><button>Set interval</button></li>
    <li><button>Play</button></li>
    <li><button>Pause</button></li>
    <li><button>Resume</button></li>
</ul>
`