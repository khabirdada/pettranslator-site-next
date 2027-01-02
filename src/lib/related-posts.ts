import type { PostMeta } from "./content";

// A guide can serve several reader needs. Keep these lists independent of
// publication dates and search-engine status. New posts fall back to tags.
const topics = [
  // Resting position and changes in mobility
  [
    "why-do-dogs-cross-their-paws",
    "dog-paw-lift-meaning",
    "dog-groaning-when-lying-down",
    "do-dogs-fake-injuries",
    "pain-signals-in-older-dogs",
  ],
  // Choosing where to rest
  [
    "why-does-my-dog-sit-alone-in-another-room",
    "dog-suddenly-sleeping-on-floor-instead-of-my-bed",
    "why-does-my-dog-sleep-between-my-legs",
    "why-does-my-dog-sit-on-me",
  ],
  // Closeness and separation
  [
    "why-does-my-dog-sit-on-me",
    "why-does-my-dog-sleep-between-my-legs",
    "dog-suddenly-sleeping-on-floor-instead-of-my-bed",
    "why-does-my-dog-sit-alone-in-another-room",
    "why-does-my-dog-follow-me-everywhere",
    "dog-separation-anxiety",
    "why-does-my-dog-whine-so-much",
    "is-my-dog-depressed",
  ],
  // Sleep, mobility and aging
  [
    "pain-signals-in-older-dogs",
    "do-dogs-fake-injuries",
    "dog-groaning-when-lying-down",
    "senior-dog-behavior-changes",
    "cognitive-dysfunction-senior-dogs",
    "dog-pacing-at-night",
    "dog-barking-in-sleep",
    "dog-suddenly-sleeping-on-floor-instead-of-my-bed",
  ],
  // Reading posture
  [
    "what-is-my-dog-trying-to-tell-me",
    "ai-dog-body-language-analyzer",
    "dog-body-language",
    "dog-tail-position-chart",
    "dog-ears-back-meaning",
    "why-does-my-dog-show-belly",
    "dog-consent-test-petting",
  ],
  // Subtle signs of stress
  [
    "dog-calming-signals",
    "dog-lip-licking",
    "dog-yawning-when-not-tired",
    "dog-displacement-behaviors",
    "dog-sniffing-ground-stress",
    "dog-paw-lift-meaning",
    "why-do-dogs-cross-their-paws",
  ],
  // Arousal and eye contact
  [
    "signs-your-dog-is-stressed",
    "dog-stress-ladder",
    "dog-trigger-stacking",
    "dog-freezing-body-language",
    "dog-stiff-body-language",
    "dog-whale-eye",
    "why-is-my-dog-staring-at-me",
    "why-does-my-dog-tilt-head",
  ],
  // Dog breeds
  [
    "german-shepherd-behavior-guide",
    "siberian-husky-behavior-guide",
    "chihuahua-behavior-guide",
    "dachshund-behavior-guide",
    "french-bulldog-behavior-guide",
    "labrador-retriever-behavior-guide",
    "golden-retriever-behavior-guide",
    "poodle-behavior-guide",
  ],
  // Anxiety and encounters
  [
    "travel-anxiety-in-pets",
    "dog-separation-anxiety",
    "signs-your-dog-is-stressed",
    "dog-trigger-stacking",
    "leash-reactivity-in-dogs",
    "reactive-dog-vs-aggressive-dog",
    "dog-resource-guarding",
    "introduce-new-dog-to-resident-dog",
  ],
  // Puppy and training skills
  [
    "puppy-socialization-window",
    "puppy-body-language",
    "puppy-biting",
    "dog-zoomies-explained",
    "crate-training-puppy",
    "how-to-teach-recall",
    "loose-leash-walking-science",
  ],
  // Reading feline posture
  [
    "cat-body-language",
    "ai-cat-body-language-analyzer",
    "cat-whisker-positions-meaning",
    "cat-tail-meanings",
    "cat-airplane-ears",
    "cat-crouching-body-language",
    "why-do-cats-curl-their-paws",
  ],
  // Play and vocalization
  [
    "cat-trilling-meaning",
    "cat-meowing-at-night",
    "why-does-my-cat-bring-me-toys",
    "cat-follows-me-to-bathroom",
    "why-does-my-cat-play-with-water",
    "why-do-cats-chase-their-tails",
    "cat-play-aggression",
  ],
  // Cat breeds
  [
    "siamese-cat-behavior-guide",
    "maine-coon-behavior-guide",
    "bengal-cat-behavior-guide",
    "persian-cat-behavior-guide",
  ],
  // Multi-cat encounters
  [
    "why-do-my-cats-fight-at-night",
    "cats-playing-or-fighting",
    "why-do-cats-slap-with-their-paws",
    "cat-redirected-aggression",
    "cat-non-recognition-aggression",
    "introduce-new-cat-to-resident-cat",
    "why-do-cats-touch-noses",
    "resource-guarding-in-cats",
  ],
  // Shared resources
  [
    "multi-cat-litter-box-rules",
    "why-cat-peeing-outside-litter-box",
    "cat-spraying-vs-urinating",
    "cat-scratching-furniture",
    "resource-guarding-in-cats",
  ],
  // Adjusting to change
  [
    "cat-behavior-assessment-online",
    "why-is-my-cat-acting-weird",
    "behavior-change-senior-cats",
    "cat-stress-signs",
    "cat-hiding-under-the-bed",
    "cat-hiding-after-moving-house",
    "cat-carrier-training",
  ],
  // Social contact
  [
    "cat-headbutting-bunting",
    "why-does-my-cat-slow-blink-at-me",
    "why-does-my-cat-sit-with-back-to-me",
    "cat-kneading-meaning",
    "why-do-cats-curl-their-paws",
    "why-do-cats-touch-noses",
  ],
  // Handling and play
  [
    "kitten-socialization-window",
    "cat-love-bites",
    "cat-overstimulation-signs",
    "cat-skin-twitching-when-petted",
    "why-do-cats-slap-with-their-paws",
  ],
  // Training and support
  [
    "dog-threshold-training-meaning",
    "333-rule-rescue-dogs",
    "positive-reinforcement-vs-balanced-training",
    "why-dominance-theory-is-wrong",
    "how-to-find-credentialed-behaviorist",
    "online-dog-behaviorist-guide",
  ],
  // Behavior records
  [
    "pet-behavior-photo-analysis",
    "pet-behavior-journal-app",
    "pet-stress-tracker",
    "pet-behavior-report-for-vet",
    "how-to-find-credentialed-behaviorist",
  ],
  // Animal communication
  [
    "do-pet-translator-apps-work",
    "can-cats-understand-humans",
    "can-dogs-understand-human-emotions",
    "pet-behavior-photo-analysis",
  ],
];

export function relatedPosts(post: PostMeta, posts: PostMeta[]) {
  const siblings = posts.filter(p => p.category === post.category);
  const routes = topics.filter(group => group.includes(post.slug));
  const tags = new Set(post.tags);
  const index = siblings.findIndex(p => p.slug === post.slug);

  return siblings
    .map((p, i) => ({
      post: p,
      commonTopics: routes.filter(group => group.includes(p.slug)).length,
      commonTags: p.tags.filter(tag => tags.has(tag)).length,
      // Break ties with neighboring guides, not always the newest four.
      distance: Math.abs(i - index),
    }))
    .filter(p => p.post.slug !== post.slug)
    .sort((a, b) =>
      b.commonTopics - a.commonTopics ||
      b.commonTags - a.commonTags ||
      a.distance - b.distance ||
      a.post.slug.localeCompare(b.post.slug)
    )
    .slice(0, 4)
    .map(p => p.post);
}
