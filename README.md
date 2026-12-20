# Aurora — Universal AI-Powered Career Intelligence Platform (Frontend)

A dark, cinematic React + Vite frontend prototype featuring a live interactive Canvas 2D particle eagle, mock Google sign-in, three assessment tracks (Beginner discovery, adaptive Intermediate & Advanced), skill visualizations, and six connected career tools.

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Notes for Backend Integration

- **Authentication**: `src/services/auth.ts` (`signInWithGoogleMock`, `signOutMock`)
- **Simulated APIs**: `src/services/api.ts` (`runCodeMock`, `evaluateCaseMock`, `askAssistantMock`)
- **Sample Data**: `src/data/index.ts` (compact 2-field setup: Software Development [IT] and Business & Strategy [Non-IT])
- **Local Persistence**: `src/context/AppContext.tsx` saves assessment history, roadmap checkboxes, resume edits, and preferences in `localStorage`.

All assessment scores, job listings (`Sample listing`), code runner output, and assistant replies are frontend mock data until connected to a real backend.
