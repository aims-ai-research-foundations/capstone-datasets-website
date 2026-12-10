---
layout: dataset
id: "brighter"
name: "BRIGHTER"
tagline: "Multi-label emotion recognition in 28 languages"
tasks: ["emotion-classification", "text-classification"]
size: "~100K instances total, ~2K-6K per language"
license: "Check card"
languages:
  - { name: "Hausa" }
  - { name: "Igbo" }
  - { name: "Yoruba" }
  - { name: "Amharic" }
  - { name: "Kinyarwanda" }
  - { name: "Nigerian Pidgin" }
  - { name: "Oromo" }
  - { name: "Tigrinya" }
  - { name: "Afrikaans" }
  - { name: "isiXhosa" }
  - { name: "isiZulu" }
  - { name: "Emakhuwa" }
  - { name: "Swahili" }
language_count: 28
countries: ["PAN-AF"]
courses: ["05-finetune"]
difficulty: "intermediate"
source_url: "https://brighter-dataset.github.io"
source_type: "web"
description: |
  Multi-label emotion recognition dataset in 28 languages, including over 10 African languages (SemEval-2025 Task 11).
paper_url: "https://arxiv.org/abs/2502.11926"
project_ideas:
  - { description: "Build an emotion detector for Hausa or Yoruba posts that spots joy, anger, fear and other feelings, using a small African language model.", path: "Classification" }
  - { description: "Build a customer-feedback dashboard for an African business that shows how customers feel when they write in their own language.", path: "Classification" }
limitations:
  - { problem: "Emotions are subjective and cultural.", fix: "Look at examples where annotators disagreed before trusting the labels." }
  - { problem: "Some emotions are rare.", fix: "Use class weights and report macro-F1." }
  - { problem: "Some text comes from social media.", fix: "Remove usernames and personal details before sharing outputs." }
io:
  - input: "Text"
    input_example: "\"I finally passed my exam!\" (written in Amharic)"
    output: "One or more emotion labels"
    output_example: "joy"
data_card:
  input_vs_output: "Text in; one or more emotion labels (and intensity for some languages) out."
  classification_problem: "Multi-label classification over six emotions (joy, sadness, anger, fear, surprise, disgust), with no emotion meaning neutral. These basic emotions allow comparison across languages."
  labeling: "Native or fluent speakers, with several annotators per text and labels aggregated. See the paper for agreement figures per language."
  data_creation: "A mix of sources depending on language, such as social media, speeches, literature and news."
  web_collection_ethics: "Some text comes from social media; check the paper for platforms, anonymisation and licence per language."
  bias_and_representation: "How emotions are expressed and perceived is cultural; each language has a small annotator pool."
  values_and_community_alignment: "Native-speaker teams across Africa and beyond. For your project: ask whether emotion labels mean the same in your community before deploying."
featured: false
date_added: "2026-12-04"
---
