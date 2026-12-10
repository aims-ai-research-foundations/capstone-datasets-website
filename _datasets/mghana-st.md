---
layout: dataset
id: "mghana-st"
name: "mghana-st"
tagline: "Speech translation dataset for Ghanaian languages"
tasks: ["speech-translation", "asr"]
size: "~16.1 h paired speech and English (annotation ongoing)"
license: "Check card"
languages:
  - { name: "Ga" }
  - { name: "Twi (Akuapem)" }
  - { name: "Twi (Asante)" }
  - { name: "Ewe" }
  - { name: "Fante" }
countries: ["GH"]
courses: ["08-capstone"]
difficulty: "intermediate"
source_url: "https://huggingface.co/datasets/adwumatech-ai/mghana-st"
source_type: "huggingface"
description: |
  Speech translation dataset for Ghanaian languages (Ga, Twi Akuapem and Asante, Ewe, Fante): local-language audio paired with English translations made directly from the audio (MRL 2026).
paper_url: "https://aclanthology.org/2026.mrl-1.49/"
project_ideas:
  - { description: "Build a speech translator that turns spoken Twi or Ewe into English text for market traders or health workers, using a small speech model.", path: "" }
  - { description: "Build a tool that tags laughter, music and background noise in Ghanaian radio clips, using the dataset's event labels.", path: "Classification" }
limitations:
  - { problem: "Small (about 16 hours).", fix: "Fine-tune a pretrained multilingual speech model rather than training from scratch." }
  - { problem: "Audio comes from two other datasets.", fix: "Check the UGSpeechData and Ashesi licences, and confirm this dataset's own licence." }
  - { problem: "Leans toward money and banking topics.", fix: "Test on other topics before claiming general performance." }
io:
  - input: "Audio in a Ghanaian language"
    input_example: "A spoken clip in Twi (Asante)"
    output: "English text translation"
    output_example: "The meaning of the clip written in English"
data_card:
  input_vs_output: "Audio in a Ghanaian language in; English text translation out."
  classification_problem: "None directly. The verbal and non-verbal event tags could support audio event classification, and the four varieties support language identification."
  labeling: "English translations by 37 native-speaker annotators working from the audio, with event tags. See the paper for quality control."
  data_creation: "Audio reused from UGSpeechData and the Ashesi Financial Inclusion Speech Dataset (Lacuna Fund); annotation is ongoing, with about 16.1 h used in the paper."
  web_collection_ethics: "Not web-scraped. Consent and licence come from the two upstream datasets, so check both before use."
  bias_and_representation: "Four language varieties only; audio from the financial-inclusion source leans toward money and banking topics."
  values_and_community_alignment: "Ghanaian-led and built with local annotators. For your project: think about who would use speech translation (e.g. market traders, health workers) and test with them."
featured: false
date_added: "2026-12-04"
---
