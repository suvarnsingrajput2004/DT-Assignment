/*SAMPLE JSON DATA*/

const projectData = {
  "tasks": [
    {
      "task_title": "DTthon Task",
      "assets": [
        {
          "asset_title": "Understanding DeepTech",
          "asset_description": "Write an article explaining DeepTech in your own words.",
          "asset_type": "article"
        },
        {
          "asset_title": "Watch Intro Video",
          "asset_description": "Watch the introduction video and reflect.",
          "asset_type": "video",
          "asset_url": "https://www.w3schools.com/html/mov_bbb.mp4"
        }
      ]
    }
  ]
};

/* LOAD TASK DATA*/
const task = projectData.tasks[0];
document.getElementById("taskName").innerText = task.task_title;

const container = document.getElementById("assetsContainer");

/*CREATE ASSET*/
function createAsset(asset) {
  const assetDiv = document.createElement("div");
  assetDiv.classList.add("asset");

  const header = document.createElement("div");
  header.classList.add("asset-header");

  const title = document.createElement("h4");
  title.innerText = asset.asset_title;

  const arrow = document.createElement("span");
  arrow.classList.add("arrow");
  arrow.innerText = "▼";

  header.append(title, arrow);

  const desc = document.createElement("div");
  desc.classList.add("asset-desc", "hidden");

  if (asset.asset_type === "video") {
    const video = document.createElement("video");
    video.src = asset.asset_url;
    video.controls = true;
    desc.appendChild(video);
  } else {
    const p = document.createElement("p");
    p.innerText = asset.asset_description;
    desc.appendChild(p);
  }

  header.addEventListener("click", () => {
    desc.classList.toggle("hidden");
    arrow.style.transform = desc.classList.contains("hidden")
      ? "rotate(0deg)"
      : "rotate(180deg)";
  });

  assetDiv.append(header, desc);
  return assetDiv;
}

/*RENDER*/
task.assets.forEach(asset => {
  container.appendChild(createAsset(asset));
});
