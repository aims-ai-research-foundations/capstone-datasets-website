---
layout: dataset
id: "zambezi-voice"
name: "Zambezi Voice"
tagline: "Multilingual speech corpus for Zambian languages"
tasks: ["asr", "self-supervised-learning"]
size: "80+ h labelled, 350+ h unlabelled radio"
license: "CC BY-NC-ND 4.0"
languages:
  - { name: "Bemba" }
  - { name: "Nyanja" }
  - { name: "Tonga" }
  - { name: "Lozi" }
  - { name: "Lunda" }
countries: ["ZM"]
courses: ["08-capstone"]
difficulty: "intermediate"
source_url: "https://github.com/unza-speech-lab/zambezi-voice"
source_type: "github"
description: |
  University of Zambia speech corpus: 80+ h of labelled read speech in Bemba, Nyanja, Tonga and Lozi, plus 350+ h of unlabelled radio audio (Interspeech 2023).
paper_url: "https://arxiv.org/abs/2306.04428"
project_ideas:
  - { description: "Build a speech-to-text tool for Bemba or Nyanja, and test whether adding hours of unlabelled radio audio makes it more accurate.", path: "" }
  - { description: "Build a voice-note transcriber for Bemba speakers, so spoken messages can be read and searched.", path: "" }
limitations:
  - { problem: "Read speech is cleaner than real conversation.", fix: "Also test on the radio audio or natural recordings." }
  - { problem: "Lozi has only about 6 hours.", fix: "Train on Bemba or Nyanja first, then fine-tune on Lozi." }
  - { problem: "No-derivatives licence.", fix: "Share your code and models, not modified copies of the data." }
io:
  - input: "Audio"
    input_example: "A Bemba speech clip"
    output: "Transcript"
    output_example: "The same clip written out in Bemba"
data_card:
  input_vs_output: "Audio in; transcript out."
  classification_problem: "None directly; the four languages support language identification."
  labeling: "The labelled speech is read from prompt texts, so the prompt serves as the transcript."
  data_creation: "Speakers recorded themselves reading text prompts; the unlabelled audio comes from radio broadcasts."
  web_collection_ethics: "Check the paper for consent and radio permissions. Licence is CC BY-NC-ND 4.0, which restricts sharing derived data."
  bias_and_representation: "Read speech is cleaner than natural conversation; hours are uneven (Lozi has about 6 h)."
  values_and_community_alignment: "Built by a Zambian university for Zambian languages. For your project: respect the no-derivatives licence when sharing results."
notes:
  - "No-derivatives licence: check it before redistributing derived data."
featured: false
date_added: "2026-12-04"
---
