---
title: GP registration service
summary: A GP surgery web app with separate portals for patients, doctors and admins. I led the team and built most of it.
year: '2023'
tags: [React, TypeScript, PHP, SQLite, GOV.UK Design System]
order: 3
repo: https://github.com/Vedansh-2/SDGP-GroupF-React-project
note: University group project, never used live.
---

## The brief

Our software development group project was to build a web service for registering with a GP surgery. It had to work for three kinds of user: patients, doctors and the surgery's admin staff.

## My role

I was team leader and lead developer. I ran our meetings and the waterfall process, did the designs, and merged everyone's work into the shared repo. I wrote or co-wrote 16 of the 18 PHP endpoints and the main `App.tsx` that ties the whole front end together.

## What we built

- **Three portals in one app.** After choosing patient, doctor or admin and logging in, each user gets their own navigation, built from route data in React Router.
- **Patients** can register, book appointments with a doctor, see their upcoming appointments and medical record, and deregister.
- **Registering from an existing record.** Patients who already exist in a mock NHS database can sign up with just their NHS number and a password, and their details are pulled across into the surgery's own database.
- **Doctors** see their appointments and can look up patient records. **Admins** can register staff and view or cancel any appointment.
- **Looks like an NHS service.** The front end uses the GOV.UK Design System, with Framer Motion for page transitions.

## Under the hood

The back end is a set of small PHP endpoints that the React front end calls with JSON. Every query uses PDO prepared statements, so user input never ends up in SQL directly. Passwords are hashed with `password_hash` and checked with a constant-time comparison. Inputs such as NHS numbers, postcodes, dates of birth and password strength are validated on the server as well as in the form.

## What I'd do differently

It was a first group project at scale, and looking back I'd tighten a few things. I'd replace the client-side login state with proper server sessions or tokens, lock down the open CORS headers, drop jQuery in favour of plain `fetch`, and move the remaining JavaScript components over to TypeScript.
