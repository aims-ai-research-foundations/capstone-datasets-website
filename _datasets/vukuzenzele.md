---
layout: dataset
id: "vukuzenzele"
name: "Vuk'uzenzele Corpus"
tagline: "South African government magazine text, monolingual and sentence-aligned"
tasks: ["language-modeling", "machine-translation", "sentence-similarity"]
size: "55 aligned language pairs + monolingual set"
license: "CC-BY-4.0"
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
difficulty: "beginner"
source_url: "https://huggingface.co/datasets/dsfsi/vukuzenzele-monolingual"
source_type: "huggingface"
description: |
  South Africa's government newspaper Vuk'uzenzele in all 11 official languages, released by DSFSI (University of Pretoria) as monolingual text and sentence-aligned pairs. CC-BY-4.0.
paper_url: "https://aclanthology.org/2023.rail-1.3"
extra_links:
  - "https://huggingface.co/datasets/dsfsi/vukuzenzele-sentence-aligned"
project_ideas:
  - { description: "Build a headline writer that summarises South African government news in isiZulu or Sepedi, using a small language model.", path: "Summarization" }
  - { description: "Build an English-to-isiZulu translator for public-service notices, using the aligned sentence pairs to fine-tune a small translation model.", path: "" }
limitations:
  - { problem: "Sentence alignment is automatic, so some pairs do not match.", fix: "Keep pairs above a similarity threshold and hand-check about 50." }
  - { problem: "Formal government language only.", fix: "Test on everyday text too." }
  - { problem: "Some versions are translations from English.", fix: "Evaluate using the original-language side where possible." }
io:
  - input: "Text"
    input_example: "isiXhosa government news articles"
    output: "Language model that learns to predict text"
    output_example: "Predicts the next word of an isiXhosa sentence"
  - input: "Sentence in one language (aligned version)"
    input_example: "A sentence from an English article"
    output: "Its translation"
    output_example: "The matching sentence in Sepedi"
data_card:
  input_vs_output: "Text in; for the aligned version, a sentence in one language in and its translation out."
  classification_problem: "None directly. Aligned pairs can be framed as parallel vs non-parallel sentence classification."
  labeling: "No human labels. Sentence alignment is automatic, using LASER embeddings with cosine similarity scores; filter by score."
  data_creation: "Extracted from published newspaper editions written and translated by government communicators."
  web_collection_ethics: "Downloaded from a government website; public-sector content. Names in news stories are the main personal data."
  bias_and_representation: "Government voice and topics in a formal register; versions translated from English can read as translationese."
  values_and_community_alignment: "Built on information meant for every South African citizen. For your project: think about public-service uses such as making government notices available in more languages."
featured: false
date_added: "2026-12-04"
---
