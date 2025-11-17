Instructions for mobile assets

- Create the following directories inside `mobile/assets/`:
  - `images/` - put app images (logo, placeholders) here.
  - `fonts/` - put font files (e.g. `Inter-Regular.ttf`, `Inter-Bold.ttf`) here.

- Update `mobile/App.tsx` to uncomment and require the images and fonts you copied.

Example (in `mobile/App.tsx`):

```ts
const images: any[] = [
  require('./assets/images/Logo.png'),
  require('./assets/images/user.jpg'),
];

const fontsToLoad: Record<string, any> = {
  'Inter-Regular': require('./assets/fonts/Inter-Regular.ttf'),
  'Inter-Bold': require('./assets/fonts/Inter-Bold.ttf'),
};
```

- After copying assets, run from `mobile/`:

```powershell
npm install --legacy-peer-deps
npx expo start -c
```

- If you prefer to bundle fonts via `app.json`, you can also declare them there, but `expo-font` loading in `App.tsx` is recommended.
