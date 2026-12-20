// -----------------------------------------------------------------------
// Star Field Setup Ported From Mockup
// Pixel coordinates matching every star in reference image (1024x577):
// [x_px, y_px, size_px, opacity]
// -----------------------------------------------------------------------
const STARS = [
  // Left side stars - generously spaced, open top-left corner
  [15.0, 38.0, 4, 0.9],
  [70.0, 55.0, 2, 0.75],
  [30.0, 100.0, 3, 0.8],
  [120.0, 110.0, 2, 0.7],
  [15.0, 150.0, 2, 0.75],
  [75.3, 166.1, 6, 1.0],
  [22.0, 230.0, 2, 0.75],
  [26.5, 301.0, 6, 1.0],
  [50.0, 400.0, 2, 0.75],
  [25.0, 489.5, 6, 1.0],
  [85.0, 535.0, 2, 0.75],
  [70.0, 564.0, 5, 1.0],

  // Stars to the left of the logo (red circled area 1)
  [615.0, 185.0, 2, 0.75],
  [660.0, 210.0, 3, 0.85],
  [625.0, 250.0, 2, 0.7],
  [675.0, 280.0, 3, 0.8],

  // Stars to the bottom left of the logo
  [690.0, 345.0, 3, 0.85],
  [720.0, 370.0, 2, 0.75],
  [675.0, 395.0, 3, 0.85],
  [710.0, 420.0, 2, 0.8],
  [680.0, 445.0, 2, 0.7],

  // Top constellation stars
  [194.0, 35.0, 2, 0.8],
  [236.0, 70.5, 6, 1.0],
  [578.0, 57.0, 2, 0.7],

  // Upper right & constellation stars (sizes 2px, 3px, 4px, 5px, 6px)
  [934.1, 44.7, 3, 0.7],
  [829.0, 50.5, 2, 0.8],
  [905.0, 59.0, 5, 0.85],
  [715.5, 69.5, 2, 0.8],
  [978.0, 71.0, 2, 0.7],
  [902.5, 77.4, 6, 1.0],
  [853.0, 78.0, 2, 0.65],
  [765.0, 79.0, 2, 0.7],
  [715.0, 81.0, 2, 0.7],
  [610.5, 81.5, 6, 1.0],
  [961.9, 87.9, 5, 0.95],
  [1007.5, 91.0, 2, 0.75],
  [749.3, 94.7, 2, 0.7],
  [1012.0, 100.2, 5, 0.85],
  [952.0, 103.0, 2, 0.7],
  [735.0, 104.0, 2, 0.8],
  [903.0, 104.0, 2, 0.7],
  [804.8, 105.0, 3, 0.95],
  [871.5, 105.0, 2, 0.7],
  [713.3, 108.7, 2, 0.9],
  [681.5, 114.0, 2, 0.95],
  [585.0, 121.0, 2, 0.65],
  [613.0, 130.0, 2, 0.7],
  [930.0, 131.0, 2, 0.75],
  [990.1, 149.1, 5, 0.85],
  [768.7, 158.0, 5, 0.95],
  [880.0, 158.0, 2, 0.7],
  [844.0, 160.0, 2, 0.65],
  [914.0, 162.0, 2, 0.7],
  [1016.1, 163.4, 4, 0.6],
  [718.0, 180.0, 2, 0.75],
  [812.9, 179.1, 3, 0.85],
  [998.5, 182.0, 5, 1.0],
  [791.6, 189.9, 5, 0.9],

  // Middle right stars (sizes 2px, 5px)
  [765.0, 210.0, 2, 0.65],
  [808.0, 218.0, 2, 0.6],
  [895.0, 221.0, 2, 0.65],
  [928.1, 233.3, 5, 0.95],
  [1003.0, 238.0, 2, 0.65],
  [1006.0, 276.0, 2, 0.65],
  [843.1, 308.7, 5, 0.98],
  // Stars below Yoshioka (red circled area 2)
  [890.0, 340.0, 3, 0.85],
  [945.0, 355.0, 2, 0.75],
  [880.0, 380.0, 2, 0.7],
  [930.0, 395.0, 3, 0.8],
  [645.0, 324.0, 2, 0.7],
  [998.1, 352.1, 5, 1.0],
  [979.8, 396.8, 5, 0.95],
  [660.0, 411.0, 5, 1.0],
  [998.0, 414.5, 2, 0.7],

  // Lower right stars (sizes 2px, 3px, 4px, 5px, 6px, 7px)
  [606.5, 424.4, 6, 1.0],
  [1015.0, 433.0, 2, 0.5],
  [976.0, 445.5, 3, 0.65],
  [962.0, 459.0, 2, 0.65],
  [769.0, 466.0, 2, 0.6],
  [937.2, 466.4, 5, 0.9],
  [877.0, 475.0, 2, 0.65],
  [706.0, 489.6, 6, 0.85],
  [939.5, 494.5, 3, 0.95],
  [785.0, 507.0, 5, 0.85],
  [676.5, 512.0, 4, 1.0],
  [627.5, 512.0, 2, 0.65],
  [781.5, 514.0, 2, 0.7],
  [744.4, 516.6, 2, 0.65],
  [863.4, 521.0, 7, 1.0],
  [677.0, 529.5, 2, 0.85],
  [656.0, 537.5, 2, 0.95],
  [590.0, 540.0, 2, 0.7],
  [735.9, 545.3, 5, 0.85],
  [812.7, 548.3, 2, 0.75],
  [769.2, 549.2, 5, 0.85],
  [656.0, 559.0, 2, 0.85],
  [767.0, 560.5, 2, 0.9],
  [617.0, 561.0, 2, 0.7]
];

