---
layout: dataset
id: "kinnews-kirnews"
name: "KINNEWS & KIRNEWS"
tagline: "News topic classification for Kinyarwanda and Kirundi"
tasks: ["topic-classification", "cross-lingual"]
size: "21,268 KIN + 4,612 KIR articles, 14 classes"
license: "MIT"
languages:
  - { name: "Kinyarwanda" }
  - { name: "Kirundi" }
countries: ["RW", "BI"]
courses: ["05-finetune"]
difficulty: "beginner"
source_url: "https://huggingface.co/datasets/andreniyongabo/kinnews_kirnews"
source_type: "huggingface"
description: |
  News topic classification for Kinyarwanda (21,268 articles) and Kirundi (4,612 articles) across 14 categories (2020). MIT licence.
paper_url: "https://arxiv.org/abs/2010.12174"
project_ideas:
  - { description: "Build a news sorter that files Kinyarwanda articles into topic categories, then check whether it works on Kirundi news without extra training.", path: "Classification" }
  - { description: "Build a daily news digest that sorts Kinyarwanda articles by topic and writes a short summary of each, using the article titles to train the summarizer.", path: "Classification + Summarization" }
limitations:
  - { problem: "Labels come from news-site sections and may be wrong.", fix: "Hand-check a sample from each category." }
  - { problem: "Kirundi is small and categories are unbalanced.", fix: "Use class weights and report results per category." }
  - { problem: "Copyright stays with the publishers.", fix: "Use for research only." }
io:
  - input: "Article title and text"
    input_example: "A Kinyarwanda article about a football match"
    output: "Topic label"
    output_example: "Sport"
data_card:
  input_vs_output: "Article title and text in; topic label out."
  classification_problem: "Single-label classification into 14 topic categories taken from the news sites' sections. The related languages make it useful for cross-lingual transfer."
  labeling: "Labels come from the publishers' own section categories, mapped by the authors; no separate manual annotation."
  data_creation: "Collected from Rwandan and Burundian news websites."
  web_collection_ethics: "Scraped automatically from public news sites. Copyright stays with the publishers, so check redistribution rights."
  bias_and_representation: "Kirundi is much smaller than Kinyarwanda; categories are imbalanced; news register only."
  values_and_community_alignment: "Supports two closely related Great Lakes languages. For your project: test whether a Kinyarwanda model serves Kirundi speakers fairly."
featured: false
date_added: "2026-12-04"
---
