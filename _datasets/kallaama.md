---
layout: dataset
id: "kallaama"
name: "Kallaama"
tagline: "Agricultural speech in Senegal's three main languages"
tasks: ["asr", "speech-recognition"]
size: "125 hours (35 h expert-checked), ~12.6 GB"
license: "CC-BY 4.0"
languages:
  - { name: "Wolof" }
  - { name: "Pulaar" }
  - { name: "Sereer" }
countries: ["SN"]
courses: ["08-capstone"]
difficulty: "intermediate"
source_url: "https://zenodo.org/records/10892569"
source_type: "zenodo"
description: |
  125 h of agricultural speech in Wolof, Pulaar and Sereer from Senegal, with 35 h checked by experts. Funded by Lacuna Fund; CC-BY 4.0.
paper_url: "https://arxiv.org/abs/2404.01991"
project_ideas:
  - { description: "Build a speech-to-text tool that transcribes Wolof farming radio and voice messages, so agricultural advice can be searched and shared.", path: "" }
  - { description: "Build a keyword spotter that listens to Pulaar or Sereer farming radio and flags mentions of crop diseases or prices.", path: "Classification" }
limitations:
  - { problem: "Only 35 of 125 hours were checked by experts.", fix: "Evaluate on the checked hours only." }
  - { problem: "Agriculture topics only.", fix: "Test on other topics before wider use." }
  - { problem: "Real-world, noisy audio.", fix: "Use noise augmentation and a noise-robust pretrained model." }
io:
  - input: "Audio"
    input_example: "A Wolof radio clip about farming"
    output: "Transcript"
    output_example: "The same clip written out in Wolof"
data_card:
  input_vs_output: "Audio in; transcript out."
  classification_problem: "None directly; the three languages support language identification."
  labeling: "Transcriptions by native speakers; the 35 h subset was validated by experts."
  data_creation: "Real-world agricultural speech rather than read text, so it includes spontaneous talk and noise. See the paper for exact sources."
  web_collection_ethics: "Check the Zenodo record and paper for consent and recording permissions."
  bias_and_representation: "Agriculture domain only; three of Senegal's languages."
  values_and_community_alignment: "Aimed at farming information services in local languages. For your project: involve farmers or extension workers when you test."
featured: false
date_added: "2026-12-04"
---
