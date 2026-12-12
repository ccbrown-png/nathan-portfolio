// Per-project media metadata: hero alt text and dimensions, plus the gallery.
// Files live in /public/projects/<slug>/. Width and height are the real pixel
// sizes so the browser reserves space and nothing shifts on load.

export type MediaImage = {
  type: "image";
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type MediaVideo = {
  type: "video";
  src: string;
  poster: string;
  label: string;
  caption: string;
  width: number;
  height: number;
};

export type MediaItem = MediaImage | MediaVideo;

/** Items in a `pair` render side by side on wider screens. */
export type GalleryEntry = MediaItem | { type: "pair"; items: [MediaImage, MediaImage] };

export type ProjectMedia = {
  hero: { alt: string; width: number; height: number };
  /** Alt text for heroImage when it is shown on its own (home page list, video poster). */
  imageAlt: string;
  gallery: GalleryEntry[];
};

const media: Record<string, ProjectMedia> = {
  "soft-robot-shape-sensing": {
    hero: {
      alt: "One link of the soft robot arm flexing in the lab, with string potentiometers mounted along its sides.",
      width: 960,
      height: 540,
    },
    imageAlt: "One link of the soft robot arm in the lab, with string potentiometers mounted along its sides.",
    gallery: [
      {
        type: "video",
        src: "string-pot-plots.mp4",
        poster: "string-pot-plots-poster.jpg",
        label: "Plot of four live string-potentiometer channels over time as the soft arm flexes.",
        caption: "Live string-pot readings streaming into ROS as the arm flexes.",
        width: 710,
        height: 712,
      },
    ],
  },
  "mars-rover-arm-control": {
    hero: {
      alt: "URDF model of the BYU Mars Rover arm rendered in MeshCat over a blue grid.",
      width: 1600,
      height: 624,
    },
    imageAlt: "URDF model of the BYU Mars Rover arm rendered in MeshCat over a blue grid.",
    gallery: [
      {
        type: "image",
        src: "fig1-control-design.png",
        alt: "Block diagram: desired joint position feeds the RBFNN controller, which drives the dynamic simulation, with joint position fed back to the controller.",
        caption: "Closed-loop control design used in simulation.",
        width: 1600,
        height: 400,
      },
      {
        type: "pair",
        items: [
          {
            type: "image",
            src: "fig3-before-optuna.png",
            alt: "Joint angle and error plots for the RBFNN controller tracking a square-wave reference before hyperparameter tuning.",
            caption: "Before tuning",
            width: 766,
            height: 500,
          },
          {
            type: "image",
            src: "fig4-after-optuna.png",
            alt: "Joint angle and error plots for the RBFNN controller tracking the same square-wave reference after Optuna tuning.",
            caption: "After Optuna tuning (500 trials)",
            width: 759,
            height: 531,
          },
        ],
      },
    ],
  },
  "mechatronics-ball-robot": {
    hero: {
      alt: "Overview video of the autonomous line-following, ball-handling robot.",
      width: 608,
      height: 1080,
    },
    imageAlt: "The line-following robot from above: wooden two-level chassis, blue battery, wiring and the black 3D-printed ball funnel.",
    gallery: [
      {
        type: "image",
        src: "robot-overhead.webp",
        alt: "Overhead view of the robot showing the battery, wiring and the black 3D-printed ball funnel.",
        caption: "Overhead view of the finished robot.",
        width: 1600,
        height: 1200,
      },
      {
        type: "image",
        src: "robot-angle-1.webp",
        alt: "The robot from the side with its tall black funnel arm, wooden chassis and wheels.",
        caption: "Side view with the ball funnel raised on its post.",
        width: 1600,
        height: 1200,
      },
      {
        type: "image",
        src: "robot-angle-2.webp",
        alt: "Top view of the robot with the V-shaped funnel pointing forward and the battery on the deck.",
        caption: "Top view showing the V-shaped funnel that scoops the ball.",
        width: 1600,
        height: 1200,
      },
      {
        type: "image",
        src: "chassis-underside.webp",
        alt: "The robot held upside down, showing the underside of the laser-cut chassis and the rear caster.",
        caption: "Underside of the laser-cut chassis.",
        width: 1600,
        height: 1200,
      },
      {
        type: "image",
        src: "servo-mount.webp",
        alt: "Close-up of a blue servo and its 3D-printed mount next to the wiring harness.",
        caption: "Servo and mount close-up.",
        width: 1600,
        height: 1200,
      },
      {
        type: "image",
        src: "steppers-wiring-1.webp",
        alt: "Lower deck from above with two stepper motors, driver boards and perfboards wired together.",
        caption: "Stepper motors, drivers and wiring on the lower deck.",
        width: 1600,
        height: 1200,
      },
      {
        type: "image",
        src: "steppers-wiring-2.webp",
        alt: "Angled view of a stepper motor and the dense wiring on the lower deck.",
        caption: "Another angle on the steppers and wiring.",
        width: 1600,
        height: 1200,
      },
    ],
  },
};

export function getProjectMedia(slug: string): ProjectMedia | undefined {
  return media[slug];
}
