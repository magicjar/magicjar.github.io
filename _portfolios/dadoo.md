---
title: "DADOO"
subtitle: "Online Multiplayer Game"
release_date: 2024-07-04 01:00:00 +0700
show_on_resume: true

categories: game
tags: csharp unity photon playfab

icon_image: /assets/images/portfolios/dadoo-icon.jpg
featured_image: /assets/images/portfolios/dadoo.jpg

links:
  - title: Get it on Google Play
    icon: 
    link: https://play.google.com/store/apps/details?id=com.algorocks.dadoo
  - title: Download on the App Store
    icon: 
    link: https://apps.apple.com/app/id6499292120
---
An online multiplayer snakes and ladders party game with skill cards, traps and mascots with unique powers. Winner of **Best Made in Indonesia** in Google Play's Best of 2024.

**My role: Game Programmer, then Lead Programmer, at Algorocks**

- Started as the project's only programmer and designed its underlying systems. Another programmer joined later.
- Built real-time matches with Photon PUN 2, and used PlayFab for the online backend.
- Solved the hardest problem in the game: reconnecting dropped players and bringing their position and match state back in sync.
- Designed the skill cards around shared abstractions. Programmers add a new effect by extending a class, and designers make variations by changing values in the Unity Inspector.
- Handled platform-specific work for Android, iOS and PC.
- Automated builds, store uploads and tester notifications.
