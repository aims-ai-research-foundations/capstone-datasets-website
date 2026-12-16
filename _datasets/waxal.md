---
layout: dataset
id: "waxal"
name: "WAXAL"
tagline: "Large-scale ASR and TTS speech corpus for Sub-Saharan Africa"
tasks: ["asr", "tts", "speech-recognition"]
size: "~14,100 h collected audio (~2,340 h transcribed ASR) + 235+ h studio TTS"
license: "CC BY-SA 4.0 (Ghana languages: CC BY 4.0)"
languages:
  - { name: "Acholi" }
  - { name: "Akan" }
  - { name: "Dagbani" }
  - { name: "Dholuo" }
  - { name: "Ewe" }
  - { name: "Fula" }
  - { name: "Hausa" }
  - { name: "Igbo" }
  - { name: "Kikuyu" }
  - { name: "Lingala" }
  - { name: "Luganda" }
  - { name: "Malagasy" }
  - { name: "Shona" }
  - { name: "Swahili" }
  - { name: "Yoruba" }
language_count: 24
countries: ["UG", "GH", "RW", "SN", "KE", "NG"]
courses: ["08-capstone"]
difficulty: "advanced"
source_url: "https://huggingface.co/datasets/google/WaxalNLP"
source_type: "huggingface"
description: |
  Open speech corpus for 24 Sub-Saharan African languages from Google Research Africa and African partners: image-prompted natural speech for ASR and studio single-speaker recordings for TTS. The licence varies by language (see Notes).
paper_url: "https://arxiv.org/abs/2602.02734"
project_ideas:
  - { description: "Build a voice assistant that answers farmers' questions in Luganda, by fine-tuning a small speech recognition model and adding a natural-sounding Luganda voice.", path: "Conversational assistant" }
  - { description: "Build a talking-book app that reads Hausa or Yoruba stories aloud for children, using the studio recordings to train a small text-to-speech voice.", path: "" }
limitations:
  - { problem: "Only about 10% of the speech audio has transcripts.", fix: "Train on the transcribed part; use the rest for self-supervised pretraining." }
  - { problem: "Hours vary a lot by language.", fix: "Pick a language with enough transcribed hours and report results per language." }
  - { problem: "Huge download (about 1.7 TB for ASR).", fix: "Download one language subset or stream it." }
  - { problem: "Few text-to-speech voices per language.", fix: "Test any voice you build with several listeners before using it widely." }
io:
  - input: "Audio (ASR)"
    input_example: "A Luganda speaker describing a photo"
    output: "Transcript"
    output_example: "What they said, written in Luganda"
  - input: "Text (TTS)"
    input_example: "A written Hausa sentence"
    output: "Synthesised speech"
    output_example: "The sentence read aloud in a Hausa voice"
data_card:
  input_vs_output: "ASR: audio in, transcript out. TTS: text in, synthesised speech out."
  classification_problem: "None directly. Can be framed as spoken language identification across the 24 languages, or speaker gender or age classification from the speaker metadata."
  labeling: "Transcripts written by paid local linguistic experts, but only about 10% of collected ASR audio is transcribed. TTS recordings were segmented, matched to the script and reviewed for accuracy."
  data_creation: "Direct recordings, 2021 to 2024. ASR speakers described images in their own language; TTS voice actors read phonetically balanced scripts (about 108,500 words per language) in studio conditions."
  web_collection_ethics: "Not web-scraped. Recorded with participants through partner institutions (Makerere University, University of Ghana, Digital Umuganda, Media Trust, AIMS Senegal and others). Personal information was removed during transcription, and partners retain ownership of the data they collected."
  bias_and_representation: "Speaker metadata (age, gender, recording environment) lets you check balance. Transcribed hours vary a lot by language, image prompts steer vocabulary toward visual description, and TTS has few voices per language."
  values_and_community_alignment: "Built with African institutions that keep ownership, and released openly. For your project: choose one language community, report results by speaker gender and age, and share findings back with that community."
notes:
  - "Licence varies by language: CC BY-SA 4.0 for most, and CC BY 4.0 for the University of Ghana languages (Akan, Ewe, Dagbani, Dagaare, Ikposo, Baoule). Check the licence table on the dataset card for your language."
featured: false
date_added: "2026-12-04"
---
