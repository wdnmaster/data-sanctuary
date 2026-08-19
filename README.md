# ⚡ Data Sanctuary (Cyberpunk Edition) — Week 5 Assignment

A sleek, responsive, cyberpunk-themed web application titled "Taming Global Chaos with App State" that sanitizes messy inventory datasets in real-time using client-side JavaScript array manipulation and dynamic DOM updates.

🌐 Live Demo: https://agent-6a85f7ba5ea--transcendent-bombolone-5f955a.netlify.app/
🔗 Repository: https://github.com/wdnmaster/data-sanctuary

---

## 🚀 Features

* Data Sanitization: Filters out invalid values (undefined, numbers, empty strings, whitespace-only entries, and dummy placeholder strings like "UNKNOWN_PRODUCT").
* Cyberpunk UI Theme: Styled with glowing CSS gradients, neon accents, glassmorphism panel blur, and custom animation delays for staggered list reveals.
* Dual-Panel Display: Displays raw JSON input side-by-side with the cleaned, formatted output.
* Responsive Layout: Built using modern CSS Grid and Flexbox for seamless viewing across mobile and desktop devices.

---

## 🛠️ Data Cleaning Logic

The core filtering function processes dirty raw arrays using explicit JS type checking and string trimming:

function cleanData(inventory) 
    return inventory.filter(item => 
        return (
            typeof item === 'string' &&
            item.trim() !== "" &&
            item !== "UNKNOWN_PRODUCT"
        );
    );


---

## 🧰 Tech Stack

* HTML5: Semantic structure and document layout.
* CSS3: Custom properties (variables), Grid, Flexbox, backdrop filters, and keyframe animations.
* JavaScript (ES6+): Array methods (.filter(), .forEach()), DOM manipulation, and dynamic inline styling.
* Hosting / Deployment: Netlify & Cloudflare Workers support.

---

## 📦 Getting Started

1. Clone the repository:
   git clone https://github.com/wdnmaster/data-sanctuary.git
   cd data-sanctuary

2. Run locally:
   Open index.html directly in any browser or launch it with Live Server in VS Code.

---

## 📄 License

Distributed under the MIT License.
