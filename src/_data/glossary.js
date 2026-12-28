// Terms shown on /glossary/, grouped by theme.
//   id         anchor on the page (/glossary/#id). Treat it as a permalink: don't rename it once published.
//   term       heading
//   also       other names people search for, shown under the heading (optional)
//   definition what the term means, independent of NobodyWho
//   nobodywho  how NobodyWho relates to the term
//   link       further reading (optional)
export default [
  {
    id: "where-ai-runs",
    title: "Where AI runs",
    intro: "On a device, on your own servers, or in someone else's cloud.",
    terms: [
      {
        id: "local-ai",
        term: "Local AI",
        also: ["local AI model"],
        definition:
          "AI models that run on your own device or servers instead of a cloud provider's. A local AI model is a file you download and run yourself. Once it is in place, prompts and answers don't need to leave your hardware, and there is no per-token fee.",
        nobodywho:
          "NobodyWho is an open-source engine for running local AI, inside an app or on an organisation's own servers.",
        link: { label: "Browse models you can run locally", url: "/models/" },
      },
      {
        id: "on-device-ai",
        term: "On-device AI",
        definition:
          "AI that runs directly on the phone, laptop or other device a person is using. The model ships with the app or is downloaded once, so it can answer without contacting a server. The device's memory and processor limit how large the model can be.",
        nobodywho:
          "NobodyWho has SDKs for adding on-device AI to apps built with Swift, Kotlin, Flutter, React Native, Expo, Python and Godot.",
        link: { label: "Get started as a developer", url: "/developers/" },
      },
      {
        id: "edge-ai",
        term: "Edge AI",
        definition:
          "AI that runs close to where data is created, such as on a camera, a machine or a server on site, rather than in a distant data centre. It cuts network delay and reduces how much raw data has to be sent elsewhere. On-device AI is one form of edge AI.",
        nobodywho:
          "NobodyWho covers the language and speech side of edge AI, running models on phones, laptops, embedded hardware and local servers.",
      },
      {
        id: "embedded-ai",
        term: "Embedded AI",
        definition:
          "AI built into a hardware product, such as a vehicle, an appliance or an industrial machine. Memory, power and connectivity are usually tight, so models have to be small and efficient. The term is also used more loosely for AI features built into software.",
        nobodywho:
          "NobodyWho can run compact models on embedded hardware with enough memory. We have also put a language model on an Apple Watch.",
        link: { label: "Read about the Apple Watch app", url: "/posts/apple-watch-vision-pro-apps/" },
      },
      {
        id: "offline-ai",
        term: "Offline AI",
        definition:
          "AI that works with no internet connection. The model and everything it needs are already stored on the device or local network. That makes it useful in the field, on a plane, or on networks that are deliberately cut off from the internet.",
        nobodywho:
          "NobodyWho needs a connection only to download a model. After that, inference works offline.",
      },
      {
        id: "self-hosted-ai",
        term: "Self-hosted AI",
        definition:
          "AI models run on infrastructure you operate, whether that is a server in your office or machines you rent. You choose the model, control access and decide when to update. You also take on the hardware, monitoring and maintenance.",
        nobodywho:
          "You can self-host the NobodyWho engine for free. Our Governance & Control layer adds set-up, model selection and support for teams that don't want to run it alone.",
        link: { label: "See pricing", url: "/#pricing" },
      },
      {
        id: "private-ai",
        term: "Private AI",
        definition:
          "AI set up so that data and models stay under the organisation's own control. Running models on your own hardware is the most direct way to do it. The term is also used for isolated cloud services, so ask where prompts are processed, who can read them and how long they are kept.",
        nobodywho:
          "With a local NobodyWho deployment, prompts and outputs are processed on your hardware and are not sent to us.",
      },
      {
        id: "sovereign-ai",
        term: "Sovereign AI",
        definition:
          "AI that a country or organisation can run and control without depending on a foreign provider. It covers the models, the software, the hardware, the data and the law that applies to them. In practice it is a matter of degree, since few organisations control every layer.",
        nobodywho:
          "NobodyWho is built in Copenhagen and released under the EUPL 1.2, the European Union's open-source licence. The engine keeps working without our service.",
      },
    ],
  },
  {
    id: "privacy-and-regulation",
    title: "Privacy and regulation",
    intro: "What to know before AI handles personal or company data. General information, not legal advice.",
    terms: [
      {
        id: "ai-privacy",
        term: "AI privacy",
        also: ["AI data privacy"],
        definition:
          "How AI systems collect, use, store and protect information about people. It covers the data a model is trained on as well as what users type into it. Typical questions are whether prompts are logged, whether they are used for training and who can see them.",
        nobodywho:
          "Running a model locally with NobodyWho removes the AI provider from the data flow. How your own app stores and uses the data is still up to you.",
      },
      {
        id: "ai-data-security",
        term: "AI data security",
        definition:
          "Protecting the data an AI system uses and produces from leaks, tampering and misuse. That includes prompts, connected documents, model files and logs. Some risks are specific to AI, such as prompt injection, where hidden instructions in a document try to steer the model.",
        nobodywho:
          "Local inference means prompts don't cross the internet to a model provider. You still need to secure the device or server, limit what tools can do and verify the models you download.",
        link: {
          label: "Check the hash of the model your app downloads",
          url: "/posts/check-the-hash-of-the-model-your-app-downloads/",
        },
      },
      {
        id: "ai-compliance",
        term: "AI compliance",
        definition:
          "Meeting the laws, standards and internal policies that apply when you build or use AI. In the EU that can include the AI Act, the GDPR and sector rules. The work usually involves knowing which systems you use, what they do, what data they touch and who is responsible.",
        nobodywho:
          "NobodyWho's engine is open source, so your team can inspect it before deploying. Our Governance & Control layer can restrict which models are used. Neither makes a system compliant by itself.",
      },
      {
        id: "eu-ai-act",
        term: "EU AI Act",
        definition:
          "The European Union's regulation on artificial intelligence, Regulation (EU) 2024/1689. It sets rules according to risk: some uses are banned, high-risk systems carry strict duties, and certain others must be transparent to users. It entered into force on 1 August 2024, with obligations applying in stages.",
        nobodywho:
          "The Act does not require you to run AI on your own premises. We recommend local deployment for control and simplicity, not as a compliance requirement.",
        link: {
          label: "Read the regulation on EUR-Lex",
          url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
        },
      },
      {
        id: "gdpr-and-ai",
        term: "GDPR and AI",
        definition:
          "The GDPR applies whenever an AI system processes personal data, including personal data in a prompt. You need a legal basis and a clear purpose, and you should use no more data than necessary. If an outside provider processes the data for you, you generally need a data processing agreement, and transfers outside the EEA have their own rules.",
        nobodywho:
          "Running models on your own hardware can mean one less outside processor to assess. The GDPR still applies to what you do with the data.",
      },
      {
        id: "data-residency",
        term: "Data residency",
        definition:
          "The country or region where data is physically stored and processed. It is not the same as data sovereignty, which is about whose laws apply. Data held in the EU by a foreign company may still be subject to that company's home laws.",
        nobodywho:
          "When NobodyWho runs on your devices or servers, inference happens wherever that hardware is.",
      },
    ],
  },
  {
    id: "models",
    title: "Models",
    intro: "What you download, how it is adapted and how it is made to fit.",
    terms: [
      {
        id: "local-llm",
        term: "Local LLM",
        also: ["offline LLM"],
        definition:
          "A large language model that runs on your own hardware. You download the model's weights and run them with an inference engine. It is also called an offline LLM when it is used without an internet connection.",
        nobodywho:
          "NobodyWho runs local LLMs in the GGUF format, including models from the Gemma, Qwen, Mistral and Llama families.",
        link: { label: "Browse recommended models", url: "/models/" },
      },
      {
        id: "private-llm",
        term: "Private LLM",
        definition:
          "A large language model that only your organisation can use, set up so that prompts and data stay under its control. It is often an open-weight model on the organisation's own servers. Private describes who has access, while local describes where the model runs.",
        nobodywho:
          "NobodyWho can run a private LLM on a server shared by your teams, or separately on each person's device.",
        link: { label: "Talk to us about a deployment", url: "/#contact" },
      },
      {
        id: "small-language-models",
        term: "Small language models",
        also: ["SLM"],
        definition:
          "Language models compact enough for limited hardware such as phones and laptops. There is no agreed size limit, but the term often means a few billion parameters or fewer. They know less than the largest models, yet can do well on focused tasks such as extraction, classification and summarising.",
        nobodywho:
          "Small models are what make on-device AI practical, and most of the models we recommend for phones fall in this group.",
        link: { label: "See a small model read invoices", url: "/posts/local-invoice-extraction/" },
      },
      {
        id: "open-source-ai",
        term: "Open source AI",
        definition:
          "AI whose components are released for anyone to use, study, change and share. Many models described this way are really open-weight: you can download the trained weights, but not the training data or code. Licences differ too, and some restrict commercial use.",
        nobodywho:
          "The NobodyWho engine is open source under the EUPL 1.2. The models you run with it have their own licences, so check both.",
        link: {
          label: "Your local AI app has two licences",
          url: "/posts/your-local-ai-app-has-two-licences/",
        },
      },
      {
        id: "custom-ai-model",
        term: "Custom AI model",
        definition:
          "A model adapted to one organisation's data or task. It is rarely trained from scratch. More often an existing model is fine-tuned, or left as it is and given company documents and instructions when it runs.",
        nobodywho:
          "NobodyWho can load your own language model if it is in GGUF format and its architecture is supported by llama.cpp.",
      },
      {
        id: "fine-tuning",
        term: "Fine-tuning",
        definition:
          "Further training of an existing model on examples of your own, so that it gets better at a specific task, format or tone. It is much cheaper than training from scratch. For facts that change often, retrieval is usually a better fit, because documents are easier to update than a model.",
        nobodywho:
          "NobodyWho runs models rather than training them. You can fine-tune with another tool, convert the result to GGUF and load it.",
      },
      {
        id: "multimodal-ai",
        term: "Multimodal AI",
        definition:
          "AI that works with more than one type of data, such as text, images and audio. Inputs and outputs can differ: many multimodal models accept an image but answer only in text.",
        nobodywho:
          "NobodyWho can pass images and audio to models that support them. It also handles speech-to-text and text-to-speech with dedicated models.",
      },
      {
        id: "gguf",
        term: "GGUF",
        definition:
          "The file format llama.cpp uses for models. One GGUF file can hold the weights together with details such as the tokenizer and chat template. It is best known for quantized models, but it can store full-precision weights too.",
        nobodywho:
          "GGUF is the format NobodyWho uses for language models. You can load a file from disk, from Hugging Face or from a URL.",
        link: { label: "What's in a GGUF", url: "/posts/whats-in-a-gguf/" },
      },
      {
        id: "quantization",
        term: "Quantization",
        definition:
          "Shrinking a model by storing its weights at lower precision, for example 4 bits per weight instead of 16. The model takes less memory and often runs faster. Some quality is lost, and the loss tends to grow as precision drops.",
        nobodywho:
          "NobodyWho runs quantized GGUF models, which is how a useful model can fit on a phone.",
        link: {
          label: "How good is a 2-bit model?",
          url: "/posts/your-2-bit-model-agrees-with-the-api-90-of-the-time/",
        },
      },
    ],
  },
  {
    id: "running-models",
    title: "Running models",
    intro: "What happens between a prompt and an answer, and what makes it fast.",
    terms: [
      {
        id: "ai-inference",
        term: "AI inference",
        definition:
          "Running a trained model on new input to get an output. Training is when a model learns, and inference is when it is used. Every chat reply, transcription or classification is inference.",
        nobodywho: "Inference is what NobodyWho does, on hardware you control.",
      },
      {
        id: "inference-engine",
        term: "Inference engine",
        definition:
          "The software that loads a trained model and runs it. It manages memory, uses the processor or graphics chip efficiently and turns the model's raw output into text. The same model can perform very differently from one engine to another.",
        nobodywho:
          "NobodyWho is an inference engine. It builds on llama.cpp and adds SDKs, tool calling, retrieval and speech.",
        link: {
          label: "Compare SDKs for on-device inference",
          url: "/posts/best-ai-sdk-for-on-device-inference/",
        },
      },
      {
        id: "llama-cpp",
        term: "llama.cpp",
        definition:
          "An open-source C and C++ project for running language models efficiently on ordinary hardware. It introduced the GGUF format and supports many model families, processors and graphics chips. A large number of local AI tools are built on it.",
        nobodywho:
          "NobodyWho uses llama.cpp to run language models, so you can work with it from Swift, Kotlin, Dart, TypeScript, Python or GDScript.",
        link: { label: "Not every GGUF runs in llama.cpp", url: "/posts/not-every-gguf-runs-in-llamacpp/" },
      },
      {
        id: "gpu-inference",
        term: "GPU inference",
        definition:
          "Running a model on a graphics processor. GPUs do many calculations at once and have fast memory, which suits language models well. The usual limit is memory: a model that doesn't fit has to be partly run on the CPU, which is slower.",
        nobodywho:
          "NobodyWho supports GPU acceleration through Metal on Apple hardware and Vulkan on Windows and Linux.",
        link: {
          label: "Fits versus runs on 12 GB of VRAM",
          url: "/posts/fits-vs-runs-v4-1-flash-on-12-gb-of-vram/",
        },
      },
      {
        id: "cpu-inference",
        term: "CPU inference",
        definition:
          "Running a model on a computer's main processor, with no graphics card needed. It works on almost any machine and is often fast enough for small models. Speed is frequently limited by memory bandwidth, so adding more threads doesn't always help.",
        nobodywho: "NobodyWho can run models on the CPU when no supported GPU is available.",
        link: { label: "Use fewer threads for CPU inference", url: "/posts/threadcounts-for-cpu-inference/" },
      },
      {
        id: "low-latency-ai",
        term: "Low latency AI",
        definition:
          "AI that responds quickly enough to feel immediate, for example in a voice assistant or a game. For language models, two numbers matter: the time until the first word appears and the speed of the words after it.",
        nobodywho:
          "Local inference removes the network round trip, and NobodyWho streams answers as they are generated. Actual speed depends on the model and the device.",
      },
      {
        id: "context-window",
        term: "Context window",
        definition:
          "The most text a model can consider at once, measured in tokens. It includes the instructions, the conversation, any documents and the answer being written. A larger window uses more memory.",
        nobodywho:
          "When a long chat fills the window, NobodyWho can drop older messages from the model's view so the conversation can continue. This is called context shifting.",
      },
    ],
  },
  {
    id: "search-and-knowledge",
    title: "Search and knowledge",
    intro: "How a model answers from your documents instead of from memory.",
    terms: [
      {
        id: "retrieval-augmented-generation",
        term: "Retrieval augmented generation",
        also: ["RAG"],
        definition:
          "A method where the system first finds relevant documents, then gives them to the model along with the question. The answer can draw on current or private information the model was never trained on. It also makes it possible to show sources.",
        nobodywho:
          "NobodyWho includes the pieces for RAG: embeddings for finding documents, reranking for ordering them and a chat model for the answer.",
        link: { label: "Read the RAG guide", url: "https://docs.nobodywho.ai/python/embeddings-and-rag/" },
      },
      {
        id: "local-rag",
        term: "Local RAG",
        definition:
          "Retrieval augmented generation where the documents, the search index and the models all stay on your own hardware. It suits material you can't send to an outside service, such as contracts, patient records or internal notes.",
        nobodywho:
          "NobodyWho can run the embedding, reranking and chat models locally. You choose where to store the documents and index.",
      },
      {
        id: "ai-knowledge-base",
        term: "AI knowledge base",
        definition:
          "A collection of company knowledge that people can question in plain language. It usually combines a document store with retrieval augmented generation. The answers are only as good as the documents, so outdated or conflicting pages need cleaning up.",
        nobodywho:
          "You can use NobodyWho to build the search and answer parts of a knowledge base that runs inside your own network.",
      },
      {
        id: "embeddings",
        term: "Embeddings",
        definition:
          "Lists of numbers that represent the meaning of a piece of text, an image or a sound. Items with similar meanings get similar numbers, so software can compare them. They are produced by a specialised embedding model.",
        nobodywho:
          "NobodyWho can create text embeddings on your own hardware and compare them with cosine similarity.",
      },
      {
        id: "vector-search",
        term: "Vector search",
        definition:
          "Finding the items whose embeddings are closest to that of a query. Small collections can be compared one by one. Larger ones usually use an index or a vector database, often trading a little accuracy for speed.",
        nobodywho:
          "NobodyWho creates the embeddings and compares them. For large collections, pair it with a vector database of your choice.",
      },
      {
        id: "semantic-search",
        term: "Semantic search",
        definition:
          "Search that matches meaning instead of exact words, so \"cancel my plan\" can find a page called \"End your subscription\". Vector search is the usual technique behind it. Many systems combine it with keyword search, which is better for names and product codes.",
        nobodywho:
          "With a local embedding model, NobodyWho can add semantic search to an app without sending queries to a server.",
      },
      {
        id: "reranking",
        term: "Reranking",
        definition:
          "Sorting search results a second time with a more accurate model. A fast search narrows a large collection to a short list, then the reranker reads the query and each result together and scores the match. It is slower per item, so it is used only on the short list.",
        nobodywho: "NobodyWho supports reranking through its cross-encoder, using GGUF reranking models.",
      },
      {
        id: "ai-hallucination",
        term: "AI hallucination",
        definition:
          "When a model states something false or made up as if it were true. It happens because language models produce likely text and don't check facts. Giving the model reliable sources helps, but does not remove the risk.",
        nobodywho:
          "Models running on NobodyWho can hallucinate like any others. Retrieval and tools can ground the answers, and important results still need checking.",
      },
    ],
  },
  {
    id: "agents-and-automation",
    title: "Agents and automation",
    intro: "Models that do things, not only answer.",
    terms: [
      {
        id: "ai-agent",
        term: "AI agent",
        definition:
          "An AI system that works towards a goal by taking actions, not only by answering. A model decides on a step, uses a tool, looks at the result and continues until it is done. Good agents have clear limits on what they may do.",
        nobodywho:
          "NobodyWho provides the local model and tool calling that an agent needs. You decide which tools it can use.",
      },
      {
        id: "agentic-workflows",
        term: "Agentic workflows",
        definition:
          "Processes with several steps where AI agents carry out some or all of the work. Compared with a fixed script, the model can choose the next step based on what it finds. Many reliable workflows mix the two, with fixed steps where possible and human approval where it matters.",
        nobodywho:
          "With NobodyWho, the model steps in a workflow can run on your own hardware, with no charge per call.",
      },
      {
        id: "ai-automation",
        term: "AI automation",
        definition:
          "Using AI to carry out tasks that would otherwise take manual work, such as sorting emails, reading invoices or summarising calls. It handles messy input that rule-based automation struggles with. Because models make mistakes, important steps should be checked.",
        nobodywho:
          "NobodyWho lets you automate document, text and speech tasks without sending the content to an AI provider.",
        link: { label: "See local invoice extraction", url: "/posts/local-invoice-extraction/" },
      },
      {
        id: "tool-calling",
        term: "Tool calling",
        also: ["function calling"],
        definition:
          "A model's ability to ask for an external tool, such as a search, a calculation or a database query. The model picks the tool and fills in its inputs, your software runs it, and the result goes back to the model. Function calling is another name for the same idea.",
        nobodywho:
          "NobodyWho turns ordinary functions in your code into tools and constrains the model so that its calls match the expected types.",
        link: { label: "Read the tool calling guide", url: "https://docs.nobodywho.ai/python/tool-calling/" },
      },
      {
        id: "structured-output",
        term: "Structured output",
        definition:
          "Model output in a fixed format, such as JSON with set fields, that other software can read. Asking for it in the prompt usually works but isn't guaranteed. Constrained generation is stricter: it blocks any token that would break the format.",
        nobodywho:
          "NobodyWho can constrain output with a JSON schema, a regular expression or a custom grammar. The format is enforced, but the values can still be wrong.",
        link: { label: "LLM, give me a JSON", url: "/posts/llm-give-me-a-json/" },
      },
      {
        id: "local-transcription",
        term: "Local transcription",
        definition:
          "Turning speech into text on your own device or server. Recordings of meetings, interviews or patients don't have to be uploaded to a transcription service. Accuracy depends on the model, the language and the quality of the audio.",
        nobodywho: "NobodyWho runs Whisper speech-to-text models locally.",
        link: { label: "Build an offline transcription app", url: "/posts/offline-transcription-app/" },
      },
    ],
  },
];
