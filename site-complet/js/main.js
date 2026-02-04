document.getElementById("year").textContent = new Date().getFullYear();

async function loadAds(){
  const res = await fetch("/data/pubs.json");
  const ads = await res.json();
  const slot = document.getElementById("ads-slot");
  ads.forEach(ad=>{
    const a=document.createElement("a");
    a.href=ad.url;
    a.target="_blank";
    const img=document.createElement("img");
    img.src=ad.image;
    img.style.width="100%";
    img.style.marginBottom="10px";
    a.appendChild(img);
    slot.appendChild(a);
  });
}
loadAds();
