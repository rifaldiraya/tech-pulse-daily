---
title: "SAP Confirms Breach After Attackers Altered Source Code on GitHub"
slug: "sap-project-granite-source-code-breach"
description: "SAP is investigating an incident in which attackers reportedly used stolen employee GitHub tokens to copy and modify source code. The company says customer data was not accessed, but the scope and the integrity of shipped software remain unclear."
category: "Cybersecurity"
tags:
  - SAP
  - GitHub
  - Supply Chain Security
  - Source Code
  - Project Granite
  - Cyberattack
author: "TechPulse Admin"
publishedAt: "2026-12-01"
featured: true
coverImage: "/images/articles/sap-project-granite-source-code-breach.png"
coverImageAlt: "Editorial infographic on grid paper showing SAP Project Granite, an incident timeline from 26 November to 1 December, and the statistics 99 of 100 largest companies, 300 million subscribers and 110,000 employees"
readingTime: 9
draft: false
schemaType: NewsArticle
---

# SAP Confirms Breach After Attackers Altered Source Code on GitHub

SAP has confirmed it is investigating a security incident after attackers reportedly used stolen employee authentication tokens to copy and modify source code in the company's GitHub environment. The Walldorf, Germany-based software giant says its investigation has found no evidence that customer business data was accessed. It has not said which repositories were affected, how the tokens were obtained, or whether altered code reached anything customers actually run.

The disclosure closes a week that began with a German magazine report and ended with Germany's largest software company confirming just enough to make the unanswered questions sharper. For the organisations that run SAP in finance, procurement, payroll and supply chains, the important issue is not whether customer records were stolen. It is whether the code they depend on can still be trusted.

## What is confirmed, and what is only reported

Der Spiegel reported on 26 November, citing an internal SAP memo and company sources, that the incident is tracked internally as **"Project Granite"** and that employees were told not to discuss it. According to the report, attackers obtained employees' authentication tokens and used them to copy and alter source code stored on GitHub. The magazine's sources also suggested AI tools may have assisted the attack; SAP has not confirmed that detail.

SAP's own statement, provided to BleepingComputer, SecurityWeek and other outlets on 27 November, is carefully narrow:

> "SAP has identified suspicious activity and promptly implemented the necessary measures to protect its customers and preserve the security of its services. Based on our investigation to date, we have found no evidence of unauthorized access to customer business data."

German news agency DPA, reviewing internal SAP communications, reported that the suspicious activity was identified within GitHub. Handelsblatt went further, reporting that SAP had replaced signing keys, restricted access to GitHub and suspended automated development operations while it investigated. SAP has declined to confirm those measures or describe the environment involved.

| Claim | Status | Source |
| --- | --- | --- |
| Attackers accessed SAP's GitHub environment | Reported, not disputed | Der Spiegel, DPA |
| Employee tokens were stolen and used to copy and alter source code | Reported; SAP has not detailed the mechanism | Der Spiegel, SecurityWeek |
| Customer business data was accessed | No evidence found, per SAP | SAP statement |
| Signing keys were replaced | Reported; not publicly confirmed by SAP | Handelsblatt |
| GitHub access was limited and automated development paused | Reported; not publicly confirmed | Handelsblatt |
| AI tools were used in the attack | Unconfirmed | Der Spiegel sources |
| Tampered code reached customers | No evidence either way | — |

Read together, the public record supports one narrow conclusion: unknown attackers got into SAP's development tooling, and source code was changed. Almost everything beyond that — the repositories, the dwell time, the motive, the identity of the attackers and the blast radius — is still inference.

## Why a GitHub token is a supply-chain credential

A GitHub token is not a password for a website. Depending on its scopes, it can read private repositories, push commits, open and merge pull requests, edit CI workflows, publish packages and read organisation secrets. It bypasses interactive multi-factor authentication by design, because automation cannot tap a security key. That is exactly what makes it valuable.

The theft of developer credentials is not a new problem, but the scale has changed. Earlier in November, researchers reported a campaign that hijacked thousands of GitHub accounts to plant a credential stealer in continuous-integration pipelines across more than 1,800 repositories, according to The Hacker News. In the same week as the SAP disclosure, 1Password confirmed that a hacker had breached an employee's GitHub account and copied limited customer data. These are separate incidents, but they describe the same perimeter: the identities and tokens that sit between source code and the build system.

For a company like SAP, that perimeter matters more than most. Its GitHub organisation is not a marketing page. It hosts developer tools, sample applications, open-source projects and, in some cases, code that feeds commercial products. The company has not said whether the modified repositories were public or private. That distinction determines whether the incident is an embarrassment or a genuine distribution risk.

## Signatures prove who signed, not what was signed

The most consequential reported response is the replacement of signing keys. Digital signatures let a customer verify that an artefact came from the vendor and has not changed since it was signed. They do not prove that the code was clean before the signing ceremony. If an attacker can alter source code or a build pipeline upstream, the resulting binary can carry a perfectly valid vendor signature.

That is the lesson of SolarWinds in 2020, when attackers compromised the build system and shipped a signed update containing a backdoor. SolarWinds later estimated that fewer than 18,000 customers may have installed the affected Orion versions. The parallel is not proof that SAP suffered the same outcome. It is a reminder that code-signing is a control over delivery, not over development.

Rotating keys is sensible containment when a development environment is suspect. It forces trust to be re-established and limits the value of anything an attacker may have signed. It is also disruptive: customers and partners may need to update trust stores, package pins and verification tooling. Onapsis, which specialises in SAP security, advised customers to watch for SAP communications about signing-key or certificate changes and to verify signatures only through official SAP channels.

