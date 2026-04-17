var wms_layers = [];


        var lyr_Positron_0 = new ol.layer.Tile({
            'title': 'Positron',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });
var format_Verre_1 = new ol.format.GeoJSON();
var features_Verre_1 = format_Verre_1.readFeatures(json_Verre_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Verre_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Verre_1.addFeatures(features_Verre_1);
var lyr_Verre_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Verre_1, 
                style: style_Verre_1,
                popuplayertitle: 'Verre',
                interactive: true,
                title: '<img src="styles/legend/Verre_1.png" /> Verre'
            });
var format_Dchetsverts_2 = new ol.format.GeoJSON();
var features_Dchetsverts_2 = format_Dchetsverts_2.readFeatures(json_Dchetsverts_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Dchetsverts_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Dchetsverts_2.addFeatures(features_Dchetsverts_2);
var lyr_Dchetsverts_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Dchetsverts_2, 
                style: style_Dchetsverts_2,
                popuplayertitle: 'Déchets verts',
                interactive: true,
                title: '<img src="styles/legend/Dchetsverts_2.png" /> Déchets verts'
            });
var format_Dchetterie_3 = new ol.format.GeoJSON();
var features_Dchetterie_3 = format_Dchetterie_3.readFeatures(json_Dchetterie_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Dchetterie_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Dchetterie_3.addFeatures(features_Dchetterie_3);
var lyr_Dchetterie_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Dchetterie_3, 
                style: style_Dchetterie_3,
                popuplayertitle: 'Déchetterie',
                interactive: true,
                title: '<img src="styles/legend/Dchetterie_3.png" /> Déchetterie'
            });
var format_Textile_4 = new ol.format.GeoJSON();
var features_Textile_4 = format_Textile_4.readFeatures(json_Textile_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Textile_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Textile_4.addFeatures(features_Textile_4);
var lyr_Textile_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Textile_4, 
                style: style_Textile_4,
                popuplayertitle: 'Textile',
                interactive: true,
                title: '<img src="styles/legend/Textile_4.png" /> Textile'
            });
var format_CCTerritoiredeLunvilleBaccarat_5 = new ol.format.GeoJSON();
var features_CCTerritoiredeLunvilleBaccarat_5 = format_CCTerritoiredeLunvilleBaccarat_5.readFeatures(json_CCTerritoiredeLunvilleBaccarat_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CCTerritoiredeLunvilleBaccarat_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CCTerritoiredeLunvilleBaccarat_5.addFeatures(features_CCTerritoiredeLunvilleBaccarat_5);
var lyr_CCTerritoiredeLunvilleBaccarat_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CCTerritoiredeLunvilleBaccarat_5,
maxResolution:168.0270769582333,
 minResolution:28.004746196923488,

                style: style_CCTerritoiredeLunvilleBaccarat_5,
                popuplayertitle: 'CC Territoire de Lunéville à Baccarat ',
                interactive: true,
                title: '<img src="styles/legend/CCTerritoiredeLunvilleBaccarat_5.png" /> CC Territoire de Lunéville à Baccarat '
            });
var format_Communes_6 = new ol.format.GeoJSON();
var features_Communes_6 = format_Communes_6.readFeatures(json_Communes_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Communes_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Communes_6.addFeatures(features_Communes_6);
var lyr_Communes_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Communes_6,
maxResolution:112.01814465370937,
 
                style: style_Communes_6,
                popuplayertitle: 'Communes',
                interactive: true,
                title: '<img src="styles/legend/Communes_6.png" /> Communes'
            });
var group_Pointsdapportspartype = new ol.layer.Group({
                                layers: [lyr_Verre_1,lyr_Dchetsverts_2,lyr_Dchetterie_3,lyr_Textile_4,],
                                fold: 'open',
                                title: 'Points d\'apports par type'});

