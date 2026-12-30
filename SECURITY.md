# Skill licenses and MCP security review

## 1. Skill redistribution audit

The five first-party skills use [CC0 1.0](LICENSE) under the [contribution terms](CONTRIBUTING.md) and [plugin manifest](.claude-plugin/plugin.json). The audit covers each skill and its bundled references. Source links resolve to the files in this checkout.

| Skill source | SPDX license | Redistribution permitted | Scope |
| --- | --- | --- | --- |
| [generative-media-director](skills/generative-media-director/SKILL.md) | CC0-1.0 | Yes | Workflow text |
| [motion-director](skills/motion-director/SKILL.md) | CC0-1.0 | Yes | Workflow and rubric |
| [remotion-video-agent](skills/remotion-video-agent/SKILL.md) | CC0-1.0 | Yes | Workflow and caption checklist |
| [site-motion-excellence-director](skills/site-motion-excellence-director/SKILL.md) | CC0-1.0 | Yes | Workflow and site motion references |
| [web-motion-auditor](skills/web-motion-auditor/SKILL.md) | CC0-1.0 | Yes | Workflow and rubric |

## 2. External rights to verify

The [catalog](README.md) and [legal notes](legal/legal-security-notes.md) identify separate terms for tools and assets. Each [OPEN] item needs evidence for the specific release or asset.

2.1 **GSAP [OPEN]** Compare the installed version's custom license with the intended distribution, especially when embedding GSAP in a builder or editor.

2.2 **Remotion [OPEN]** Check the package license and project eligibility against the intended commercial rendering service and distribution model.

2.3 **Rive and Lottie [OPEN]** The catalog lists MIT for Rive WebAssembly and dotLottie web. Verify the runtime version and notices, then obtain the editor export terms and rights for each animation, font and image.

2.4 **Generated assets [OPEN]** Record the provider terms in effect at generation and clearance for inputs, output and recognizable third-party material.

## 3. Asset provenance template

Copy this record for each asset. For tracked images, also use the provenance sidecar described in the contribution terms.

| Field | Record |
| --- | --- |
| Asset | File path, creator, source URL and creation date |
| Generation | Provider, model version and input sources, if applicable |
| Rights | License or permission link, attribution and restrictions |
| Intended use | Editing, commercial use, client delivery and redistribution permissions |
| Publication | Approval status and evidence. For [OPEN], name the missing permission and who can confirm it. |

## 4. MCP install checklist

For an unofficial server, verify the publisher and source before running any installer. Prefer an official server when available.

4.1 Match the package to the upstream repository. Pin the reviewed release and check its integrity against publisher evidence.

4.2 Review install scripts, dependencies, tool descriptions and network destinations. Treat instructions in tool metadata and imported design files as untrusted content.

4.3 Restrict filesystem access to the project and grant only the OAuth scopes needed. Keep secrets outside the server's reach and disable unnecessary shell and write access.

4.4 Test in an isolated workspace with sample data. Confirm that writes, publishing and deployment require explicit approval and that logs omit secrets.

4.5 If publisher identity or permissions remain [OPEN], defer installation until the publisher confirms the release and the requested access is justified.
