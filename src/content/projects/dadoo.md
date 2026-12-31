---
title: DADOO
kind: Online multiplayer game
group: studio
date: '2024-07-04'
tech:
  - Unity
  - C#
  - Photon PUN 2
  - PlayFab
platforms:
  - Android
  - iOS
  - PC
image: ../../assets/images/portfolios/dadoo.jpg
icon: ../../assets/images/portfolios/dadoo-icon.jpg
summary: Online snakes and ladders with skill cards. I designed the systems behind it.
role: Game Programmer, then Lead Programmer, at Algorocks
award: Best Made in Indonesia, Google Play's Best of 2024
gallery:
  - ../../assets/images/portfolios/dadoo-2.jpg
  - ../../assets/images/portfolios/dadoo-3.jpg
links:
  - label: Get it on Google Play
    url: https://play.google.com/store/apps/details?id=com.algorocks.dadoo
  - label: Download on the App Store
    url: https://apps.apple.com/app/id6499292120
---

An online multiplayer snakes and ladders party game with skill cards, traps and mascots with unique powers. Winner of **Best Made in Indonesia** in Google Play's Best of 2024.

## What I did

- Started as the project's only programmer and designed its underlying systems. Another programmer joined later.
- Built real-time matches with Photon PUN 2, and used PlayFab for the online backend.
- Solved the hardest problem in the game: reconnecting dropped players and bringing their position and match state back in sync.
- Designed the skill cards around shared abstractions. Programmers add a new effect by extending a class, and designers make variations by changing values in the Unity Inspector.
- Handled platform-specific work for Android, iOS and PC.
- Automated builds, store uploads and tester notifications.
