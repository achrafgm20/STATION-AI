# **CAHIER DES CHARGES : Station 2 \- Le Studio Créatif**

**Promesse Visiteur :** "Passez d'une idée floue à une stratégie structurée et un site web en ligne en 3 minutes."

**Objectif Principal :** Démontrer la puissance de l'IA générative non seulement sur la structuration de la pensée (Business Model), mais aussi sur l'exécution technique instantanée (Code & Déploiement).

## **1\. Parcours Utilisateur & Scénographie (UI/UX)**

Cette station nécessite idéalement **deux écrans** (ou un très grand écran scindé en deux) pour l'effet "Wow" : un pour la stratégie, un pour le code.

* **Étape 1 : Le Pitch Brut (0:00 \- 1:00)**  
  * **UI (Écran 1\) :** Interface épurée avec un visualiseur d'ondes sonores.  
  * **Action :** L'utilisateur parle dans le micro. Le texte se transcrit en direct.  
* **Étape 2 : La Clarification (1:00 \- 1:15)**  
  * **UI (Écran 1\) :** Le texte brut se métamorphose en 4 blocs nets : *Problème, Cible, Solution, Offre*.  
  * **Action :** Validation rapide avec l'animateur.  
* **Étape 3 : L'Architecture Stratégique (1:15 \- 1:45)**  
  * **UI (Écran 1\) :** Apparition progressive d'un Business Model Canvas. Les cases se remplissent une à une avec un effet de frappe. Une carte latérale affiche la mini-étude de marché ciblée sur le Souss-Massa.  
* **Étape 4 : La Claque Technique \- Live Coding (1:45 \- 2:30)**  
  * **Action :** L'animateur clique sur "Générer le produit".  
  * **UI (Écran 2\) :** L'écran simule un éditeur de code (type VS Code). Le public voit les lignes de code (HTML/Tailwind CSS) s'écrire à toute vitesse.  
  * **UI (Écran 1\) :** En parallèle, une fenêtre de prévisualisation affiche la page vitrine qui prend forme visuellement en temps réel au fur et à mesure que le code s'écrit.  
* **Étape 5 : La Mise en Ligne (2:30 \- 3:00)**  
  * **UI :** Un terminal virtuel affiche "Déploiement en cours... Succès \!". Un QR Code géant apparaît avec une URL courte.  
  * **Livrable :** Le visiteur scanne, ouvre son site fonctionnel, et reçoit (via un bouton de téléchargement) son PDF contenant le BMC, l'étude Souss-Massa et ses 3 prochaines actions.

  ## **2\. Architecture Technique (Stack Full Stack)**

Pour gérer la transcription, le *streaming* de texte et le déploiement instantané, l'architecture doit être nerveuse.

### **2.1. Front-End (Interface & Effet Live Coding)**

* **Framework :** React.js. Indispensable pour gérer les états multiples (les 9 blocs du BMC) sans recharger la page.  
* **Effet d'écriture de code :** Utilisation d'une librairie comme react-type-animation ou la gestion du flux réseau (Server-Sent Events) pour faire défiler le code HTML renvoyé par l'IA dans un composant stylisé avec Prism.js ou Highlight.js (pour la coloration syntaxique).  
* **Rendu Live :** Le code HTML généré est injecté de manière sécurisée dans une \<iframe\> (avec l'attribut srcDoc) pour que le visiteur voie la page se construire.

  ### **2.2. Back-End & Déploiement**

* **Orchestrateur :** Node.js/Express ou FastAPI (idéal pour gérer l'asynchrone des LLMs de manière fluide). Le backend reçoit le pitch, lance la génération du BMC, et lance *en parallèle* la génération du code de la landing page.

  ## **3\. Cartographie des APIs & IA**

| Composant | API / Outil | Rôle |
| :---- | :---- | :---- |
| **Speech-to-Text** | Whisper API (Groq) | Transcription instantanée du pitch, même informel. |
| **Stratégie (BMC & Marché)** | Llama 3 70B (via Groq) | Extraction ultra-rapide des concepts. Le prompt doit forcer un format de sortie JSON strict pour pré-remplir les composants React du Canvas. |
| **Génération de Code** | Llama 3 70B (via Groq) | Prompt spécifique : "Génère uniquement du code HTML avec Tailwind CSS intégré, pour une landing page moderne. Pas de markdown." |

  ## 

  ## **4\. Stratégie de Résilience (Offline Fallback)**

Le live-coding est risqué si le modèle IA commence à délirer ou si l'API lâche.

* **Templates de secours :** Intégrer dans le code source 5 templates HTML/Tailwind pré-faits (E-commerce, Service, Tech, Tourisme, Agriculture).  
* **Bascule silencieuse :** Si la génération de code de l'IA échoue ou prend plus de 15 secondes, le backend injecte les informations du visiteur (Nom du projet, Slogan, Contact) dans le template statique correspondant à son secteur, et l'envoie à Netlify. L'utilisateur a toujours son site et le flux n'est pas interrompu.