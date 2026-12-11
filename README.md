# Core 1 Flashcards

A phone-friendly study app for CompTIA A+ Core 1 (220-1201): flashcards by domain, practice quiz with explained answers, quick tips, and a hands-free listen mode. Static files, no build step. Works offline after the first visit.

## Natural voices

The Lessons and Questions in listen mode can play in 6 natural voices recorded ahead of time with the free, open Kokoro voice model (Apache 2.0). The recordings are in `audio/<voice>/`, and `voices.js` lists the voices plus a fingerprint of each lesson line. If a lesson line changes and isn't recorded again, the app reads that line with the phone's own voice instead.
