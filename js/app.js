/* ============================================
   GLOWMOOD ABIDJAN — App Utilitaires
   ============================================ */

// Toast global
function showToast(msg) {
    var e = document.querySelector('.toast-notification');
    if(e) e.remove();
    var t = document.createElement('div');
    t.className = 'toast-notification';
    t.textContent = msg;
    t.style.cssText = 'position:fixed;bottom:100px;left:50%;transform:translateX(-50%);background:var(--text-primary);color:var(--bg-primary);padding:12px 24px;border-radius:24px;font-size:14px;font-weight:600;z-index:9999;animation:fadeInUp .3s ease;box-shadow:0 8px 24px rgba(0,0,0,.2);';
    document.body.appendChild(t);
    setTimeout(function(){t.style.opacity='0';t.style.transition='opacity .3s';setTimeout(function(){t.remove();},300);},2500);
}
