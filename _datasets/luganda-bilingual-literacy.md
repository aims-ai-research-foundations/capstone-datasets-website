---
layout: dataset
id: "luganda-bilingual-literacy"
name: "Luganda Bilingual Literacy Exercises"
tagline: "P1-P3 bilingual literacy exercises for Ugandan schools"
tasks: ["question-answering", "education", "instruction-tuning"]
size: "3,472 exercises"
license: "Apache 2.0"
languages:
  - { name: "Luganda" }
  - { name: "English" }
countries: ["UG"]
courses: ["05-finetune"]
difficulty: "beginner"
source_url: "https://huggingface.co/datasets/CraneAILabs/luganda-bilingual-literacy-exercises"
source_type: "huggingface"
description: |
  3,472 bilingual Luganda-English literacy exercises for Ugandan Primary 1 to 3, with questions, answers and explanations (Crane AI Labs, 2026). Apache 2.0.
synthetic: true
project_ideas:
  - { description: "Build a personalised reading tutor for Ugandan primary pupils in Luganda and English using a small language model, with teachers reviewing its explanations.", path: "Conversational assistant" }
  - { description: "Build a quiz generator that creates new P1 to P3 reading exercises in Luganda for teachers, with a teacher checking each set.", path: "" }
limitations:
  - { problem: "AI-generated; some Luganda may sound unnatural.", fix: "Have teachers review outputs." }
  - { problem: "Some 'made-up' words are real English words.", fix: "Filter or relabel those items." }
  - { problem: "The same words repeat often.", fix: "Remove near-duplicate exercises." }
io:
  - input: "Exercise question"
    input_example: "A primary-school reading question in Luganda"
    output: "Answer and explanation, in both languages"
    output_example: "The answer and a short explanation in Luganda and English"
data_card:
  input_vs_output: "Exercise question in; answer and explanation out, in both languages."
  classification_problem: "None directly. Each item has grade, type and difficulty labels that could support exercise-type or difficulty classification."
  labeling: "AI-generated (Gemini 2.5 Flash) with a 6-layer validation and deduplication. The pseudo-word flag is wrong for some real English words."
  data_creation: "Synthetic, but grounded: the model was given extracts from authentic Luganda textbooks while generating."
  web_collection_ethics: "Source textbooks were extracted with OCR; check the card for permissions."
  bias_and_representation: "Luganda only; cultural examples are Ugandan; Luganda phrasing may be unnatural in places."
  values_and_community_alignment: "Designed for AI teaching assistants in Ugandan primary schools. For your project: involve teachers in reviewing outputs."
featured: false
date_added: "2026-12-04"
---
