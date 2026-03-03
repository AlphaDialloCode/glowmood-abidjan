/* ============================================
   GLOWMOOD ABIDJAN — Comparateur
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    var container = document.getElementById('comparateurContent');
    var smartphones = PRODUITS.filter(function(p){return p.categorie==='smartphones';});

    var imgPrefix = '../';
    var optionsHtml = '<option value="">— Choisir un produit —</option>';
    smartphones.forEach(function(p){
        var m = MARQUES.find(function(x){return x.id===p.marque;});
        optionsHtml += '<option value="'+p.id+'">'+(m?m.name+' ':'') + p.nom + ' — '+formatPrix(p.prix)+'</option>';
    });

    container.innerHTML = '<div class="compare-selector">' +
        '<select id="compare1" onchange="comparer()">'+optionsHtml+'</select>' +
        '<select id="compare2" onchange="comparer()">'+optionsHtml+'</select>' +
        '<select id="compare3" onchange="comparer()">'+optionsHtml+'</select></div>' +
        '<div id="compareResult"><p style="text-align:center;color:var(--text-muted);padding:var(--space-2xl);">Selectionnez au moins 2 produits pour les comparer.</p></div>';
});

function comparer() {
    var ids = [
        document.getElementById('compare1').value,
        document.getElementById('compare2').value,
        document.getElementById('compare3').value
    ].filter(Boolean);

    var result = document.getElementById('compareResult');
    if (ids.length < 2) {
        result.innerHTML = '<p style="text-align:center;color:var(--text-muted);padding:var(--space-2xl);">Selectionnez au moins 2 produits.</p>';
        return;
    }

    var produits = ids.map(getProduitById).filter(Boolean);
    var allKeys = [];
    produits.forEach(function(p){
        if(p.caracteristiques) Object.keys(p.caracteristiques).forEach(function(k){
            if(k!=='couleurs'&&allKeys.indexOf(k)===-1) allKeys.push(k);
        });
    });

    var html = '<table class="compare-table"><thead><tr><th></th>';
    produits.forEach(function(p){
        html += '<th><img src="'+imgPrefix + p.images[0]+'" class="compare-product-img" onerror="this.src=\'https://via.placeholder.com/120x120/e9ecef/6c757d?text=📱\'"><div class="compare-product-name">'+p.nom+'</div></th>';
    });
    html += '</tr></thead><tbody>';
    html += '<tr><td>Prix</td>';
    produits.forEach(function(p){ html += '<td><span class="compare-price">'+formatPrix(p.prix)+'</span></td>'; });
    html += '</tr><tr><td>Note</td>';
    produits.forEach(function(p){ html += '<td>'+genererEtoiles(getNoteMoyenne(p))+' ('+p.avis.length+')</td>'; });
    html += '</tr>';

    allKeys.forEach(function(key){
        html += '<tr><td>'+key.charAt(0).toUpperCase()+key.slice(1)+'</td>';
        produits.forEach(function(p){
            var val = p.caracteristiques&&p.caracteristiques[key] ? p.caracteristiques[key] : '—';
            if(Array.isArray(val)) val = val.join(', ');
            html += '<td>'+val+'</td>';
        });
        html += '</tr>';
    });

    html += '<tr><td>Action</td>';
    produits.forEach(function(p){ html += '<td><a href="produit.html?id='+p.id+'" class="btn btn-primary btn-sm">Voir</a></td>'; });
    html += '</tr></tbody></table>';

    result.innerHTML = html;
}
