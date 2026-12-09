function showToast(msg) {
  const toast = document.getElementById("adminToast");
  toast.textContent = msg;
  toast.style.display = "block";
  setTimeout(() => { toast.style.display = "none"; }, 4000);
}
async function uploadMediaFile(file, folder) {
  if (!file || !supabaseClient) return "";
  const ext = file.name.split(".").pop();
  const filePath = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabaseClient.storage.from(SUPABASE_CONFIG.storageBucket).upload(filePath, file, { upsert: true });
  if (error) throw error;
  const { data } = supabaseClient.storage.from(SUPABASE_CONFIG.storageBucket).getPublicUrl(filePath);
  return data.publicUrl;
}
async function checkAdminSession() {
  if (!supabaseClient) return;
  document.getElementById("configWarning").style.display = "none";
  const { data } = await supabaseClient.auth.getSession();
  if (data.session) {
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("dashboardSection").style.display = "block";
    loadAdminLists();
  } else {
    document.getElementById("loginSection").style.display = "block";
    document.getElementById("dashboardSection").style.display = "none";
  }
}
async function loadAdminLists() {
  if (!supabaseClient) return;
  const { data: prof } = await supabaseClient.from("profile_settings").select("*").limit(1).maybeSingle();
  if (prof) {
    document.getElementById("profBioAr").value = prof.bio_ar || "";
    document.getElementById("profBioEn").value = prof.bio_en || "";
    document.getElementById("aboutLabelAr").value = prof.about_label_ar || "نبذة عني";
    document.getElementById("aboutLabelEn").value = prof.about_label_en || "About Me";
    document.getElementById("aboutTitleAr").value = prof.about_title_ar || "شغف بالتقنية.. وحلول تصنع الأثر";
    document.getElementById("aboutTitleEn").value = prof.about_title_en || "Driven by Technology & Practical Solutions";
    document.getElementById("profLinkedin").value = prof.linkedin_url || "";
    document.getElementById("profGithub").value = prof.github_url || "";
    document.getElementById("profEmail").value = prof.email || "";
    document.getElementById("profPhone").value = prof.phone || "";
  }
  const { data: projs } = await supabaseClient.from("projects").select("*").order("sort_order", { ascending: true });
  document.getElementById("adminProjectsList").innerHTML = (projs || []).map(p => `<div class="item-row"><div><strong>${p.title_ar}</strong></div><button class="btn-danger" onclick="deleteRecord('projects','${p.id}')">حذف</button></div>`).join("");
  const { data: certs } = await supabaseClient.from("certificates").select("*").order("sort_order", { ascending: true });
  document.getElementById("adminCertsList").innerHTML = (certs || []).map(c => `<div class="item-row"><div><strong>${c.title_ar}</strong></div><button class="btn-danger" onclick="deleteRecord('certificates','${c.id}')">حذف</button></div>`).join("");
  const { data: arts } = await supabaseClient.from("articles").select("*").order("created_at", { ascending: false });
  document.getElementById("adminArticlesList").innerHTML = (arts || []).map(a => `<div class="item-row"><div><strong>${a.title_ar}</strong></div><button class="btn-danger" onclick="deleteRecord('articles','${a.id}')">حذف</button></div>`).join("");
  const { data: exps } = await supabaseClient.from("experiences").select("*").order("sort_order", { ascending: true });
  document.getElementById("adminExpList").innerHTML = (exps || []).map(e => `<div class="item-row"><div><strong>${e.role_ar}</strong></div><button class="btn-danger" onclick="deleteRecord('experiences','${e.id}')">حذف</button></div>`).join("");
  const { data: skills } = await supabaseClient.from("skills").select("*").order("sort_order", { ascending: true });
  document.getElementById("adminSkillsList").innerHTML = (skills || []).map(s => `<div class="item-row"><div><strong>${s.category_ar}</strong></div><button class="btn-danger" onclick="deleteRecord('skills','${s.id}')">حذف</button></div>`).join("");
}
async function deleteRecord(table, id) {
  if (!supabaseClient || !confirm("هل أنت متأكد من الحذف؟")) return;
  const { error } = await supabaseClient.from(table).delete().eq("id", id);
  if (error) alert(error.message); else { showToast("تم الحذف بنجاح"); loadAdminLists(); }
}
document.addEventListener("DOMContentLoaded", () => {
  checkAdminSession();
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });
  document.getElementById("adminLoginForm").addEventListener("submit", async e => {
    e.preventDefault();
    if (!supabaseClient) { document.getElementById("loginError").textContent = "يرجى ضبط إعدادات Supabase أولاً."; return; }
    const { error } = await supabaseClient.auth.signInWithPassword({
      email: document.getElementById("adminEmail").value.trim(),
      password: document.getElementById("adminPassword").value
    });
    if (error) document.getElementById("loginError").textContent = error.message; else checkAdminSession();
  });
  document.getElementById("logoutBtn").addEventListener("click", async () => { if (supabaseClient) await supabaseClient.auth.signOut(); checkAdminSession(); });
  document.getElementById("profileForm").addEventListener("submit", async e => {
    e.preventDefault();
    try {
      const payload = {
        id: 1,
        bio_ar: document.getElementById("profBioAr").value.trim(),
        bio_en: document.getElementById("profBioEn").value.trim(),
        about_label_ar: document.getElementById("aboutLabelAr").value.trim(),
        about_label_en: document.getElementById("aboutLabelEn").value.trim(),
        about_title_ar: document.getElementById("aboutTitleAr").value.trim(),
        about_title_en: document.getElementById("aboutTitleEn").value.trim(),
        linkedin_url: document.getElementById("profLinkedin").value.trim(),
        github_url: document.getElementById("profGithub").value.trim(),
        email: document.getElementById("profEmail").value.trim(),
        phone: document.getElementById("profPhone").value.trim()
      };
      const pf = document.getElementById("profPhotoFile").files[0];
      if (pf) payload.profile_image_url = await uploadMediaFile(pf, "profile");
      const cf = document.getElementById("profCvFile").files[0];
      if (cf) payload.cv_url = await uploadMediaFile(cf, "cv");
      const { error } = await supabaseClient.from("profile_settings").upsert(payload);
      if (error) throw error;
      showToast("تم تحديث الملف الشخصي بنجاح");
    } catch (err) { alert(err.message); }
  });
  document.getElementById("projectForm").addEventListener("submit", async e => {
    e.preventDefault();
    try {
      const f = document.getElementById("projImageFile").files[0];
      const image_url = f ? await uploadMediaFile(f, "projects") : "";
      const { error } = await supabaseClient.from("projects").insert({
        title_ar: document.getElementById("projTitleAr").value.trim(),
        title_en: document.getElementById("projTitleEn").value.trim(),
        desc_ar: document.getElementById("projDescAr").value.trim(),
        desc_en: document.getElementById("projDescEn").value.trim(),
        tech: document.getElementById("projTech").value.split(",").map(s => s.trim()).filter(Boolean),
        image_url, live_url: document.getElementById("projLiveUrl").value.trim(), repo_url: document.getElementById("projRepoUrl").value.trim()
      });
      if (error) throw error;
      e.target.reset(); showToast("تمت إضافة المشروع بنجاح"); loadAdminLists();
    } catch (err) { alert(err.message); }
  });
  document.getElementById("certForm").addEventListener("submit", async e => {
    e.preventDefault();
    try {
      const f = document.getElementById("certImageFile").files[0];
      const image_url = f ? await uploadMediaFile(f, "certificates") : "";
      const { error } = await supabaseClient.from("certificates").insert({
        title_ar: document.getElementById("certTitleAr").value.trim(),
        title_en: document.getElementById("certTitleEn").value.trim(),
        issuer_ar: document.getElementById("certIssuerAr").value.trim(),
        issuer_en: document.getElementById("certIssuerEn").value.trim(),
        date_str: document.getElementById("certDate").value.trim(),
        verify_url: document.getElementById("certVerifyUrl").value.trim(), image_url
      });
      if (error) throw error;
      e.target.reset(); showToast("تمت إضافة الشهادة بنجاح"); loadAdminLists();
    } catch (err) { alert(err.message); }
  });
  document.getElementById("articleForm").addEventListener("submit", async e => {
    e.preventDefault();
    try {
      const f = document.getElementById("artImageFile").files[0];
      const image_url = f ? await uploadMediaFile(f, "articles") : "";
      const { error } = await supabaseClient.from("articles").insert({
        title_ar: document.getElementById("artTitleAr").value.trim(),
        title_en: document.getElementById("artTitleEn").value.trim(),
        excerpt_ar: document.getElementById("artExcerptAr").value.trim(),
        excerpt_en: document.getElementById("artExcerptEn").value.trim(),
        content_ar: document.getElementById("artContentAr").value.trim(),
        content_en: document.getElementById("artContentEn").value.trim(),
        date_str: new Date().toISOString().slice(0, 10), image_url
      });
      if (error) throw error;
      e.target.reset(); showToast("تم نشر المقال بنجاح"); loadAdminLists();
    } catch (err) { alert(err.message); }
  });
  document.getElementById("expForm").addEventListener("submit", async e => {
    e.preventDefault();
    try {
      const { error } = await supabaseClient.from("experiences").insert({
        role_ar: document.getElementById("expRoleAr").value.trim(),
        role_en: document.getElementById("expRoleEn").value.trim(),
        org_ar: document.getElementById("expOrgAr").value.trim(),
        org_en: document.getElementById("expOrgEn").value.trim(),
        period_ar: document.getElementById("expPeriodAr").value.trim(),
        period_en: document.getElementById("expPeriodEn").value.trim(),
        tasks_ar: document.getElementById("expTasksAr").value.split("\n").map(s => s.trim()).filter(Boolean),
        tasks_en: document.getElementById("expTasksEn").value.split("\n").map(s => s.trim()).filter(Boolean)
      });
      if (error) throw error;
      e.target.reset(); showToast("تمت إضافة الخبرة بنجاح"); loadAdminLists();
    } catch (err) { alert(err.message); }
  });
  document.getElementById("skillForm").addEventListener("submit", async e => {
    e.preventDefault();
    try {
      const { error } = await supabaseClient.from("skills").insert({
        category_ar: document.getElementById("skillCatAr").value.trim(),
        category_en: document.getElementById("skillCatEn").value.trim(),
        items: document.getElementById("skillItems").value.split(",").map(s => s.trim()).filter(Boolean)
      });
      if (error) throw error;
      e.target.reset(); showToast("تمت إضافة تصنيف المهارات بنجاح"); loadAdminLists();
    } catch (err) { alert(err.message); }
  });
});