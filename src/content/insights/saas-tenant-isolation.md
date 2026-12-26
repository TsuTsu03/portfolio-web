---
title: "How I design tenant isolation for operational SaaS"
description: "A practical account of tenant identity, database access rules and the mistake a first version makes, drawn from a public dental SaaS build."
summary: "Tenant isolation works when the database looks up who is asking and decides what they can read, so no screen or route has to remember a filter."
topic: "Multi-tenant SaaS architecture"
published: 2026-09-09
updated: 2026-12-26
relatedWork:
  - "smiley"
  - "biyahero-express"
keywords:
  - "multi-tenant SaaS"
  - "row-level security"
  - "role-based access control"
  - "Supabase"
  - "PostgreSQL"
---

The short answer is that tenant isolation cannot depend on every screen remembering to
add the correct filter. The database should look up who is asking, find their company and
role, and return only the rows they may see.

## Start with the person, not the address bar

In Smiley, a dental platform, the clinic comes from the signed-in person's profile. Two
small database functions return the caller's clinic and role, and every policy uses them.

A clinic name in a web address is useful for branding. It should never be the thing that
grants access, because anyone can type a different one.

## The first version was too open

Smiley's starting schema let any signed-in person read every clinic's patients. That is a
common way to begin, because it makes the screens work. It is also a disclosure waiting
for a second customer.

The next migration drops those policies and replaces them with rules tied to the caller's
clinic and role. PostgreSQL combines permissive policies with "or", so leaving one open
rule in place would have undone all the strict ones. Dropping the old rules matters as
much as writing the new ones.

## Keep authorization close to the records

An interface check helps people understand what they can do, but it is not the final
boundary. A route can be called directly. A component can be changed. Rules beside the
data survive both.

The cost is concentration. If every policy depends on two functions, a mistake there
reaches every table, so those functions deserve the closest review in the project.

## Child records need the same rule

Order events, route stops and invoice lines often have no company column of their own.
The courier platform's schema checks them through the parent record. Without that, a
person could read another company's invoice lines by guessing an identifier.

## What I verify before calling it isolated

I look for three things: no open policy left over from an earlier version, a rule on every
table including the child tables, and a test that signs in as one company and asks for
another's record. Smiley's policies are written and public. That last test still needs a
live database, and I would not take a paying clinic without it.
