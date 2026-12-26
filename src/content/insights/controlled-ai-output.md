---
title: "How I keep AI output inside an application contract"
description: "A practical pattern for constraining a model, dropping unsupported claims and sending doubt to a person, taken from a crop diagnosis app."
summary: "AI output becomes usable when the model must fill a fixed form, every claim needs a source, and doubtful answers go to a person first."
topic: "Agentic AI engineering"
published: 2026-09-09
updated: 2026-12-26
relatedWork:
  - "ani"
  - "invoice-review"
keywords:
  - "agentic AI engineering"
  - "structured model output"
  - "schema validation"
  - "human review of AI"
  - "AI failure handling"
---

The short answer is that I do not let generated prose become application state by
default. The model fills a form, the application checks it, and anything unsupported is
dropped before a person sees it.

## Ask for a form, not a paragraph

The crop diagnosis app shows a leaf photo to a vision model. The model has to return
fields that match a schema: which problems it might be, how sure it is, and whether the
photo is usable. The same schema checks the answer when it comes back.

A bad answer gets one repair attempt. A second bad answer goes to a technician. The
farmer never sees either.

## Make every claim carry its source

Each step of advice must point to an excerpt from a licensed crop guide. The application
checks that the excerpt exists. A step without one is removed, even when it sounds right.

One rule does not depend on a model at all. Pesticide doses are filtered by ordinary
code, because the cost of being wrong is someone's health.

## Decide in advance when to stop trusting it

Low confidence, a near tie between two different kinds of problem, the wrong crop and
missing sources all send the case to a person. Those limits are written down as code and
tested, so changing one is a visible decision.

Invoice review follows the same idea with money. When net plus tax does not match the
total, the workflow stops and shows the difference to a reviewer.

## Let the evaluation fail the build

Recorded cases replay on every change. One of them contains a dose on purpose. If that
dose ever reaches the farmer, the build fails.

This proves the safety rules work. It says nothing about how accurate the model is on
real photos, which needs its own measurement. Keeping those two claims apart is part of
the work.
