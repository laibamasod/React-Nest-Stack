# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default tseslint.config({
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
});
```

- Replace `tseslint.configs.recommended` to `tseslint.configs.recommendedTypeChecked` or `tseslint.configs.strictTypeChecked`
- Optionally add `...tseslint.configs.stylisticTypeChecked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and update the config:

```js
// eslint.config.js
import react from 'eslint-plugin-react';

export default tseslint.config({
  // Set the react version
  settings: { react: { version: '18.3' } },
  plugins: {
    // Add the react plugin
    react,
  },
  rules: {
    // other rules...
    // Enable its recommended rules
    ...react.configs.recommended.rules,
    ...react.configs['jsx-runtime'].rules,
  },
});
```

![image](https://github.com/user-attachments/assets/6f36ede3-fad6-47e2-98f1-2340d62ff937)
![image](https://github.com/user-attachments/assets/d8fb2c06-012c-48be-893d-c003fe28f727)
![image](https://github.com/user-attachments/assets/15052ebe-7422-44bc-8492-8cb0fd297b4d)
![image](https://github.com/user-attachments/assets/ff5b6618-58bf-4ec2-b19b-79576c9928e7)
![image](https://github.com/user-attachments/assets/a9ceddb6-cfd0-40fe-b9b7-abb3666cbeea)
![image](https://github.com/user-attachments/assets/e07691d7-23a9-403b-ac0b-3f56a23ab1d2)
![image](https://github.com/user-attachments/assets/a0512a6a-a590-41e2-884f-8a0b8fcd8240)
![image](https://github.com/user-attachments/assets/984f34bd-321d-4c09-87dc-cc2f06141613)
![image](https://github.com/user-attachments/assets/57c5ae7e-ac74-46f6-9306-04537eede27b)
![image](https://github.com/user-attachments/assets/7997e27e-095e-4e01-9caf-72a63803863d)
![image](https://github.com/user-attachments/assets/973e9650-8ee2-4902-bae3-e03765be4a4c)
![image](https://github.com/user-attachments/assets/5afb596f-8f56-4874-8a42-ea9bac63a42f)
![image](https://github.com/user-attachments/assets/566919e3-6e5c-43f2-9372-f52df1c2a07c)
![image](https://github.com/user-attachments/assets/4e3a2d48-8e31-4ee5-8724-146bdb11b448)
![image](https://github.com/user-attachments/assets/b2ec9c28-e7ab-4048-9012-7e79f7f5cc51)
