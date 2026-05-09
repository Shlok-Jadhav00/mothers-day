// ===================================
// 📝 EDITABLE CONTENT — Replace texts, images, and messages here
// ===================================

// ===================================
// 🌸 LANDING PAGE CONTENT
// ===================================
export const landingContent = {
  // REPLACE: Change the main headline
  headline: "Happy Mother's Day",
  // REPLACE: Change the subtitle
  subtitle: "A digital gift of love for the most beautiful souls in my life",
  // REPLACE: Change the button text
  buttonText: "Begin the Journey ❤️",
};

// ===================================
// 💐 THREE MOTHERS — Names, photos, and messages
// ===================================
export const mothers = [
  {
    id: 1,
    // REPLACE: Mother's name
    name: "Aai",
    // REPLACE: Path to mother's photo (put images in /public/images/)
    photo: "/images/placeholder-mother-1.jpg",
    // REPLACE: Emotional message for this mother
    message:
      "You are the quiet strength behind every dream I've ever had. Your love is the foundation I stand on, and your sacrifices have shaped the person I am today.",
    // REPLACE: A short memory or note
    memory:
      "I still remember the warm evenings when you'd sit beside me, telling me stories that made the whole world feel safe.",
    // Color accent for this card
    accent: "#F8BBD0",
  },
  {
    id: 2,
    name: "Mummy",
    photo: "/images/placeholder-mother-2.jpg",
    message:
      "Every smile you gave me was a shelter. Every word you spoke was a lesson wrapped in love. You taught me that kindness is the greatest strength.",
    memory:
      "The way you'd always know what I needed before I even said it — that's a magic only a mother has.",
    accent: "#FFDAB9",
  },
  {
    id: 3,
    name: "Mai",
    photo: "/images/placeholder-mother-3.jpg",
    message:
      "Your hands have built worlds for us. Your heart has carried burdens silently so we could walk freely. You are the unsung hero of our lives.",
    memory:
      "Your laughter fills every corner of my childhood memories, making even the ordinary days feel extraordinary.",
    accent: "#E1BEE7",
  },
];

// ===================================
// 🌹 FLOWER INTERACTION — Messages for each flower
// ===================================
export const flowers = [
  {
    id: "rose",
    name: "Rose",
    // REPLACE: Path to flower image
    image: "/images/rose.png",
    // The emotional meaning
    meaning: "Deep Love",
    // REPLACE: Hidden message that appears on tap/click
    hiddenMessage:
      "A mother's love is like a rose — beautiful, enduring, and timeless. It blooms in every season of life, filling the world with its fragrance.",
    // Background color when expanded
    bgColor: "rgba(248, 187, 208, 0.15)",
    accentColor: "#F8BBD0",
    particleColor: "#F48FB1",
  },
  {
    id: "sunflower",
    name: "Sunflower",
    image: "/images/sunflower.png",
    meaning: "Warmth & Support",
    hiddenMessage:
      "Like a sunflower always turns toward the sun, a mother always turns toward her children — offering warmth, light, and unwavering support.",
    bgColor: "rgba(255, 218, 185, 0.15)",
    accentColor: "#FFD180",
    particleColor: "#FFB74D",
  },
  {
    id: "lily",
    name: "Lily",
    image: "/images/lily.png",
    meaning: "Peace & Purity",
    hiddenMessage:
      "A lily represents the purest form of love — a mother's love. Calm, peaceful, and unconditional, it is the quiet power that nurtures the soul.",
    bgColor: "rgba(225, 190, 231, 0.12)",
    accentColor: "#CE93D8",
    particleColor: "#BA68C8",
  },
];

// ===================================
// 📸 PHOTO GALLERY — Memory photos
// ===================================
export const galleryPhotos = [
  {
    id: 1,
    // REPLACE: Path to photo (put images in /public/images/)
    src: "/images/placeholder-memory-1.jpg",
    // REPLACE: Caption for the photo
    caption: "A moment frozen in time",
    rotation: -3,
  },
  {
    id: 2,
    src: "/images/placeholder-memory-2.jpg",
    caption: "Together, always",
    rotation: 2,
  },
  {
    id: 3,
    src: "/images/placeholder-memory-3.jpg",
    caption: "The warmth of home",
    rotation: -1,
  },
  {
    id: 4,
    src: "/images/placeholder-memory-4.jpg",
    caption: "Love in every detail",
    rotation: 3,
  },
  {
    id: 5,
    src: "/images/placeholder-memory-5.jpg",
    caption: "Cherished memories",
    rotation: -2,
  },
  {
    id: 6,
    src: "/images/placeholder-memory-6.jpg",
    caption: "Forever grateful",
    rotation: 1,
  },
];

// ===================================
// 💌 EMOTIONAL LETTER
// ===================================
export const letterContent = {
  // REPLACE: The opening of your letter
  greeting: "Dear Aai, Mummy & Mai,",
  // REPLACE: The full letter text (can be long)
  body: `There are no words in any language that can truly capture what you mean to me. But today, I want to try.

You've been my first teachers, my first friends, my first everything. Before the world taught me its ways, you taught me love. Before life showed me its challenges, you showed me strength.

Every meal you cooked was seasoned with love. Every tear you wiped carried away my pain. Every prayer you whispered was a shield around me. Every sacrifice you made silently was a bridge for my dreams.

I know I don't say it enough. I know I sometimes forget. But please know — every good thing in me, every kindness I show, every dream I chase — it all started with you.

You didn't just raise me. You created a home where love lived in every corner, where warmth wrapped around us like a blanket, where every day felt safe because you were there.

Thank you for the sleepless nights. Thank you for the silent tears. Thank you for never giving up on me, even when I gave you reasons to. Thank you for being the quiet heroes of my life.

This small digital gift is my way of saying — I see you. I appreciate you. I love you. More than words can ever say.`,
  // REPLACE: The closing of your letter
  closing: "With all my love, forever and always,",
  // REPLACE: Your name
  signature: "Your loving child ❤️",
};

// ===================================
// 🙏 FINAL PAGE
// ===================================
export const finalContent = {
  // REPLACE: Final gratitude message
  headline: "Thank You",
  message: "Thank you for every silent sacrifice.",
  subMessage: "For every prayer, every tear, every smile — you are the reason I believe in love.",
  // REPLACE: Dedication text
  dedication: "This is for you, Aai, Mummy & Mai.",
};
