/* ==========================================================================
   GRIT Project Page — Data Configuration
   ========================================================================== */

window.GRIT_DATA = {
  showcaseCases: [
    {
      slug: "rooftop-showdown",
      short: "Rooftop Showdown",
      title: "Dusk Rooftop Showdown",
      note: "Transfers two-person close-quarters combat and cinematic camera movement onto costumed fighters at dusk.",
      ref: "media/showcase/01_rooftop_showdown/reference.webp",
      driving: "media/showcase/01_rooftop_showdown/driving.mp4",
      ours: "media/showcase/01_rooftop_showdown/grit.mp4"
    },
    {
      slug: "reflex-ball",
      short: "Reflex Ball",
      title: "Boxing Reflex Ball Training",
      note: "Preserves crisp jabs and fine hand-prop interaction with a fast-rebounding headband reflex ball and elastic cord.",
      ref: "media/showcase/02_reflex_ball/reference.webp",
      driving: "media/showcase/02_reflex_ball/driving.mp4",
      ours: "media/showcase/02_reflex_ball/grit.mp4"
    },
    {
      slug: "park-sparring",
      short: "Park Sparring",
      title: "Two-Person Park Sparring & Counterpunch",
      note: "Captures close-range impact, rapid duck-and-counterpunch choreography, and handheld tracking camera motion in bright daylight.",
      ref: "media/showcase/03_park_sparring/reference.webp",
      driving: "media/showcase/03_park_sparring/driving.mp4",
      ours: "media/showcase/03_park_sparring/grit.mp4"
    },
    {
      slug: "shadowboxing",
      short: "Shadowboxing",
      title: "Boxing Footwork & Combinations",
      note: "Captures crisp guard transitions, rapid punches, and natural lateral footwork in a sunlit gym.",
      ref: "media/showcase/04_shadowboxing/reference.webp",
      driving: "media/showcase/04_shadowboxing/driving.mp4",
      ours: "media/showcase/04_shadowboxing/grit.mp4"
    },
    {
      slug: "tactical-aim",
      short: "Tactical Aim",
      title: "Rooftop Tactical Aim & Camera Orbit",
      note: "Faithfully reproduces close-up camera orbit and rifle handling under crisp daylight lighting.",
      ref: "media/showcase/05_tactical_aim/reference.webp",
      driving: "media/showcase/05_tactical_aim/driving.mp4",
      ours: "media/showcase/05_tactical_aim/grit.mp4"
    },
    {
      slug: "street-dance",
      short: "Street Dance",
      title: "High-Energy Cobblestone Street Dance",
      note: "Reproduces wide leaps, rapid arm swings, and full-body spins in portrait framing while keeping clothing and street scenery coherent.",
      portrait: true,
      ref: "media/showcase/06_street_dance/reference.webp",
      driving: "media/showcase/06_street_dance/driving.mp4",
      ours: "media/showcase/06_street_dance/grit.mp4"
    },
    {
      slug: "hula-hoop",
      short: "Hula Hoop",
      title: "Backyard Hula Hooping",
      note: "Maintains continuous waist-level hoop physics and natural arm extensions across a distinct character and backyard scene.",
      ref: "media/showcase/07_hula_hoop/reference.webp",
      driving: "media/showcase/07_hula_hoop/driving.mp4",
      ours: "media/showcase/07_hula_hoop/grit.mp4"
    },
    {
      slug: "stage-keynote",
      short: "Stage Keynote",
      title: "Conference Stage Presentation",
      note: "Preserves subtle hand gestures, head turns, and natural presenter expressions under stage lighting.",
      ref: "media/showcase/08_stage_keynote/reference.webp",
      driving: "media/showcase/08_stage_keynote/driving.mp4",
      ours: "media/showcase/08_stage_keynote/grit.mp4"
    }
  ],

  sotaMethods: [
    { key: "multianimate", label: "MultiAnimate", cond: "Pose" },
    { key: "onetoall", label: "One-to-All", cond: "Pose" },
    { key: "steadydancer", label: "SteadyDancer", cond: "Pose" },
    { key: "wan_animate2", label: "Wan-Animate-2", cond: "RGB" },
    { key: "scail2", label: "SCAIL-2", cond: "RGB + Mask" },
    { key: "grit", label: "GRIT (Ours)", cond: "RGB", isOurs: true }
  ],

  comparisonCases: [
    {
      slug: "rooftop-swing",
      short: "Rooftop Swing",
      title: "Turning Arm Swing with Rightward Pan",
      note: "RGB baselines introduce motion blur and unintended camera rotation as the character turns, whereas GRIT preserves crisp appearance, arm timing, and steady lateral camera tracking.",
      ref: "media/comparisons/01_rooftop_swing/reference.webp",
      driving: "media/comparisons/01_rooftop_swing/driving.mp4",
      videos: {
        multianimate: "media/comparisons/01_rooftop_swing/multianimate.mp4",
        onetoall: "media/comparisons/01_rooftop_swing/onetoall.mp4",
        steadydancer: "media/comparisons/01_rooftop_swing/steadydancer.mp4",
        wan_animate2: "media/comparisons/01_rooftop_swing/wan_animate2.mp4",
        scail2: "media/comparisons/01_rooftop_swing/scail2.mp4",
        grit: "media/comparisons/01_rooftop_swing/grit.mp4"
      }
    },
    {
      slug: "martial-arts",
      short: "Martial Arts",
      title: "Courtyard Martial Arts Routine",
      note: "Competing baselines miss parts of the choreography or distort limbs and faces during rapid turns; GRIT keeps the performer sharp and tightly aligned throughout.",
      ref: "media/comparisons/02_martial_arts/reference.webp",
      driving: "media/comparisons/02_martial_arts/driving.mp4",
      videos: {
        multianimate: "media/comparisons/02_martial_arts/multianimate.mp4",
        onetoall: "media/comparisons/02_martial_arts/onetoall.mp4",
        steadydancer: "media/comparisons/02_martial_arts/steadydancer.mp4",
        wan_animate2: "media/comparisons/02_martial_arts/wan_animate2.mp4",
        scail2: "media/comparisons/02_martial_arts/scail2.mp4",
        grit: "media/comparisons/02_martial_arts/grit.mp4"
      }
    },
    {
      slug: "aerial-kick",
      short: "Aerial Side Kick",
      title: "Rooftop Aerial Side Kick with Pan",
      note: "Under a high-amplitude leap and leftward camera sweep, GRIT preserves both performers and transfers the airborne kick cleanly without pose collapse or over-rotation.",
      ref: "media/comparisons/03_aerial_kick/reference.webp",
      driving: "media/comparisons/03_aerial_kick/driving.mp4",
      videos: {
        multianimate: "media/comparisons/03_aerial_kick/multianimate.mp4",
        onetoall: "media/comparisons/03_aerial_kick/onetoall.mp4",
        steadydancer: "media/comparisons/03_aerial_kick/steadydancer.mp4",
        wan_animate2: "media/comparisons/03_aerial_kick/wan_animate2.mp4",
        scail2: "media/comparisons/03_aerial_kick/scail2.mp4",
        grit: "media/comparisons/03_aerial_kick/grit.mp4"
      }
    },
    {
      slug: "swordplay",
      short: "Park Swordplay",
      title: "Swordplay with Leftward Camera Rotation",
      note: "GRIT preserves character identity and handheld sword structure while closely following both the sword choreography and leftward camera rotation.",
      ref: "media/comparisons/04_park_swordplay/reference.webp",
      driving: "media/comparisons/04_park_swordplay/driving.mp4",
      videos: {
        multianimate: "media/comparisons/04_park_swordplay/multianimate.mp4",
        onetoall: "media/comparisons/04_park_swordplay/onetoall.mp4",
        steadydancer: "media/comparisons/04_park_swordplay/steadydancer.mp4",
        wan_animate2: "media/comparisons/04_park_swordplay/wan_animate2.mp4",
        scail2: "media/comparisons/04_park_swordplay/scail2.mp4",
        grit: "media/comparisons/04_park_swordplay/grit.mp4"
      }
    },
    {
      slug: "titan-vfx",
      short: "Titan & VFX",
      title: "Non-Humanoid Character with Explosions",
      note: "External pose and mask estimators fail under non-humanoid anatomy and explosion occlusion. Driven directly by RGB video, GRIT transfers both the character motion and explosion VFX.",
      ref: "media/comparisons/05_titan_vfx/reference.webp",
      driving: "media/comparisons/05_titan_vfx/driving.mp4",
      videos: {
        multianimate: "media/comparisons/05_titan_vfx/multianimate.mp4",
        onetoall: "media/comparisons/05_titan_vfx/onetoall.mp4",
        steadydancer: "media/comparisons/05_titan_vfx/steadydancer.mp4",
        wan_animate2: "media/comparisons/05_titan_vfx/wan_animate2.mp4",
        scail2: "media/comparisons/05_titan_vfx/scail2.mp4",
        grit: "media/comparisons/05_titan_vfx/grit.mp4"
      }
    },
    {
      slug: "kicks",
      short: "Consecutive Kicks",
      title: "Consecutive Kicks with Pull-Back Camera",
      note: "While pose-driven baselines lose the backward camera motion and RGB baselines introduce abrupt rotation or pitch drift, GRIT reproduces both the kicks and smooth camera retreat.",
      ref: "media/comparisons/06_kicks/reference.webp",
      driving: "media/comparisons/06_kicks/driving.mp4",
      videos: {
        multianimate: "media/comparisons/06_kicks/multianimate.mp4",
        onetoall: "media/comparisons/06_kicks/onetoall.mp4",
        steadydancer: "media/comparisons/06_kicks/steadydancer.mp4",
        wan_animate2: "media/comparisons/06_kicks/wan_animate2.mp4",
        scail2: "media/comparisons/06_kicks/scail2.mp4",
        grit: "media/comparisons/06_kicks/grit.mp4"
      }
    },
    {
      slug: "temple-tilt",
      short: "Temple Tilt",
      title: "Crouch-and-Swing with Downward Camera Tilt",
      note: "Pose-only methods keep the viewpoint nearly fixed and SCAIL-2 collapses the limbs; GRIT tracks both the downward camera pitch and crouching arm swing naturally.",
      ref: "media/comparisons/07_temple_tilt/reference.webp",
      driving: "media/comparisons/07_temple_tilt/driving.mp4",
      videos: {
        multianimate: "media/comparisons/07_temple_tilt/multianimate.mp4",
        onetoall: "media/comparisons/07_temple_tilt/onetoall.mp4",
        steadydancer: "media/comparisons/07_temple_tilt/steadydancer.mp4",
        wan_animate2: "media/comparisons/07_temple_tilt/wan_animate2.mp4",
        scail2: "media/comparisons/07_temple_tilt/scail2.mp4",
        grit: "media/comparisons/07_temple_tilt/grit.mp4"
      }
    },
    {
      slug: "backward-roll",
      short: "Backward Roll",
      title: "Squat-to-Backward Roll in Snow",
      note: "Baselines exhibit stretched limbs, exaggerated camera shifts, or spurious rotation during the roll. GRIT yields a grounded, physically smooth roll with stable camera motion.",
      ref: "media/comparisons/08_backward_roll/reference.webp",
      driving: "media/comparisons/08_backward_roll/driving.mp4",
      videos: {
        multianimate: "media/comparisons/08_backward_roll/multianimate.mp4",
        onetoall: "media/comparisons/08_backward_roll/onetoall.mp4",
        steadydancer: "media/comparisons/08_backward_roll/steadydancer.mp4",
        wan_animate2: "media/comparisons/08_backward_roll/wan_animate2.mp4",
        scail2: "media/comparisons/08_backward_roll/scail2.mp4",
        grit: "media/comparisons/08_backward_roll/grit.mp4"
      }
    }
  ],

  datasetShowcase: {
    real: {
      label: "Real-World Reenactment",
      note: "Paired film and martial arts remake clips capturing rapid actions, multi-person interactions, and dynamic camera trajectories in real scenes.",
      pairs: [
        { short: "Courtyard Kick", title: "Real-World Reenactment · Courtyard Martial Arts", a: "media/dataset/real/01/a.mp4", b: "media/dataset/real/01/b.mp4" },
        { short: "Tilted Duel", title: "Real-World Reenactment · Dutch-Angle Duel", a: "media/dataset/real/02/a.mp4", b: "media/dataset/real/02/b.mp4" },
        { short: "Anime-to-Real", title: "Real-World Reenactment · Anime & Live-Action Pair", a: "media/dataset/real/03/a.mp4", b: "media/dataset/real/03/b.mp4" },
        { short: "Wuxia Staff", title: "Real-World Reenactment · Wuxia Weapon Choreography", a: "media/dataset/real/04/a.mp4", b: "media/dataset/real/04/b.mp4" },
        { short: "Gym vs. Courtyard", title: "Real-World Reenactment · Two-Person Standoff", a: "media/dataset/real/05/a.mp4", b: "media/dataset/real/05/b.mp4" },
        { short: "High Kick", title: "Real-World Reenactment · High-Kick Action Pair", a: "media/dataset/real/06/a.mp4", b: "media/dataset/real/06/b.mp4" }
      ]
    },
    synthetic: {
      label: "Pose-Driven Synthesis",
      note: "Cross-identity pairs generated by re-synthesizing reference characters and animating aligned pose sequences across diverse scenes.",
      pairs: [
        { short: "Backyard Jump", title: "Pose-Driven Synthesis · Backyard Acrobatics", a: "media/dataset/synthetic/01/a.mp4", b: "media/dataset/synthetic/01/b.mp4" },
        { short: "Handstand Flip", title: "Pose-Driven Synthesis · Handstand Flip", a: "media/dataset/synthetic/02/a.mp4", b: "media/dataset/synthetic/02/b.mp4" },
        { short: "Bamboo Roll", title: "Pose-Driven Synthesis · Gymnastic Roll", a: "media/dataset/synthetic/03/a.mp4", b: "media/dataset/synthetic/03/b.mp4" },
        { short: "Indoor Lunge", title: "Pose-Driven Synthesis · Lunge & Posture Transfer", a: "media/dataset/synthetic/04/a.mp4", b: "media/dataset/synthetic/04/b.mp4" }
      ]
    },
    ue: {
      label: "Unreal Engine Renders",
      note: "Identical mocap actions and camera trajectories rendered across distinct 3D characters and environments with exact geometric ground truth.",
      pairs: [
        { short: "Temple vs. Desert", title: "UE Render · Fighting Stance across 3D Worlds", a: "media/dataset/ue/01/a.mp4", b: "media/dataset/ue/01/b.mp4" },
        { short: "Plaza vs. Garden", title: "UE Render · Camera Sweep across 3D Scenes", a: "media/dataset/ue/02/a.mp4", b: "media/dataset/ue/02/b.mp4" },
        { short: "Dunes vs. Canyon", title: "UE Render · Dynamic Motion across Terrains", a: "media/dataset/ue/03/a.mp4", b: "media/dataset/ue/03/b.mp4" },
        { short: "Bridge vs. Ruins", title: "UE Render · Low Lunge across Architectural Sets", a: "media/dataset/ue/04/a.mp4", b: "media/dataset/ue/04/b.mp4" }
      ]
    }
  },

  benchmarks: {
    perceptual: {
      label: "Perceptual Quality",
      caption: "Perceptual evaluation on GRIT-Bench (1–5 scale, higher is better). Best in bold, second-best underlined.",
      columns: ["Method", "Inference Input", "VQ ↑", "TC ↑", "AC ↑", "MA ↑", "CF ↑"],
      rows: [
        { cells: ["MultiAnimate", "Pose", "3.411", "3.411", "3.693", "3.557", "3.786"] },
        { cells: ["One-to-All Animation", "Pose", "3.500", "3.479", "3.776", "3.406", "3.688"] },
        { cells: ["SteadyDancer", "Pose", "3.693", "3.688", "<u>3.964</u>", "3.568", "3.734"] },
        { cells: ["Wan-Animate-2", "RGB", "3.594", "3.661", "3.870", "3.583", "3.781"] },
        { cells: ["SCAIL-2", "RGB + Mask", "<u>3.703</u>", "<u>3.719</u>", "3.938", "<u>3.745</u>", "<u>3.870</u>"] },
        { ours: true, cells: ["<strong>GRIT (Ours)</strong>", "<strong>RGB</strong>", "<strong>3.823</strong>", "<strong>3.823</strong>", "<strong>3.969</strong>", "<strong>3.844</strong>", "<strong>3.953</strong>"] }
      ]
    },
    geometric: {
      label: "Pose & Camera Geometry",
      caption: "3D human pose accuracy (NLF) and camera trajectory accuracy (ViPE) on GRIT-Bench.",
      columns: ["Method", "MBAE ↓", "VelCorr ↑", "MPJPE ↓", "RotErr ↓", "RRE ↓", "RTE ↓", "TransErr ↓"],
      rows: [
        { cells: ["MultiAnimate", "<u>19.32</u>", "<u>0.334</u>", "<u>0.239</u>", "<u>4.864</u>", "<u>1.629</u>", "0.874", "0.862"] },
        { cells: ["One-to-All Animation", "26.59", "0.248", "0.326", "5.664", "1.830", "0.898", "0.894"] },
        { cells: ["SteadyDancer", "24.06", "0.262", "0.299", "6.459", "1.929", "0.870", "0.847"] },
        { cells: ["Wan-Animate-2", "21.82", "0.215", "0.269", "7.965", "2.686", "0.869", "0.845"] },
        { cells: ["SCAIL-2", "20.57", "0.332", "0.261", "5.285", "2.047", "<u>0.836</u>", "<u>0.813</u>"] },
        { ours: true, cells: ["<strong>GRIT (Ours)</strong>", "<strong>18.68</strong>", "<strong>0.345</strong>", "<strong>0.233</strong>", "<strong>3.461</strong>", "<strong>1.324</strong>", "<strong>0.785</strong>", "<strong>0.751</strong>"] }
      ]
    },
    ablation: {
      label: "Ablation Study",
      caption: "Ablation of training-time geometric supervision on GRIT-Pairs under identical training steps and hyperparameters.",
      columns: ["Variant", "VQ ↑", "TC ↑", "MA ↑", "CF ↑", "MBAE ↓", "MPJPE ↓", "RotErr ↓", "TransErr ↓"],
      rows: [
        { cells: ["Baseline (Flow Matching)", "3.792", "<u>3.807</u>", "3.797", "3.865", "19.70", "0.245", "3.866", "0.754"] },
        { cells: ["+ Camera Supervision", "3.734", "3.776", "3.797", "<u>3.922</u>", "19.82", "0.249", "<strong>3.453</strong>", "<u>0.752</u>"] },
        { cells: ["+ Pose Supervision", "<u>3.797</u>", "3.797", "<u>3.818</u>", "3.880", "<strong>18.61</strong>", "<strong>0.231</strong>", "3.799", "0.771"] },
        { ours: true, cells: ["<strong>GRIT (Joint Supervision)</strong>", "<strong>3.823</strong>", "<strong>3.823</strong>", "<strong>3.844</strong>", "<strong>3.953</strong>", "<u>18.68</u>", "<u>0.233</u>", "<u>3.461</u>", "<strong>0.751</strong>"] }
      ]
    }
  }
};