// -----------------------------------------------------------------------
// Mobile Stars Setup
// Naturally scattered and spaced out across the sky around the logo:
// [x_percent, y_percent, size_px, opacity]
// -----------------------------------------------------------------------
const MOBILE_STARS = [
  // Upper constellation & top corners
  [6.0, 8.5, 4, 0.9],
  [18.5, 14.0, 2, 0.7],
  [8.0, 22.0, 3, 0.85],
  [25.0, 7.5, 5, 0.95],
  [42.0, 6.0, 2, 0.75],
  [58.0, 15.0, 4, 0.85],
  [72.0, 8.0, 3, 0.8],
  [87.0, 6.5, 5, 0.95],
  [94.0, 18.0, 2, 0.75],
  [81.0, 23.5, 4, 0.85],

  // Left field (varied depths from edge)
  [4.0, 35.0, 2, 0.7],
  [15.5, 45.0, 5, 0.95],
  [5.0, 58.0, 3, 0.8],
  [14.0, 69.0, 2, 0.75],

  // Right field (varied depths from edge)
  [95.0, 32.0, 4, 0.9],
  [85.5, 43.0, 2, 0.7],
  [93.5, 57.0, 5, 0.95],
  [83.5, 68.0, 3, 0.8],

  // Lower constellation & bottom corners
  [7.0, 80.0, 4, 0.85],
  [19.0, 88.0, 2, 0.75],
  [6.0, 93.0, 5, 0.95],
  [28.0, 84.0, 3, 0.8],
  [48.0, 92.5, 2, 0.75],
  [73.0, 85.0, 2, 0.7],
  [91.5, 80.5, 5, 0.95],
  [83.0, 91.0, 3, 0.85],
  [95.0, 93.5, 4, 0.9]
];

function applyStarTwinkle(star, index) {
  const mode = index % 3;
  if (mode === 0) {
    star.classList.add("twinkle");
    const duration = 2.0 + ((index * 1.3) % 1.8);
    const delay = (index * 0.73) % 3.0;
    star.style.animationDuration = duration.toFixed(2) + "s";
    star.style.animationDelay = delay.toFixed(2) + "s";
  } else if (mode === 1) {
    star.classList.add("twinkleSoft");
    const duration = 2.8 + ((index * 1.7) % 2.2);
    const delay = (index * 0.51) % 3.5;
    star.style.animationDuration = duration.toFixed(2) + "s";
    star.style.animationDelay = delay.toFixed(2) + "s";
  } else {
    star.classList.add("twinkleFaint");
    const duration = 2.4 + ((index * 1.1) % 2.0);
    const delay = (index * 0.67) % 3.2;
    star.style.animationDuration = duration.toFixed(2) + "s";
    star.style.animationDelay = delay.toFixed(2) + "s";
  }
}

function initStars() {
  const overlay = document.getElementById("starsOverlay");
  if (!overlay) return;
  overlay.innerHTML = "";
  const fragment = document.createDocumentFragment();

  // 1. Desktop Constellation Stars (1024x577 reference dimensions)
  const REF_WIDTH = 1024;
  const REF_HEIGHT = 577;
  for (let i = 0; i < STARS.length; i++) {
    const [pxX, pxY, size] = STARS[i];
    const star = document.createElement("span");
    star.className = "squareStar desktopStar";
    star.style.left = ((pxX / REF_WIDTH) * 100) + "%";
    star.style.top = ((pxY / REF_HEIGHT) * 100) + "%";
    star.style.width = size + "px";
    star.style.height = size + "px";
    applyStarTwinkle(star, i);
    fragment.appendChild(star);
  }

  // 2. Mobile Border Stars (spaced out along outside borders)
  for (let i = 0; i < MOBILE_STARS.length; i++) {
    const [pctX, pctY, size] = MOBILE_STARS[i];
    const star = document.createElement("span");
    star.className = "squareStar mobileStar";
    star.style.left = pctX + "%";
    star.style.top = pctY + "%";
    star.style.width = size + "px";
    star.style.height = size + "px";
    applyStarTwinkle(star, i);
    fragment.appendChild(star);
  }

  overlay.appendChild(fragment);
}
