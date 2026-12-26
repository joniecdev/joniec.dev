---
title: "Syncing my PC's RGB with the sun"
description: "How annoying PC lighting turned into SunSyncRGB. An offline, solar-aware OpenRGB profile scheduler for Windows 11."
pubDate: 2026-12-26
project:
  name: "SunSyncRGB"
  description: "Solar-aware OpenRGB profile scheduler for Windows 11"
  url: "https://github.com/joniecdev/SunSyncRGB"
  logo: "../../assets/blog/sunsyncrgb/icon.png"
---

I couldn't stand the RGB lights on my PC setup anymore: they were blinding when I was up at midnight and barely visible during the day. I only wanted to create some custom OpenRGB themes, but after not being able to decide how bright I wanted them, I overengineered four different ones (`Abyss`, `Copper`, `Synth`, and `Cinema`), each with calibrated brightness levels for `light`, `mid`, and `dark` modes.

Switching between the profiles manually a couple of times a day was instantly annoying, so my idea to write a quick background script ballooned into a proper .NET app: **SunSyncRGB**.

Under the hood, it's split into two parts: a lightweight Windows Service that talks directly to the OpenRGB SDK and handles sleep/wake cycles, and a native Windows 11 tray app with a dynamic status icon for quick manual overrides. It calculates sun position offline using NOAA solar math, runs even before login in case the PC wakes up at night for Windows Update, and supports 2- and 3-stage themes, plus an option to automatically return to the schedule at a set time after manual changes. It even got a proper installer and automated GitHub releases.

![SunSyncRGB themes and offline solar schedule](../../assets/blog/sunsyncrgb/sunsyncrgb.jpg)

I'm happy that it just quietly sits there doing its thing, so I open-sourced it in case you want to use it or contribute something new. This is probably not its final form — if a small idea comes up, I might expand it a bit more.
