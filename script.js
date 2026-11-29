const btn = document.getElementById("cheer-btn");
const msg = document.getElementById("cheer-message");

const messages = [
  "ステージでも番組でも、絶対に負けない!!",
  "美琴さん、ちゃんとごはん食べてますか…!? 私も気合い入れます!!",
  "このサイト、なんとか形になってきたかも…!! 見ててくださいー!!"
];

let index = 0;

btn.addEventListener("click", function () {
  msg.textContent = messages[index];
  index = (index + 1) % messages.length;
});