lyr_Positron_0.setVisible(true);lyr_Verre_1.setVisible(true);lyr_Dchetsverts_2.setVisible(true);lyr_Dchetterie_3.setVisible(true);lyr_Textile_4.setVisible(true);lyr_CCTerritoiredeLunvilleBaccarat_5.setVisible(true);lyr_Communes_6.setVisible(true);
var layersList = [lyr_Positron_0,group_Pointsdapportspartype,lyr_CCTerritoiredeLunvilleBaccarat_5,lyr_Communes_6];
lyr_Verre_1.set('fieldAliases', {'xxx': 'xxx', 'client1': 'client1', 'client2': 'client2', 'type': 'type', 'code_postal': 'code_postal', 'ville': 'ville', 'rue': 'rue', 'ref1': 'ref1', 'ref2': 'ref2', 'taille': 'taille', 'date1': 'date1', 'latitude': 'latitude', 'longitude': 'longitude', 'date2': 'date2', });
lyr_Dchetsverts_2.set('fieldAliases', {'xxx': 'xxx', 'latitude': 'latitude', 'longitude': 'longitude', 'image': 'image', 'color': 'color', 'glyphColor': 'glyphColor', 'libelle': 'libelle', 'info_image': 'info_image', 'info': 'info', });
lyr_Dchetterie_3.set('fieldAliases', {'xxx': 'xxx', 'latitude': 'latitude', 'longitude': 'longitude', 'image': 'image', 'color': 'color', 'glyphColor': 'glyphColor', 'libelle': 'libelle', 'info_image': 'info_image', 'info': 'info', });
lyr_Textile_4.set('fieldAliases', {'xxx': 'xxx', 'latitude': 'latitude', 'longitude': 'longitude', 'image': 'image', 'color': 'color', 'glyphColor': 'glyphColor', 'libelle': 'libelle', 'info_image': 'info_image', 'info': 'info', });
lyr_CCTerritoiredeLunvilleBaccarat_5.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'nom_officiel': 'nom_officiel', 'nom_officiel_en_majuscules': 'nom_officiel_en_majuscules', 'nature': 'nature', 'codes_insee_des_communes_membres': 'codes_insee_des_communes_membres', 'codes_insee_des_departements_membres': 'codes_insee_des_departements_membres', 'code_siren': 'code_siren', });
lyr_Communes_6.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'nom_officiel': 'nom_officiel', 'nom_officiel_en_majuscules': 'nom_officiel_en_majuscules', 'statut': 'statut', 'code_insee': 'code_insee', 'population': 'population', 'date_du_recensement': 'date_du_recensement', 'organisme_recenseur': 'organisme_recenseur', 'code_insee_du_canton': 'code_insee_du_canton', 'code_insee_de_l_arrondissement': 'code_insee_de_l_arrondissement', 'code_insee_du_departement': 'code_insee_du_departement', 'code_insee_de_la_region': 'code_insee_de_la_region', 'codes_siren_des_epci': 'codes_siren_des_epci', 'code_siren': 'code_siren', 'code_postal': 'code_postal', 'superficie_cadastrale': 'superficie_cadastrale', });
lyr_Verre_1.set('fieldImages', {'xxx': 'Range', 'client1': 'TextEdit', 'client2': 'TextEdit', 'type': 'TextEdit', 'code_postal': 'Range', 'ville': 'TextEdit', 'rue': 'TextEdit', 'ref1': 'TextEdit', 'ref2': 'TextEdit', 'taille': 'TextEdit', 'date1': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'date2': 'DateTime', });
lyr_Dchetsverts_2.set('fieldImages', {'xxx': 'Range', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'image': 'TextEdit', 'color': 'TextEdit', 'glyphColor': 'TextEdit', 'libelle': 'TextEdit', 'info_image': 'TextEdit', 'info': 'TextEdit', });
lyr_Dchetterie_3.set('fieldImages', {'xxx': 'Range', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'image': 'TextEdit', 'color': 'TextEdit', 'glyphColor': 'TextEdit', 'libelle': 'TextEdit', 'info_image': 'TextEdit', 'info': 'TextEdit', });
lyr_Textile_4.set('fieldImages', {'xxx': 'Range', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'image': 'TextEdit', 'color': 'TextEdit', 'glyphColor': 'TextEdit', 'libelle': 'TextEdit', 'info_image': 'TextEdit', 'info': 'TextEdit', });
lyr_CCTerritoiredeLunvilleBaccarat_5.set('fieldImages', {'fid': 'TextEdit', 'cleabs': 'TextEdit', 'nom_officiel': 'TextEdit', 'nom_officiel_en_majuscules': 'TextEdit', 'nature': 'TextEdit', 'codes_insee_des_communes_membres': 'TextEdit', 'codes_insee_des_departements_membres': 'TextEdit', 'code_siren': 'TextEdit', });
lyr_Communes_6.set('fieldImages', {'fid': 'TextEdit', 'cleabs': 'TextEdit', 'nom_officiel': 'TextEdit', 'nom_officiel_en_majuscules': 'TextEdit', 'statut': 'TextEdit', 'code_insee': 'TextEdit', 'population': 'TextEdit', 'date_du_recensement': 'TextEdit', 'organisme_recenseur': 'TextEdit', 'code_insee_du_canton': 'TextEdit', 'code_insee_de_l_arrondissement': 'TextEdit', 'code_insee_du_departement': 'TextEdit', 'code_insee_de_la_region': 'TextEdit', 'codes_siren_des_epci': 'TextEdit', 'code_siren': 'TextEdit', 'code_postal': 'TextEdit', 'superficie_cadastrale': 'Range', });
lyr_Verre_1.set('fieldLabels', {'xxx': 'no label', 'client1': 'no label', 'client2': 'no label', 'type': 'no label', 'code_postal': 'no label', 'ville': 'no label', 'rue': 'no label', 'ref1': 'no label', 'ref2': 'no label', 'taille': 'no label', 'date1': 'no label', 'latitude': 'no label', 'longitude': 'no label', 'date2': 'no label', });
lyr_Dchetsverts_2.set('fieldLabels', {'xxx': 'no label', 'latitude': 'no label', 'longitude': 'no label', 'image': 'no label', 'color': 'no label', 'glyphColor': 'no label', 'libelle': 'no label', 'info_image': 'no label', 'info': 'no label', });
lyr_Dchetterie_3.set('fieldLabels', {'xxx': 'no label', 'latitude': 'no label', 'longitude': 'no label', 'image': 'no label', 'color': 'no label', 'glyphColor': 'no label', 'libelle': 'no label', 'info_image': 'no label', 'info': 'no label', });
lyr_Textile_4.set('fieldLabels', {'xxx': 'no label', 'latitude': 'no label', 'longitude': 'no label', 'image': 'no label', 'color': 'no label', 'glyphColor': 'no label', 'libelle': 'no label', 'info_image': 'no label', 'info': 'no label', });
lyr_CCTerritoiredeLunvilleBaccarat_5.set('fieldLabels', {'fid': 'no label', 'cleabs': 'no label', 'nom_officiel': 'no label', 'nom_officiel_en_majuscules': 'no label', 'nature': 'no label', 'codes_insee_des_communes_membres': 'no label', 'codes_insee_des_departements_membres': 'no label', 'code_siren': 'no label', });
lyr_Communes_6.set('fieldLabels', {'fid': 'no label', 'cleabs': 'no label', 'nom_officiel': 'inline label - always visible', 'nom_officiel_en_majuscules': 'no label', 'statut': 'no label', 'code_insee': 'no label', 'population': 'no label', 'date_du_recensement': 'no label', 'organisme_recenseur': 'no label', 'code_insee_du_canton': 'no label', 'code_insee_de_l_arrondissement': 'no label', 'code_insee_du_departement': 'no label', 'code_insee_de_la_region': 'no label', 'codes_siren_des_epci': 'no label', 'code_siren': 'no label', 'code_postal': 'no label', 'superficie_cadastrale': 'no label', });
lyr_Communes_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});