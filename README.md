![AURORA AI horizontal banner, face scan, element result, lucky gemstone](assets/aurora-app-screens.webp)

<p align="center">
  <img src="assets/aurora-ai-logo.webp" alt="AURORA AI logo" width="170">
</p>

<h1 align="center">AURORA AI</h1>

<p align="center"><strong>Face Aura Reading and Gemstone Oracle App by RichKeyRick</strong></p>

<p align="center"><em>A face is a field of signals. A gemstone is light, trapped in crystal. AURORA AI reads the first and matches it to the second.</em></p>

<p align="center">Scan your face. Discover your element. Find the gemstone that matches your aura today.</p>

<p align="center">
  <a href="https://github.com/richkeyricks/aurora-ai-face-aura-gemstone"><img src="https://img.shields.io/github/stars/richkeyricks/aurora-ai-face-aura-gemstone?style=for-the-badge&color=0e7a4f&label=Stars" alt="GitHub stars"></a>
  <a href="https://github.com/richkeyricks/aurora-ai-face-aura-gemstone/forks"><img src="https://img.shields.io/github/forks/richkeyricks/aurora-ai-face-aura-gemstone?style=for-the-badge&color=b8860b&label=Forks" alt="GitHub forks"></a>
  <a href="https://github.com/richkeyricks/aurora-ai-face-aura-gemstone/releases"><img src="https://img.shields.io/github/v/release/richkeyricks/aurora-ai-face-aura-gemstone?style=for-the-badge&color=0b1f17&label=Release" alt="Latest release"></a>
  <a href="https://richkeyrick.com"><img src="https://img.shields.io/badge/Built_by-RichKeyRick-0e7a4f?style=for-the-badge" alt="Built by RichKeyRick"></a>
</p>

<p align="center">
  <a href="https://github.com/richkeyricks/aurora-ai-face-aura-gemstone"><img src="https://img.shields.io/badge/%E2%AD%90_Star_this_Repo-0e7a4f?style=for-the-badge" alt="Star this repo"></a>
  <a href="https://github.com/richkeyricks"><img src="https://img.shields.io/badge/Follow_RichKeyRick-b8860b?style=for-the-badge" alt="Follow RichKeyRick"></a>
  <a href="https://richkeyrick.com"><img src="https://img.shields.io/badge/Build_Your_Own_AI_App-0b1f17?style=for-the-badge" alt="Build your own AI app"></a>
  <a href="https://www.youtube.com/@richkeyrick"><img src="https://img.shields.io/badge/YouTube-1a1a1a?style=for-the-badge" alt="YouTube"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/PWA-Installable-0e7a4f?style=flat-square" alt="PWA">
  <img src="https://img.shields.io/badge/Computer_Vision-Face_Analysis-b8860b?style=flat-square" alt="Computer vision">
  <img src="https://img.shields.io/badge/Voice_AI-Conversation-0b1f17?style=flat-square" alt="Voice AI">
  <img src="https://img.shields.io/badge/Five_Elements-Wu_Xing-14532d?style=flat-square" alt="Five elements">
  <img src="https://img.shields.io/badge/Bilingual-ID_EN-7c5c10?style=flat-square" alt="Bilingual">
  <img src="https://img.shields.io/badge/Commerce-Ready-0e7a4f?style=flat-square" alt="Commerce ready">
</p>

## What is AURORA AI?

AURORA AI is a consumer AI app experience built by RichKeyRick for a jade and gemstone brand. It turns an old, familiar ritual, reading a face and choosing a lucky stone, into a fast phone experience: point the camera at your face, get your aura and element reading, then see the gemstone of the day and ask follow-up questions by voice or text.

This repository is the public showcase. The production code stays closed, the same way a studio shows the finished jewel without handing over the workshop.

![FW JADE jade gemstone with golden aura rings](assets/fw-jade-banner.webp)

## The experience in 30 seconds

| Step | What happens | Why people share it |
|---|---|---|
| 1. Scan | One big touch control starts the face and aura reading | No menus, no learning curve |
| 2. Discover | Your element is revealed with a luxury emerald and gold result | It feels personal, like a reading made only for you |
| 3. Match | A gemstone is matched to your element and aura today | A beautiful object people want to screenshot |
| 4. Ask | Voice or text questions about aura, stones, and feng shui | The conversation keeps going after the result |
| 5. Return | A new lucky stone of the day, every day | A daily ritual with a daily reason to open the app |

## A human moment, not just an algorithm

