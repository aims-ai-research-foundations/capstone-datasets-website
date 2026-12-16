---
layout: dataset
id: "afriberta-corpus"
name: "AfriBERTa Corpus"
tagline: "Pretraining text for 11 African languages"
tasks: ["language-modeling", "pretraining"]
size: "1M-10M lines"
license: "Apache 2.0"
languages:
  - { name: "Afaan Oromoo" }
  - { name: "Amharic" }
  - { name: "Gahuza" }
  - { name: "Hausa" }
  - { name: "Igbo" }
  - { name: "Nigerian Pidgin" }
  - { name: "Somali" }
  - { name: "Swahili" }
  - { name: "Tigrinya" }
  - { name: "Yoruba" }
language_count: 11
countries: ["PAN-AF"]
courses: ["01-build-slm"]
difficulty: "beginner"
source_url: "https://huggingface.co/datasets/castorini/afriberta-corpus"
source_type: "huggingface"
description: |
  Pretraining text for 11 African languages, used to train AfriBERTa (University of Waterloo, 2021).
paper_url: "https://aclanthology.org/2021.mrl-1.11"
project_ideas:
  - { description: "Train a small language model for Hausa or Nigerian Pidgin from news text, then use it to find names of people and places in local news.", path: "Classification" }
  - { description: "Build a news-topic classifier for Somali or Tigrinya by fine-tuning AfriBERTa on MasakhaNEWS labels, and compare it with a large general chatbot.", path: "Classification" }
limitations:
  - { problem: "News only.", fix: "Test on social media or chat text before deploying." }
  - { problem: "BBC text is copyrighted.", fix: "Use for research and do not republish the raw text." }
  - { problem: "Small by today's standards.", fix: "Combine with larger corpora such as WURA or MzansiText." }
io:
  - input: "Raw text"
    input_example: "A paragraph of Hausa news text"
    output: "Language model that learns to predict text"
    output_example: "Fills in a masked word in a new Hausa sentence"
data_card:
  input_vs_output: "Raw text in; used for language modelling."
  classification_problem: "None. AfriBERTa itself was evaluated on named entity recognition and text classification."
  labeling: "No labels."
  data_creation: "Mostly BBC news websites in each language, plus Common Crawl text for some languages."
  web_collection_ethics: "Web-scraped with automated tools from BBC sites and Common Crawl. BBC text is copyrighted by the BBC, so check redistribution rights even though the corpus is released under Apache 2.0. Public news, so no individual consent process."
  bias_and_representation: "News register only, from one broadcaster's editorial perspective; little informal, spoken or code-switched language."
  values_and_community_alignment: "Showed that small, African-language data can train competitive models. For your project: consider whether news language matches how your users actually write."
featured: false
date_added: "2026-12-04"
---
