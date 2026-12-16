---
layout: dataset
id: "afrihg"
name: "AfriHG"
tagline: "News headline generation for 16 languages spoken in Africa"
tasks: ["headline-generation", "summarization", "text-generation"]
size: "Article-headline pairs in 16 languages"
license: "Apache 2.0"
languages:
  - { name: "Amharic" }
  - { name: "Hausa" }
  - { name: "Igbo" }
  - { name: "Kirundi" }
  - { name: "Nigerian Pidgin" }
  - { name: "Oromo" }
  - { name: "Somali" }
  - { name: "Swahili" }
  - { name: "Tigrinya" }
  - { name: "Yoruba" }
  - { name: "chiShona" }
  - { name: "isiXhosa" }
  - { name: "isiZulu" }
  - { name: "Arabic" }
  - { name: "English" }
  - { name: "French" }
countries: ["PAN-AF"]
courses: ["05-finetune"]
difficulty: "intermediate"
source_url: "https://github.com/dadelani/AfriHG"
source_type: "github"
description: |
  News headline generation dataset for 16 languages spoken in Africa: news articles paired with their real headlines (Data Science Nigeria and UCL, AfricaNLP 2024).
paper_url: "https://arxiv.org/abs/2412.20223"
project_ideas:
  - { description: "Build a news summarizer that writes a one-line summary (headline) for Hausa or Swahili articles, using a small African language model such as AfriTeVa V2.", path: "Summarization" }
  - { description: "Build a news app that sorts Swahili or Hausa articles by topic and shows a one-line summary of each, so readers can skim quickly.", path: "Classification + Summarization" }
limitations:
  - { problem: "Overlaps with XL-Sum, so test articles can leak into training.", fix: "Remove duplicate articles before splitting." }
  - { problem: "Non-Latin scripts (e.g. Amharic) score very low.", fix: "Start with Latin-script languages or use a tokenizer built for that script." }
  - { problem: "The repo is Apache 2.0, but its articles come from XL-Sum (CC BY-NC-SA 4.0) and MasakhaNEWS, and are news only.", fix: "Use it for non-commercial research, and check that headlines are factually correct." }
io:
  - input: "News article text"
    input_example: "A Swahili article about heavy rains in a region"
    output: "One-line headline"
    output_example: "A short Swahili headline summing up the story"
data_card:
  input_vs_output: "News article text in; a one-line headline out."
  classification_problem: "None; it is a text generation task, a short form of summarization."
  labeling: "Headlines written by professional journalists at the original outlets; no extra annotation."
  data_creation: "Merged from XL-Sum (BBC news) and the MasakhaNEWS corpus, with duplicates and very short articles removed. Kept XL-Sum's dev and test splits; 80/10/10 splits for chiShona, isiXhosa and isiZulu."
  web_collection_ethics: "Built from news scraped from BBC, VOA (Shona) and Isolezwe (isiXhosa, isiZulu) websites. Copyright stays with the publishers, and the XL-Sum portion is CC BY-NC-SA 4.0, so use it for non-commercial research."
  bias_and_representation: "News language only, from a few outlets; 13 of the 16 languages come from BBC, so their editorial style dominates. Non-Latin scripts are harder for current models."
  values_and_community_alignment: "Helps readers skim news in their own language. For your project: ask native readers whether generated headlines are accurate and not misleading."
notes:
  - "The repo is Apache 2.0, but its articles come from XL-Sum (CC BY-NC-SA 4.0) and MasakhaNEWS, which keep their own terms."
featured: false
date_added: "2026-12-04"
---
