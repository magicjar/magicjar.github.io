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
  - Azure Functions
platforms:
  - Android
  - iOS
  - PC
image: ../../assets/images/portfolios/dadoo-capsule.jpg
icon: ../../assets/images/portfolios/dadoo-icon.jpg
summary: Online snakes and ladders with skill cards. I designed the systems behind it.
role: Game Programmer, then Lead Programmer, at Algorocks
award: Best Made in Indonesia, Google Play's Best of 2024
stats: 100K+ downloads and a 4.7 rating on Google Play
trailer: 5SzgNkm1EWg
gallery:
  - ../../assets/images/portfolios/dadoo-1.jpg
  - ../../assets/images/portfolios/dadoo-2.jpg
  - ../../assets/images/portfolios/dadoo-3.jpg
  - ../../assets/images/portfolios/dadoo-4.jpg
links:
  - label: Get it on Google Play
    url: https://play.google.com/store/apps/details?id=com.algorocks.dadoo
  - label: Download on the App Store
    url: https://apps.apple.com/app/id6499292120
  - label: View on Steam
    url: https://store.steampowered.com/app/2230290
---

An online multiplayer snakes and ladders party game with skill cards, traps and mascots with unique powers. Winner of **Best Made in Indonesia** in Google Play's Best of 2024.

It has over 100K downloads on Google Play and a 4.7 rating.

## What I did

I started as the project's only programmer. We had no strict roles at Algorocks, so once there were more of us, we often worked on the same features. These are the parts I worked on.

- Designed the underlying systems.
- Built real-time matches with Photon PUN 2, including bots.
- Built the online backend with PlayFab: accounts, shop, currency, rewards, leaderboards, matchmaking and events.
- Wrote the Azure Functions behind the PlayFab integration. The web team handled the Azure setup.
- Built reconnection, which was the hardest part: dropped players return with their position and match state in sync.
- Designed the skill cards around shared abstractions. A new effect means extending a class, and a variation only needs different values in the Unity Inspector.
- Built the tutorial.
- Integrated ads and in-app purchases, using Essential Kit for the purchases.
- Handled platform-specific work for Android, iOS and PC.
- Automated builds, store uploads and tester notifications.
