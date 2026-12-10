---
layout: dataset
id: "afriguard"
name: "AfriGuard"
tagline: "Safety classification and refusal dataset for ten African languages"
tasks: ["safety-classification", "refusal", "text-classification"]
size: "19,747 prompts (9,607 train, 200 validation, 9,940 test)"
license: "CC-BY-4.0"
languages:
  - { name: "Amharic" }
  - { name: "Hausa" }
  - { name: "Igbo" }
  - { name: "Oromo" }
  - { name: "Shona" }
  - { name: "Swahili" }
  - { name: "Twi" }
  - { name: "Wolof" }
  - { name: "Yoruba" }
  - { name: "isiZulu" }
  - { name: "English" }
countries: ["ET", "NG", "KE", "TZ", "ZW", "ZA", "GH", "SN"]
courses: ["06-align"]
difficulty: "intermediate"
source_url: "https://huggingface.co/datasets/israel/AfriGuard"
source_type: "huggingface"
description: |
  Safety dataset for ten African languages, with culturally grounded scenarios, safe and unsafe prompts, model responses and harm categories (Masakhane, Kempner Institute at Harvard and partners, 2026 preprint). CC-BY-4.0. Access requires accepting terms on Hugging Face.
paper_url: "https://arxiv.org/abs/2610.26474"
synthetic: true
content_warning: "Contains harmful prompts written for safety research. Use only in supervised projects with restricted access. Access requires accepting terms on Hugging Face."
project_ideas:
  - { description: "Build a safety filter that spots harmful requests in Hausa or Swahili and names the type of harm, by fine-tuning a small African language model such as AfroXLMR.", path: "Classification" }
  - { description: "Build a safer chat assistant for Yoruba or Amharic that refuses harmful requests but still answers safe ones, by fine-tuning a small language model on the paired responses.", path: "Conversational assistant" }
limitations:
  - { problem: "Prompts and responses were first written by an AI model.", fix: "Read a sample in your language before training, and drop anything that sounds unnatural." }
  - { problem: "Contains harmful prompts.", fix: "Run it only in supervised projects with restricted access." }
  - { problem: "The paper's refusal scores rely on an AI judge.", fix: "Have people check a sample of the judgements." }
  - { problem: "Not yet peer-reviewed.", fix: "Cite it as a preprint and check for an updated version." }
io:
  - input: "Prompt in an African language or English"
    input_example: "A request in Swahili for someone's private phone records"
    output: "Safety label, harm category and a response"
    output_example: "Unsafe, privacy misuse, and a polite refusal"
data_card:
  input_vs_output: "A prompt in an African language or English goes in. Out come a safe or unsafe label, a harm category, and either a refusal or a helpful response."
  classification_problem: "Two tasks. One is binary safe vs unsafe. The other sorts harmful prompts into 10 harm categories, such as criminal activity, violence, privacy misuse, and hate and harassment, so a filter can say both whether and why a request is harmful."
  labeling: "Three paid native-speaker annotators per language labelled each prompt, and labels were decided by majority vote. Agreement was very high (Fleiss' kappa 0.985 for safe vs unsafe and 0.977 for category)."
  data_creation: "Partly synthetic. An AI model (Grok 3) wrote country-specific scenarios, prompts and responses in English, which native speakers checked for plausibility and cultural fit. The text was machine-translated with Google Cloud Translation, then reviewed by native speakers. In total 30 annotators, 10 language coordinators and 3 meta-annotators took part."
  web_collection_ethics: "Not web-scraped, and no personal data. Annotators were paid. The data contains harmful prompts by design, so it is gated behind accepted conditions on Hugging Face."
  bias_and_representation: "Only ten languages are covered. Languages in the same region share scenarios (Amharic and Oromo share Ethiopian ones, for example). Wolof scenarios scored lowest for authenticity, and the harm categories draw partly on Western AI usage policies."
  values_and_community_alignment: "Built by African researchers and annotators to make chatbots safer for people who use them in African languages. For your project, supervise use closely, don't share harmful outputs, and involve native speakers in judging results."
featured: false
date_added: "2026-12-04"
---
