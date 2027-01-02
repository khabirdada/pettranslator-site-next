const prompts: Record<string,string> = {
  "why-do-cats-curl-their-paws": "Use an existing photo to compare the paws with the rest of your cat’s posture. A photo can’t tell you whether a paw hurts.",
  "why-do-cats-touch-noses": "Use a photo you already have of one cat after a greeting. Check the ears and stance. A still image can’t show whether the other cat let them walk away.",
  "do-pet-translator-apps-work": "Can you spot the same cues as the AI? Compare its observations with your own before reading the interpretation.",
  "dog-suddenly-sleeping-on-floor-instead-of-my-bed": "Use an existing photo of your dog at rest to look at leg position and posture. A photo can’t tell you why your dog moved or whether a jump hurts.",
  "why-does-my-dog-sit-alone-in-another-room": "Use a photo you already have of your dog resting. Look for loose or tense posture without disturbing them.",
  "why-do-my-cats-fight-at-night": "Choose a clear photo of one cat after things have settled. A single frame can’t tell you who started a fight.",
  "cat-crouching-body-language": "Choose a side view of your crouching cat so you can compare ear position, body height and tail placement.",
  "dog-tail-position-chart": "Choose a photo that shows the whole dog. Compare the tail in the chart with the ears, stance and weight shift in your photo.",
};
export function TryItCTA({slug=""}:{slug?:string}) {
  return (
    <aside className="not-prose my-12 border border-terra rounded-3xl p-7 bg-paper-light">
      <p className="label mb-3" style={{ color: "var(--terra)" }}>
        Try it on your own pet
      </p>
      <h3 className="mb-3 text-xl">
        What can you see in one photo?
      </h3>
      <p className="text-slate text-sm leading-relaxed mb-5 max-w-prose">
        {prompts[slug] ?? "Choose a clear photo of one dog or cat. See which visible cues support the interpretation and which are hard to judge."} No signup or card needed for one guest preview.
      </p>
      <a
        href="https://app.pettranslator.ai/analyze"
        target="_blank" rel="noopener noreferrer"
        className="btn"
      >
        Analyze a photo free →
      </a>
    </aside>
  );
}
