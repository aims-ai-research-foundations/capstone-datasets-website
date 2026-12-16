---
layout: dataset
id: "afrimed-pii-teval-novel"
name: "AfriMed-PII teval-novel"
tagline: "Clinical PII de-identification test set with unseen names"
tasks: ["token-classification", "de-identification", "pii"]
size: "1,868 rows (~230 documents per language)"
license: "CC-BY-4.0"
languages:
  - { name: "Luganda" }
  - { name: "Kiswahili" }
  - { name: "Kinyarwanda" }
  - { name: "Dholuo" }
countries: ["UG", "KE", "TZ", "RW"]
courses: ["05-finetune"]
difficulty: "advanced"
source_url: "https://huggingface.co/datasets/CraneAILabs/afrimed-pii-teval-novel"
source_type: "huggingface"
description: |
  Evaluation set for removing personal information from clinical notes in Luganda, Kiswahili, Kinyarwanda and Dholuo, with names never seen in training (Crane AI Labs, 2026). CC-BY-4.0.
synthetic: true
project_ideas:
  - { description: "Build a privacy tool that finds and hides patient names and ID numbers in Swahili or Luganda clinical notes before they are shared.", path: "Classification" }
  - { description: "Compare two small models to see which one better hides unfamiliar African names in clinical notes.", path: "Classification" }
limitations:
  - { problem: "Translated Spanish records, not real East African clinic notes.", fix: "Also test on a few realistic local notes written for the project." }
  - { problem: "Evaluation only; no training set.", fix: "Train on general named-entity data, then test here." }
  - { problem: "Licence status is unclear.", fix: "Confirm permission with Crane AI Labs before publishing." }
io:
  - input: "Clinical note text"
    input_example: "\"Patient Amina Bello, record 4521, seen in Kampala\""
    output: "Spans tagged as personal information"
    output_example: "Amina Bello: PERSON, 4521: ID_RECORD, Kampala: location"
data_card:
  input_vs_output: "Clinical note text in; spans tagged as personal information (names, IDs, locations and more) out."
  classification_problem: "Token classification into PII types such as PERSON, ID_RECORD, ID_NATIONAL and location labels, so sensitive details can be removed."
  labeling: "Span labels carried over from the Spanish MEDDOCAN source and checked automatically after translation and name replacement."
  data_creation: "Synthetic by translation: Spanish clinical records machine-translated by Gemini, with surrogate names drawn from Wikidata and screened against real people."
  web_collection_ethics: "Not web-scraped. No real patient data. The card still says 'Private, for Foundation review' and Luganda facility names are under licence review."
  bias_and_representation: "Records come from a Spanish hospital context, so medical content does not reflect East African clinics; some Spanish field labels remain."
  values_and_community_alignment: "Protects patient privacy before health data is shared. For your project: confirm the licence with Crane AI Labs before publishing results."
featured: false
date_added: "2026-12-04"
---