![A woman with jade earrings smiling while AURORA AI scans her face with golden aura rings](assets/aurora-woman-natural-wide.webp)

<p align="center"><em>She came for a gemstone. She stayed because the reading felt like it knew her.</em></p>

That smile is the product. Behind it sits landmark geometry, five elements reasoning, and a gemstone catalog. In front of it sits a person who feels seen in thirty seconds. RichKeyRick builds both sides of that moment: the machine that computes, and the feeling that makes people come back tomorrow.

## Watch AURORA AI in action

[![Watch AURA AI Powered by FW JADE on YouTube](https://img.youtube.com/vi/0FJOl8nMEg4/maxresdefault.jpg)](https://www.youtube.com/watch?v=0FJOl8nMEg4)

<p align="center">
  <a href="https://www.youtube.com/watch?v=0FJOl8nMEg4"><img src="https://img.shields.io/badge/%E2%96%B6_Watch_the_Video-0e7a4f?style=for-the-badge" alt="Watch the video"></a>
</p>

In the video, RichKeyRick walks through how FW JADE uses AI to lift sales, and how the same SaaS AI pattern can be built for B2B and B2C businesses.

## Future self, success path, and the time it takes

![Future self portrait, a confident businesswoman with jade earrings](assets/aurora-future-self.webp)

AURORA AI goes one step further than a reading. It shows a **future self photo**, estimates **when success becomes reachable**, and gives the **exact stages that must be done** to get there. The prediction can come true for a simple reason: the stages change behavior, and behavior is what the future is made of.

The mathematics is compounding, $A = P(1+r)^n$, small daily gains repeated until they dominate. The physics is trajectory, $x(t) = x_0 + v_0 t + \frac{1}{2} a t^2$, where constant acceleration beats occasional effort because time is squared. The probability is Bayesian, updated every week from real completed stages, so the success window is a living estimate, never a fortune told once.

Stages: define the future self, decompose the goal, one daily action with no zero days, weekly review, environment design, and identity lock. Full research note: [docs/future-success.md](docs/future-success.md)

## System architecture

```mermaid
flowchart TB
    subgraph Client
        CAM[Camera face capture]
        UI[One touch interface]
        VOICE[Voice input output]
        CACHE[Offline cache]
    end
    subgraph Perception
        FACE[Face landmarks]
        RATIO[Proportion ratios]
        SYM[Symmetry scoring]
        AURA[Aura color mapping]
    end
    subgraph Knowledge
        MIAN[Mian xiang tradition]
        WUXING[Wu Xing graph]
        FENG[Feng shui guidance]
        GEMS[Gemstone catalog]
    end
    subgraph Intelligence
        ORACLE[Oracle reasoning]
        CHAT[Conversation]
        DAILY[Lucky stone daily]
        SHARE[Share cards]
    end
    subgraph Platform
        AUTH[Accounts history]
        PAY[Payments]
        DB[Database storage]
        ANALYTICS[Analytics loop]
    end
    CAM --> FACE --> RATIO --> SYM --> AURA --> ORACLE
    MIAN --> ORACLE
    WUXING --> ORACLE
    FENG --> ORACLE
    GEMS --> ORACLE
    ORACLE --> UI
    ORACLE --> DAILY --> SHARE
    VOICE --> CHAT --> ORACLE
    UI --> AUTH --> DB
    UI --> PAY --> DB
    CACHE --> UI
    DB --> ANALYTICS --> ORACLE
```

## Reading sequence

```mermaid
sequenceDiagram
    actor User
    participant App as AURORA App
    participant Vision as Vision Layer
    participant Oracle as Oracle Engine
    participant Catalog as Gemstone Catalog
    User->>App: Open app, one touch scan
    App->>Vision: Capture face frame
    Vision->>Vision: Landmarks, ratios, symmetry
    Vision->>Oracle: Aura feature vector
    Oracle->>Oracle: Element inference, Wu Xing balance
    Oracle->>Catalog: Query matching stones
    Catalog-->>Oracle: Ranked gemstone candidates
    Oracle-->>App: Reading, element, lucky stone
    App-->>User: Luxury result card
    User->>App: Ask by voice or text
    App->>Oracle: Follow-up question with context
    Oracle-->>User: Conversational answer
    App-->>User: Tomorrow, a new lucky stone
```

## Five elements, five stones

![Five element gemstones, jade, ruby, citrine, moonstone, and sapphire](assets/aurora-five-elements.webp)

```mermaid
flowchart LR
    WOOD[Wood green jade] -->|feeds| FIRE[Fire ruby]
    FIRE -->|creates| EARTH[Earth citrine]
    EARTH -->|bears| METAL[Metal moonstone]
    METAL -->|carries| WATER[Water sapphire]
    WATER -->|nourishes| WOOD
    WOOD -.->|controls| EARTH
    EARTH -.->|controls| WATER
    WATER -.->|controls| FIRE
    FIRE -.->|controls| METAL
    METAL -.->|controls| WOOD
```

| Element | Stone | Color field | Mood of the reading |
|---|---|---|---|
| Wood | Green jade | Emerald green | Growth, calm, new beginnings |
| Fire | Ruby | Deep red | Energy, courage, visibility |
| Earth | Citrine | Golden amber | Stability, patience, steady fortune |
| Metal | Moonstone | Silver white | Clarity, focus, clean decisions |
| Water | Sapphire | Midnight blue | Intuition, flow, quiet depth |

## The mathematics of a face

A face can be described as geometry before it is described as destiny. Landmark points form ratios, ratios form balance, and balance is what the eye reads as harmony. The golden ratio, phi, appears wherever proportion feels right:

$$\varphi = \frac{1 + \sqrt{5}}{2} \approx 1.618$$

AURORA AI uses that language of proportion as its stage: facial thirds, symmetry deviation, and feature spacing become an aura feature vector, and the vector is matched against the five elements graph. The output is a cultural reading presented with scientific stagecraft, honest about what it is: entertainment and tradition, computed beautifully.

| Signal | Geometric meaning | Reading output |
|---|---|---|
| Facial thirds ratio | Forehead, midface, jaw proportion | Life stage balance |
| Symmetry deviation | Left and right landmark distance | Harmony score |
| Feature spacing | Eyes, nose, mouth relative positions | Character emphasis |
| Color field | Skin tone and light response | Aura color family |
| Element vector | Five element weighted balance | Dominant element and stone |

## Technology matrix

| Layer | Technology pattern | Purpose |
|---|---|---|
| Client | Installable PWA, service worker | App feel without app store friction |
| Interface | Dual mode UI, one-touch and explorer | Beginners and browsers both served |
| Vision | Camera capture, landmark geometry | Face signal extraction |
| Intelligence | Oracle reasoning, conversational AI | Reading and follow-up dialogue |
| Voice | Speech input and output | Hands-free questions |
| Knowledge | Mian xiang, Wu Xing, feng shui rules | Cultural depth behind every answer |
| Commerce | Catalog, payment gateway | From reading to real gemstone |
| Data | Accounts, history, analytics loop | Daily return and product learning |
| Language | Indonesian and English | Local heart, global reach |
| Design | Emerald, gold, deep black | Luxury object presentation |

## Built like a product, not a demo

- **Two moods, one app.** A sleek one-touch interface for most people, and an explorer interface with cards and search for people who like to browse.
- **Made for the phone.** Installable PWA experience with a bilingual Indonesian and English interface.
- **Voice first follow-up.** Ask about love, protection, career, and prosperity as cultural themes, by voice or text.
- **Luxury presentation.** Emerald, gold, and deep black, because a gemstone result should look like a gemstone.
- **Daily loop.** Lucky stone of the day turns a one-time curiosity into a habit.

## The idea behind it

Face reading, known as mian xiang, and the five elements are centuries old in Chinese and wider Asian culture. People already believe a face tells a story and a stone carries meaning. AURORA AI does not invent that curiosity, it gives it a camera, a voice, and a beautiful answer in seconds.

That is the pattern RichKeyRick builds with: take a ritual people already love, remove every step of friction, and present the result like a premium product.

## Try the demo in 3 steps

1. Open [demo/index.html](demo/index.html) in any browser.
2. Pick the element you feel today: Wood, Fire, Earth, Metal, or Water.
3. See your matching gemstone, its mood, and its place in the Wu Xing cycle.

No account, no camera, no install. A tiny taste of the pattern.

## Old way versus AURORA AI way

| | Old way | AURORA AI way |
|---|---|---|
| Finding your stone | Guess, or ask a seller | Face geometry matched to five elements |
| The result | A product on a shelf | A personal reading with your aura color |
| Tomorrow | Nothing changes | A new lucky stone of the day |
| Questions | Search and hope | Ask by voice or text, with context |
| Future | A vague wish | A future self photo, a success window, and stages |

## Inside this repository

```text
aurora-ai-face-aura-gemstone/
|-- README.md                  This showcase
|-- LICENSE                    Showcase copyright
|-- CHANGELOG.md               Release history
|-- CONTRIBUTING.md            How to join the discussion
|-- SECURITY.md                Security note
|-- assets/                    Logo, banners, app screens, five elements
|-- docs/                      Architecture, elements, geometry, story, FAQ, roadmap
|-- design/                    Brand, color palette, logo story
|-- research/                  Mian xiang, gemstone culture, feng shui
|-- guides/                    Builder guide and launch checklist
|-- media/                     Video and press kit
|-- data/                      Stones and elements as JSON
|-- examples/                  Sample reading and element matrix
|-- demo/                      Interactive five elements demo
|-- i18n/                      Indonesian and English summaries
|-- community/                 Discussion guide
`-- .github/ISSUE_TEMPLATE/    Documentation and idea templates
```

## Questions people ask

**Is this a real app or a concept?**
A real consumer app experience built for a jade and gemstone brand. This repo is its public showcase, so the production code is not included.

**What does the reading actually claim?**
Entertainment and culture. It is not a medical diagnosis, not financial advice, and it does not promise wealth, healing, or luck. The fun is in the ritual, the story, and the stone.

**Can RichKeyRick build something like this for my brand?**
Yes. Rituals, catalogs, expertise, and community habits can all become an AI experience people open every day. Start at https://richkeyrick.com

**Can it really show my future and predict success?**
It shows a future self portrait, estimates a success window from completed stages, and gives the stages that must be done. The mechanism is behavioral: target, daily action, compounding. Full note in [docs/future-success.md](docs/future-success.md).

**Why star this repo?**
It tells RichKeyRick which builds to showcase next, and it helps other builders find the pattern.

## Want an app like this for your brand?

RichKeyRick builds AI consumer apps, audio tools, and automation systems for brands that want their own ritual, product, or expertise turned into an experience people open every day.

- Website: https://richkeyrick.com
- YouTube: https://www.youtube.com/@richkeyrick
- GitHub: https://github.com/richkeyricks
- WhatsApp Channel: https://whatsapp.com/channel/0029VaPZaBaAe5VowZ1sRs2e, follow for new builds

Star this repo if the idea made you curious, and follow RichKeyRick for the next build.

## Ringkasan Bahasa Indonesia

AURORA AI adalah aplikasi AI buatan RichKeyRick untuk merek giok dan batu mulia. Pengguna memindai wajah, membaca aura dan elemennya, lalu menemukan batu keberuntungan hari itu dan bertanya lewat suara atau teks. Repo ini etalase publiknya, kode produksinya tetap tertutup. Pengalaman ini hiburan dan budaya, bukan diagnosis kesehatan dan bukan janji rezeki.

Mau dibuatkan aplikasi AI seperti ini untuk merekmu? Kunjungi https://richkeyrick.com

---

Copyright © 2026 RichKeyRick. Showcase material in this repository is published for viewing and sharing with attribution. The production application and its source code are not included and remain closed.


---

[![Star this repo](https://raw.githubusercontent.com/richkeyricks/adsense-adsterra-publisher-skill/main/assets/star-this-repo.webp)](https://github.com/richkeyricks/aurora-ai-face-aura-gemstone)

## Built over a very long time. One star keeps it alive.

This work took a very long time: research, building, testing, breaking, and rebuilding, done carefully so you can stand on it today. If it helped you, inspired you, or saved you hours, **please be generous: follow RichKeyRick and give this repository a star**. One click tells the next person this is worth trusting, and tells us the long hours were worth it and to keep building.

[![STAR THIS REPO](https://img.shields.io/badge/STAR_THIS_REPO-FFD700?style=for-the-badge&logo=github&logoColor=black)](https://github.com/richkeyricks/aurora-ai-face-aura-gemstone)
[![FOLLOW RichKeyRick](https://img.shields.io/badge/FOLLOW_RichKeyRick-00C2FF?style=for-the-badge&logo=github&logoColor=black)](https://github.com/richkeyricks)

Source and attribution: original work by **T. Ricky Husny (RichKeyRick)**, https://richkeyrick.com. If you reuse this work, keep the attribution and link back to this repository.

<p align="center"><a href="https://github.com/richkeyricks/aurora-ai-face-aura-gemstone"><img src="https://raw.githubusercontent.com/richkeyricks/adsense-adsterra-publisher-skill/main/assets/star-months-of-nights.webp" width="72%" alt="Months of sleepless nights, one star"></a></p>

Copyright T. Ricky Husny (RichKeyRick).
