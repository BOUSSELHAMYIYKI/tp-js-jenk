# tp-js-jenk

Projet JavaScript avec interface gérée, tests unitaires et intégration Jenkins.

## 📁 Structure du projet

```
tp-js-jenk/
├── src/
│   ├── index.js              # Point d'entrée principal
│   └── ui/
│       └── UIManager.js      # Gestionnaire d'interface
├── tests/
│   └── UIManager.test.js     # Tests unitaires
├── Jenkinsfile               # Pipeline Jenkins
├── package.json              # Configuration npm
├── jest.config.js            # Configuration Jest
└── README.md                 # Ce fichier
```

## 🚀 Installation

```bash
npm install
```

## 🧪 Tests

Exécuter les tests:
```bash
npm test
```

Exécuter les tests en mode watch:
```bash
npm run test:watch
```

## 📝 Linting

Vérifier le code:
```bash
npm run lint
```

## 🏃 Démarrage

```bash
npm start
```

## 🔨 Build

```bash
npm run build
```

## 📋 Pipeline Jenkins

Le fichier `Jenkinsfile` définit un pipeline automatisé avec les étapes suivantes:

1. **Checkout** - Clone le code du référentiel
2. **Install Dependencies** - Installe les dépendances npm
3. **Lint** - Vérifie la qualité du code
4. **Test** - Exécute les tests unitaires
5. **Build** - Construit l'application

## 🎯 Fonctionnalités

- **UIManager** - Classe pour gérer l'interface utilisateur
  - Initialisation de l'interface
  - Gestion des composants
  - Gestion des thèmes
  - Gestion d'état

## 📜 License

MIT
