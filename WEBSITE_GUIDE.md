# Legacy Sports Park Website - User Guide

## 📋 Table of Contents
- [Overview](#overview)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)
- [Common Updates](#common-updates)
- [Step-by-Step Tutorials](#step-by-step-tutorials)
- [Project Structure](#project-structure)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)
- [Quick Reference](#quick-reference)
- [Publishing Updates](#publishing-updates)

---

## 📖 Overview

Your new website is built with modern, user-friendly technologies that make it easy to update content, add programs, and make changes without needing extensive technical knowledge. This guide will help you maintain and update your website confidently.

---

## 💻 Technologies Used

### **1. React + TypeScript**
- **What it is**: A modern JavaScript framework that makes websites fast and interactive
- **Why it matters**: Changes you make update instantly across the entire site
- **Ease of use**: ⭐⭐⭐ (Moderate - but we've made it simple)

### **2. Vite**
- **What it is**: A development tool that lets you see changes in real-time
- **Why it matters**: When you edit the site, you can preview changes immediately in your browser
- **Ease of use**: ⭐⭐⭐⭐⭐ (Very easy - runs with one command)

### **3. TailwindCSS**
- **What it is**: A styling system that uses simple class names like `text-gold` or `bg-white`
- **Why it matters**: Changing colors, spacing, and layouts is as simple as editing text
- **Ease of use**: ⭐⭐⭐⭐ (Easy once you learn the basics)

### **4. React Router**
- **What it is**: Handles navigation between pages (Basketball, Soccer, etc.)
- **Why it matters**: Adding new pages or changing URLs is straightforward
- **Ease of use**: ⭐⭐⭐⭐ (Easy - copy existing patterns)

---

## 🚀 Getting Started

### **Prerequisites**
You need to have installed:
- **Node.js** (version 16 or higher) - Download from https://nodejs.org/
- **A code editor** - We recommend VS Code (https://code.visualstudio.com/)
- **Git** (optional but recommended) - Download from https://git-scm.com/

### **Starting the Development Server**

Before making any changes, you need to run the website locally:

```bash
# 1. Open Terminal (Mac) or Command Prompt (Windows)

# 2. Navigate to the project folder
cd /path/to/legacy-launchpad

# 3. Install dependencies (only needed the first time)
npm install

# 4. Start the development server
npm run dev
```

✅ **Success!** The website will open at `http://localhost:8080` and update automatically as you make changes!

---

## ✏️ Common Updates

### **1. Updating Contact Information**

**File**: `src/components/Navigation.tsx` (Lines 115-116)

```tsx
// Find these lines and change the phone numbers:
<span>(Call or Text) Lafayette <a href="tel:7654461400" className="text-gold hover:text-gold-dark transition-colors">(765) 446-1400</a></span>
<span>Kokomo & Marion <a href="tel:7657769700" className="text-gold hover:text-gold-dark transition-colors">(765) 776-9700</a></span>
```

**Steps**:
1. Open `src/components/Navigation.tsx` in your code editor
2. Find lines 115-116
3. Replace the phone numbers
4. Save the file
5. Check `localhost:8080` - changes appear instantly!

---

### **2. Changing the Hero Video**

**File**: `src/components/HeroSection.tsx` (Line 2)

**Steps**:
1. Add your new video to the `src/assets/` folder (e.g., `new_video.mp4`)
2. Open `src/components/HeroSection.tsx`
3. Change line 2:
```tsx
// OLD:
import facilityVideo from "@/assets/facility_tour.mp4";

// NEW:
import facilityVideo from "@/assets/new_video.mp4";
```
4. Save and the new video appears!

---

### **3. Updating Hero Section Text**

**File**: `src/components/HeroSection.tsx` (Lines 24-26)

```tsx
// Change this text:
<p className="text-2xl md:text-3xl lg:text-4xl text-white mb-8 font-light leading-tight">
  Lafayette's premier sports complex with professional coaching and elite facilities
</p>
```

Just edit the text between the `<p>` and `</p>` tags!

---

### **4. Adding/Updating Menu Items**

**File**: `src/components/Navigation.tsx` (Lines 11-106)

**Example - Adding a new basketball program:**

```tsx
{
  label: "Basketball",
  items: [
    { name: "Little Dribblers", path: "/basketball/little-dribblers" },
    { name: "Legacy Legends", path: "/basketball/legacy-legends" },
    // ADD NEW PROGRAM HERE:
    { name: "Teen Elite Program", path: "/basketball/teen-elite" },
    // ...rest of the items
  ],
},
```

**Example - Changing a program name:**

```tsx
// BEFORE:
{ name: "Legacy Legends", path: "/basketball/legacy-legends" },

// AFTER:
{ name: "Legacy Stars", path: "/basketball/legacy-legends" },
// Note: Keep the path the same to avoid breaking links!
```

---

### **5. Changing Brand Colors**

**File**: `src/index.css` (Lines 8-9)

Your gold color is used throughout the site. To change it:

```css
/* Find these lines: */
--gold: 38 24 16;        /* Main gold color */
--gold-dark: 28 18 12;   /* Darker shade of gold */

/* These are HSL values. To change:
   1. Use a color picker to get your desired color
   2. Convert to HSL format
   3. Update the numbers
*/
```

**Helpful Tool**: Use https://hslpicker.com/ to find HSL values for your colors.

---

### **6. Adding/Removing Sponsors**

**File**: `src/components/Sponsors.tsx`

**To ADD a new sponsor:**

```tsx
// Step 1: Import the logo (add at top of file, around line 3-10)
import newSponsorLogo from "@/assets/Rem Sponsors/new-sponsor-logo.png";

// Step 2: Add to the sponsors array (around line 12)
const sponsors = [
  { name: "CDH Resurfacing Solutions", logo: cdhLogo },
  { name: "New Sponsor Name", logo: newSponsorLogo }, // ← Add here
  { name: "Huston Electric", logo: hustonLogo },
  // ...rest of sponsors
];
```

**To REMOVE a sponsor:**
1. Delete the import line at the top
2. Delete the corresponding line in the sponsors array

---

### **7. Updating Littles Programs**

**File**: `src/components/LittlesShowcase.tsx` (Lines 8-18)

```tsx
const littlesPrograms = [
  {
    name: "Little Dribblers",
    sport: "Basketball",
    ages: "2-8",  // ← Change age range here
    image: littleDribblers,
    path: "/basketball/little-dribblers"
  },
  // Add more programs by copying this pattern
];
```

**To add a new Littles program:**
1. Add the mascot image to `src/assets/`
2. Import it at the top of the file
3. Add a new object to the array following the same pattern

---

### **8. Changing Images**

**General Steps for ANY image:**
1. Add your new image to `src/assets/` folder
2. Find where the old image is imported (usually at top of file)
3. Change the filename:
```tsx
// OLD:
import heroImage from "@/assets/old-image.jpg";

// NEW:
import heroImage from "@/assets/new-image.jpg";
```
4. Save - the new image appears automatically!

**Supported formats**: JPG, PNG, SVG, MP4 (for videos)

---

## 📚 Step-by-Step Tutorials

### **Tutorial 1: Adding a New Sport Page**

Let's add a **Wrestling** page as an example.

#### **Step 1: Create the Page File**

1. Go to `src/pages/` folder
2. Copy `Basketball.tsx` and rename it to `Wrestling.tsx`
3. Open `Wrestling.tsx` in your editor

#### **Step 2: Edit the Page Content**

```tsx
import { SportPage } from "./SportPage";
import wrestlingImage from "@/assets/wrestling-hero.jpg"; // Your image

const Wrestling = () => {
  return (
    <SportPage
      sportName="Wrestling"
      heroImage={wrestlingImage}
      programs={{
        travel: [
          "Legacy Wrestling Club"
        ],
        youth: [
          "Youth Wrestling League (Ages 8-18)"
        ],
        adult: [
          "Adult Wrestling League"
        ],
        littles: [
          "Little Grapplers (Ages 4-8)"
        ]
      }}
    />
  );
};

export default Wrestling;
```

#### **Step 3: Add to Routing**

Open `src/App.tsx`:

```tsx
// Add import at top (around line 13):
import Wrestling from "./pages/Wrestling";

// Add routes in the Routes section (around line 40):
<Route path="/wrestling" element={<Wrestling />} />
<Route path="/wrestling/*" element={<Wrestling />} />
```

#### **Step 4: Add to Navigation Menu**

Open `src/components/Navigation.tsx` and add around line 60:

```tsx
{
  label: "Wrestling",
  items: [
    { name: "Little Grapplers", path: "/wrestling/little-grapplers" },
    { name: "Youth Wrestling", path: "/wrestling/youth" },
    { name: "Legacy Wrestling Club", path: "/wrestling/club" },
    { name: "Adult League", path: "/wrestling/adult" },
  ],
},
```

#### **Step 5: Test It!**

1. Save all files
2. Check `localhost:8080`
3. Hover over "Menu" - you should see "Wrestling" in the dropdown!
4. Click it to view your new page

---

### **Tutorial 2: Updating Sponsor Logos**

#### **Step 1: Prepare Your Logo**
- Save it in `src/assets/Rem Sponsors/` folder
- Name it something simple like `new-sponsor.png`
- Best size: 300px x 150px (will auto-resize)

#### **Step 2: Import the Logo**

Open `src/components/Sponsors.tsx`:

```tsx
// Add at top with other imports (around line 3-10):
import newSponsorLogo from "@/assets/Rem Sponsors/new-sponsor.png";
```

#### **Step 3: Add to Sponsors List**

```tsx
// Find the sponsors array (around line 12):
const sponsors = [
  { name: "CDH Resurfacing Solutions", logo: cdhLogo },
  { name: "Huston Electric", logo: hustonLogo },
  { name: "Your New Sponsor Name", logo: newSponsorLogo }, // ← Add here
  // ...rest of sponsors
];
```

#### **Step 4: Verify**
Save and check the Sponsors section on the homepage!

---

### **Tutorial 3: Changing the Homepage Layout Order**

Want to move sections around on the homepage?

**File**: `src/pages/Index.tsx`

```tsx
const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <BannerSection />
      <LittlesShowcase />
      <ClubSection />
      <LeaguesSection />
      <TournamentsSection />
      <TrainingSection />
      <CampsClinicsSection />
      <Testimonials />
      <Sponsors />
      <Footer />
    </div>
  );
};
```

**To reorder**: Simply cut and paste the component lines in the order you want!

Example - Move Testimonials before Training:
```tsx
      <LeaguesSection />
      <TournamentsSection />
      <Testimonials />      {/* Moved here */}
      <TrainingSection />
      <CampsClinicsSection />
      <Sponsors />
```

---

## 📁 Project Structure

```
legacy-launchpad/
├── src/
│   ├── assets/                    # 📸 Images, videos, logos
│   │   ├── Rem Sponsors/         # Sponsor logos
│   │   ├── Little-*.jpg          # Littles program mascots
│   │   ├── facility_tour.mp4     # Hero video
│   │   └── legacysportsclub_logo.png
│   │
│   ├── components/                # 🧩 Reusable sections
│   │   ├── Navigation.tsx        # Top menu
│   │   ├── HeroSection.tsx       # Homepage video section
│   │   ├── LittlesShowcase.tsx   # Littles Programs
│   │   ├── ClubSection.tsx       # Club programs
│   │   ├── Sponsors.tsx          # Sponsor logos
│   │   ├── Footer.tsx            # Bottom of page
│   │   └── ...                   # Other components
│   │
│   ├── pages/                     # 📄 Main pages
│   │   ├── Index.tsx             # Homepage
│   │   ├── Basketball.tsx        # Basketball page
│   │   ├── Soccer.tsx            # Soccer page
│   │   ├── Volleyball.tsx        # Volleyball page
│   │   ├── Football.tsx          # Football page
│   │   ├── Cheer.tsx             # Cheer page
│   │   ├── Baseball.tsx          # Baseball/Softball page
│   │   ├── Tournaments.tsx       # Tournaments page
│   │   ├── CampsClinics.tsx      # Camps & Clinics page
│   │   └── PerformanceTraining.tsx
│   │
│   ├── App.tsx                    # 🔀 Routing configuration
│   ├── index.css                  # 🎨 Global styles & colors
│   └── main.tsx                   # Entry point (rarely change)
│
├── package.json                   # Dependencies list
├── WEBSITE_GUIDE.md              # 📖 This guide!
└── README.md                      # Project info
```

---

## 🎯 Key Files You'll Edit Most Often

| File | What It Controls | How Often You'll Edit |
|------|------------------|----------------------|
| `src/components/Navigation.tsx` | Menu items, phone numbers | Often |
| `src/components/HeroSection.tsx` | Homepage video and main text | Sometimes |
| `src/components/LittlesShowcase.tsx` | Littles Programs section | Sometimes |
| `src/components/Sponsors.tsx` | Sponsor logos | Often |
| `src/pages/Basketball.tsx` (etc.) | Individual sport pages | Sometimes |
| `src/pages/Index.tsx` | Homepage layout/sections | Rarely |
| `src/index.css` | Colors and fonts | Rarely |

---

## ✅ Best Practices

### **1. Always Test Locally First**
```bash
# Start the dev server
npm run dev

# Make your changes
# Check localhost:8080
# If it looks good, you can publish
```

### **2. Make One Change at a Time**
- Change one thing
- Test it
- If it works, move to the next change
- If it breaks, undo and try again

### **3. Keep Backups with Git**

Git saves snapshots of your work:

```bash
# After making changes that work:
git add .
git commit -m "Updated basketball programs"

# To see history:
git log

# To undo the last change:
git revert HEAD
```

### **4. Use Descriptive Commit Messages**
```bash
# ✅ Good:
git commit -m "Added new Wrestling program page"
git commit -m "Updated sponsor logos for 2024"
git commit -m "Changed hero video to summer camp footage"

# ❌ Bad:
git commit -m "updates"
git commit -m "changes"
git commit -m "fixed stuff"
```

### **5. Keep File Names Consistent**
- Use lowercase for image files: `wrestling-hero.jpg` not `Wrestling-Hero.JPG`
- No spaces in filenames: `new-sponsor-logo.png` not `new sponsor logo.png`
- Be consistent with naming patterns

---

## 🔧 Troubleshooting

### **Problem: Website Won't Start**

**Error message**: `Cannot find module` or `ENOENT`

**Solution**:
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
npm run dev
```

---

### **Problem: Changes Aren't Showing**

**Solution 1**: Hard refresh your browser
- **Mac**: `Cmd + Shift + R`
- **Windows/Linux**: `Ctrl + Shift + R`

**Solution 2**: Stop and restart the dev server
```bash
# Press Ctrl+C to stop
# Then restart:
npm run dev
```

---

### **Problem: Build Fails**

```bash
npm run build
```

Read the error message carefully - it will tell you:
- Which file has the error
- What line number
- What the problem is

Common issues:
- Missing comma `,` or bracket `}`
- Typo in import path
- Missing closing tag in JSX

---

### **Problem: Image Not Showing**

**Checklist**:
1. ✅ Is the image in `src/assets/` folder?
2. ✅ Is the filename spelled correctly in the import?
3. ✅ Is the image format supported? (JPG, PNG, SVG, GIF)
4. ✅ Did you save the file after making changes?

---

### **Problem: Menu Item Not Clickable**

Make sure you have both:
1. Added the menu item in `Navigation.tsx`
2. Created the route in `App.tsx`
3. Created the page file in `pages/`

All three must match!

---

## 📋 Quick Reference Cheat Sheet

### **Common Tasks**

| Task | File to Edit | Approximate Line |
|------|-------------|------------------|
| Change phone numbers | `Navigation.tsx` | 115-116 |
| Update hero text | `HeroSection.tsx` | 24-26 |
| Change hero video | `HeroSection.tsx` | 2 |
| Add sponsor | `Sponsors.tsx` | 12+ |
| Change gold color | `index.css` | 8-9 |
| Add menu item | `Navigation.tsx` | 11-106 |
| Reorder homepage sections | `Index.tsx` | 14-28 |
| Update Littles ages | `LittlesShowcase.tsx` | 8-18 |

### **TailwindCSS Quick Reference**

Common classes you'll see:

| Class | What It Does |
|-------|--------------|
| `text-gold` | Gold text color |
| `bg-white` | White background |
| `text-xl` | Extra large text |
| `mb-4` | Margin bottom (spacing) |
| `hover:text-gold` | Turns gold on mouse hover |
| `font-bold` | Bold text |
| `uppercase` | UPPERCASE TEXT |

**Full docs**: https://tailwindcss.com/docs

---

## 🚀 Publishing Updates

When you're ready to publish your changes to the live website:

### **Step 1: Build for Production**
```bash
npm run build
```

This creates a `dist/` folder with your optimized website.

### **Step 2: Upload to Your Web Host**

The exact steps depend on your hosting provider:

#### **If using Netlify, Vercel, or similar:**
1. Connect your GitHub repository
2. They auto-deploy when you push changes
3. No manual upload needed!

#### **If using traditional hosting (cPanel, FTP):**
1. Upload contents of `dist/` folder to your web server
2. Usually goes in `public_html/` or `www/` folder
3. Use FileZilla or your host's file manager

### **Step 3: Test the Live Site**
- Visit your website URL
- Click through pages to make sure everything works
- Test on mobile devices too!

---

## 📚 Learning Resources

Want to learn more? Here are helpful resources:

### **Beginner Friendly**
- **React Tutorial**: https://react.dev/learn/tutorial-tic-tac-toe
- **TailwindCSS Playground**: https://play.tailwindcss.com/
- **JavaScript Basics**: https://javascript.info/

### **Video Tutorials**
- **React in 100 Seconds**: https://www.youtube.com/watch?v=Tn6-PIqc4UM
- **TailwindCSS Crash Course**: Search YouTube for "Traversy Media Tailwind"

### **Reference Docs**
- **React**: https://react.dev/
- **TailwindCSS**: https://tailwindcss.com/docs
- **TypeScript**: https://www.typescriptlang.org/docs/
