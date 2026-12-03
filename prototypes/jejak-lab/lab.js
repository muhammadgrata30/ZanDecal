const editions = {
  peel: ["Vinyl Peel", "Tarik slider untuk mengupas lembar pelindung dan membuka grafis Zan di bawahnya.", "Kupas lapisan", 36],
  cut: ["Plotter Cut", "Jalankan plotter di sepanjang garis potong. Lihat dari mana lintasan dimulai dan bagaimana ia mengitari setiap bentuk.", "Posisi mata pisau", 27],
  layers: ["Layer Stack", "Bentangkan tiga lapisan untuk melihat carrier, grafis, dan garis potong dalam satu komposisi.", "Jarak antar lapisan", 48],
  finish: ["Finish Booth", "Pilih finishing lalu gerakkan cahaya untuk melihat bagaimana kilap mengubah tampilan grafis.", "Posisi cahaya", 45],
  track: ["Track Preview", "Geser pembanding untuk berpindah dari artwork datar ke referensi aplikasi livery pada mobil.", "Tampilan mobil", 62],
};
const route = location.pathname.slice(1);
const mode = Object.hasOwn(editions, route) ? route : "peel";
const [name, description, label, initial] = editions[mode];
const stage = document.querySelector("#stage");
const overlay = document.querySelector(".overlay");
const controls = document.querySelector("#controls");
document.body.dataset.mode = mode;
document.title = name + " · Buat Jejak";
document.querySelector("#edition").textContent = name;
document.querySelector("#description").textContent = description;

for (const [id, [title]] of Object.entries(editions)) {
  const link = document.createElement("a");
  link.href = "/" + id;
  link.textContent = title;
  if (id === mode) link.setAttribute("aria-current", "page");
  document.querySelector("#nav").append(link);
}

if (mode === "layers") {
  const art = document.querySelector(".art");
  const plate = document.querySelector(".plate");
  for (const type of ["carrier", "cutline"]) {
    const copy = plate.cloneNode(true);
    copy.classList.add(type);
    copy.setAttribute("aria-hidden", "true");
    art.prepend(copy);
  }
}

if (mode === "cut") {
  overlay.innerHTML = '<svg viewBox="0 0 480 360" preserveAspectRatio="none"><path id="cut-path" d="M24 44 H455 V192 H24 Z M24 214 H355 L302 332 H24 Z M363 218 H456 L406 332 H315 Z"/><circle r="5"/></svg>';
}
if (mode === "track") {
  const car = document.createElement("img");
  car.src = "/car.png";
  car.alt = "Referensi aplikasi livery pada mobil";
  overlay.removeAttribute("aria-hidden");
  overlay.append(car);
}
if (mode === "finish") {
  const group = document.createElement("div");
  group.className = "finishes";
  group.setAttribute("aria-label", "Finishing");
  for (const finish of ["Gloss", "Matte", "Chrome"]) {
    const button = document.createElement("button");
    button.textContent = finish;
    button.addEventListener("click", () => {
      stage.dataset.finish = finish.toLowerCase();
      for (const option of group.children) {
        option.setAttribute("aria-pressed", String(option === button));
      }
    });
    group.append(button);
  }
  controls.append(group);
  group.firstElementChild.click();
}

const field = document.createElement("label");
field.innerHTML = '<span></span><output></output><input type="range" min="0" max="100">';
controls.append(field);
field.querySelector("span").textContent = label;
const slider = field.querySelector("input");
const output = field.querySelector("output");
slider.value = initial;
const line = document.querySelector("#cut-path");
const length = line?.getTotalLength();
function render() {
  const progress = Number(slider.value);
  stage.style.setProperty("--p", progress / 100);
  stage.style.setProperty("--reveal", progress + "%");
  output.value = progress + "%";
  if (line) {
    const distance = length * progress / 100;
    line.style.strokeDasharray = distance + " " + length;
    const point = line.getPointAtLength(distance);
    const head = overlay.querySelector("circle");
    head.setAttribute("cx", point.x);
    head.setAttribute("cy", point.y);
  }
}
slider.addEventListener("input", render);
render();
