# 🎂 Ananthika's Birthday Celebration Webpage

A premium, highly-animated birthday surprise website built with React, Framer Motion, and Tailwind CSS. Featuring a "Hold your breath" countdown, a high-performance scrolling photo gallery, and a heartfelt message.

## 💻 How to Run Locally

To view this project on your own computer before hosting it, follow these steps:

### Prerequisites
- Make sure you have [Node.js](https://nodejs.org/) installed on your system.

### Steps
1.  **Open your Terminal** (Command Prompt, Terminal on Mac, or VS Code Terminal).
2.  **Navigate to the project folder**:
    ```bash
    cd path/to/your/project-folder
    ```
3.  **Start a local server**:
    Since this project uses ES modules, it needs to be served through a local server. You can use `npx` to run one instantly without installing it permanently:
    ```bash
    npx serve .
    ```
4.  **Open your browser**: The terminal will show a link (usually `http://localhost:3000`). Click it or copy-paste it into your browser.

*Note: If you are using VS Code, you can also install the **"Live Server"** extension, right-click `index.html`, and select **"Open with Live Server"**.*

## 📸 How to Add Your Photos

To replace the current photos with your own, follow these steps:

1.  **Prepare your Images**: Upload your photos to an image hosting service (like [Imgur](https://imgur.com), [Cloudinary](https://cloudinary.com), or [PostImages](https://postimages.org)). 
    *   *Tip: Use high-quality vertical (portrait) photos for the best look in the sidebar.*
2.  **Open `constants.tsx`**: Locate the `PHOTOS` array in this file.
3.  **Update URLs**: Replace the existing `url` strings with the **Direct Link** to your images.
    
    ```typescript
    export const PHOTOS: Photo[] = [
      { url: "https://your-image-link-1.jpg", caption: "" },
      { url: "https://your-image-link-2.jpg", caption: "" },
      // Add as many as you like!
    ];
    ```
4.  **Save changes**: The website will automatically refresh with your new photos.

## 🚀 How to Host (Make it Live)

Since this is a frontend application, you can host it for free in minutes.

### Option 1: Vercel (Recommended - Easiest)
1.  Push your code to a **GitHub** repository.
2.  Go to [Vercel.com](https://vercel.com) and sign in with GitHub.
3.  Click **"Add New"** > **"Project"**.
4.  Import your repository. Vercel will automatically detect the settings.
5.  Click **"Deploy"**. You will get a link (e.g., `ananthika-bday.vercel.app`) to share!

### Option 2: Netlify
1.  Go to [Netlify.com](https://netlify.com).
2.  Drag and drop your project folder onto the Netlify dashboard "Deploy" area.
3.  It will give you a live URL instantly.

## ✨ Features
- **Heart Theme**: Custom "Click Me" heart button and floating background particles.
- **Cinematic Countdown**: A 10-second lag-free "Hold your breath" experience.
- **Smooth Marquee**: GPU-accelerated vertical photo scrolling.
- **Dynamic Wish**: Heartfelt AI-generated message specifically for Ananthika.
- **Ambient Music**: Auto-plays a beautiful background track (Nanbiye).

---
Developed with ❤️ by **Pratap**
