---
title: Trimmer
summary: A Windows app for frame-exact video cuts without re-encoding the whole clip.
year: '2026'
tags: [Python, PySide6 (Qt), ffmpeg, GitHub Actions]
order: 2
repo: https://github.com/KingZxi/trimmer
---

## The problem

Cutting a clip usually means re-encoding the whole video, which is slow and loses quality.

## What I built

A desktop app that makes frame-exact cuts without re-encoding the whole clip, with support for both CPU and GPU encoders.

## The interesting part

It's backed by automated tests and a GitHub Actions pipeline that builds and publishes Windows releases with an installer, so every release is built the same way.
