---
layout: dataset
id: "afri-mcqa"
name: "Afri-MCQA"
tagline: "Multimodal cultural QA benchmark (text and speech)"
tasks: ["visual-question-answering", "cultural-evaluation", "benchmarking"]
size: "~7.5K QA pairs"
license: "CC BY-NC 4.0"
languages:
  - { name: "15 African languages" }
  - { name: "English" }
language_count: 16
countries: ["PAN-AF"]
courses: ["06-align"]
difficulty: "advanced"
source_url: "https://huggingface.co/datasets/Atnafu/Afri-MCQA"
source_type: "huggingface"
description: |
  Multimodal cultural question-answering benchmark: about 7.5K Q&A pairs in 15 African languages from 12 countries, in text and speech, created by native speakers (2026).
paper_url: "https://arxiv.org/abs/2601.05699"
project_ideas:
  - { description: "Test how well popular AI models understand African culture by quizzing them in your language and in English, and show where they get it wrong.", path: "" }
  - { description: "Build a culture quiz game in your language that uses the spoken questions to teach young people about their heritage.", path: "" }
limitations:
  - { problem: "Evaluation only: nothing to train on.", fix: "Pair it with training data such as InstructLR if you need to fine-tune." }
  - { problem: "Non-commercial licence.", fix: "Use it for research and teaching only." }
  - { problem: "Only 15 languages.", fix: "If yours is missing, write a small local test set in the same format." }
io:
  - input: "Question with its context, in English or the African language"
    input_example: "A question in Yoruba about a local dish, with four answer options"
    output: "Chosen answer"
    output_example: "Option B"
data_card:
  input_vs_output: "Question (text or speech, in English or the African language), with its context, in; chosen answer out."
  classification_problem: "Multiple-choice selection of the correct answer, used to measure cultural knowledge rather than general facts."
  labeling: "Questions, answers and recordings created by native speakers. See the paper for review and agreement checks."
  data_creation: "Created from scratch by native speakers, with parallel English and African-language versions."
  web_collection_ethics: "Not web-scraped text. Check the card for the source and licence of any images. Released for academic, non-commercial use (CC BY-NC 4.0)."
  bias_and_representation: "15 languages across 12 countries, so many communities are absent; cultural answers reflect the contributors' perspectives."
  values_and_community_alignment: "Puts African cultural knowledge at the centre of evaluation. For your project: test models on your community's language and report where they misunderstand local context."
featured: false
date_added: "2026-12-04"
---
