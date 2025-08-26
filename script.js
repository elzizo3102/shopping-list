// --- تسجيل الدخول ---
function doLogin(){
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();
  const error = document.getElementById("error");
  if(!user){ error.textContent="⚠️ اكتب الاسم"; return; }
  if(pass!=="1986"){ error.textContent="❌ الباسورد غلط"; return; }
  localStorage.setItem("currentUser", user);
  document.getElementById("welcome-user").textContent="👋 أهلاً "+user;
  document.getElementById("lock-screen").style.display="none";
  document.getElementById("main-content").style.display="block";
  updateTotal();
}
document.getElementById("login-btn").addEventListener("click",doLogin);
document.addEventListener("keydown",(e)=>{
  if(document.getElementById("lock-screen").style.display!=="none" && e.key==="Enter") doLogin();
});

// --- إضافة صنف جديد ---
function addItemRow(container){
  const row=document.createElement("div");
  row.className="item";
  row.innerHTML=`<input type="text" placeholder="اسم الصنف"/><input type="number" placeholder="السعر"/><button class="done-btn" title="تم">✅</button>`;
  container.appendChild(row);
}
document.addEventListener("click",(e)=>{
  if(e.target.classList.contains("add-item-btn")){
    const cat=e.target.closest(".category").querySelector(".items-container");
    addItemRow(cat);
  }
});

// --- تعليم الصنف منتهي ---
document.addEventListener("click",(e)=>{
  if(e.target.classList.contains("done-btn")){
    const row=e.target.closest(".item");
    row.querySelectorAll("input").forEach(inp=>inp.classList.toggle("done"));
    updateTotal();
  }
});

// --- مسح القائمة ---
document.querySelector(".clear-btn").addEventListener("click",()=>{
  document.querySelectorAll(".item").forEach((row,idx)=>{
    if(idx===0){ row.querySelectorAll("input").forEach(inp=>{ inp.value=""; inp.classList.remove("done"); }); }
    else row.remove();
  });
  updateTotal();
});

// --- تحديث المجموع ---
function updateTotal(){
  let sum=0;
  document.querySelectorAll(".item").forEach(row=>{
    const val=parseFloat(row.querySelector('input[type="number"]').value);
    if(!isNaN(val)) sum+=val;
  });
  document.getElementById("total").textContent="💰 المجموع: "+sum;
}
document.addEventListener("input",(e)=>{ if(e.target.type==="number") updateTotal(); });

// --- حفظ القائمة ---
document.querySelector(".save-btn").addEventListener("click",()=>{
  const categories=Array.from(document.querySelectorAll(".category")).map(cat=>{
    return {
      title:cat.querySelector("h2").textContent,
      items:Array.from(cat.querySelectorAll(".item")).map(row=>({
        name:row.querySelector('input[type="text"]').value,
        price:row.querySelector('input[type="number"]').value,
        done:row.querySelector('input[type="text"]').classList.contains("done")
      }))
    };
  });
  const allSaves=JSON.parse(localStorage.getItem("allSavedLists")||"[]");
  allSaves.push({ data:categories, timestamp:Date.now() });
  localStorage.setItem("allSavedLists",JSON.stringify(allSaves));
  alert("✅ تم الحفظ");
});

// --- عرض الحفظ السابق ---
document.querySelector(".show-saved-btn").addEventListener("click",()=>{
  const popup=document.getElementById("saved-popup");
  const content=document.getElementById("saved-content");
  const allSaves=JSON.parse(localStorage.getItem("allSavedLists")||"[]");
  if(allSaves.length===0){ content.innerHTML="<p>لا توجد بيانات محفوظة.</p>"; }
  else{
    content.innerHTML=allSaves.map((save,idx)=>{
      return `<div class="saved-entry"><strong>الحفظ رقم ${idx+1}:</strong> (${new Date(save.timestamp).toLocaleString()})<br>${save.data.map(cat=>`<em>${cat.title}</em>: ${cat.items.map(it=>it.name+" ("+it.price+")").join(", ")}`).join("<br>")}</div><hr>`;
    }).join("");
  }
  popup.style.display="flex";
});
document.getElementById("close-popup").addEventListener("click",()=>{ document.getElementById("saved-popup").style.display="none"; });

// --- مسح الحفظات السابقة ---
document.querySelector(".clear-saved-btn").addEventListener("click",()=>{
  if(confirm("هل أنت متأكد أنك تريد مسح كل الحفظات السابقة؟")){
    localStorage.removeItem("allSavedLists");
    alert("✅ تم مسح الحفظات السابقة");
    document.getElementById("saved-popup").style.display="none";
  }
});
