# NNPC website analytics

The Google Analytics 4 web stream uses measurement ID `G-YZC4HGQSK3`. Website pages built with the Astro layout load the Google tag on `www.nnpc.ai` after the visitor consents. The footer lets visitors revise their choice.

| Event | Recorded activity |
| --- | --- |
| `page_view` | Public Astro page view. The canonical path identifies each engineering service and smart operations system. |
| `engineering_scenario_click` | One of the six homepage cards. `scenario_id` identifies the selected scenario. |
| `project_needs_assessment_click` | Click on the homepage assessment link. |
| `contact_link_click` | Email or LINE link. `contact_method` identifies the channel and `contact_placement` identifies the footer or section. |

For reports that group by event parameters, register `site_language`, `site_section`, `scenario_id`, `contact_method`, and `contact_placement` as event-scoped custom dimensions. A contact click shows that a visitor opened a contact channel. Confirm actual enquiries in the enquiry records.

Use the [web stream settings](https://support.google.com/analytics/answer/9216061) to turn off Enhanced measurement if reports should contain only the website's selected interactions and GA4's core events. After publishing, consent on the live site and check GA4 Realtime for the page view, a scenario click, and a contact click. Use Tag Assistant for a detailed check.

For shared and campaign links, use lowercase public labels with letters, numbers, hyphens or underscores.

| Shared link | Source | Medium | Example campaign |
| --- | --- | --- | --- |
| BNI introduction | `bni` | `referral` | `factory-visit` |
| NNPC LinkedIn post | `linkedin` | `social` | `engineering-services` |
| LINE follow-up | `line` | `message` | `project-follow-up` |

Example: `https://www.nnpc.ai/en/engineering/?utm_source=bni&utm_medium=referral&utm_campaign=factory-visit`. Use public labels in `utm_content` to identify a link variant. Keep names, email addresses and customer IDs out of campaign labels.
