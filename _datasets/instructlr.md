---
layout: dataset
id: "instructlr"
name: "InstructLR (Zarma, Bambara, Fulfulde)"
tagline: "Instruction-response pairs for three West African languages"
tasks: ["instruction-tuning", "question-answering", "chain-of-thought"]
size: "Up to 50,000 pairs per language (per paper)"
license: "CC BY 4.0"
languages:
  - { name: "Zarma" }
  - { name: "Bambara" }
  - { name: "Fulfulde" }
countries: ["NE", "ML"]
courses: ["05-finetune"]
difficulty: "intermediate"
source_url: "https://huggingface.co/datasets/27Group/InstructLR_Generate_Datasets"
source_type: "huggingface"
description: |
  Instruction-response datasets for three West African languages built with the InstructLR pipeline (AfricaNLP 2026). CC BY 4.0. Access needs manual approval from the dataset owner on Hugging Face.
paper_url: "https://aclanthology.org/2026.africanlp-main.3/"
synthetic: true
project_ideas:
  - { description: "Build a chat assistant that answers everyday and school questions in Bambara or Zarma, by instruction-tuning a small language model.", path: "Conversational assistant" }
  - { description: "Build a homework helper that explains maths and science steps in Bambara, using the step-by-step reasoning examples.", path: "Conversational assistant" }
limitations:
  - { problem: "AI-generated text can contain errors.", fix: "Have native speakers review a sample before training." }
  - { problem: "Released size is unclear.", fix: "Count the rows once the owner approves your access request." }
  - { problem: "Topics are school subjects, not everyday needs.", fix: "Add a small set of everyday local questions." }
io:
  - input: "Instruction"
    input_example: "A request in Bambara: explain how to make water safe to drink"
    output: "Response"
    output_example: "Step-by-step answer in Bambara"
data_card:
  input_vs_output: "Instruction in; response (with chain-of-thought for reasoning tasks) out."
  classification_problem: "None; it is instruction-tuning data across 20 topic areas."
  labeling: "AI-generated drafts (Gemini 2.5 Pro) checked by an automated RAG-based filter, then validated by native speakers."
  data_creation: "Synthetic: French seed instructions translated and expanded by an LLM, then corrected and filtered."
  web_collection_ethics: "Not web-scraped. Check the paper for annotator details."
  bias_and_representation: "Topics follow MMLU-style school subjects rather than everyday local needs; the card and paper report different sizes."
  values_and_community_alignment: "Brings chat-style AI to languages with almost no instruction data. For your project: have native speakers rate your model's answers, not just BLEU."
gated: true
featured: false
date_added: "2026-12-04"
---
