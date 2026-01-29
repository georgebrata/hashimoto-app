# Hashimoto's Helper

A comprehensive React.js frontend application for psycho-educational support and self-management of Hashimoto's thyroiditis. This client-side only application provides a modern, accessible, and empowering platform for individuals managing this autoimmune condition.

## Features

### 🏥 Mr. Hashimoto's File (Disease Information)
- Comprehensive disease education in an approachable format
- Symptom library with management tips
- Lifestyle impact guidance
- Interactive, expandable content sections

### 💡 Daily Tips Module
- **Stress Management**: Interactive breathing exercises (4-1-4-1) and grounding techniques (5-4-3-2-1)
- **Sleep Hygiene**: 15-minute structured bedtime routine
- **Gentle Movement**: Chair exercises and progressive muscle relaxation
- **Nutrition**: Weekly anti-inflammatory recipes with dietary tags

### 📊 Personal Data & Graphics
- Daily health tracking (medication, sleep, activity, energy, stress)
- Medical data visualization with normal range indicators
- User profile management
- Data export functionality
- Adherence calendars and progress tracking

### 💬 Community Support
- Thematic chat rooms for peer support
- Anonymous posting options
- Reaction system ("I understand", "I've been there")
- Tag-based message filtering
- Moderated environment with community guidelines

## Technical Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom theme
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Storage**: SessionStorage abstraction layer
- **Date Handling**: date-fns

## Architecture

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   ├── layout/       # Layout components
│   └── modules/      # Feature-specific components
├── pages/            # Main application pages
├── services/         # Data services and storage
├── data/             # Mock data and constants
├── types/            # TypeScript type definitions
├── theme/            # Design system and theme
├── hooks/            # Custom React hooks
└── utils/            # Utility functions
```

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd hashimoto-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`.

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## Deployment

### Vercel (Recommended)

1. Connect your repository to Vercel
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `build`
   - Install Command: `npm install`

3. Deploy automatically on each commit to main branch

### Other Platforms

The application is a standard React SPA and can be deployed to:
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

## Data Persistence

The application uses `sessionStorage` for data persistence, meaning:
- Data persists during the browser session
- Data is cleared when the browser is closed
- No backend or external APIs required
- Privacy-focused approach

## Accessibility Features

- ARIA labels and semantic HTML
- Keyboard navigation support
- Screen reader compatibility
- High contrast color ratios (4.5:1+)
- Focus indicators
- Responsive design for all devices

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Development

### Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run test suite
- `npm run eject` - Eject from Create React App (not recommended)

### Code Style

The project follows:
- TypeScript strict mode
- Functional components with hooks
- Named exports
- Tailwind CSS for styling
- ESLint + Prettier for code formatting

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions about this application, please open an issue in the repository.

---

**Note**: This application is for educational and self-management purposes only. It does not replace professional medical advice, diagnosis, or treatment. Always consult with healthcare providers for medical concerns.