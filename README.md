# HuzzuFit - Pro Mobile Fitness Logger

A sleek, high-performance fitness workout logger built with React and Tailwind CSS. Log your workouts, track volume and sets, and manage rest periods with an intuitive mobile-first interface.

## Features

✅ **Workout Logging** - Log exercises with sets, reps, and body part categories  
✅ **Rest Timer** - Automatic 60-second rest timer after each workout  
✅ **Statistics** - Track total volume (in lbs) and total sets hit  
✅ **History View** - View all logged workouts with dates  
✅ **Local Storage** - All data persists in browser storage  
✅ **Mobile-Optimized** - Responsive design perfect for gym use  
✅ **Dark Theme** - Eye-friendly black and red theme  

## Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/mohammedhuzaifa9494-prog/huzzu-fit.git
cd huzzu-fit

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Usage

### Logging a Workout
1. Enter the exercise name (e.g., "BENCH PRESS")
2. Select the body part category
3. Enter number of sets and reps
4. Click "LOG SESSION"
5. Rest timer automatically starts for 60 seconds

### Viewing History
1. Click the "HISTORY" tab
2. View all logged workouts with dates
3. Delete any workout by clicking the ✕ button

### Statistics
- **Volume**: Total volume = sets × reps (sum of all workouts)
- **Sets**: Total sets hit across all workouts

## Project Structure

```
huzzu-fit/
├── src/
│   ├── components/
│   │   └── HuzzuFitFinal.jsx    # Main component
│   ├── App.jsx                  # App wrapper
│   ├── main.jsx                 # Entry point
│   └── index.css                # Tailwind imports
├── index.html                   # HTML template
├── vite.config.js              # Vite configuration
├── tailwind.config.js           # Tailwind configuration
├── package.json                 # Dependencies
└── README.md                    # This file
```

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **LocalStorage API** - Data persistence

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## Local Storage

All workouts are stored in browser's localStorage under the key `huzzu_v1_data`. Clear your browser cache to reset the app.

## Future Enhancements

- [ ] Exercise library with suggested sets/reps
- [ ] Weekly/monthly statistics
- [ ] Custom rest timer duration
- [ ] Export workout data as CSV/JSON
- [ ] PWA support for offline access
- [ ] Haptic feedback on mobile
- [ ] Dark/light theme toggle
- [ ] Cloud sync with user accounts

## License

MIT

## Author

Created by [@mohammedhuzaifa9494-prog](https://github.com/mohammedhuzaifa9494-prog)