SAP has not said whether the keys were exposed or rotated as a precaution. Those are very different situations, and the company's silence on the point is the most important gap in the public account.

## What customers should do now

There is no confirmed customer compromise, and panic is not a security control. The practical work is about provenance: knowing what you run, where it came from and whether it can still be verified.

Onapsis published five recommendations for SAP customers:

1. **Use only SAP software obtained through official channels.** Avoid third-party mirrors and unofficial package sources.
2. **Verify signatures through SAP channels.** Watch for notices about signing-key or certificate changes.
3. **Pin SAP libraries and build tooling to stable versions.** Do not let a build resolve "latest" during an open integrity investigation.
4. **Do not let CI/CD tools update software without oversight.** Automated dependency updates are convenient until the upstream is suspect.
5. **Pause automated delivery updates for SAP packages** such as Dependabot or Renovate, and require manual review before any update is applied.

Three more steps follow from the nature of the incident:

- **Inventory your SAP estate.** Which products, versions and delivery channels do you use? Which teams build from SAP GitHub repositories, forks or mirrored packages? You cannot assess exposure to a repository you have not listed.
- **Review developer identity hygiene.** If your organisation mirrors or contributes to SAP-related repositories, check GitHub audit logs for unexpected token use, revoke unused tokens, shorten token lifetimes and prefer fine-grained, repository-scoped credentials over classic personal access tokens.
- **Treat unsolicited SAP-related binaries as suspect.** Verify checksums and signatures, and escalate anything that arrives outside normal SAP channels to your security team.

The German-speaking SAP user group, DSAG, has asked SAP to investigate thoroughly and disclose findings for each potentially affected product. Its chairman, Thomas Henzler, argued that the security of the software customers run matters alongside the protection of their business data. That is the right standard. "No customer data accessed" answers a narrower question than "is the software intact?"

## The AI question

Der Spiegel's sources said the attackers may have used AI systems for assistance. SAP has not confirmed it, and no technical evidence has been published. Treat the claim as unconfirmed.

It is, however, consistent with the direction of the threat landscape. Germany's Federal Office for Information Security issued a public warning in the same week about agentic AI tools that lower the cost of cyberattacks, naming ARTEX, CAIRN and PentAGI. The warning followed reports from Switzerland and Italy of large-scale AI-driven attacks against critical infrastructure.

Whether or not AI was involved at SAP, the economics of finding credentials and understanding unfamiliar code have changed. Tasks that once required a skilled human for days — mapping a repository, spotting a weak CI workflow, writing a convincing phishing lure — can now be partly automated. The defensive implication is not to buy an AI scanner. It is to assume that obscure, manual processes are less protective than they were, and to remove standing credentials wherever possible.

## What we still do not know

- **Which repositories were affected**, and whether any contained proprietary code rather than public tools and samples.
- **How the tokens were stolen** — phishing, infostealer malware, a compromised developer machine, a malicious extension or a CI weakness.
- **How long the attackers had access** before SAP detected the activity.
- **Whether modified code entered any build or release**, and whether customers received it.
- **Whether signing keys were exposed** or rotated as a precaution.
- **Who was responsible**, and whether the incident is connected to the Gentlemen ransomware group's late-October listing of SAP Latin American operations. SecurityWeek reported that the two do not appear to be linked.

SAP's statement that it found no evidence of unauthorised access to customer business data is a statement about data, not about code integrity. Those are different risks with different remedies, and only one of them has been addressed publicly.

## The bottom line

This is a code-integrity incident before it is a data-breach incident. The most useful thing SAP can publish now is not another assurance that customers were not affected, but a precise account of which code changed, which keys were rotated and what customers should verify. The most useful thing customers can do is establish provenance: official channels, pinned versions, verified signatures and a short list of the systems that actually depend on SAP's development output.

For the groundwork, our guides to [threat modelling for small teams](/articles/threat-model-for-small-teams) and [zero trust as an architecture](/articles/zero-trust-is-an-architecture) cover the parts that do not depend on a vendor's next disclosure.

## Frequently asked questions

### What happened at SAP?

SAP confirmed a security incident after reports that attackers accessed its GitHub environment using stolen employee authentication tokens and used that access to copy and modify source code. SAP says it found no evidence that customer business data was accessed.

### Was customer data stolen?

SAP says its investigation to date has found no evidence of unauthorised access to customer business data. That does not rule out access to source code, internal systems or developer credentials, and the investigation is still ongoing.

### Did hackers change SAP software that customers use?

There is no public evidence that tampered code was built into software delivered to customers. SAP has not disclosed which repositories were affected or whether modified code entered any release, so the question remains open.

### What is Project Granite?

"Project Granite" is the internal code name SAP reportedly uses for its investigation into the incident, according to Der Spiegel. SAP has not confirmed the name or discussed the investigation's findings.

### Should SAP customers take action?

Customers should verify that software comes from official SAP channels, check signatures, pin SAP libraries and build tooling, and pause automated dependency updates until SAP publishes clearer guidance. Organisations that mirror SAP repositories should review GitHub audit logs and token permissions.

### Were SAP's signing keys compromised?

Handelsblatt reported that SAP replaced signing keys as part of its response. SAP has not publicly confirmed the rotation or said whether the keys were exposed. Replacing keys can be either incident containment or precaution; the difference matters to customers verifying artefacts.
