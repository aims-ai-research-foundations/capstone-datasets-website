---
layout: dataset
id: "mzansitext"
name: "MzansiText"
tagline: "Curated pretraining corpus for all 11 official South African languages"
tasks: ["language-modeling", "pretraining"]
size: "~3.8B tokens across all 11 official languages"
license: "Check card"
languages:
  - { name: "Afrikaans" }
  - { name: "English" }
  - { name: "isiZulu" }
  - { name: "isiXhosa" }
  - { name: "isiNdebele" }
  - { name: "Sesotho" }
  - { name: "Sepedi" }
  - { name: "Setswana" }
  - { name: "siSwati" }
  - { name: "Tshivenda" }
  - { name: "Xitsonga" }
countries: ["ZA"]
courses: ["01-build-slm"]
difficulty: "intermediate"
source_url: "https://huggingface.co/datasets/anrilombard/mzansi-text"
source_type: "huggingface"
description: |
  Curated pretraining corpus for all 11 official written South African languages (about 3.8B tokens), released by UCT with the MzansiLM-125M baseline model (LREC 2026).
paper_url: "https://arxiv.org/abs/2603.20732"
project_ideas:
  - { description: "Train a small language model from scratch for isiZulu and isiXhosa, and compare it with the released MzansiLM to see how much data and model size matter.", path: "" }
  - { description: "Build a better word splitter (tokenizer) for isiZulu and isiXhosa, and show how it makes a small language model cheaper and more accurate.", path: "" }
limitations:
  - { problem: "High-resource languages likely dominate the token count.", fix: "Check per-language counts and upsample smaller languages." }
  - { problem: "Mostly formal web text.", fix: "Also test on informal or spoken-style text." }
  - { problem: "Source licences differ.", fix: "Check each source listed in the paper before sharing data." }
io:
  - input: "Raw text"
    input_example: "isiZulu text from a news website"
    output: "Language model that learns next-token prediction"
    output_example: "Predicts the next word of an isiZulu sentence"
data_card:
  input_vs_output: "Raw text in; used for next-token prediction (language modelling)."
  classification_problem: "None. Downstream, MzansiLM was tested on news topic classification and data-to-text generation."
  labeling: "No labels. Quality comes from a reproducible, deterministic 7-stage filtering pipeline."
  data_creation: "Aggregated from 8 existing public text sources, then cleaned, filtered and deduplicated. No synthetic text reported."
  web_collection_ethics: "Inherits web-crawled sources. The paper lists them; check each source's licence and how personal data was handled before redistributing."
  bias_and_representation: "Nine of the 11 languages are low-resource, so high-resource languages likely dominate token counts; check the per-language figures. Written web text over-represents formal, urban registers."
  values_and_community_alignment: "Gives South African researchers an open corpus, model and code instead of relying on closed models. For your project: report results per language, not only averages."
featured: false
date_added: "2026-12-04"
---
