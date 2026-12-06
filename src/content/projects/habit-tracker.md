---
title: Habit Tracker
summary: One Flutter codebase for Windows and Android, with end-to-end encrypted sync between devices.
year: '2026'
tags: [Flutter, Dart, Riverpod, SQLite (Drift), Supabase]
order: 1
note: Private repo, demo available on request.
badge: Private · demo on request
---

## The problem

My final-year project was a habit tracker built in React Native. I wanted one app that worked properly on both my PC and my phone, and kept my data private.

## What I built

I rebuilt it from scratch in Flutter as a single codebase for Windows and Android. It has an encrypted local database, reminders, charts and an Android home-screen widget.

## The interesting part

Sync between devices goes through Supabase with end-to-end encryption, so the server only ever stores encrypted data. I tested it with a two-device sync harness to make sure changes reached both sides correctly.
