export type CodeResource = {
  title: string;
  description: string;
  file: `/resources/${string}`;
  format: string;
  youtubeUrl?: string;
};

export const codeResources: Readonly<Record<string, CodeResource>> = {
  "1059": {
    title: "4 Free AI Agent Skills Kit",
    description: "Explore a workflow for social content, natural-sounding copy, motion graphics, and audio review with HyperFrames, Earshot, Humanizer Pro, and social media skills.",
    file: "/resources/four-free-ai-agent-skills-kit.pdf",
    format: ".pdf",
  },
  "1058": {
    title: "ChatGPT Blog Automation & Humanizer Workflow",
    description: "Step-by-step system to automate 2–3 humanized 2,000–2,500 word blogs per week with Humanizer Pro, featured images, and scoped GitHub .env publishing.",
    file: "/resources/chatgpt-blog-automation-kit.pdf",
    format: ".pdf",
  },
  "1055": {
    title: "Podcast to Timestamped Notes Kit",
    description: "Turn YouTube captions or an authorized recording into notes with timestamps you can check.",
    file: "/resources/podcast-timestamped-notes.txt",
    format: ".txt",
  },
  "1056": {
    title: "Local AI Video Model Setup Guide",
    description: "Compare three local video model options and test a short clip with the right checkpoint.",
    file: "/resources/local-ai-video-models.txt",
    format: ".txt",
  },
  "1057": {
    title: "Local AI Image Model Setup Guide",
    description: "Compare FLUX.1 schnell, Qwen-Image and SDXL and test a local setup with one prompt.",
    file: "/resources/local-ai-image-models.txt",
    format: ".txt",
  },
  "1054": {
    title: "Google Business Profile Holiday Hours Checklist",
    description: "Set date-specific opening hours and closures, then check your public Google listing.",
    file: "/resources/google-business-holiday-hours.txt",
    format: ".txt",
  },
  "1053": {
    title: "Google Business Profile Post and Event Kit",
    description: "Copy templates for updates, offers and events, then follow the checklist to publish and verify your post.",
    file: "/resources/google-business-event-post-kit.txt",
    format: ".txt",
  },
  "1052": {
    title: "Google Business Profile Service Listing Kit",
    description: "Write clear service names and descriptions, decide when to show prices, and check your public Google listing.",
    file: "/resources/google-business-service-listing.txt",
    format: ".txt",
  },
  "1051": {
    title: "Google Business Profile Photo Shot List",
    description: "Plan five useful photos, export them at the right size, and upload them to your Business Profile.",
    file: "/resources/google-business-photo-shot-list.txt",
    format: ".txt",
  },
  "1050": {
    title: "Google Business Profile Contact Checklist",
    description: "Set the right phone number and social links, then test the public listing.",
    file: "/resources/google-business-contact-checklist.txt",
    format: ".txt",
  },
  "1049": {
    title: "Runway Free Product Shot Starter Guide",
    description: "Make a short image-to-video product shot with a copyable prompt and check the Runway Free plan limits.",
    file: "/resources/runway-starter-guide.txt",
    format: ".txt",
  },
  "1048": {
    title: "Price Enquiry Reply Kit",
    description: "Templates for fixed prices, custom quotes and a gentle follow-up.",
    file: "/resources/price-enquiry-reply-kit.txt",
    format: ".txt",
  },
  "1047": {
    title: "Claude Website Brief Template",
    description: "Decide what your website needs, fill a sample brief and review it with Claude.",
    file: "/resources/claude-website-brief-template.txt",
    format: ".txt",
  },
  "1046": {
    title: "Website Enquiry Journey Audit",
    description: "Follow the landing page, CTA, form, confirmation and inbox to find where enquiries get stuck.",
    file: "/resources/website-enquiry-journey-audit.txt",
    format: ".txt",
  },
  "1045": {
    title: "One Topic, Three Posts Workflow",
    description: "Create a teaching post, a checklist, and a service post from one business brief.",
    file: "/resources/one-topic-three-posts-workflow.txt",
    format: ".txt",
  },
  "1044": {
    title: "ChatGPT Brand Voice Starter Guide",
    description: "Build a clear writing brief, use your own examples, and refine social post drafts with reusable prompts.",
    file: "/resources/chatgpt-brand-voice-starter-guide.txt",
    format: ".txt",
  },
  "1042": {
    title: "Website Chatbot Setup Checklist",
    description: "Plan your chatbot’s answers, enquiry routing and human handoff, then test the workflow before launch.",
    file: "/resources/chatbot-setup-checklist.txt",
    format: ".txt",
  },
  "1043": {
    title: "Website Enquiry Form Checklist",
    description: "Check your form fields, confirmation message and enquiry delivery before you launch.",
    file: "/resources/website-enquiry-form-checklist.txt",
    format: ".txt",
  },
};
